import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const source=path.resolve(import.meta.dirname,'..');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'multiwersum-queue-test-'));
try{
 for(const item of ['scripts/enrichment-queue.mjs','scripts/validate-enrichment.mjs','public/data/base.json','public/data/index.json','public/data/enrichment-index.json','public/data/enriched-profiles','public/data/source-facts','public/wiki/patches.js','source-data/enrichment-progress.json']){
  const from=path.join(source,item),to=path.join(root,item);fs.mkdirSync(path.dirname(to),{recursive:true});fs.cpSync(from,to,{recursive:true});
 }
 const run=(...args)=>spawnSync(process.execPath,[path.join(root,'scripts/enrichment-queue.mjs'),...args],{encoding:'utf8'});
 const before=run('next');assert.equal(before.status,0,before.stderr);const batch=JSON.parse(before.stdout);assert(batch.candidates.length);
 const id=batch.candidates[0].id,fixture={profiles:[{id,status:'completed',summary:'Przykładowy opis testowy postaci w fikcyjnym źródle.',bio:'Zdanie próbne dla testu mechanizmu. '.repeat(12),origin:'Test',sources:[{title:'Źródło testowe',url:'https://example.com/source'}],image:{url:'https://example.com/image.jpg',source:{title:'Ilustracja testowa',url:'https://example.com/image-source'}}}]};
 const input=path.join(root,'input.json');fs.writeFileSync(input,JSON.stringify(fixture));
 const applied=run('apply',input);assert.equal(applied.status,0,applied.stderr);
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'public/data/enrichment-index.json')));assert.equal(manifest.profiles[id].image.url,'https://example.com/image.jpg');
 const state=fs.readFileSync(path.join(root,'source-data/enrichment-progress.json'),'utf8');
 assert.notEqual(run('apply',input).status,0,'Powtórne zastosowanie tej samej partii musi zostać odrzucone.');
 assert.equal(fs.readFileSync(path.join(root,'source-data/enrichment-progress.json'),'utf8'),state,'Odrzucone powtórzenie nie może zmieniać stanu.');
 const next=JSON.parse(run('next').stdout);assert(!next.candidates.some(c=>c.id===id),'Następna partia nie może wracać do uzupełnionej karty.');
 const check=spawnSync(process.execPath,[path.join(root,'scripts/validate-enrichment.mjs')],{encoding:'utf8'});assert.equal(check.status,0,check.stderr);
 console.log('Test kolejki: zapis, źródło ilustracji, wznowienie i ochrona przed duplikatem działają.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
