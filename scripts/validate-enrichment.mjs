import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const base=read('public/data/base.json'),index=read('public/data/index.json').characters;
const all=[...base,...index],ids=new Set(all.map(c=>c.id));
const progress=read('source-data/enrichment-progress.json'),manifest=read('public/data/enrichment-index.json');
const completed=progress.completed||{},unresolved=progress.unresolved||{},profiles=manifest.profiles||{};
assert.deepEqual(Object.keys(completed).sort(),Object.keys(profiles).sort(),'Niezgodny rejestr i indeks opracowań');
const shadow=JSON.parse(JSON.stringify(base)),context={window:{MULTIWERSUM:{characters:shadow}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'public/wiki/patches.js'),'utf8'),context);
const curated=new Set(all.filter(c=>(c.bio&&c.origin)||c.variants?.some(v=>v.origin&&v.turning&&v.works)).map(c=>c.id));
for(const [id,v] of Object.entries(context.window.MULTIWERSUM_PATCHES||{}))if(v.bio)curated.add(id);
for(const [id,meta] of Object.entries(profiles)){
 assert(ids.has(id),'Nieznana postać: '+id);assert(!unresolved[id],'Równocześnie uzupełniona i bez źródła: '+id);
 assert(!curated.has(id),'Opracowanie koliduje z redakcyjną kartą: '+id);
 assert(/^\d{4}\.json$/.test(meta.shard),'Nieprawidłowa część: '+id);
 const rows=read('public/data/enriched-profiles/'+meta.shard),hits=rows.filter(c=>c.id===id);
 assert.equal(hits.length,1,'Brak profilu lub duplikat: '+id);const c=hits[0];
 assert(c.bio?.trim().length>=350,'Zbyt krótka biografia: '+id);assert(c.sources?.length,'Brak źródła: '+id);
 for(const s of c.sources)assert(s.title&&/^https:\/\//.test(s.url),'Nieprawidłowe źródło: '+id);
 if(c.image){assert(/^https:\/\//.test(c.image.url)&&c.image.source?.title&&/^https:\/\//.test(c.image.source?.url),'Nieprawidłowe źródło ilustracji: '+id);assert.deepEqual(meta.image,c.image,'Niezgodna ilustracja: '+id);}
 assert.equal(completed[id].shard,meta.shard,'Niezgodna część: '+id);
}
for(const [id,v] of Object.entries(unresolved)){assert(ids.has(id),'Nieznana karta bez źródła: '+id);assert(v.reason&&v.lastAttempt&&v.attempts>0,'Niepełny powód: '+id)}
assert.equal(manifest.stats.total,all.length);assert.equal(manifest.stats.completed,Object.keys(completed).length);
assert.equal(manifest.stats.editorial,curated.size);assert.equal(manifest.stats.needsSources,Object.keys(unresolved).length);
assert.equal(manifest.stats.unreviewed,all.filter(c=>!curated.has(c.id)&&!completed[c.id]&&!unresolved[c.id]).length);
console.log(`Sprawdzono ${Object.keys(completed).length} opracowań, ${Object.keys(unresolved).length} kart do uzupełnienia źródeł i zgodność trwałego postępu.`);
