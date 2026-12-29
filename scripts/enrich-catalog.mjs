import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const pub=path.join(root,'public/wiki');
const window={};const context=vm.createContext({window,console});
for(const file of ['data.js','extras.js','editorial.js','redaction.js','review.js','gwen-versions.js'])vm.runInContext(fs.readFileSync(path.join(pub,file),'utf8'),context);
const base=JSON.parse(JSON.stringify(window.MULTIWERSUM.characters));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const byId=new Map(base.map(c=>[c.id,c]));
const byName=new Map(),byReal=new Map();
for(const c of base){
  for(const [map,keys] of [[byName,[c.name,...(c.aliases||[])]],[byReal,[c.real,...String(c.real||'').split('/'),...(c.identityAliases||[])]]])for(const key of keys){
    if(!key)continue;
    const n=c.universe+'|'+norm(key);if(!map.has(n))map.set(n,[]);if(!map.get(n).includes(c))map.get(n).push(c);
  }
}
const find=(u,name,real,canonicalOnly=false)=>{
  const eligible=c=>!canonicalOnly||!c.sourceOnly&&(!c.continuity||['Ziemia-616','Nowa Ziemia'].includes(c.continuity));
  const named=(byName.get(u+'|'+norm(name))||[]).filter(eligible),realMatch=(byReal.get(u+'|'+norm(real||name))||[]).filter(eligible);
  const both=named.filter(c=>realMatch.includes(c));
  if(both.length===1)return both[0];
  if(realMatch.length===1)return realMatch[0];
  if(named.length===1&&!real)return named[0];
};
const exact={
  'Marvel|Spider-Man (Peter Parker)':'peter-parker','Marvel|Captain America (Steven Rogers)':'captain-america',
  'Marvel|Wolverine (James "Logan" Howlett)':'wolverine','Marvel|Iron Man (Anthony "Tony" Stark)':'iron-man',
  'Marvel|Hulk (Robert Bruce Banner)':'hulk','DC|Batman (Bruce Wayne)':'batman','DC|Superman (Clark Kent)':'superman',
  'DC|Wonder Woman (Diana Prince)':'wonder-woman','DC|Green Lantern (Hal Jordan)':'green-lantern-hal',
  'Marvel|Gwen Stacy (Earth-616)':'gwen-classic',
};
function csv(text){const out=[];let row=[],field='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else quoted=!quoted;}else if(c===','&&!quoted){row.push(field);field='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(Boolean))out.push(row);row=[];field='';}else field+=c;}if(field||row.length){row.push(field);out.push(row);}const header=out.shift();return out.map(r=>Object.fromEntries(header.map((h,i)=>[h,r[i]||''])));}
const all=[];let merged=0,excluded=0;
for(const [key,universe] of [['marvel','Marvel'],['dc','DC']]){
  const rows=csv(fs.readFileSync(path.join(root,'source-data',`${key}-wikia-data.csv`),'utf8'));
  for(const row of rows){
    const sourceName=row.name.replace(/\\/g,'');
    if(/^(GenderTest|Test\b|Unnamed\s*$)/i.test(sourceName)){excluded++;continue;}
    const match=sourceName.match(/^(.*?)\s+\(([^()]*)\)\s*$/),bare=match?.[1]||sourceName,detail=match?.[2]||'';
    const isWorld=/Earth|Universe|Reality|Multiverse|Amalgam|Pre-Crisis|Post-Crisis|DC One Million/i.test(detail);
    const canonical=!isWorld||detail==='Earth-616'&&universe==='Marvel'||detail==='New Earth'&&universe==='DC';
    const c=canonical?(byId.get(exact[universe+'|'+sourceName])||find(universe,bare,isWorld?undefined:detail,true)):null;
    const slug=row.urlslug.replace(/\\/g,'').replace(/^\/wiki\//,'').replace(/^\//,'');
    const sourceURL=`https://${key}.fandom.com/wiki/${slug}`;
    const source={title:'Indeks postaci — '+sourceName+' (Fandom)',url:sourceURL};
    const year=row.YEAR||row.Year;
    if(c){
      c.sources=[...(c.sources||[]),source];c.sourceId=key+'-'+row.page_id;c.sourceName=sourceName;c.archived=true;
      if(!c.debut&&year)c.debut=year;
      merged++;continue;
    }
    const continuity=isWorld?detail.replace(/Earth/g,'Ziemia').replace(/New Ziemia/g,'Nowa Ziemia'):'';
    const id='index-'+key+'-'+row.page_id;
    const identity=isWorld?bare:detail||bare;
    all.push({id,name:bare,real:identity,universe,role:'postac',group:universe==='Marvel'?'Marvel — indeks A–Z':'DC — indeks A–Z',continuity,sourceName,summary:continuity?`${bare} — ${continuity}. Postać z archiwalnego indeksu ${universe}.`:`${sourceName}. Postać z archiwalnego indeksu ${universe}.`,debut:year||'',powers:[],variants:[],weaknesses:[],allies:[],enemies:[],sources:[source],quality:'zewnetrzna',archive:{date:'2014-10-06',alignment:({'Good Characters':'Dobro','Bad Characters':'Zło','Neutral Characters':'Neutralna'})[row.ALIGN]||'Nieustalona',identity:({'Secret Identity':'Tajna','Public Identity':'Publiczna','No Dual Identity':'Jedna tożsamość'})[row.ID]||'Nieustalona'},sourceDataset:'fivethirtyeight'});
  }
}
const superheroes=JSON.parse(fs.readFileSync(path.join(root,'source-data/superheroes.json'),'utf8'));
const imageAliases={
  'peter-parker':'Spider-Man','miles-morales':'Spider-Man (Miles Morales)','gwen-stacy':'Spider-Gwen','darth-vader':'Darth Vader','mr-fantastic':'Mister Fantastic','jean-grey':'Phoenix',
  'green-lantern-hal':'Hal Jordan','scarlet-witch':'Scarlet Witch','doctor-strange':'Doctor Strange','invincible':'Invincible','omni-man':'Omni-Man',
  'black-widow':'Black Widow','nightwing':'Nightwing','red-hood':'Red Hood','wonder-woman':'Wonder Woman','captain-america':'Captain America','doc-ock':'Doctor Octopus','norman-osborn':'Green Goblin','goku':'Goku','batgirl-barbara':'Batgirl','blue-beetle':'Blue Beetle III',
  'ant-man':'Ant-Man II','flash-barry':'Flash II','flash-wally':'Flash III','robin-damian':'Robin V','kaine-parker':'Scarlet Spider II','cheetah':'Cheetah III'
};
for(const c of base){
  if(c.noAutoImage)continue;
  const imageName=imageAliases[c.id]||c.name;
  const candidates=superheroes.filter(h=>norm(h.name)===norm(imageName));
  const realNames=String(c.real||'').split('/').map(norm);
  const wrongBearer=new Set(['kate-bishop','x-dc-azrael-jean-paul-valley','x-dc-kid-flash-bart-allen','x-dc-superboy-jonathan-kent-inni']);
  const h=wrongBearer.has(c.id)?null:candidates.find(h=>realNames.includes(norm(h.biography.fullName)))||(candidates.length===1&&heroUniverse(candidates[0])===c.universe?candidates[0]:null);
  if(h){c.image=h.images.md;c.largeImage=h.images.lg;c.imageSource={title:'Superhero API — '+h.name,url:'https://akabab.github.io/superhero-api/api/id/'+h.id+'.json'};}
}
function heroUniverse(h,seen=new Set()){
  const publisher=h.biography.publisher;
  if(publisher==='DC Comics')return 'DC';if(publisher==='Marvel Comics')return 'Marvel';
  if(['ABC Studios','Dark Horse Comics','Image Comics','IDW Publishing','Icon Comics','George Lucas','J. K. Rowling','J. R. R. Tolkien','Shueisha','Microsoft','Sony Pictures','NBC - Heroes','Rebellion','Star Trek','South Park','SyFy','Universal Studios','Titan Books','Wildstorm'].includes(publisher))return 'Inne';
  if(seen.has(publisher))return null;seen.add(publisher);
  const next=superheroes.find(x=>x.name===publisher);return next?heroUniverse(next,seen):null;
}
for(const h of superheroes){
  const identities=base.filter(c=>h.biography.fullName&&norm(c.real)===norm(h.biography.fullName));
  const knownUniverses=[...new Set(identities.map(c=>c.universe))];
  // The source's Chameleon publisher is wrong: Dmitri Smerdyakov belongs to Marvel.
  const u=h.id===170?'Marvel':knownUniverses.length===1?knownUniverses[0]:(heroUniverse(h)||'Inne');
  const source={title:'Superhero API — '+h.name,url:'https://akabab.github.io/superhero-api/api/id/'+h.id+'.json'};
  const existing=find(u,h.name,h.biography.fullName)||base.find(c=>c.universe===u&&c.imageSource?.url===source.url);
  if(existing)continue;
  const key=norm(h.name),canonical=all.filter(c=>c.universe===u&&['','Ziemia-616','Nowa Ziemia'].includes(c.continuity||''));
  const ref=canonical.find(c=>h.biography.fullName&&norm(c.real)===norm(h.biography.fullName))||(!h.biography.fullName?canonical.find(c=>norm(c.name)===key):null);
  if(ref){ref.image=h.images.md;ref.largeImage=h.images.lg;ref.imageSource=source;continue;}
  const otherGroups={'Dark Horse Comics':'Dark Horse Comics','Image Comics':'Image Comics','George Lucas':'Star Wars','J. K. Rowling':'Harry Potter','J. R. R. Tolkien':'Śródziemie','Shueisha':'Anime i manga','Microsoft':'Gry','NBC - Heroes':'Heroes','Star Trek':'Star Trek','South Park':'South Park','Wildstorm':'Wildstorm'};
  all.push({id:'hero-'+h.id,name:h.name,real:h.biography.fullName,universe:u,role:'postac',group:u==='Inne'?(otherGroups[h.biography.publisher]||'Inne światy'):u+' — indeks A–Z',summary:`${h.name}${h.biography.fullName?' ('+h.biography.fullName+')':''}. Wpis katalogowy z otwartej bazy Superhero API.`,debut:h.biography.firstAppearance,powers:[],variants:[],weaknesses:[],allies:[],enemies:[],sources:[source],quality:'zewnetrzna',image:h.images.md,largeImage:h.images.lg,imageSource:source});
}
// Source aliases and exact Wikipedia targets for people sharing one superhero name.
const targets={
  'peter-parker':['en','Spider-Man'],'miles-morales':['en','Miles Morales'],'gwen-stacy':['en','Spider-Woman (Gwen Stacy)'],
  'gwen-classic':['en','Gwen Stacy'],'captain-america':['en','Steve Rogers (Marvel Comics)'],'sam-wilson':['en','Sam Wilson (comics)'],
  'batman':['en','Batman'],'superman':['en','Superman'],'iron-man':['en','Iron Man'],'wonder-woman':['en','Wonder Woman'],
  'green-lantern-hal':['en','Hal Jordan'],'aunt-may':['en','Aunt May'],'uncle-ben':['en','Uncle Ben'],'venom':['en','Eddie Brock'],
  'flash-barry':['en','Barry Allen'],'flash-wally':['en','Wally West'],'harley-quinn':['en','Harley Quinn'],'joker':['en','Joker (character)'],
  'invincible':['en','Invincible (character)'],'darth-vader':['en','Darth Vader'],'goku':['en','Goku'],'spawn':['en','Spawn (character)'],
  'hellboy':['en','Hellboy'],'homelander':['en','Homelander'],'loki':['en','Loki (Marvel Comics)'],'thor':['en','Thor (Marvel Comics)'],
  'mr-fantastic':['en','Reed Richards'],'jean-grey':['en','Jean Grey'],'shuri':['en','Shuri (character)'],'flash-wally':['en','Wally West'],
  'flash-jay':['en','Jay Garrick'],'green-lantern-john':['en','John Stewart (character)'],'kate-bishop':['en','Kate Bishop (Marvel Comics)'],
  'batgirl':['en','Barbara Gordon'],'robin-damian':['en','Damian Wayne'],'x-dc-blue-beetle-ted-kord':['en','Ted Kord'],
};
for(const c of base){if(targets[c.id])c.wiki={lang:targets[c.id][0],title:targets[c.id][1]};}
const baseNameGroups=new Map();
for(const c of [...base,...all]){
  const identity=c.identityKey||c.real;
  if(!identity||/nieznan|nieustalon|rozne|rozni|inni|unknown/i.test(norm(identity)))continue;
  // The archive often repeats the codename as "real". A shared codename is
  // not proof of a shared identity ('Spinner and Spinner are a counterexample).
  if(c.sourceDataset==='fivethirtyeight'&&!c.identityKey&&norm(identity)===norm(c.name))continue;
  const k=c.universe+'|'+norm(identity);if(!baseNameGroups.has(k))baseNameGroups.set(k,[]);baseNameGroups.get(k).push(c);
}
for(const family of baseNameGroups.values())if(family.length>1){
  const aliases=[...new Set(family.map(c=>c.name))].slice(0,30);
  for(const c of family){c.counterparts=family.filter(x=>x.id!==c.id).slice(0,25).map(x=>x.id);c.aliases=[...new Set([...(c.aliases||[]),...aliases])];}
}
// Link source facts only by the original, stable MediaWiki page ID. A common
// alias is not enough to identify a particular person or continuity.
const factPath=path.join(root,'source-data/source-facts-manifest.json');
const factIndex=fs.existsSync(factPath)?JSON.parse(fs.readFileSync(factPath,'utf8')):{};
for(const c of [...base,...all]){
  const factId=c.sourceId?'index-'+c.sourceId:c.id;
  const sourceFact=factIndex[factId];
  if(!sourceFact)continue;
  c.sourceFactId=factId;c.sourceFactShard=sourceFact.shard;
  if(!(c.powers||[]).length&&sourceFact.powers?.length){c.powers=sourceFact.powers;c.sourcePowers=true;}
  if(!c.image&&!c.noAutoImage&&sourceFact.image){
    c.image=sourceFact.image;
    c.imageSource={title:'Ilustracja przypisana w źródle tej wersji',url:sourceFact.url};
  }
}
fs.mkdirSync(path.join(root,'public/data'),{recursive:true});
const compact=all.map(c=>c.sourceDataset==='fivethirtyeight'?{id:c.id,name:c.name,real:c.real,universe:c.universe,continuity:c.continuity,sourceName:c.sourceName,debut:c.debut,sourceURL:c.sources[0].url,alignment:c.archive.alignment,counterparts:c.counterparts,aliases:c.aliases,image:c.image,imageSource:c.imageSource,powers:c.powers,sourcePowers:c.sourcePowers,sourceFactId:c.sourceFactId,sourceFactShard:c.sourceFactShard}:c);
fs.writeFileSync(path.join(root,'public/data/index.json'),JSON.stringify({snapshot:'2014-10-06',characters:compact}));
fs.writeFileSync(path.join(root,'public/data/base.json'),JSON.stringify(base));
fs.writeFileSync(path.join(pub,'enrichment.js'),'window.MULTIWERSUM={characters:'+JSON.stringify(base)+'};\n');
const report={base:base.length,index:all.length,total:base.length+all.length,merged,excluded,illustrations:[...base,...all].filter(c=>c.image).length,biographies:base.filter(c=>c.bio&&c.origin).length,versions:base.reduce((n,c)=>n+(c.variants?.length||0),0),reviewDate:'2026-11-14',updatedProfiles:base.filter(c=>c.reviewedAt==='2026-11-14').length};
fs.writeFileSync(path.join(root,'public/data/report.json'),JSON.stringify(report));
console.log(report);
