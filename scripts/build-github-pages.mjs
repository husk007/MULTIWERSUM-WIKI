#!/usr/bin/env node
// Eksport statyczny public/ → docs/ dla GitHub Pages (main, katalog /docs). Bez zależności npm.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

const root=path.resolve(import.meta.dirname,'..');
const src=(...p)=>path.join(root,'public',...p),out=(...p)=>path.join(root,'docs',...p);
const assets=['app.js','enrichment.js','favicon.svg','husk-logo.svg','patches.js','static-api.js','style.css','taxonomy.js'];
const data=['enriched-profiles','enrichment-index.json','index.json','owner-edits.json','source-facts'];

fs.mkdirSync(out(),{recursive:true});
// Usuwamy tylko wygenerowany katalog danych; dokumentacja *.md w docs/ zostaje.
fs.rmSync(out('data'),{recursive:true,force:true});
for(const name of assets)fs.copyFileSync(src('wiki',name),out(name));
for(const name of data)fs.cpSync(src('data',name),out('data',name),{recursive:true});

let html=fs.readFileSync(src('wiki/index.html'),'utf8');
function replace(from,to){
 if(html.split(from).length!==2)throw Error('Oczekiwano dokładnie jednego fragmentu w index.html: '+from);
 html=html.replace(from,()=>to);
}
replace('<script src="app.js"></script>','<script src="static-api.js"></script>\n<script src="app.js"></script>');
replace('Edytowane profile zapisują się na stronie i są dostępne na innych urządzeniach.','Edytowane profile zapisują się w tej przeglądarce i pobierają jako plik poprawki JSON; po jego zatwierdzeniu w repozytorium zmiana jest widoczna dla wszystkich.');
// Skrót treści w adresie wymusza pobranie nowej wersji po publikacji.
for(const name of assets){
 const hash=createHash('sha256').update(fs.readFileSync(out(name))).digest('hex').slice(0,10);
 replace(`="${name}"`,`="${name}?v=${hash}"`);
}
fs.writeFileSync(out('index.html'),html);
fs.writeFileSync(out('.nojekyll'),'');
console.log('Zapisano eksport GitHub Pages w docs/.');
