/* Zamiennik API Workera dla hostingu statycznego (GitHub Pages).
   Ładowany wyłącznie w eksporcie docs/ — zob. scripts/build-github-pages.mjs. */
(() => {
'use strict';
const STORE='mwiki_static_edits_v1',HISTORY_LIMIT=10;
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
const readStore=()=>{try{const v=JSON.parse(localStorage.getItem(STORE)||'null');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};

async function sourceJSON(url,signal){
 const r=await fetch(url,{signal:signal||AbortSignal.timeout(18000)});
 if(!r.ok)throw Error(`Źródło odpowiedziało kodem ${r.status}.`);
 return r.json();
}
const wikipedia=(lang,params,signal)=>{
 const q=new URLSearchParams({action:'query',format:'json',formatversion:'2',...params,origin:'*'});
 return sourceJSON(`https://${lang}.wikipedia.org/w/api.php?${q}`,signal);
};
async function translate(text){
 const chunks=[],output=[];
 for(let i=0;i<text.length;i+=1600)chunks.push(text.slice(i,i+1600));
 for(let start=0;start<chunks.length;start+=3){
  output.push(...await Promise.all(chunks.slice(start,start+3).map(async chunk=>{
   const result=await sourceJSON('https://translate.googleapis.com/translate_a/single?'+new URLSearchParams({client:'gtx',sl:'en',tl:'pl',dt:'t',q:chunk}));
   if(!Array.isArray(result?.[0]))throw Error('Tłumaczenie jest obecnie niedostępne.');
   return result[0].map(p=>p?.[0]||'').join('');
  })));
 }
 return output.join('');
}
function splitArticle(text){
 const h=[...text.matchAll(/^={2,5}\s*(.*?)\s*={2,5}\s*$/gm)];
 const sections=[{title:'Wprowadzenie',text:text.slice(0,h[0]?.index??text.length)}];
 h.forEach((m,i)=>sections.push({title:m[1],text:text.slice(m.index+m[0].length,h[i+1]?.index??text.length)}));
 return sections.filter(s=>s.text.trim()&&!/references|external links|bibliograph|see also|notes|przypisy|linki zewnętrzne|uwagi/i.test(s.title));
}
const SECTIONS={
 powers:/powers|abilities|skills|equipment|weakness|moce|zdolności|umiejętności/i,
 adaptations:/other media|television|films|video games|adaptation|alternate versions|alternative versions|w innych mediach|filmy|seriale|gry komputerowe|animacj/i,
 biography:/fictional character|biography|origin|histori[ae]|biografia|geneza|życiorys|charakterystyka|wprowadzenie/i,
};
async function article(params){
 const lang=params.get('lang')==='pl'?'pl':'en',title=(params.get('title')||'').trim(),section=params.get('section')||'biography';
 if(!title||title.length>220||!Object.hasOwn(SECTIONS,section))return reply({error:'Nieprawidłowy artykuł.'},400);
 const d=await wikipedia(lang,{prop:'extracts|info',titles:title,explaintext:'1',exsectionformat:'wiki',inprop:'url',redirects:'1'});
 const page=d.query?.pages?.find(p=>!p.missing&&p.extract);
 if(!page)return reply({error:'Brak artykułu źródłowego.'},404);
 const all=splitArticle(page.extract);
 let found=all.filter(s=>SECTIONS[section].test(s.title));
 if(!found.length&&section==='biography')found=all.slice(0,3);
 const text=found.map(s=>s.title+'\n'+s.text.trim()).join('\n\n').slice(0,13000);
 if(!text)return reply({missing:true,title:page.title,url:page.fullurl,section,lang});
 let translated=lang==='en',display=text;
 if(translated)try{display=await translate(text)}catch{translated=false}
 const home=`https://${lang}.wikipedia.org/`;
 return reply({title:page.title,text:display,lang:translated?'pl':lang,translated,url:page.fullurl||home+'wiki/'+encodeURIComponent(page.title),section,license:'CC BY-SA 4.0',authorsURL:home+'w/index.php?title='+encodeURIComponent(page.title)+'&action=history'});
}

// Opublikowane poprawki właściciela: ten sam układ, co dawne tabele D1.
let publishedJob=null;
function published(){
 return publishedJob||=fetch('data/owner-edits.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).catch(error=>{publishedJob=null;throw error});
}
const publishedOrEmpty=()=>published().catch(()=>({entries:[],history:[]}));
async function entries(){
 const rows=new Map(((await publishedOrEmpty()).entries||[]).map(row=>[row.id,row]));
 // Nieopublikowana, nowsza poprawka z tego urządzenia nie może zniknąć po odświeżeniu.
 for(const [id,revisions] of Object.entries(readStore())){
  const local=revisions.at(-1),remote=rows.get(id);
  if(local&&(!remote||local.updated_at>remote.updated_at))rows.set(id,local);
 }
 return reply({entries:[...rows.values()]});
}
function download(edit){
 const url=URL.createObjectURL(new Blob([JSON.stringify(edit,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='multiwersum-poprawka-'+edit.record.id.replace(/[^a-z0-9-]+/gi,'-').slice(0,80)+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
async function save(body){
 const {record,kind}=JSON.parse(body);
 const remote=(await publishedOrEmpty()).entries?.find(row=>row.id===record.id);
 const store=readStore(),older=store[record.id]||[],updated_at=new Date().toISOString();
 const revision=Math.max(remote?.revision||0,older.at(-1)?.revision||0)+1;
 const row={id:record.id,kind,data:record,revision,updated_at};
 store[record.id]=[...older,row].slice(-HISTORY_LIMIT);
 try{localStorage.setItem(STORE,JSON.stringify(store))}
 catch{return reply({error:'Brak miejsca w pamięci przeglądarki. Poprawka nie została zapisana.'},507)}
 download({format:'multiwersum-owner-edit',version:1,kind,record,savedAt:updated_at,baseRevision:remote?.revision||0,supersedes:older.map(r=>r.updated_at)});
 return reply({id:record.id,revision,updated_at});
}
async function history(id){
 const rows=new Map();
 for(const r of (await publishedOrEmpty()).history||[])if(r.entry_id===id)rows.set(r.saved_at,{revision:r.revision,saved_at:r.saved_at,data:r.data});
 for(const r of readStore()[id]||[])if(!rows.has(r.updated_at))rows.set(r.updated_at,{revision:r.revision,saved_at:r.updated_at,data:r.data});
 return reply({revisions:[...rows.values()].sort((a,b)=>b.saved_at.localeCompare(a.saved_at)).slice(0,30)});
}

window.MULTIWERSUM_STATIC={
 async fetch(input,options={}){
  const url=new URL(input,'https://static.invalid');
  try{
   if(url.pathname==='/api/wiki'){
    const {lang,...params}=Object.fromEntries(url.searchParams);
    return reply(await wikipedia(lang==='en'?'en':'pl',params,options.signal));
   }
   if(url.pathname==='/api/article')return await article(url.searchParams);
   if(url.pathname==='/api/entries')return options.method==='POST'?await save(options.body):await entries();
   if(url.pathname==='/api/history')return await history(url.searchParams.get('id')||'');
   return reply({error:'Nie znaleziono zasobu.'},404);
  }catch(error){return reply({error:error instanceof Error?error.message:'Źródło jest chwilowo niedostępne.'},502)}
 },
};
})();
