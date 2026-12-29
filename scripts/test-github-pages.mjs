#!/usr/bin/env node
// Sprawdza, że docs/ jest kompletne, aktualne i działa pod podkatalogiem /MULTIWERSUM-WIKI/.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=path.resolve(import.meta.dirname,'..'),docs=(...p)=>path.join(root,'docs',...p);
const json=p=>JSON.parse(fs.readFileSync(docs('data',p),'utf8'));
const html=fs.readFileSync(docs('index.html'),'utf8');
assert(fs.existsSync(docs('.nojekyll')),'Brak .nojekyll');
const refs=[...html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)].map(m=>m[1]).filter(u=>!/^https:/.test(u));
assert(refs.length>=7,'Za mało lokalnych zasobów w index.html');
for(const ref of refs){
 assert(!ref.startsWith('/'),'Bezwzględny adres nie zadziała w podkatalogu: '+ref);
 assert(fs.existsSync(docs(ref.split('?')[0])),'Brak pliku: '+ref);
}
assert(html.indexOf('static-api.js')<html.indexOf('"app.js?'),'static-api.js musi być przed app.js');

const same=(a,b)=>assert(fs.readFileSync(a).equals(fs.readFileSync(b)),'Nieaktualny eksport, uruchom build-github-pages: '+path.relative(root,b));
let files=0;
(function walk(dir){
 for(const e of fs.readdirSync(docs('data',dir),{withFileTypes:true})){
  const rel=path.join(dir,e.name);
  if(e.isDirectory())walk(rel);else{same(path.join(root,'public/data',rel),docs('data',rel));files++}
 }
})('');
for(const ref of refs)same(path.join(root,'public/wiki',ref.split('?')[0]),docs(ref.split('?')[0]));

const index=json('index.json').characters,enrichment=json('enrichment-index.json');
for(const c of index)if(c.sourceFactShard)assert(fs.existsSync(docs('data/source-facts',c.sourceFactShard)),'Brak danych źródłowych: '+c.id);
for(const shard of new Set(Object.values(enrichment.profiles).map(p=>p.shard)))assert(fs.existsSync(docs('data/enriched-profiles',shard)),'Brak części: '+shard);
assert(Array.isArray(json('owner-edits.json').entries),'Nieprawidłowy plik poprawek');
console.log(`Eksport GitHub Pages poprawny: ${files} plików danych, ${index.length} wpisów indeksu, ${Object.keys(enrichment.profiles).length} opracowań.`);
