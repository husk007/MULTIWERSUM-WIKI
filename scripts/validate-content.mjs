import fs from 'node:fs';
import assert from 'node:assert/strict';
const base=JSON.parse(fs.readFileSync('public/data/base.json','utf8'));
const payload=JSON.parse(fs.readFileSync('public/data/index.json','utf8'));
const all=[...base,...payload.characters], ids=new Set();
for(const c of all){
 assert(c.id&&c.name,'Brak identyfikatora lub nazwy');
 assert(!ids.has(c.id),'Powtórzony identyfikator '+c.id);ids.add(c.id);
 if(c.continuity)assert(!/[()]/.test(c.continuity),'Źle rozdzielony identyfikator Ziemi: '+c.id);
 for(const source of c.sources||[])assert(/^https:\/\//.test(source.url),'Nieprawidłowy odnośnik źródłowy');
}
assert(!all.some(c=>c.name==='GenderTest'));
const byId=new Map(base.map(c=>[c.id,c]));
for(const [id,hero]of Object.entries({'batman':70,'flash-barry':265,'flash-wally':266,'ant-man':31,'kaine-parker':578,'robin-damian':564}))
 assert(byId.get(id)?.imageSource?.url.endsWith('/'+hero+'.json'),'Ilustracja przypisana do innej tożsamości: '+id);
assert(!byId.get('scorpion')?.imageSource?.url.includes('/api/id/'));
assert(byId.get('miles-morales').image!==byId.get('peter-parker').image);
const peter=byId.get('peter-parker');
assert(peter.variants.some(v=>v.world.includes('6160')));
assert(peter.variants.some(v=>v.world.includes('1610')));
assert(peter.variants.find(v=>v.name.includes('Raimiego')).turning.includes('Flint Marko'));
const report=JSON.parse(fs.readFileSync('public/data/report.json','utf8'));
assert.equal(report.total,all.length);
assert.equal(report.versions,base.reduce((n,c)=>n+(c.variants?.length||0),0));
assert.equal(report.biographies,base.filter(c=>c.bio&&c.origin).length);
assert(peter.aliases?.includes('Spider-Man Noir'),'Brak wspólnego pseudonimu dla potwierdzonych wcieleń Petera');
for(const c of all)for(const id of c.counterparts||[])assert(ids.has(id),'Nieistniejący profil powiązany: '+id);
// Regressions found in the November content review: identity and continuity matter.
assert(!byId.get('aunt-may').counterparts?.includes('mayday-parker'),'Ciocia May i Mayday to różne osoby');
assert(!byId.get('mayday-parker').aliases?.includes('Ciocia May'));
for(const [canonical,legacy] of Object.entries({
 'mr-fantastic':'x-marvel-mister-fantastic-reed-richards',
 'jean-grey':'x-marvel-jean-grey-jean-grey',
 'magneto':'x-marvel-magneto-max-eisenhardt',
 'luke-cage':'x-marvel-luke-cage-carl-lucas',
 'galactus':'x-marvel-galactus-galactus',
})){
 assert(!ids.has(legacy),'Duplikat pozostał w katalogu: '+legacy);
 assert(byId.get(canonical).legacyIds.includes(legacy),'Brak starego odnośnika: '+legacy);
}
const legacyIds=new Set();
for(const c of base){
 for(const legacy of c.legacyIds||[]){assert(!ids.has(legacy)&&!legacyIds.has(legacy),'Niejednoznaczny stary link: '+legacy);legacyIds.add(legacy);}
 for(const id of [...c.allies,...c.enemies,...(c.relatedIds||[])])assert(ids.has(id),'Nieistniejąca relacja: '+c.id+' → '+id);
 if(c.noAutoImage)assert(!c.image,'Automatyczna ilustracja innej osoby: '+c.id);
 if(c.reviewedAt)assert(c.sources?.length,'Poprawiony wpis bez źródła: '+c.id);
}
assert(byId.get('mr-fantastic').bio&&byId.get('jean-grey').bio,'Główna karta straciła biografię');
assert.equal(byId.get('morlun')?.name||byId.get('x-marvel-morlan-morlun').name,'Morlun');
assert(!peter.variants.some(v=>v.name.includes('japoński')),'Takuya nie jest Peterem Parkerem');
assert(byId.get('takuya-yamashiro').variants.some(v=>v.works.includes('Toei')));
assert(!byId.get('silver-surfer').variants.some(v=>v.name.includes('Shalla')),'Shalla-Bal nie jest Norrinem');
assert(byId.get('shalla-bal').continuity.includes('828'));
assert(all.some(c=>c.id==='index-marvel-23865'&&c.continuity==='Ziemia-616'),'Komiksowa Shalla-Bal zniknęła przy imporcie filmu');
assert(!byId.get('x-marvel-psylocke-kwannon-betsy-braddock').real.includes('Betsy'));
assert(byId.get('betsy-braddock').real.includes('Betsy'));
assert.equal(base.filter(c=>c.group==='Watchmen').length,8);
assert(base.filter(c=>c.group==='Watchmen').every(c=>c.universe==='DC'&&c.continuity.includes('odrębna')));
assert(byId.get('flash-wally').origin.includes('Wallace'));
assert(!all.some(c=>c.id==='hero-170'&&c.universe==='DC'),'Błędny wydawca Chameleona z zewnętrznej bazy');
assert.equal(byId.get('invisible-woman').variants.filter(v=>v.medium==='Film').length,3);
assert(byId.get('ms-marvel').variants[0].losses.includes('mutantką'));
assert.equal(report.updatedProfiles,base.filter(c=>c.reviewedAt===report.reviewDate).length);
assert.equal(report.biographies,98);
console.log('Przegląd treści: zachowane stare linki, rozdzielone osoby, poprawne relacje i ciągłości.');
console.log('Sprawdzono '+all.length+' wpisów: unikalne ID, źródła, ciągłości, aliasy i właściwe ilustracje.');
