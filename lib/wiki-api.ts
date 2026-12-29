const json = (data: unknown, status = 200, cache = "no-store") =>
  Response.json(data, { status, headers: { "Cache-Control": cache, "X-Content-Type-Options": "nosniff" } });
const permitted = new Set(["action","prop","titles","pageids","exintro","explaintext","exsectionformat","exchars","exlimit","pithumbsize","piprop","inprop","redirects","list","srsearch","srlimit","srnamespace","pllimit","plcontinue","continue","cmtitle","cmtype","cmlimit","cmcontinue","lllang","lllimit","page","sections","section","formatversion"]);
const UA = "MultiwersumWiki/1.0 (Polish educational character encyclopedia)";
async function sourceJSON(url: string) {
  const r = await fetch(url, {headers:{"User-Agent":UA,"Accept":"application/json"},signal:AbortSignal.timeout(18000)});
  if (!r.ok) throw new Error(`Źródło odpowiedziało kodem ${r.status}.`);
  return r.json() as Promise<any>;
}
async function translate(text: string): Promise<string> {
  const chunks: string[]=[];
  for(let i=0;i<text.length;i+=1600)chunks.push(text.slice(i,i+1600));
  const output: string[]=[];
  for(let start=0;start<Math.min(chunks.length,9);start+=3) {
    output.push(...await Promise.all(chunks.slice(start,start+3).map(async chunk=>{
      const q=new URLSearchParams({client:"gtx",sl:"en",tl:"pl",dt:"t",q:chunk});
      const result=await sourceJSON("https://translate.googleapis.com/translate_a/single?"+q);
      if(!Array.isArray(result?.[0]))throw new Error("Tłumaczenie jest obecnie niedostępne.");
      return result[0].map((p:any[])=>p?.[0]||"").join("");
    })));
  }
  return output.join("");
}
function splitArticle(text:string) {
  const h=[...text.matchAll(/^={2,5}\s*(.*?)\s*={2,5}\s*$/gm)];
  const sections=[{title:"Wprowadzenie",text:text.slice(0,h[0]?.index??text.length)}];
  h.forEach((m,i)=>sections.push({title:m[1],text:text.slice(m.index!+m[0].length,h[i+1]?.index??text.length)}));
  return sections.filter(s=>s.text.trim()&&!/references|external links|bibliograph|see also|notes|przypisy|linki zewnętrzne|uwagi/i.test(s.title));
}
export async function wikiAPI(request:Request,env:Cloudflare.Env):Promise<Response|null> {
  const url=new URL(request.url);
  if(!url.pathname.startsWith("/api/"))return null;
  try {
    if(url.pathname==="/api/wiki"&&request.method==="GET") {
      const lang=url.searchParams.get("lang")==="en"?"en":"pl";
      const q=new URLSearchParams({format:"json",formatversion:"2",action:"query"});
      for(const [k,v]of url.searchParams)if(permitted.has(k)&&v.length<1800)q.set(k,v);
      if(!["query","parse"].includes(q.get("action")||""))return json({error:{info:"Dozwolony jest wyłącznie odczyt źródeł."}},400);
      return json(await sourceJSON(`https://${lang}.wikipedia.org/w/api.php?${q}`),200,"public, max-age=3600");
    }
    if(url.pathname==="/api/article"&&request.method==="GET") {
      const lang=url.searchParams.get("lang")==="pl"?"pl":"en";
      const title=(url.searchParams.get("title")||"").trim(), section=url.searchParams.get("section")||"biography";
      if(!title||title.length>220||!["biography","powers","adaptations"].includes(section))return json({error:"Nieprawidłowy artykuł."},400);
      const q=new URLSearchParams({action:"query",format:"json",formatversion:"2",prop:"extracts|info",titles:title,explaintext:"1",exsectionformat:"wiki",inprop:"url",redirects:"1"});
      const d=await sourceJSON(`https://${lang}.wikipedia.org/w/api.php?${q}`);
      const page=d.query?.pages?.find((p:any)=>!p.missing&&p.extract);
      if(!page)return json({error:"Brak artykułu źródłowego."},404);
      const all=splitArticle(page.extract);
      const re=section==="powers"?/powers|abilities|skills|equipment|weakness|moce|zdolności|umiejętności/i:section==="adaptations"?/other media|television|films|video games|adaptation|alternate versions|alternative versions|w innych mediach|filmy|seriale|gry komputerowe|animacj/i:/fictional character|biography|origin|histori[ae]|biografia|geneza|życiorys|charakterystyka|wprowadzenie/i;
      let found=all.filter(s=>re.test(s.title));
      if(!found.length&&section==="biography")found=all.slice(0,3);
      const text=found.map(s=>s.title+"\n"+s.text.trim()).join("\n\n").slice(0,13000);
      if(!text)return json({missing:true,title:page.title,url:page.fullurl,section,lang});
      let translated=lang==="en",display=text;
      if(translated)try{display=await translate(text);}catch{translated=false;}
      return json({title:page.title,text:display,lang:translated?"pl":lang,translated,url:page.fullurl||`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,section,license:"CC BY-SA 4.0",authorsURL:`https://${lang}.wikipedia.org/w/index.php?title=${encodeURIComponent(page.title)}&action=history`},200,"public, max-age=86400");
    }
    if(url.pathname==="/api/entries") {
      const db=env.DB;
      if(!db)return json({error:"Zapis wspólny jest niedostępny."},503);
      if(request.method==="GET") {
        const rows=await db.prepare("SELECT id,kind,data,revision,updated_at FROM wiki_entries ORDER BY updated_at").all();
        return json({entries:rows.results.map((r:any)=>({...r,data:JSON.parse(r.data)}))});
      }
      if(request.method==="POST") {
        if(!request.headers.get("oai-authenticated-user-id")&&!import.meta.env.DEV)return json({error:"Zaloguj się, aby zapisać zmiany."},401);
        if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Niedozwolone źródło zapisu."},403);
        const raw=await request.text();
        if(raw.length>180000)return json({error:"Wpis jest zbyt duży."},413);
        const body=JSON.parse(raw),record=body.record;
        if(!record||typeof record.id!=="string"||record.id.length>200||typeof record.name!=="string"||!record.name.trim()||record.name.length>200||!["custom","override"].includes(body.kind))return json({error:"Nieprawidłowy wpis."},400);
        const rev=Number.isSafeInteger(body.revision)&&body.revision>=0?body.revision:0,now=new Date().toISOString(),data=JSON.stringify(record);
        const saved=rev===0?await db.prepare("INSERT INTO wiki_entries (id,kind,data,revision,updated_at) VALUES (?,?,?,1,?) ON CONFLICT(id) DO NOTHING RETURNING id,revision,updated_at").bind(record.id,body.kind,data,now).first():await db.prepare("UPDATE wiki_entries SET kind=?,data=?,revision=revision+1,updated_at=? WHERE id=? AND revision=? RETURNING id,revision,updated_at").bind(body.kind,data,now,record.id,rev).first();
        if(!saved)return json({error:"Ten wpis zmienił się na innym urządzeniu. Odśwież stronę i porównaj wersje przed ponownym zapisem."},409);
        await db.prepare("INSERT INTO wiki_history (entry_id,data,revision,saved_at) VALUES (?,?,?,?)").bind(record.id,data,saved.revision,now).run();
        return json(saved);
      }
      return json({error:"Niedozwolona metoda."},405);
    }
    if(url.pathname==="/api/history"&&request.method==="GET") {
      if(!env.DB)return json({revisions:[]});
      const rows=await env.DB.prepare("SELECT revision,saved_at,data FROM wiki_history WHERE entry_id=? ORDER BY revision DESC LIMIT 30").bind(url.searchParams.get("id")||"").all();
      return json({revisions:rows.results.map((r:any)=>({...r,data:JSON.parse(r.data)}))});
    }
    return json({error:"Nie znaleziono zasobu."},404);
  }catch(e){return json({error:e instanceof Error?e.message:"Źródło jest chwilowo niedostępne."},502);}
}
