#!/usr/bin/env node
// Nakłada plik poprawki pobrany z edytora na public/data/owner-edits.json.
// Użycie: node scripts/apply-owner-edit.mjs /ścieżka/poprawka.json [--force]
import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const fail=message=>{console.error('BŁĄD: '+message);process.exit(1)};
const args=process.argv.slice(2),force=args.includes('--force'),input=args.find(a=>!a.startsWith('--'));
if(!input)fail('Podaj plik JSON pobrany z edytora.');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
let raw,edit;
try{raw=fs.readFileSync(input,'utf8');edit=JSON.parse(raw)}catch(e){fail('Nie można odczytać poprawki: '+e.message)}
const {record,kind,savedAt}=edit||{};
if(edit?.format!=='multiwersum-owner-edit'||edit.version!==1)fail('To nie jest plik poprawki MULTIWERSUM.');
if(raw.length>400000)fail('Poprawka jest zbyt duża.');
if(!['custom','override'].includes(kind))fail('Nieznany rodzaj poprawki.');
if(typeof record?.id!=='string'||!record.id||record.id.length>200)fail('Nieprawidłowy identyfikator.');
if(typeof record.name!=='string'||!record.name.trim()||record.name.length>200)fail('Nieprawidłowa nazwa postaci.');
for(const key of ['powers','variants'])if(record[key]!==undefined&&!Array.isArray(record[key]))fail(`Pole ${key} musi być listą.`);
if(Number.isNaN(Date.parse(savedAt))||new Date(savedAt).toISOString()!==savedAt)fail('Nieprawidłowa data zapisu.');
const known=[...read('public/data/base.json'),...read('public/data/index.json').characters].some(c=>c.id===record.id);
if(kind==='override'&&!known)fail('Brak takiej postaci w katalogu: '+record.id);
if(kind==='custom'&&known)fail('Nowa postać ma identyfikator istniejącej: '+record.id);

const target='public/data/owner-edits.json',store=read(target),current=store.entries.find(row=>row.id===record.id);
if(current?.updated_at===savedAt)fail('Ta poprawka jest już zastosowana.');
if(current&&!force&&current.revision!==edit.baseRevision&&!(edit.supersedes||[]).includes(current.updated_at))
 fail('W repozytorium jest inna wersja tego wpisu, której poprawka nie uwzględnia. Porównaj treść i użyj --force, aby ją zastąpić.');
const revision=(current?.revision||0)+1;
store.entries=[...store.entries.filter(row=>row.id!==record.id),{id:record.id,kind,data:record,revision,updated_at:savedAt}];
store.history.push({entry_id:record.id,data:record,revision,saved_at:savedAt});
const dest=path.join(root,target);
fs.writeFileSync(dest+'.tmp',JSON.stringify(store,null,2)+'\n');fs.renameSync(dest+'.tmp',dest);
console.log(`Zapisano „${record.name}” (${record.id}), wersja ${revision}. Uruchom teraz build-github-pages i test-github-pages.`);
