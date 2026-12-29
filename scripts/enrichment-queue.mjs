#!/usr/bin/env node
// Durable, idempotent queue for source-based character biographies.
// The agent researches and writes the biographies; this program never invents text.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const p=(...parts)=>path.join(root,...parts);
const read=(name,fallback)=>fs.existsSync(p(name))?JSON.parse(fs.readFileSync(p(name),'utf8')):fallback;
const save=(name,value)=>{const dest=p(name);fs.mkdirSync(path.dirname(dest),{recursive:true});const tmp=dest+'.tmp';fs.writeFileSync(tmp,JSON.stringify(value,null,2)+'\n');fs.renameSync(tmp,dest)};
const base=read('public/data/base.json',[]),index=read('public/data/index.json',{characters:[]}).characters;
const all=[...base,...index];
const ids=new Map(all.map(c=>[c.id,c]));
const shadow=JSON.parse(JSON.stringify(base));const sandbox={window:{MULTIWERSUM:{characters:shadow}}};
vm.runInNewContext(fs.readFileSync(p('public/wiki/patches.js'),'utf8'),sandbox);
const curated=new Set(all.filter(c=>(c.bio&&c.origin)||c.variants?.some(v=>v.origin&&v.turning&&v.works)).map(c=>c.id));
for(const [id,patch] of Object.entries(sandbox.window.MULTIWERSUM_PATCHES||{}))if(patch.bio)curated.add(id);
const progressFile='source-data/enrichment-progress.json';
const manifestFile='public/data/enrichment-index.json';
const progress=read(progressFile,{version:1,completed:{},unresolved:{},runs:[]});
const manifest=read(manifestFile,{version:1,updatedAt:null,profiles:{},stats:{}});
const completed=progress.completed||{},unresolved=progress.unresolved||{};
const targetLimit=30,retryMs=14*86400000;
function eligible(c,at=Date.now()){
 if(curated.has(c.id)||completed[c.id])return false;
 const previous=unresolved[c.id];
 return !previous||at-Date.parse(previous.lastAttempt||0)>=retryMs;
}
function candidates(){
 const groups={Marvel:[],DC:[],Inne:[]};
 for(const c of all){if(eligible(c))groups[c.universe in groups?c.universe:'Inne'].push(c)}
 for(const group of Object.values(groups))group.sort((a,b)=>(Boolean(unresolved[a.id])-Boolean(unresolved[b.id]))||a.name.localeCompare(b.name,'pl')||a.id.localeCompare(b.id));
 // Rotate worlds so that lesser universes are not postponed until the end.
 const out=[];const pattern=['Marvel','DC','Inne','Marvel','DC','Inne','Marvel','DC','Marvel','DC'];
 while(out.length<targetLimit && Object.values(groups).some(g=>g.length)){for(const kind of pattern)if(out.length<targetLimit&&groups[kind].length)out.push(groups[kind].shift());}
 for(const kind of ['Marvel','DC','Inne'])while(out.length<targetLimit&&groups[kind].length)out.push(groups[kind].shift());
 return out;
}
function sourceFacts(c){
 if(!c.sourceFactShard)return null;
 const values=read('public/data/source-facts/'+c.sourceFactShard,[]);
 return values.find(x=>x.id===c.sourceFactId)||null;
}
function remainingStats(){
 const total=all.length,existing=curated.size,done=Object.keys(completed).filter(id=>ids.has(id)).length;
 return {total,editorial:existing,completed:done,needsSources:Object.keys(unresolved).filter(id=>ids.has(id)).length,unreviewed:all.filter(c=>!curated.has(c.id)&&!completed[c.id]&&!unresolved[c.id]).length};
}
function fail(msg){console.error('BŁĄD: '+msg);process.exit(1)}
const cmd=process.argv[2]||'next';
if(cmd==='next'){
 console.log(JSON.stringify({minimumCompletedPerRun:10,candidateWindow:targetLimit,stats:remainingStats(),candidates:candidates().map(c=>({id:c.id,name:c.name,real:c.real,universe:c.universe,continuity:c.continuity||'',summary:c.summary||'',sources:c.sources||[],sourceFacts:sourceFacts(c),earlierAttempt:unresolved[c.id]||null}))},null,2));
}else if(cmd==='status'){
 console.log(JSON.stringify({stats:remainingStats(),lastRun:progress.runs.at(-1)||null},null,2));
}else if(cmd==='apply'){
 const inputFile=process.argv[3];if(!inputFile)fail('Podaj plik JSON z wynikami partii.');
 const batch=JSON.parse(fs.readFileSync(inputFile,'utf8'));const rows=batch.profiles;
 if(!Array.isArray(rows)||!rows.length||rows.length>targetLimit)fail('Grupa kolejki musi zawierać od 1 do 30 rekordów.');
 const next=new Set(candidates().map(c=>c.id)),unique=new Set(),shardEdits=new Map();
 const now=new Date().toISOString(),accepted=[],blocked=[];
 for(const row of rows){
  if(!row||!next.has(row.id)||unique.has(row.id))fail('Rekord nie należy do aktualnej partii lub powtarza się: '+row?.id);
  unique.add(row.id);
  if(row.status==='needs_sources'){
   if(typeof row.reason!=='string'||row.reason.trim().length<20||row.reason.length>1500)fail('Podaj konkretny powód braku źródeł dla '+row.id);
   const old=unresolved[row.id];unresolved[row.id]={reason:row.reason.trim(),lastAttempt:now,attempts:(old?.attempts||0)+1};blocked.push(row.id);continue;
  }
  if(row.status!=='completed')fail('Nieznany status: '+row.id);
  if(typeof row.summary!=='string'||row.summary.trim().length<30||row.summary.length>1800)fail('Nieprawidłowy opis skrótowy: '+row.id);
  if(typeof row.bio!=='string'||row.bio.trim().length<350||row.bio.length>20000)fail('Nieprawidłowa biografia; przy skąpym źródle użyj needs_sources: '+row.id);
  if(!Array.isArray(row.sources)||!row.sources.length||row.sources.length>12||row.sources.some(s=>!s?.title||!/^https:\/\//.test(s.url||'')))fail('Brak prawidłowego źródła: '+row.id);
  if(row.powers&&!Array.isArray(row.powers)||row.events&&!Array.isArray(row.events)||row.variants&&!Array.isArray(row.variants))fail('Moce, wydarzenia i warianty muszą być listami: '+row.id);
  if((row.powers||[]).some(v=>typeof v!=='string'||v.length>160)||(row.events||[]).some(v=>typeof v!=='string'||v.length>2000))fail('Nieprawidłowe moce lub wydarzenia: '+row.id);
  if((row.variants||[]).some(v=>!v.name||!v.medium||!v.works))fail('Wariant wymaga nazwy, medium i źródła: '+row.id);
  if(row.image&&(!/^https:\/\//.test(row.image.url||'')||!row.image.source?.title||!/^https:\/\//.test(row.image.source?.url||'')))fail('Ilustracja wymaga adresu HTTPS i wskazanego źródła: '+row.id);
  const counter=Object.keys(completed).length;const shard=String(Math.floor(counter/100)).padStart(4,'0')+'.json';
  const file='public/data/enriched-profiles/'+shard;const list=shardEdits.get(file)||read(file,[]);
  if(list.some(x=>x.id===row.id))fail('Duplikat profilu: '+row.id);
  const output={id:row.id,summary:row.summary.trim(),bio:row.bio.trim(),origin:String(row.origin||'').trim(),powers:row.powers||[],events:row.events||[],variants:row.variants||[],sources:row.sources.map(s=>({title:s.title,url:s.url})),updatedAt:now};
  if(row.image)output.image={url:row.image.url,source:{title:row.image.source.title,url:row.image.source.url}};
  list.push(output);shardEdits.set(file,list);completed[row.id]={shard,updatedAt:now,sourceCount:row.sources.length};delete unresolved[row.id];
  manifest.profiles[row.id]={shard,summary:output.summary,variants:output.variants.map(v=>({name:v.name,medium:v.medium,world:v.world||'',year:v.year||'',turning:String(v.turning||'').slice(0,180),works:v.works})),...(output.image?{image:output.image}:{})};accepted.push(row.id);
 }
 // Files form one source commit. Push only after validation, and deploy this exact commit.
 for(const [file,list] of shardEdits)save(file,list);
 progress.completed=completed;progress.unresolved=unresolved;progress.runs.push({at:now,completed:accepted,needsSources:blocked});
 manifest.updatedAt=now;manifest.stats=remainingStats();
 save(progressFile,progress);save(manifestFile,manifest);
 console.log(JSON.stringify({saved:accepted,needsSources:blocked,stats:manifest.stats},null,2));
}else fail('Dostępne polecenia: next, status, apply.');
