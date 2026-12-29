import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const characters=[...read('public/data/base.json'),...read('public/data/index.json').characters];
const sourceDir=path.join(root,'public/data/source-facts');
const files=fs.readdirSync(sourceDir).filter(f=>/^\d{3}\.json$/.test(f));
const seen=new Set(),shards=new Map();
for(const file of files){
  const rows=JSON.parse(fs.readFileSync(path.join(sourceDir,file),'utf8'));const byId=new Map();
  for(const row of rows){
    if(seen.has(row.id))throw Error(`Powtórzony identyfikator: ${row.id}`);
    if(!/^index-(?:dc|marvel)-\d+$/.test(row.id))throw Error(`Niewłaściwy identyfikator: ${row.id}`);
    const host=new URL(row.url).hostname,expected=row.id.startsWith('index-dc-')?'dc.fandom.com':'marvel.fandom.com';
    if(host!==expected)throw Error(`Niewłaściwe źródło: ${row.id}`);
    if(row.excerpt&&row.excerpt.trim().split(/\s+/).length>20)throw Error(`Za długi cytat: ${row.id}`);
    if(row.image&&/No_Image_Available|Default\.png/i.test(decodeURIComponent(row.image)))throw Error(`Grafika zastępcza: ${row.id}`);
    seen.add(row.id);byId.set(row.id,row);
  }
  shards.set(file,byId);
}
let linked=0;
for(const c of characters){
  if(!c.sourceFactId&&!c.sourceFactShard)continue;
  if(!shards.get(c.sourceFactShard)?.has(c.sourceFactId))throw Error(`Brak danych lub zła część dla ${c.id}`);
  if(c.sourceId&&c.sourceFactId!=='index-'+c.sourceId)throw Error(`Niezgodne ID źródła dla ${c.id}`);
  if(c.id.startsWith('index-')&&c.sourceFactId!==c.id)throw Error(`Niezgodne ID wpisu ${c.id}`);
  linked++;
}
console.log(`Sprawdzono ${linked} powiązań źródłowych, ${seen.size} pakietów informacji i ${files.length} części danych.`);
