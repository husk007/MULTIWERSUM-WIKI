/* MULTIWERSUM WIKI — interfejs bez zewnętrznych bibliotek, dane lokalne + MediaWiki API */
(() => {
'use strict';
// Eksport GitHub Pages nie ma Workera: adresy są względne, a /api/* obsługuje static-api.js.
const STATIC=window.MULTIWERSUM_STATIC||null;
const DATA=STATIC?'data/':'/data/';
const apiFetch=(url,options)=>STATIC?STATIC.fetch(url,options):fetch(url,options);
const RAW = window.MULTIWERSUM?.characters || [];
const LS = {custom:'mwiki_custom_v1',overrides:'mwiki_overrides_v1',favs:'mwiki_favs_v1',drafts:'mwiki_drafts_v1'};
const safeJSON = (key, fallback) => {try{return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback}catch{return fallback}};
let custom = safeJSON(LS.custom,[]);
let overrides = safeJSON(LS.overrides,{});
let drafts=safeJSON(LS.drafts,{});if(!drafts||typeof drafts!=='object'||Array.isArray(drafts))drafts={};
if(!Array.isArray(custom))custom=[];
if(!overrides || typeof overrides !== 'object' || Array.isArray(overrides))overrides={};
const savedFavorites=safeJSON(LS.favs,[]);
let favorites = new Set(Array.isArray(savedFavorites)?savedFavorites:[]);
const el = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pl').replace(/ł/g,'l');
const slug = v => norm(v).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const short = (s, n=350) => String(s || '').length > n ? String(s).slice(0,n).trimEnd()+'…' : String(s || '');
const roleNames = {bohater:'Bohater',antybohater:'Antybohater',zloczynca:'Złoczyńca',postac:'Postać'};
const rolePlural = {bohater:'Bohaterowie',antybohater:'Antybohaterowie',zloczynca:'Złoczyńcy',postac:'Pozostałe postacie'};
const storageSave=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v));return true}catch{toast('Nie udało się zapisać danych w pamięci przeglądarki.',true);return false}};
const wikiCache = new Map();
const state={search:'',universe:'Wszystkie',family:'Wszystkie',franchise:'Wszystkie',role:'Wszystkie',group:'Wszystkie',letter:'Wszystkie',sort:'default',detailedOnly:false,favoritesOnly:false,pageSize:48,tab:'biografia',medium:'Wszystkie'};
const featured=['peter-parker','batman','iron-man','superman','wonder-woman','miles-morales','invincible','darth-vader','wolverine','harley-quinn','doctor-strange','goku','thor','joker','captain-america','spawn','hellboy','homelander','scarlet-witch','hulk','captain-marvel','loki','gwen-stacy','black-panther','green-lantern-hal'];
let characters=[];let byId=new Map();let currentRoute='katalog';let indexReady=false;
let enrichment={profiles:{},stats:{}};const enrichmentCache=new Map(),enrichmentLoads=new Map();
function rebuild(){
 const combined=[...RAW,...custom];
 const redirects=new Map(RAW.flatMap(c=>(c.legacyIds||[]).map(oldId=>[oldId,c.id])));
 const seen=new Set();characters=[];
 for(const item of combined){
  if(!item || !item.name)continue;
  const originalId=String(item.id || 'custom-'+slug(item.universe+'-'+item.name+'-'+item.real));
  const id=redirects.get(originalId)||originalId;
  if(seen.has(id))continue;
  seen.add(id);
  const oldOverride=(item.legacyIds||[]).map(oldId=>overrides[oldId]).find(Boolean);
  const userOverride=overrides[id]||oldOverride||{};
  const meta=enrichment.profiles[id],generated=enrichmentCache.get(id);
  const data={...item};
  if(meta&&!item.bio){data.summary=meta.summary||data.summary;if(!item.variants?.length&&meta.variants?.length)data.variants=meta.variants;}
  if(meta?.image&&!item.noAutoImage&&(!item.image||item.imageSource?.title==='Ilustracja przypisana w źródle tej wersji')){data.image=meta.image.url;data.imageSource=meta.image.source;}
  if(generated){
   if(!item.bio)data.bio=generated.bio;
   if(!item.origin)data.origin=generated.origin;
   if(generated.powers?.length)data.powers=[...new Set([...(item.powers||[]),...generated.powers])];
   if(!item.events?.length&&generated.events?.length)data.events=generated.events;
   if(!item.variants?.length&&generated.variants?.length)data.variants=generated.variants;
   data.sources=[...(item.sources||[]),...(generated.sources||[]).filter(s=>!(item.sources||[]).some(x=>x.url===s.url))];
  }
  const c={...data,...userOverride,id};
  if(generated&&c.bio&&c.bio!==generated.bio)c._autoSupplement=generated.bio;
  if(generated&&Array.isArray(userOverride.sources))c.sources=[...userOverride.sources,...(generated.sources||[]).filter(s=>!userOverride.sources.some(x=>x.url===s.url))];
  c._autoAvailable=Boolean(meta);c._autoLoaded=enrichmentCache.has(id);c._autoFailed=c._autoLoaded&&!generated;
  c.universe=['Marvel','DC','Inne'].includes(c.universe)?c.universe:'Inne';
  c.role=roleNames[c.role]?c.role:'postac';
  Object.assign(c,window.MULTIWERSUM_TAXONOMY.classify(c));
  c.powers=Array.isArray(c.powers)?c.powers:[];c.variants=Array.isArray(c.variants)?c.variants:[];
  c.allies=Array.isArray(c.allies)?c.allies:[];c.enemies=Array.isArray(c.enemies)?c.enemies:[];
  c.weaknesses=Array.isArray(c.weaknesses)?c.weaknesses:[];
  const userBio=Boolean(userOverride.bio||userOverride.origin);
  const autoUsed=Boolean(meta&&!c._autoFailed&&!item.bio&&!userBio);
  c.quality=autoUsed?'automatyczna':c.variants.some(v=>v.origin&&v.turning&&v.works) || c.bio&&c.origin?'opracowana':c.quality==='zewnetrzna'?'zewnetrzna':'katalog';
  c._search=norm([c.name,c.real,c.sourceName,...(c.aliases||[]),c.continuity,c.universe,c.franchise,c.family,c.group,c.summary,c.origin,c.debut,...c.powers,...c.variants.flatMap(v=>[v.name,v.world,v.medium,v.works])].join(' '));
  characters.push(c);
 }
 byId=new Map(characters.map(c=>[c.id,c]));
 // Old links, favorites and imports keep working after confirmed duplicate merges.
 for(const c of characters)for(const oldId of c.legacyIds||[]){
  if(!byId.has(oldId))byId.set(oldId,c);
  if(favorites.delete(oldId))favorites.add(c.id);
 }
 updateStats();updateGroupOptions();
}
function updateStats(){
 const variants=characters.reduce((n,c)=>n+c.variants.length,0);
 const detailed=characters.filter(c=>['opracowana','automatyczna'].includes(c.quality)).length;
 el('statCharacters').textContent=characters.length.toLocaleString('pl-PL');
 el('statVariants').textContent=variants.toLocaleString('pl-PL');
 el('statWorlds').textContent=new Set(characters.map(c=>c.franchise).filter(Boolean)).size;
 el('statDetailed').textContent=detailed.toLocaleString('pl-PL');
 el('navCount').textContent=characters.length;
 renderFranchiseNav();
 el('favoritesCount').textContent=favorites.size;
}
function renderFranchiseNav(){
 const priority=['Marvel','DC','Star Wars','Dragon Ball','Wiedźmin','Harry Potter','Spawn','Mortal Kombat','Naruto','One Piece','Invincible','The Boys','Super Mario'];
 const counts=new Map();for(const c of characters)counts.set(c.franchise,(counts.get(c.franchise)||0)+1);
 el('universeNav').innerHTML=priority.filter(name=>counts.has(name)).map(name=>`<button class="universe-nav-item ${state.franchise===name?'is-selected':''}" data-franchise-choice="${esc(name)}"><i class="univ-dot ${name==='Marvel'?'marvel':name==='DC'?'dc':'other'}"></i><span>${esc(name)}</span><span>${counts.get(name)}</span></button>`).join('')+'<a class="all-worlds-link" href="#swiaty">Wszystkie światy i uniwersa →</a>';
}
function updateGroupOptions(){
 const eligible=characters.filter(c=>(state.family==='Wszystkie'||c.family===state.family)&&(state.universe==='Wszystkie'||c.universe===state.universe));
 const worlds=[...new Set(eligible.map(c=>c.franchise))].sort((a,b)=>a.localeCompare(b,'pl'));
 el('franchiseFilter').innerHTML='<option value="Wszystkie">Wszystkie światy</option>'+worlds.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');
 if(!worlds.includes(state.franchise))state.franchise='Wszystkie';el('franchiseFilter').value=state.franchise;
 const opts=[...new Set(eligible.filter(c=>state.franchise==='Wszystkie'||c.franchise===state.franchise).map(c=>c.group).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pl'));
 el('groupFilter').innerHTML='<option value="Wszystkie">Wszystkie grupy</option>'+opts.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join('');
 if(!opts.includes(state.group))state.group='Wszystkie';el('groupFilter').value=state.group;
 el('familyFilter').innerHTML=['Wszystkie',...new Set(characters.map(c=>c.family))].map(name=>`<button data-family-choice="${esc(name)}" class="${state.family===name?'is-selected':''}" aria-pressed="${state.family===name}">${esc(name==='Wszystkie'?'Wszystkie światy':name)}</button>`).join('');
}
function chooseFranchise(name){Object.assign(state,{franchise:name,family:'Wszystkie',universe:'Wszystkie',group:'Wszystkie',role:'Wszystkie',letter:'Wszystkie',search:'',pageSize:48});updateGroupOptions();renderFranchiseNav();location.hash='#katalog';renderCatalog();closeMobile();}
function chooseFamily(name){Object.assign(state,{family:name,franchise:'Wszystkie',universe:'Wszystkie',group:'Wszystkie',pageSize:48});updateGroupOptions();location.hash='#katalog';renderCatalog();closeMobile();}
const monogram=c=>{const initials=String(c.name).split(/[\s/-]+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('');return (initials||'★').toUpperCase().slice(0,3)};
const qualityText=q=>q==='opracowana'?'★ ROZBUDOWANA':q==='automatyczna'?'OPRACOWANIE AI':q==='zewnetrzna'?'ZE ŹRÓDŁA':'W KATALOGU';
const wikiURL=(lang,title)=>`https://${lang==='en'?'en':'pl'}.wikipedia.org/wiki/${encodeURIComponent(String(title||'').replace(/ /g,'_'))}`;
const safeUrl=url=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
const cardHtml = (c,i) => `<article class="character-card" tabindex="0" role="link" data-open-char="${esc(c.id)}" data-universe="${esc(c.universe)}" aria-label="Otwórz: ${esc(c.name)} ${esc(c.real)}">
 <div class="card-cover"><span class="card-monogram">${esc(monogram(c))}</span>${(c.image||wikiCache.get(c.id)?.thumb)?`<img class="card-portrait" loading="lazy" alt="Ilustracja: ${esc(c.name)}" src="${esc(c.image||wikiCache.get(c.id)?.thumb)}" onload="if(this.currentSrc.includes('static.wikia.nocookie.net')&&this.naturalWidth===300&&this.naturalHeight===171)this.remove()" onerror="this.remove()">`:''}<span class="cover-number">${esc(c.franchise.toUpperCase())} / ${String(i+1).padStart(3,'0')}</span><span class="cover-quality">${qualityText(c.quality)}</span></div>
 <div class="card-info"><div class="card-overline"><i></i>${esc(roleNames[c.role])} · ${esc(c.franchise||c.group||'Inne')}</div><h3 title="${esc(c.name)}">${esc(c.name)}</h3><div class="card-real" title="${esc(c.real||'')}">${esc(c.real||'Tożsamość nieznana')}</div><p class="card-summary">${esc(c.summary||'Hasło katalogowe do rozwinięcia.')}</p><div class="card-bottom"><span>${c.variants.length?'Wersje i adaptacje: '+c.variants.length:'Zobacz profil'}</span><span aria-hidden="true">↗</span></div></div></article>`;
function filtered(){
 let list=characters.filter(c=>{
  if(state.universe!=='Wszystkie'&&state.universe!==c.universe)return false;
  if(state.family!=='Wszystkie'&&state.family!==c.family)return false;
  if(state.franchise!=='Wszystkie'&&state.franchise!==c.franchise)return false;
  if(state.role!=='Wszystkie'&&state.role!==c.role)return false;
  if(state.group!=='Wszystkie'&&state.group!==c.group)return false;
  if(state.detailedOnly&&!['opracowana','automatyczna'].includes(c.quality))return false;
  if(state.favoritesOnly&&!favorites.has(c.id))return false;
  if(state.letter!=='Wszystkie'&&norm(c.name).charAt(0).toUpperCase()!==state.letter)return false;
  const search=norm(state.search.trim());
  if(search&&!c._search.includes(search))return false;
  return true;
 });
 const pl=(a,b)=>a.name.localeCompare(b.name,'pl');
 if(state.sort==='az')list.sort(pl);else if(state.sort==='za')list.sort((a,b)=>-pl(a,b));else if(state.sort==='versions')list.sort((a,b)=>b.variants.length-a.variants.length||pl(a,b));else{
  const ranks=new Map(featured.map((id,i)=>[id,i]));
  list.sort((a,b)=>(ranks.get(a.id)??10000)-(ranks.get(b.id)??10000)||(b.quality==='opracowana')-(a.quality==='opracowana')||pl(a,b));
 }
 return list;
}
function renderCatalog(){
 if(currentRoute!=='katalog')return;
 const list=filtered(),shown=list.slice(0,state.pageSize);
 el('visibleTotal').textContent=list.length.toLocaleString('pl-PL');
 el('catalogStatus').textContent=state.favoritesOnly?'Wyświetlane: ulubione · '+shown.length+' z '+list.length:'Wyświetlane '+shown.length+' z '+list.length+' wpisów i wcieleń. Kolejne znajdziesz też przez wyszukiwarkę źródeł.';
 el('catalogGrid').innerHTML=shown.length?shown.map(cardHtml).join(''):`<div class="empty"><strong>Brak wyników</strong><p>Zmień filtry lub wyszukaj postać w zewnętrznym katalogu.</p><a class="primary-button" href="#odkrywaj" style="margin-top:16px">Otwórz wyszukiwanie ↗</a></div>`;
 el('loadMore').hidden=shown.length>=list.length;
 el('loadMore').textContent=`Pokaż kolejne postacie (${(list.length-shown.length).toLocaleString('pl-PL')}) ↓`;
 el('franchiseFilter').value=state.franchise;document.querySelectorAll('#familyFilter button').forEach(b=>{b.classList.toggle('is-selected',b.dataset.familyChoice===state.family);b.setAttribute('aria-pressed',b.dataset.familyChoice===state.family)});
 el('roleFilter').value=state.role;el('groupFilter').value=state.group;el('sortFilter').value=state.sort;
 el('detailedOnly').checked=state.detailedOnly;el('searchInput').value=state.search;
 el('btnFavorites').style.borderColor=state.favoritesOnly?'#bb92ff':'';
 const letters=['Wszystkie',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
 el('letterFilter').innerHTML=letters.map(x=>`<button data-letter="${x}" class="${state.letter===x?'is-selected':''}" aria-pressed="${state.letter===x}">${x==='Wszystkie'?'#':x}</button>`).join('');
}
function renderWorlds(){
 const worlds=new Map();for(const c of characters){if(!worlds.has(c.franchise))worlds.set(c.franchise,{name:c.franchise,family:c.family,n:0});worlds.get(c.franchise).n++;}
 el('worldOverview').innerHTML=[...worlds.values()].sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name,'pl')).map(w=>`<button class="world-tile ${w.name==='Marvel'?'marvel':w.name==='DC'?'dc':'other'}" data-franchise-choice="${esc(w.name)}"><small>${esc(w.family)}</small><strong>${esc(w.name)}</strong><span>${w.n.toLocaleString('pl-PL')} wpisów →</span></button>`).join('');
 const groups=new Map();for(const c of characters){const key=c.franchise+'|'+c.group;if(!groups.has(key))groups.set(key,{world:c.franchise,group:c.group,n:0});groups.get(key).n++;}
 el('worldGroups').innerHTML=[...groups.values()].sort((a,b)=>a.world.localeCompare(b.world,'pl')||b.n-a.n).map(g=>`<button class="group-tile" data-group-choice="${esc(g.group)}" data-franchise-choice="${esc(g.world)}"><div class="group-top"><small>${esc(g.world)}</small><span class="group-count">${g.n}</span></div><strong>${esc(g.group)}</strong><span class="group-arrow">↗</span></button>`).join('');
}
function renderVersions(){
 const all=characters.flatMap(c=>c.variants.map((v,i)=>({c,v,i}))).filter(o=>state.medium==='Wszystkie'||o.v.medium===state.medium);
 el('versionsNumber').textContent=all.length;
 el('versionsGrid').innerHTML=all.map(({c,v,i})=>`<article class="version-tile" tabindex="0" role="link" data-open-variant="${esc(c.id)}" data-variant-index="${i}"><div class="version-tile-head"><h3>${esc(v.name||c.name)}</h3><span class="medium-tag">${esc(v.medium)}</span></div><div class="version-world">◎ ${esc(v.world||'Nieokreślona ciągłość')}</div><p>${esc(short(v.origin||v.turning,200))}</p><div class="version-owner">${esc(c.universe)} / ${esc(c.name)} →</div></article>`).join('')||`<div class="empty">Brak opracowanych wariantów dla tego medium.</div>`;
}
function profileTab(label, id, active){return `<button data-profile-tab="${id}" class="${active===id?'active':''}" role="tab" aria-selected="${active===id}">${label}</button>`}
function tabContent(c,tab){
 const details=Boolean(c.bio||c.origin);
 if(tab==='biografia'){
  return `${c.quality==='automatyczna'?'<div class="note-line">Opis opracowany automatycznie na podstawie podanych źródeł. Wymaga weryfikacji redakcyjnej; niepotwierdzone szczegóły pozostają niewypełnione.</div>':''}<article class="wiki-panel"><div class="overline">BIOGRAFIA I KONTEKST</div><h2>Kim jest ${esc(c.name)}?</h2>${String(c.bio||c.summary||'Biografia wymaga opracowania.').split(/\n\s*\n/).filter(Boolean).map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}</article>
  ${c._autoSupplement?`<article class="wiki-panel"><div class="overline">UZUPEŁNIENIE AI · DO WERYFIKACJI</div><h2>Informacje ze źródeł</h2>${String(c._autoSupplement).split(/\n\s*\n/).filter(Boolean).map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}</article>`:''}
  <article class="wiki-panel"><div class="overline">GENEZA</div><h2>Skąd się wzięły moce i tożsamość?</h2><p>${esc(c.origin||'Geneza tej postaci nie została jeszcze szczegółowo opisana w lokalnej bazie. Warto uwzględnić osobno wersję komiksową, filmową, serialową i grową — bez przenoszenia wydarzeń pomiędzy nimi.')}</p></article>
  ${c.events?.length?`<article class="wiki-panel"><div class="overline">PRZEŁOMOWE WYDARZENIA</div><h2>Historia w punktach</h2><div class="events">${c.events.map((event,i)=>`<div class="event-row"><span class="event-num">${i+1}</span><span>${esc(event)}</span></div>`).join('')}</div></article>`:''}
  ${!details?`<div class="note-line">To hasło jest częścią szerokiego katalogu. Szczegółowa biografia jest w przygotowaniu — możesz ją samodzielnie uzupełnić przyciskiem „Edytuj profil”.</div>`:''}
  ${c.sourceFactShard?'<section id="sourceFacts" class="wiki-panel" aria-live="polite"><p>Wczytywanie informacji o tej wersji…</p></section>':''}
  <div id="remoteProfile" class="wiki-remote"><div class="remote-head">↗ Uzupełnienie ze źródła encyklopedycznego</div><span class="remote-placeholder">Sprawdzanie dostępności polskojęzycznego wpisu…</span></div>`;
 }
 if(tab==='wersje')return `${c.variants.length?`<div class="note-line">Uwaga: opisy zawierają istotne wydarzenia fabularne, w tym śmierć postaci. Poszczególne ciągłości są od siebie oddzielone.</div><div class="version-story-list">${c.variants.map((v,i)=>`<article class="story-card" id="wariant-${i}"><div class="story-header"><div><h3>${esc(v.name)}</h3><div class="story-sub">◎ ${esc(v.world||'Świat nieoznaczony')} ${v.year?' · '+esc(v.year):''}</div></div><span class="medium-tag">${esc(v.medium)}</span></div><div class="story-details"><div class="story-row"><strong>Geneza</strong><p>${esc(v.origin||'Brak opracowanego opisu genezy.')}</p></div><div class="story-row"><strong>Przemiana</strong><p>${esc(v.turning||'W trakcie opracowania.')}</p></div><div class="story-row"><strong>Straty i losy</strong><p>${esc(v.losses||'W trakcie opracowania.')}</p></div><div class="story-row"><strong>Moce</strong><p>${esc(v.abilities||c.powers.join(', ')||'Brak informacji.')}</p></div></div><div class="story-works">📖 Źródła / dzieła: ${esc(v.works||'Do uzupełnienia')}</div></article>`).join('')}</div>`:`<article class="wiki-panel"><h2>Wersje i adaptacje</h2><p>Ta postać jest w katalogu, ale nie ma jeszcze osobno opisanych wersji komiksowych, filmowych, serialowych lub growych. Dodaj je w edytorze postaci albo sprawdź źródła zewnętrzne.</p></article>`}`;
 if(tab==='moce')return `<article class="wiki-panel"><div class="overline">UMIEJĘTNOŚCI</div><h2>Moce i zdolności</h2>${c.powers.length?`<div class="power-list">${c.powers.map(p=>`<span>✦ ${esc(p)}</span>`).join('')}</div>`:'<p>W bazie nie odnotowano jeszcze konkretnej listy umiejętności. Nie każda postać ma supermoce.</p>'}${c.sourcePowers?'<p class="source-note">Lista pochodzi z archiwalnego źródła dla tej wersji i wymaga weryfikacji.</p>':''}<p>Dokładny zakres mocy może zmieniać się pomiędzy epokami komiksowymi i adaptacjami. Szczegóły wariantów znajdują się w zakładce „Wersje”.</p></article><article class="wiki-panel"><h2>Słabości i ograniczenia</h2>${c.weaknesses.length?`<div class="events">${c.weaknesses.map((w,i)=>`<div class="event-row"><span class="event-num">${i+1}</span><span>${esc(w)}</span></div>`).join('')}</div>`:'<p>Opis słabości jest jeszcze w przygotowaniu. Nie należy zakładać, że ograniczenia z jednego filmu obowiązują także w komiksie.</p>'}</article>`;
 if(tab==='relacje'){
  const rel=(ids,title)=>`<article class="wiki-panel"><h2>${title}</h2>${ids?.length?`<div class="relation-tags">${ids.map(id=>byId.has(id)?`<button data-open-char="${esc(id)}">${esc(byId.get(id).name)} · ${esc(byId.get(id).real)} ↗</button>`:`<span>${esc(id)}</span>`).join('')}</div>`:'<p>Relacje nie zostały jeszcze uzupełnione dla tej postaci.</p>'}</article>`;
  return rel(c.allies,'Sojusznicy i bliscy')+rel(c.enemies,'Wrogowie i rywale');
 }
 if(tab==='zrodla')return `<article class="wiki-panel"><h2>Źródła i pierwsze wystąpienie</h2><p><strong>Debiut:</strong> ${esc(c.debut||'Data pierwszego wystąpienia do ustalenia.')}</p><p>Oddzielne wersje mogą mieć różne debiuty. Informacje warto potwierdzać w źródłowym komiksie, filmie lub serialu.</p></article><div class="sources-list">${(c.sources||[]).filter(x=>safeUrl(x.url)).map(s=>`<a target="_blank" rel="noopener noreferrer" href="${esc(safeUrl(s.url))}">${esc(s.title)} <span>↗</span></a>`).join('')}${c.wiki?.title?`<a href="${esc(wikiURL(c.wiki.lang||'en',c.wiki.title))}" target="_blank" rel="noopener noreferrer">Hasło źródłowe: ${esc(c.wiki.title)} <span>↗</span></a>`:''}<a href="https://www.marvel.com/characters" target="_blank" rel="noopener noreferrer">Oficjalny katalog Marvel <span>↗</span></a><a href="https://www.dc.com/characters" target="_blank" rel="noopener noreferrer">Oficjalny katalog DC <span>↗</span></a></div>`;
 return '';
}
function renderProfile(id,tab='biografia',variantIndex=null){
 const c=byId.get(id);if(!c){if(!indexReady){el('profilePage').innerHTML='<article class="wiki-panel"><p role="status">Wczytywanie profilu z pełnej bazy…</p></article>';return;}location.hash='#katalog';return;}
 state.tab=['biografia','wersje','moce','relacje','zrodla'].includes(tab)?tab:'biografia';
 if(c._autoAvailable&&!c._autoLoaded){
  el('profilePage').dataset.charId=c.id;el('profilePage').innerHTML='<article class="wiki-panel"><p role="status">Wczytywanie opracowania…</p></article>';
  loadEnrichedProfile(c.id).finally(()=>{if(currentRoute==='postac'&&el('profilePage').dataset.charId===c.id){rebuild();renderProfile(c.id,tab,variantIndex);}});return;
 }
 const quality=c.quality==='opracowana'?'full':c.quality==='automatyczna'?'auto':c.quality==='zewnetrzna'?'external':'outline';
 const pic={thumb:c.image||wikiCache.get(c.id)?.thumb,url:c.imageSource?.url||wikiCache.get(c.id)?.url};
 el('profilePage').dataset.charId=c.id;
 el('profilePage').innerHTML=`<button class="profile-back" id="profileBack">← Wróć do katalogu</button><div class="profile-hero" data-universe="${esc(c.universe)}"><div class="profile-portrait" id="portrait"><span>${esc(monogram(c))}</span>${pic?.thumb?`<img src="${esc(pic.thumb)}" alt="Ilustracja ${esc(c.name)}" onload="if(this.currentSrc.includes('static.wikia.nocookie.net')&&this.naturalWidth===300&&this.naturalHeight===171)this.remove()" onerror="this.remove()">`:''}<div class="profile-portrait-meta">${pic?.url?`<a target="_blank" rel="noopener noreferrer" href="${esc(pic.url)}">Źródło ilustracji ↗</a>`:''}</div></div><div class="profile-head"><div class="profile-identity"><span>${esc(c.universe)}</span><span class="sep">/</span><span>${esc(roleNames[c.role])}</span><span class="sep">/</span><span>${esc(c.franchise||c.group||'Inne')}</span></div><h1>${esc(c.name)}</h1><div class="profile-real">${esc(c.real||'Tożsamość nieznana')}${c.continuity?' · '+esc(c.continuity):''}</div><div class="profile-tags"><span class="quality-pill ${quality}">${esc(qualityText(c.quality))}</span>${c.variants.length?`<span>Opisane wersje: ${c.variants.length}</span>`:''}${c.continuity?`<span>${esc(c.continuity)}</span>`:''}${c.debut?`<span>Debiut: ${esc(short(c.debut,65))}</span>`:''}</div><p>${esc(c.summary)}</p><div class="profile-buttons"><button class="primary-button" data-profile-tab="wersje">◈ Wersje i adaptacje</button><button class="secondary-button" data-fav="${esc(c.id)}">${favorites.has(c.id)?'♥ Usuń z ulubionych':'♡ Do ulubionych'}</button><button class="secondary-button" data-editor-id="${esc(c.id)}">✎ Edytuj wpis</button></div></div></div>
 ${c.archive?`<div class="archive-note">Indeks źródłowy z 2014 roku. Dane identyfikacyjne wymagają porównania z aktualnymi publikacjami. ${c.continuity?'Ciągłość: '+esc(c.continuity)+'.':''}</div>`:''}<div class="profile-factbar"><div class="fact"><span>Uniwersum</span><strong>${esc(c.universe)}</strong></div><div class="fact"><span>Tożsamość</span><strong>${esc(short(c.real,48))}</strong></div><div class="fact"><span>Rola</span><strong>${esc(roleNames[c.role])}</strong></div><div class="fact"><span>Wersje w bazie</span><strong>${c.variants.length}</strong></div></div>
 <div class="profile-tabs" role="tablist" aria-label="Sekcje postaci">${profileTab('Biografia','biografia',state.tab)}${profileTab('Wersje i Ziemie'+(c.variants.length?' · '+c.variants.length:''),'wersje',state.tab)}${profileTab('Moce i słabości','moce',state.tab)}${profileTab('Relacje','relacje',state.tab)}${profileTab('Źródła','zrodla',state.tab)}</div>
 <div class="profile-body"><div class="profile-content">${tabContent(c,state.tab)}</div><aside class="profile-side"><div class="side-box"><h3>Profil postaci</h3><ul><li>Uniwersum: ${esc(c.universe)}</li><li>Grupa: ${esc(c.group||'—')}</li><li>Status: ${c.quality==='opracowana'?'rozbudowany':c.quality==='automatyczna'?'opracowanie AI — do weryfikacji':'do rozbudowy'}</li><li>Debiut: ${esc(c.debut||'nieopisany')}</li></ul></div><div class="side-box"><h3>Najważniejsze moce</h3><div class="power-list">${(c.powers.slice(0,9)||[]).map(p=>`<span>${esc(p)}</span>`).join('')||'<span>Nieopisane</span>'}</div></div><div class="side-box"><h3>Przejdź dalej</h3><div class="side-actions"><button class="secondary-button" data-profile-tab="wersje">Wszystkie warianty →</button><button class="secondary-button" data-editor-id="${esc(c.id)}">Uzupełnij ten wpis ✎</button><button class="secondary-button" data-share="${esc(c.id)}">Kopiuj link do profilu ⧉</button></div></div></aside></div>`;
 el('profileBack').onclick=()=>{location.hash='#katalog';};
 if(state.tab==='biografia'){if(c.sourceFactShard)loadSourceFacts(c);loadWikiForProfile(c);}
 if(state.tab==='wersje'&&c.variants.length>1)renderComparison(c);
 if(['wersje','moce'].includes(state.tab))addSourceReader(c,state.tab==='wersje'?'adaptations':'powers');
 if(c.counterparts?.length||c.relatedIds?.length){const matches=[...new Set([...(c.counterparts||[]),...(c.relatedIds||[])])].map(id=>byId.get(id)).filter(Boolean);if(matches.length)document.querySelector('.profile-side').insertAdjacentHTML('afterbegin',`<div class="side-box"><h3>Powiązane postacie i wcielenia</h3>${matches.slice(0,10).map(x=>`<button class="side-item" data-open-char="${esc(x.id)}">${esc(x.name)} · ${esc(x.continuity||x.real)} ↗</button>`).join('')}</div>`);}
 document.querySelector('.side-actions').insertAdjacentHTML('beforeend',`<button class="secondary-button" data-history="${esc(c.id)}">Historia zmian →</button>`);
 if(state.tab==='wersje'&&variantIndex!==null){requestAnimationFrame(()=>el('wariant-'+variantIndex)?.scrollIntoView({block:'center',behavior:'smooth'}));}
}
function toast(message,error=false){const n=document.createElement('div');n.className='toast'+(error?' error':'');n.textContent=message;el('toasts').append(n);setTimeout(()=>{n.style.opacity='0';setTimeout(()=>n.remove(),350)},3700)}
async function getJSON(language,params){
 const endpoint='/api/wiki';
 const query=new URLSearchParams({lang:language,action:'query',format:'json',formatversion:'2',...params});
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),22000);
 try{const response=await apiFetch(`${endpoint}?${query}`,{signal:controller.signal,headers:{Accept:'application/json'}});if(!response.ok)throw Error(`HTTP ${response.status}`);const data=await response.json();if(data.error)throw Error(data.error.info||data.error||'Błąd źródła');return data;}finally{clearTimeout(timer)}
}
async function queryWikipedia(language,phrase,limit=12){const response=await getJSON(language,{list:'search',srsearch:phrase,srlimit:String(limit),srnamespace:'0'});return response.query?.search||[];}
async function getPage(language,title){const data=await getJSON(language,{prop:'extracts|pageimages|info',titles:title,exintro:'1',explaintext:'1',exsectionformat:'plain',pithumbsize:'500',inprop:'url',redirects:'1'});return data.query?.pages?.find(p=>!p.missing)||null;}
function convertWikiPage(page,language){const url=page.fullurl||wikiURL(language,page.title);return {title:page.title,lang:language,extract:short(page.extract||'',1700),thumb:page.thumbnail?.source||'',url};}
function wikiRelevance(c,t){
 const target=norm(c.name).replace(/\([^)]*\)/g,'').trim(),real=norm(c.real).replace(/\([^)]*\)/g,'').trim(),title=norm(t);
 if(title===target||title===real)return 100;
 if(title.startsWith(target+' (')||title.startsWith(real+' ('))return 95;
 if(title.includes(target)&&target.length>4)return 80;
 if(real.length>6&&title.includes(real))return 75;
 const terms=target.split(' ').filter(w=>w.length>3);
 if(terms.length&&terms.every(w=>title.includes(w)))return 65;
 return 0;
}
async function lookupWiki(c){
 if(wikiCache.has(c.id))return wikiCache.get(c.id);
 if(c.wiki?.title&&c.wiki?.lang){
  try{const page=await getPage(c.wiki.lang,c.wiki.title);if(page){const result=convertWikiPage(page,c.wiki.lang);wikiCache.set(c.id,result);return result}}catch{}
  return {missing:true}; // An exact identity must not fall back to a different bearer.
 }
 const probes=[{lang:'pl',query:`${c.name} ${c.universe==='Inne'?c.group:c.universe}`},{lang:'en',query:`${c.name} ${c.universe==='Marvel'?'Marvel Comics':c.universe==='DC'?'DC Comics':c.group}`}];
 for(const {lang,query} of probes){
  try{
   const hits=await queryWikipedia(lang,query,8);
   const ranked=hits.map(hit=>({hit,rank:wikiRelevance(c,hit.title)})).sort((a,b)=>b.rank-a.rank);
   if(!ranked.length||ranked[0].rank<65)continue;
   const page=await getPage(lang,ranked[0].hit.title);
   if(page&&page.extract){const info=convertWikiPage(page,lang);wikiCache.set(c.id,info);return info;}
  }catch{}
 }
 const none={missing:true};wikiCache.set(c.id,none);return none;
}
async function loadWikiForProfile(c){
 const targetId=c.id;
 const container=el('remoteProfile');
 if(!container)return;
 const result=await lookupWiki(c);
 if(el('profilePage').dataset.charId!==targetId || state.tab!=='biografia')return;
 if(result.missing){container.innerHTML='<div class="remote-head">Zewnętrzny opis</div><p>Nie udało się pobrać zweryfikowanego hasła z Wikipedii. Może być wymagany dostęp do internetu albo ręczne wyszukanie nazwy postaci.</p><a href="#odkrywaj">Wyszukaj w źródłach →</a>';return;}
 container.innerHTML=`<div class="remote-head">↗ Informacje dodatkowe — ${result.lang==='pl'?'Wikipedia (polski)':'Wikipedia (angielski)'}</div><p>${esc(short(result.extract,1000))}</p><a href="${esc(result.url)}" target="_blank" rel="noopener noreferrer">Przeczytaj artykuł i sprawdź jego źródła ↗</a><div class="source-note">Fragment encyklopedyczny z Wikipedii • źródło i licencja dostępne pod odnośnikiem. Nie jest to autorska redakcja naszej bazy.</div>`;
 if(result.thumb){const portrait=el('portrait');if(portrait&&!portrait.querySelector('img')){const img=document.createElement('img');img.src=result.thumb;img.alt='Ilustracja lub zdjęcie opisujące '+c.name;img.onerror=()=>img.remove();portrait.appendChild(img);const meta=portrait.querySelector('.profile-portrait-meta');if(meta)meta.innerHTML=`<a href="${esc(result.url)}" rel="noopener noreferrer" target="_blank">Grafika: Wikipedia, sprawdź licencję ↗</a>`;}}
}
function setUniverse(value){state.universe=value;state.group='Wszystkie';state.pageSize=48;state.letter='Wszystkie';updateGroupOptions();location.hash='#katalog';renderCatalog();}
function renderAZ(){
 const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
 el('azCatalogs').innerHTML=['Marvel','DC'].map(u=>`<div class="az-catalog"><h3>${u==='Marvel'?'Marvel Comics':'DC Comics'} — A–Z</h3><p>Źródłowy spis imion i pseudonimów, uzupełniany przez społeczność Wikipedii.</p><div class="az-letter-grid">${['0-9',...letters].map(l=>`<a href="https://en.wikipedia.org/wiki/List_of_${u==='Marvel'?'Marvel':'DC'}_Comics_characters:_${encodeURIComponent(l)}" target="_blank" rel="noopener noreferrer" title="Lista ${u}, litera ${l}">${l}</a>`).join('')}</div><div class="az-actions"><select id="azSelect${u}" aria-label="Litera do importu ${u}">${letters.map(l=>`<option value="${l}">${l}</option>`).join('')}</select><button data-import-letter="${u}">Wczytaj odnośniki z litery ↗</button></div><p id="azStatus${u}" style="margin-top:9px" role="status"></p></div>`).join('');
}
async function importLetter(u){
 const letter=el('azSelect'+u)?.value||'A',status=el('azStatus'+u);
 status.textContent=`Sprawdzanie indeksu ${letter}…`;
 const title=`List of ${u==='Marvel'?'Marvel':'DC'} Comics characters: ${letter}`;
 try{
  const response=await getJSON('en',{action:'parse',page:title,prop:'sections'});
  const sections=response.parse?.sections;
  if(!Array.isArray(sections))throw Error('Brak struktury źródłowego indeksu.');
  const existing=new Set(characters.filter(c=>c.universe===u).map(c=>norm(c.name)));
  let count=0;
  for(const section of sections){
   if(String(section.level)!=='2'&&section.toclevel!==1)continue;
   const name=stripSnippet(section.line||'').trim();
   if(!name||name.length>160||name.length<2||/^(References|External links|See also|Notes|Further reading|Bibliography)$/i.test(name)||existing.has(norm(name)))continue;
   const item={id:`source-${slug(u)}-${slug(name)}`,name,real:'Tożsamość do sprawdzenia',universe:u,group:'Katalog A–Z',role:'postac',summary:`Hasło z aktualnego indeksu Wikipedii: ${name}. Do weryfikacji redakcyjnej.`,powers:[],variants:[],quality:'zewnetrzna',sources:[{title:'Indeks Wikipedii — '+name,url:wikiURL('en',title)+'#'+encodeURIComponent(section.anchor||name.replace(/ /g,'_'))}]};
   if(!custom.some(c=>c.id===item.id)){custom.push(item);count++;existing.add(norm(name));}
  }
  storageSave(LS.custom,custom);rebuild();status.textContent=`Dodano ${count} haseł z nagłówków listy ${u}, litera ${letter}. Zapisano je lokalnie jako wpisy do weryfikacji. Autorzy, daty i pozostałe odnośniki nie są importowane jako postacie.`;toast(`Dodano ${count} haseł z indeksu.`);
 }catch(error){status.textContent='Nie udało się pobrać indeksu: '+error.message;}
}

async function externalSearch(){
 const raw=el('externalQuery').value.trim();
 const uni=el('externalUniverse').value;
 if(raw.length<2){toast('Wpisz co najmniej dwa znaki.',true);return;}
 el('externalStatus').textContent='Przeszukiwanie Wikipedii po polsku i angielsku…';
 el('externalResults').innerHTML='<div class="empty">Trwa wyszukiwanie…</div>';
 el('externalSearchButton').disabled=true;
 const suffix=uni==='Marvel'?'Marvel Comics':uni==='DC'?'DC Comics':'';
 const queries=[{lang:'pl',q:raw+' '+(uni==='Inne'?'':uni)},{lang:'en',q:raw+' '+suffix}];
 let hits=[];let errors=0;
 const responses=await Promise.all(queries.map(async({lang,q})=>{try{return (await queryWikipedia(lang,q,12)).map(x=>({...x,lang}));}catch{errors++;return []}}));
 hits=responses.flat();
 if(!hits.length){el('externalStatus').textContent=errors?'Nie udało się połączyć z Wikipedią. Sprawdź internet.':'Nie znaleziono pasujących artykułów.';el('externalResults').innerHTML='';el('externalSearchButton').disabled=false;return;}
 hits.sort((a,b)=>wikiRelevance({name:raw,real:raw},b.title)-wikiRelevance({name:raw,real:raw},a.title));
 const titles=new Set();hits=hits.filter(h=>{const k=norm(h.title);if(titles.has(k))return false;titles.add(k);return true;}).slice(0,18);
 el('externalStatus').textContent=`Znaleziono ${hits.length} wyników. Sprawdź trafność i wybierz wpisy do katalogu.`;
 el('externalResults').innerHTML=hits.map((h,i)=>`<article class="external-hit"><h3>${esc(h.title)}</h3><small>${h.lang==='pl'?'Wikipedia po polsku':'Wikipedia po angielsku'} · wynik #${i+1}</small><p>${esc(stripSnippet(h.snippet||''))}</p><div class="external-hit-actions"><button data-import-result="${i}">+ Dodaj do katalogu</button><a href="${esc(wikiURL(h.lang,h.title))}" target="_blank" rel="noopener noreferrer">Sprawdź hasło ↗</a></div></article>`).join('');
 window._currentExternalResults={hits,uni};el('externalSearchButton').disabled=false;
}
function stripSnippet(html){return new DOMParser().parseFromString(String(html),'text/html').body.textContent||'';}
function importExternalResult(index){
 const active=window._currentExternalResults;const hit=active?.hits?.[index];if(!hit)return;
 const original=characters.find(c=>norm(c.name)===norm(hit.title)&&c.universe===active.uni);
 if(original){toast('Taka postać jest już w katalogu.');location.hash='#postac/'+encodeURIComponent(original.id);return;}
 const id=`source-${slug(active.uni)}-${slug(hit.title)}`;
 const item={id,name:hit.title,real:'Tożsamość do uzupełnienia',universe:active.uni,role:'postac',group:'Import z Wikipedii',summary:short(stripSnippet(hit.snippet||'Hasło znalezione w Wikipedii.'),260),origin:'',powers:[],variants:[],wiki:{lang:hit.lang,title:hit.title},quality:'zewnetrzna'};
 custom.push(item);storageSave(LS.custom,custom);rebuild();toast('Dodano hasło ze źródła. Uzupełnij jego biografię i warianty.');location.hash='#postac/'+encodeURIComponent(id);
}
function renderDiscover(){renderAZ();}
function setRoute(){
 let hash;try{hash=decodeURIComponent(location.hash.replace(/^#/,''))}catch{hash='katalog'};if(hash==='main'){el('main').focus();return;}const [first,second,third]=hash.split('/');
 const map={'katalog':'catalog','postac':'profile','swiaty':'worlds','wersje':'versions','odkrywaj':'discover','o-projekcie':'about'};
 currentRoute=map[first]?first:'katalog';
 document.querySelectorAll('.view').forEach(v=>v.hidden=true);
 el('view-'+map[currentRoute]).hidden=false;
 document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('is-active',a.dataset.route===currentRoute));
 const crumbs={katalog:'Katalog postaci',swiaty:'Światy i serie',wersje:'Wersje i Ziemie',odkrywaj:'Odkrywaj cały katalog','o-projekcie':'O projekcie'};
 const selected=second?byId.get(second):null;
 el('breadcrumb').innerHTML=`Encyklopedia <span>/</span> ${esc(currentRoute==='postac'?(selected?.name||'Profil postaci'):crumbs[currentRoute])}`;
 if(currentRoute==='katalog')renderCatalog();
 else if(currentRoute==='swiaty')renderWorlds();
 else if(currentRoute==='wersje')renderVersions();
 else if(currentRoute==='odkrywaj')renderDiscover();
 else if(currentRoute==='postac')renderProfile(second,third||'biografia',window._variantFocus ?? null);
 window._variantFocus=null;
 window.scrollTo({top:0,behavior:'instant'});
 closeMobile();
}
function closeMobile(){const side=document.querySelector('.sidebar');side.classList.remove('mobile-open');el('mobileBackdrop').hidden=true;el('mobileMenu').setAttribute('aria-expanded','false');}
function toggleFav(id){if(favorites.has(id))favorites.delete(id);else favorites.add(id);storageSave(LS.favs,[...favorites]);updateStats();if(currentRoute==='postac')renderProfile(id,state.tab);else renderCatalog();}
function openEditor(id=null){
 editorTrigger=document.activeElement;
 const c=id?byId.get(id):null;
 const draftKey=c?.id||'new';const draft=drafts[draftKey];const editingRevision=sharedRevisions.get(c?.id)||0;let stableSaveId=c?.id||draft?.saveId;
 const base={...(c||{name:'',real:'',universe:'Marvel',role:'bohater',group:'',summary:'',origin:'',bio:'',powers:[],debut:'',variants:[]}),...(draft?.values||{})};
 const variants=Array.isArray(base.variants)?base.variants:[];
 el('editorTitle').textContent=c?`Edytuj: ${c.name}`:'Dodaj nową postać';
 el('editorBody').innerHTML=`<form id="editorForm" class="editor-form"><div class="editor-draft-note">${draft?'Przywrócono niezapisany szkic z tego urządzenia.':'Treść jest automatycznie zachowywana jako szkic na tym urządzeniu.'}${draft?'<button type="button" class="text-action" id="discardDraft">Odrzuć szkic</button>':''}</div><div class="form-row"><label>Nazwa postaci / pseudonim *<input name="name" required maxlength="120" value="${esc(base.name)}"></label><label>Imię i nazwisko / tożsamość<input name="real" maxlength="160" value="${esc(base.real)}"></label></div><div class="form-row"><label>Uniwersum<select name="universe"><option ${base.universe==='Marvel'?'selected':''}>Marvel</option><option ${base.universe==='DC'?'selected':''}>DC</option><option ${base.universe==='Inne'?'selected':''}>Inne</option></select></label><label>Rola<select name="role">${Object.keys(roleNames).map(k=>`<option value="${k}" ${base.role===k?'selected':''}>${roleNames[k]}</option>`).join('')}</select></label></div><div class="form-row"><label>Seria / grupa<input name="group" maxlength="100" value="${esc(base.group)}"></label><label>Debiut (np. komiks / rok)<input name="debut" maxlength="160" value="${esc(base.debut)}"></label></div><label>Krótki opis *<textarea name="summary" maxlength="1800" required>${esc(base.summary)}</textarea></label><label>Rozbudowana biografia<textarea name="bio" rows="5" maxlength="20000">${esc(base.bio)}</textarea></label><label>Geneza (komiksy, wersja podstawowa)<textarea name="origin" rows="5" maxlength="20000">${esc(base.origin)}</textarea></label><label>Moce i zdolności — oddzielone przecinkami<input name="powers" value="${esc(base.powers.join(', '))}"></label><div class="editor-help">Wersje są osobnymi wpisami: dla każdej podaj medium, Ziemię, genezę, przełomowe wydarzenie, straty, moce i dzieła źródłowe. Nie mieszaj losów postaci z różnych adaptacji.</div><div id="variantEditors"></div><button type="button" class="editor-add-variant" id="addVariantEditor">＋ Dodaj kolejny wariant / adaptację</button><div id="editorSaveError" class="editor-save-error" role="status" hidden></div><div class="editor-actions"><button type="button" class="secondary-button" data-close="editor">Anuluj</button><button type="submit" class="primary-button">Zapisz wpis ✓</button></div></form>`;
 el('variantEditors').innerHTML=variants.map((v,i)=>variantEditorHTML(v,i)).join('');
 const persistDraft=()=>{const values=editorValues(el('editorForm'),true);drafts[draftKey]={values,saveId:stableSaveId,updatedAt:new Date().toISOString()};storageSave(LS.drafts,drafts);};
 el('discardDraft')?.addEventListener('click',()=>{delete drafts[draftKey];storageSave(LS.drafts,drafts);openEditor(c?.id||null);});
 el('editorForm').addEventListener('input',persistDraft);el('editorForm').addEventListener('change',persistDraft);
 el('addVariantEditor').onclick=()=>{const container=el('variantEditors');const i=container.querySelectorAll('.variant-editor').length;container.insertAdjacentHTML('beforeend',variantEditorHTML({},i));persistDraft();};
 el('editorForm').onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget;const values=editorValues(form);
  if(c?.sourcePowers&&JSON.stringify(c.powers)!==JSON.stringify(values.powers))values.sourcePowers=false;
  if(!values.name||!values.summary)return toast('Nazwa i krótki opis są wymagane.',true);
  stableSaveId=stableSaveId||'user-'+slug(values.universe+'-'+values.name)+'-'+Date.now().toString(36);
  const saveId=stableSaveId;persistDraft();el('editorSaveError').hidden=true;
  const record={...(c||{}),...values,id:saveId};delete record._search;delete record._autoAvailable;delete record._autoLoaded;delete record._autoFailed;delete record._autoSupplement;
  const submit=form.querySelector('[type=submit]');submit.disabled=true;submit.textContent='Zapisywanie…';
  try{await saveShared(record,c&&!custom.some(x=>x.id===c.id)?'override':'custom',editingRevision);}catch(err){submit.disabled=false;submit.textContent='Ponów zapis ✓';const notice=el('editorSaveError');notice.hidden=false;notice.innerHTML='<p>'+esc(err.message)+'</p><p>Treść zachowano jako szkic na tym urządzeniu. Po ponownym otwarciu edytora szkic zostanie przywrócony.</p>'+(err.requiresSignIn?'<a class="secondary-button" target="_top" href="/signin-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.hash)+'">Połącz ponownie z witryną →</a>':'');toast('Zapis nieudany. Szkic został zachowany.',true);return;}
  delete drafts[draftKey];storageSave(LS.drafts,drafts);
  if(c){if(custom.some(x=>x.id===c.id)){custom=custom.map(x=>x.id===c.id?{...x,...values}:x);storageSave(LS.custom,custom);}else{overrides[c.id]={...(overrides[c.id]||{}),...values};storageSave(LS.overrides,overrides);}rebuild();closeEditor();toast(STATIC?'Zapisano w tej przeglądarce i pobrano plik poprawki JSON.':'Wpis zapisany. Zmiany są dostępne na innych urządzeniach.');renderProfile(c.id,'biografia');}
  else{const id=saveId;custom.push({...values,id,quality:'katalog',allies:[],enemies:[],weaknesses:[]});storageSave(LS.custom,custom);rebuild();closeEditor();toast(STATIC?'Dodano postać w tej przeglądarce i pobrano plik JSON.':'Nowa postać została dodana.');location.hash='#postac/'+id;}
 };
 el('editorModal').hidden=false;document.body.style.overflow='hidden';
 setTimeout(()=>el('editorForm')?.querySelector('input[name="name"]')?.focus(),50);
}
function editorValues(form,keepEmpty=false){
 const fd=new FormData(form);const values=Object.fromEntries(['name','real','universe','role','group','debut','summary','bio','origin'].map(k=>[k,String(fd.get(k)||'').trim()]));
 values.powers=String(fd.get('powers')||'').split(',').map(x=>x.trim()).filter(Boolean);
 values.variants=[...form.querySelectorAll('.variant-editor')].map(node=>{const obj={};['name','medium','world','year','origin','turning','losses','abilities','works'].forEach(k=>obj[k]=node.querySelector(`[data-variant-key="${k}"]`)?.value.trim()||'');return obj;}).filter(x=>keepEmpty||x.name);
 return values;
}
function variantEditorHTML(v={},i=0){
 const field=(name,label,kind='input')=>`<label>${label}${kind==='textarea'?`<textarea data-variant-key="${name}" rows="2">${esc(v[name]||'')}</textarea>`:`<input data-variant-key="${name}" value="${esc(v[name]||'')}">`}</label>`;
 return `<div class="variant-editor"><div style="display:flex;align-items:center;justify-content:space-between"><h4>Wariant ${i+1}</h4><button type="button" class="text-action" data-remove-variant="1">Usuń ×</button></div>${field('name','Nazwa wariantu *')}<div class="form-row"><label>Medium<select data-variant-key="medium">${['Komiks','Książka','Film','Serial','Animacja','Gra','Inne'].map(x=>`<option ${v.medium===x?'selected':''}>${x}</option>`).join('')}</select></label>${field('year','Rok / okres')}</div>${field('world','Ziemia / ciągłość')}${field('origin','Geneza i przemiana','textarea')}${field('turning','Najważniejsze wydarzenia','textarea')}${field('losses','Straty i konsekwencje','textarea')}${field('abilities','Moce tej wersji','textarea')}${field('works','Komiksy, filmy i seriale źródłowe','textarea')}</div>`;
}
function closeEditor(){el('editorModal').hidden=true;document.body.style.overflow='';editorTrigger?.focus?.();}
function exportJSON(){const obj={name:'Multiwersum Wiki',formatVersion:1,exportDate:new Date().toISOString(),characters:characters.map(({_search,...c})=>c)};const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='multiwersum-wiki-baza.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Wyeksportowano pełny katalog.');}
async function importJSONFile(file){
 try{
  if(file.size>60*1024*1024)throw Error('Plik jest zbyt duży dla lokalnej bazy przeglądarki (limit 60 MB).');
  const text=await file.text(),obj=JSON.parse(text);
  const items=Array.isArray(obj)?obj:Array.isArray(obj?.characters)?obj.characters:null;
  if(!items)throw Error('Plik powinien zawierać tablicę postaci lub obiekt { "characters": [...] }.');
  const backup=obj?.name==='Multiwersum Wiki' && obj?.formatVersion===1;
  const keys=new Map(characters.map(c=>[`${norm(c.universe)}|${norm(c.name)}|${norm(c.real)}`,c]));
  const fields=['name','real','universe','role','group','debut','summary','bio','origin','powers','variants','weaknesses','allies','enemies','events','sources','wiki','quality'];
  let added=0,updated=0,skipped=0;
  for(const raw of items){
   if(typeof raw?.name!=='string'||!raw.name.trim()){skipped++;continue;}
   const uni=['Marvel','DC','Inne'].includes(raw.universe)?raw.universe:'Inne';
   const key=`${norm(uni)}|${norm(raw.name)}|${norm(raw.real)}`;
   const same=backup&&raw.id&&byId.get(String(raw.id)) || keys.get(key);
   const incoming={...raw,name:raw.name.trim().slice(0,200),real:String(raw.real||'').slice(0,200),universe:uni,role:roleNames[raw.role]?raw.role:'postac',group:String(raw.group||'Własne').slice(0,120),summary:String(raw.summary||'Wpis importowany, do opracowania.').slice(0,2000),powers:Array.isArray(raw.powers)?raw.powers:[],variants:Array.isArray(raw.variants)?raw.variants:[],quality:['opracowana','zewnetrzna','katalog'].includes(raw.quality)?raw.quality:'katalog'};
   if(same){
    if(!backup){skipped++;continue;}
    const hasChanges=fields.some(k=>JSON.stringify(same[k]??null)!==JSON.stringify(incoming[k]??null));
    if(!hasChanges){skipped++;continue;}
    if(custom.some(c=>c.id===same.id)){custom=custom.map(c=>c.id===same.id?{...c,...incoming,id:same.id}:c)}
    else overrides[same.id]={...(overrides[same.id]||{}),...incoming,id:same.id};
    updated++;continue;
   }
   const incomingId=backup && typeof raw.id==='string' && !byId.has(raw.id) && !custom.some(x=>x.id===raw.id) ? raw.id : `import-${slug(uni+'-'+raw.name+'-'+raw.real)}-${added}`;
   const copy={...incoming,id:incomingId,allies:Array.isArray(raw.allies)?raw.allies:[],enemies:Array.isArray(raw.enemies)?raw.enemies:[],weaknesses:Array.isArray(raw.weaknesses)?raw.weaknesses:[]};
   custom.push(copy);keys.set(key,copy);added++;
  }
  storageSave(LS.custom,custom);storageSave(LS.overrides,overrides);rebuild();
  if(currentRoute==='katalog')renderCatalog();
  toast(`Import zakończony: dodano ${added}, zaktualizowano ${updated}, pominięto ${skipped}.`);
 }catch(e){toast('Błąd importu: '+e.message,true)}finally{el('fileImport').value='';}
}
let editorTrigger=null;
function setup(){
 rebuild();
 el('searchInput').addEventListener('input',e=>{state.search=e.target.value;state.pageSize=48;renderCatalog();});
 el('franchiseFilter').onchange=e=>{state.franchise=e.target.value;state.group='Wszystkie';state.pageSize=48;updateGroupOptions();renderFranchiseNav();renderCatalog()};
 el('roleFilter').onchange=e=>{state.role=e.target.value;state.pageSize=48;renderCatalog()};
 el('groupFilter').onchange=e=>{state.group=e.target.value;state.pageSize=48;renderCatalog()};
 el('sortFilter').onchange=e=>{state.sort=e.target.value;renderCatalog()};
 el('detailedOnly').onchange=e=>{state.detailedOnly=e.target.checked;state.pageSize=48;renderCatalog()};
 el('resetFilters').onclick=()=>{Object.assign(state,{search:'',universe:'Wszystkie',family:'Wszystkie',franchise:'Wszystkie',role:'Wszystkie',group:'Wszystkie',sort:'default',detailedOnly:false,favoritesOnly:false,letter:'Wszystkie',pageSize:48});updateGroupOptions();renderFranchiseNav();renderCatalog();};
 el('loadMore').onclick=()=>{state.pageSize+=48;renderCatalog()};
 el('mediumFilter').onchange=e=>{state.medium=e.target.value;renderVersions()};
 el('externalSearchButton').onclick=externalSearch;
 el('externalQuery').addEventListener('keydown',e=>{if(e.key==='Enter')externalSearch()});
 el('importJSON').onclick=()=>el('fileImport').click();
 el('fileImport').onchange=e=>{if(e.target.files[0])importJSONFile(e.target.files[0])};
 el('exportJSON').onclick=exportJSON;
 el('btnAdd').onclick=()=>openEditor();
 el('btnFavorites').onclick=()=>{state.favoritesOnly=!state.favoritesOnly;location.hash='#katalog';renderCatalog();};
 el('mobileMenu').onclick=()=>{const side=document.querySelector('.sidebar');side.classList.toggle('mobile-open');el('mobileBackdrop').hidden=!side.classList.contains('mobile-open');el('mobileMenu').setAttribute('aria-expanded',side.classList.contains('mobile-open')?'true':'false')};
 el('mobileBackdrop').onclick=closeMobile;
 document.addEventListener('click',e=>{
  const target=e.target.closest('[data-open-char],[data-open-variant],[data-profile-tab],[data-fav],[data-share],[data-editor-id],[data-close],[data-letter],[data-group-choice],[data-world],[data-universe],[data-franchise-choice],[data-family-choice],[data-import-result],[data-import-letter],[data-remove-variant]');if(!target)return;
  const d=target.dataset;
  if(d.close==='editor'){closeEditor();return;}
  if(d.removeVariant){target.closest('.variant-editor')?.remove();el('editorForm')?.dispatchEvent(new Event('input',{bubbles:true}));return;}
  if(d.importResult!==undefined){importExternalResult(Number(d.importResult));return;}
  if(d.importLetter){importLetter(d.importLetter);return;}
  if(d.universe && target.classList.contains('universe-nav-item')){setUniverse(d.universe);return;}
  if(d.world){setUniverse(d.world);return;}
  if(d.familyChoice){chooseFamily(d.familyChoice);return;}
  if(d.franchiseChoice&&!d.groupChoice){chooseFranchise(d.franchiseChoice);return;}
  if(d.groupChoice){state.universe='Wszystkie';state.family='Wszystkie';state.franchise=d.franchiseChoice||'Wszystkie';state.group=d.groupChoice;state.role='Wszystkie';state.letter='Wszystkie';state.pageSize=48;updateGroupOptions();location.hash='#katalog';renderCatalog();return;}
  if(d.letter){state.letter=state.letter===d.letter?'Wszystkie':d.letter;state.pageSize=48;renderCatalog();return;}
  if(d.editorId){openEditor(d.editorId);return;}
  if(d.share){const url=location.href.split('#')[0]+'#postac/'+encodeURIComponent(d.share);navigator.clipboard?.writeText(url).then(()=>toast('Skopiowano link do profilu.')).catch(()=>toast('Link: '+url));return;}
  if(d.fav){toggleFav(d.fav);return;}
  if(d.profileTab){const id=el('profilePage').dataset.charId;location.hash='#postac/'+encodeURIComponent(id)+'/'+d.profileTab;if(location.hash.endsWith('/'+d.profileTab)){renderProfile(id,d.profileTab)}return;}
  if(d.openVariant){window._variantFocus=Number(d.variantIndex);location.hash='#postac/'+encodeURIComponent(d.openVariant)+'/wersje';return;}
  if(d.openChar){location.hash='#postac/'+encodeURIComponent(d.openChar);return;}
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!el('editorModal').hidden)closeEditor();closeMobile();}
  if(e.key==='/'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'&&e.target.tagName!=='SELECT'&&el('editorModal').hidden){e.preventDefault();location.hash='#katalog';setTimeout(()=>el('searchInput').focus(),40);}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-open-char],[data-open-variant]')){e.preventDefault();e.target.click();}
 });
 window.addEventListener('hashchange',setRoute);
 setRoute();
}
// Shared catalog, source reader and comparison: extensions to the supplied project.
let sharedReady=false;
const sharedRevisions=new Map();
const articleCache=new Map();
function syncLabel(text,failed=false){const node=el('syncStatus');if(node){node.textContent=text;node.classList.toggle('sync-failed',failed);}}
async function parseApiResponse(response){
 const raw=await response.text();let data;
 try{data=JSON.parse(raw);}catch{const error=Error('Serwer nie potwierdził operacji. Odnów połączenie ze stroną i spróbuj ponownie.');error.status=response.status;error.requiresSignIn=response.redirected||response.status===401||/<(?:!doctype|html)/i.test(raw);throw error;}
 if(!response.ok){const error=Error(typeof data.error==='string'?data.error:'Operacja nie powiodła się.');error.status=response.status;error.requiresSignIn=response.status===401;throw error;}
 if(!data||typeof data!=='object')throw Error('Serwer zwrócił niepełną odpowiedź.');return data;
}
async function apiRequest(url,options={}){const headers=new Headers(options.headers||{});headers.set('Accept','application/json');return parseApiResponse(await apiFetch(url,{...options,headers,credentials:'same-origin'}));}
async function saveShared(record,kind,expectedRevision=sharedRevisions.get(record.id)||0){
 syncLabel('Zapisywanie…');
 try{
  if(!sharedReady){await loadShared();if(!sharedReady){const error=Error('Brak połączenia ze wspólną bazą. Odnów połączenie przed zapisem.');error.requiresSignIn=true;throw error;}}
  let d;try{d=await apiRequest('/api/entries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({record,kind,revision:expectedRevision})});}
  catch(error){if(error.status!==409)throw error;const latest=await apiRequest('/api/entries');const saved=latest.entries?.find(row=>row.id===record.id);if(!saved||JSON.stringify(saved.data)!==JSON.stringify(record))throw error;d=saved;}
  if(!Number.isSafeInteger(d.revision)||d.revision<1)throw Error('Serwer nie potwierdził zapisu.');
  sharedRevisions.set(record.id,d.revision);syncLabel(STATIC?'Zapisano lokalnie':'Zapisano na stronie');return d;
 }catch(err){syncLabel('Zapis nieudany',true);throw err;}
}
async function loadShared(){
 try{
  const d=await apiRequest('/api/entries');if(!Array.isArray(d.entries))throw Error('Baza zwróciła niepełną odpowiedź.');
  for(const row of d.entries||[]){
   sharedRevisions.set(row.id,row.revision);
   if(row.kind==='custom')custom=[...custom.filter(c=>c.id!==row.id),row.data];
   else overrides[row.id]=row.data;
  }
  if(d.entries?.length){storageSave(LS.custom,custom);storageSave(LS.overrides,overrides);rebuild();refreshView();}
  sharedReady=true;syncLabel(STATIC?'Zapis lokalny':'Zapis wspólny aktywny');
  if(currentRoute==='postac'&&d.entries?.some(row=>row.id===el('profilePage').dataset.charId)&&el('editorModal').hidden)renderProfile(el('profilePage').dataset.charId,state.tab);
 }catch{sharedReady=false;syncLabel('Brak połączenia z bazą',true);}
}
function refreshView(){
 if(currentRoute==='katalog')renderCatalog();
 else if(currentRoute==='swiaty')renderWorlds();
 else if(currentRoute==='wersje')renderVersions();
 // Avoid interrupting reading or an in-progress editor when background data arrive.
}
async function loadEnrichedProfile(id){
 if(enrichmentLoads.has(id))return enrichmentLoads.get(id);
 const job=(async()=>{
  try{
   const meta=enrichment.profiles[id];if(!meta||!/^\d{4}\.json$/.test(meta.shard))throw Error('Brak części profilu');
   const response=await fetch(DATA+'enriched-profiles/'+meta.shard);if(!response.ok)throw Error('Brak danych profilu');
   const list=await response.json(),entry=Array.isArray(list)&&list.find(x=>x.id===id);
   if(!entry)throw Error('Brak dopasowania');enrichmentCache.set(id,entry);
  }catch{enrichmentCache.set(id,null);toast('Nie udało się wczytać automatycznego opracowania.',true);}
 })();enrichmentLoads.set(id,job);try{await job}finally{enrichmentLoads.delete(id)}
}
async function loadEnrichmentIndex(){
 try{
  const response=await fetch(DATA+'enrichment-index.json',{cache:'no-cache'});if(!response.ok)throw Error('Brak indeksu');
  const data=await response.json();if(!data.profiles||typeof data.profiles!=='object')throw Error('Niepoprawny indeks');
  enrichment=data;rebuild();refreshView();
  const panel=el('enrichmentProgress');if(panel){const s=data.stats||{};el('enrichmentCompleted').textContent=Number(s.completed||0).toLocaleString('pl-PL');el('enrichmentMissing').textContent=Number(s.needsSources||0).toLocaleString('pl-PL');el('enrichmentRemaining').textContent=Number(s.unreviewed||0).toLocaleString('pl-PL');el('enrichmentUpdated').textContent=data.updatedAt?'Ostatni zapis: '+new Date(data.updatedAt).toLocaleString('pl-PL',{timeZone:'Europe/Warsaw'}):'Oczekiwanie na pierwszą partię';panel.hidden=false;}
  if(currentRoute==='postac'&&el('profilePage').dataset.charId&&el('editorModal').hidden)renderProfile(el('profilePage').dataset.charId,state.tab);
 }catch{/* Katalog działa także bez indeksu opracowań. */}
}
async function loadFullIndex(){
 try{
  const r=await fetch(DATA+'index.json');if(!r.ok)throw Error('Brak indeksu.');const payload=await r.json();
  const entries=Array.isArray(payload)?payload:payload.characters;
  for(const item of entries){
   if(item.sourceURL){
    const isMarvel=item.universe==='Marvel';
    item.group=isMarvel?'Marvel — indeks A–Z':'DC — indeks A–Z';item.role='postac';item.quality='zewnetrzna';
    item.summary=`${item.name}${item.continuity?' — '+item.continuity:''}. Wpis z archiwalnego indeksu ${item.universe}.`;
    item.sources=[{title:'Dokładne hasło źródłowe — '+item.sourceName,url:item.sourceURL}];
    item.archive={...item.archive,date:payload.snapshot,alignment:item.alignment};
   }
   const patch=window.MULTIWERSUM_PATCHES[item.id];if(patch){Object.assign(item,patch,{quality:'opracowana'});}
   RAW.push(item);
  }
  indexReady=true;rebuild();if(currentRoute==='postac'&&!byId.has(el('profilePage').dataset.charId))setRoute();else refreshView();
 }catch{indexReady=true;toast('Rozszerzony indeks jest chwilowo niedostępny. Podstawowy katalog nadal działa.',true);}
}
const sourceFactsCache=new Map();
async function loadSourceFacts(c){
 const panel=el('sourceFacts');if(!panel)return;
 try{
  let rows=sourceFactsCache.get(c.sourceFactShard);
  if(!rows){const response=await fetch(DATA+'source-facts/'+encodeURIComponent(c.sourceFactShard));if(!response.ok)throw Error('Brak danych');rows=await response.json();sourceFactsCache.set(c.sourceFactShard,rows);}
  if(!panel.isConnected||el('profilePage').dataset.charId!==c.id||state.tab!=='biografia')return;
  const item=rows.find(row=>row.id===c.sourceFactId);if(!item)throw Error('Brak dopasowania');
  const lines=[['Tożsamość w źródle',item.real],['Pseudonim',item.alias],['Pochodzenie / gatunek',item.origin],['Powiązania wymienione w źródle',item.affiliation?.join(', ')],['Zdolności wymienione w źródle',item.powers?.join(', ')],['Pierwsze wystąpienie',item.first],['Twórcy',item.creators]].filter(([,value])=>value);
  const source=safeUrl(item.url);const authors=source?source+'?action=history':'';
  panel.innerHTML=`<div class="overline">INFORMACJE O TEJ WERSJI</div><h2>Dane z archiwalnego źródła</h2><p>Automatycznie przypisane do konkretnej strony i ciągłości; nazwy własne zachowują oryginalną pisownię. Informacje wymagają weryfikacji i nie stanowią jeszcze pełnej biografii.</p>${lines.length?`<dl class="source-facts">${lines.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`:'<p>Źródło nie zawiera dostępnych danych opisowych w wybranych polach.</p>'}${item.excerpt?`<div class="source-excerpt"><strong>Krótki fragment historii w języku źródła:</strong><blockquote>„${esc(item.excerpt)}”</blockquote></div>`:''}<div class="source-note">Migawka artykułu: ${esc(item.date||'data nieustalona')} · <a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Artykuł źródłowy ↗</a> · <a href="${esc(authors)}" target="_blank" rel="noopener noreferrer">Autorzy i historia</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>${c.universe==='Marvel'?' · część danych: <a href="https://huggingface.co/datasets/Tomionkkas/edith-marvel-corpus" target="_blank" rel="noopener noreferrer">EDITH, CC BY-SA 4.0</a>':''}</div>`;
 }catch{if(panel.isConnected)panel.innerHTML='<p>Nie udało się wczytać danych źródłowych. Odśwież stronę i spróbuj ponownie.</p>';}
}
async function preferredWiki(c){
 // A separate reality must never silently inherit the main character's biography.
 if(c.sourceOnly)return {missing:true,variantOnly:true};
 if(c.archive&&c.continuity&&!['Ziemia-616','Nowa Ziemia'].includes(c.continuity))return {missing:true,variantOnly:true};
 if(!c.wiki?.title&&characters.some(other=>other.id!==c.id&&other.universe===c.universe&&norm(other.name)===norm(c.name)&&norm(other.real)!==norm(c.real)))return {missing:true,variantOnly:true};
 const info=await lookupWiki(c);
 if(info.missing||info.lang==='pl')return info;
 try{
  const data=await getJSON('en',{prop:'langlinks',titles:info.title,lllang:'pl',lllimit:'10'});
  const title=data.query?.pages?.[0]?.langlinks?.find(x=>x.lang==='pl')?.title;
  if(title){const page=await getPage('pl',title);if(page?.extract){const result=convertWikiPage(page,'pl');wikiCache.set(c.id,result);return result;}}
 }catch{}
 return info;
}
function sourceNotice(c){
 const source=(c.sources||[]).find(s=>safeUrl(s.url));
 return source?`<p>Dla tej konkretnej ciągłości korzystaj z jej osobnego hasła. Nie przenosimy do niej biografii z innej Ziemi.</p><a href="${esc(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">Otwórz źródło tej wersji ↗</a>`:'<p>Nie znaleziono jeszcze dokładnego hasła źródłowego.</p>';
}
async function loadWikiForProfile(c){
 const container=el('remoteProfile');if(!container)return;
 const result=await preferredWiki(c);
 if(el('profilePage').dataset.charId!==c.id||state.tab!=='biografia')return;
 if(result.missing){container.innerHTML=`<div class="remote-head">Źródła i ciągłość</div>${result.variantOnly?sourceNotice(c):'<p>Brak jednoznacznego dopasowania w Wikipedii. Sprawdź dokładne źródła w zakładce „Źródła” albo wyszukaj nazwę w otwartym katalogu.</p><a href="#odkrywaj">Wyszukaj w źródłach →</a>'}`;return;}
 container.innerHTML=`<div class="remote-head">Uzupełnienie encyklopedyczne</div>${result.lang==='pl'?`<p>${esc(short(result.extract,1400))}</p>`:'<p>Dostępny jest opis anglojęzyczny. Możesz wczytać jego tłumaczenie na język polski.</p>'}<button class="secondary-button" id="readFullArticle">${result.lang==='pl'?'Wczytaj szerszą biografię':'Wczytaj opis po polsku'} →</button><div class="source-note"><a href="${esc(result.url)}" target="_blank" rel="noopener noreferrer">Wikipedia — ${esc(result.title)} ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></div><div id="sourceArticle-biography"></div>`;
 el('readFullArticle').onclick=()=>readArticle(c,'biography',result);
 if(result.thumb&&!c.image&&!c.noAutoImage){const portrait=el('portrait');if(portrait&&!portrait.querySelector('img')){const img=document.createElement('img');img.src=result.thumb;img.alt='Ilustracja '+c.name;img.onerror=()=>img.remove();portrait.appendChild(img);}}
 // Short imported cards acquire their available source biography on first opening.
 if(c.quality!=='opracowana'&&result.lang==='pl')readArticle(c,'biography',result);
}
function addSourceReader(c,section){
 const node=document.querySelector('.profile-content');
 node.insertAdjacentHTML('beforeend',`<section class="wiki-remote"><div class="remote-head">${section==='powers'?'Szczegółowy opis zdolności':'Adaptacje w źródłach'}</div><p>Wczytaj odpowiednią część artykułu źródłowego. Tłumaczenia automatyczne są oznaczone.</p><button class="secondary-button" id="readSourceSection">${section==='powers'?'Wczytaj opis mocy':'Sprawdź filmy, seriale, animacje i gry'} →</button><div id="sourceArticle-${section}"></div></section>`);
 el('readSourceSection').onclick=()=>readArticle(c,section);
}
async function readArticle(c,section,known=null){
 const target=el('sourceArticle-'+section);if(!target)return;
 target.innerHTML='<p class="reader-loading">Pobieranie treści źródłowej i przygotowywanie polskiego opisu…</p>';
 try{
  const info=known||await preferredWiki(c);
  if(info.missing){if(el('profilePage').dataset.charId===c.id)target.innerHTML=sourceNotice(c);return;}
  const key=info.lang+'|'+info.title+'|'+section;
  let result=articleCache.get(key);
  if(!result){
   const response=await apiFetch('/api/article?'+new URLSearchParams({lang:info.lang,title:info.title,section}),{signal:AbortSignal.timeout(90000)});
   result=await response.json();if(!response.ok)throw Error(result.error||'Nie udało się wczytać treści.');articleCache.set(key,result);
  }
  if(el('profilePage').dataset.charId!==c.id||!target.isConnected)return;
  if(result.missing){target.innerHTML='<p>W tym artykule nie ma osobnej sekcji na ten temat. Sprawdź wymienione na stronie dzieła i dokładne hasło źródłowe.</p>';return;}
  const text=`<div class="source-reading">${String(result.text).split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
  target.innerHTML=`<div class="reader-meta">${result.translated?'Tłumaczenie automatyczne EN → PL · wymaga kontroli redakcyjnej':result.lang==='pl'?'Tekst źródłowy po polsku':'Oryginał angielski — tłumaczenie jest obecnie niedostępne'}</div>${result.lang==='pl'?text:`<details><summary>Pokaż oryginał w języku angielskim</summary>${text}</details>`}<div class="source-note"><a href="${esc(result.url)}" target="_blank" rel="noopener noreferrer">Artykuł źródłowy</a> · <a href="${esc(result.authorsURL)}" target="_blank" rel="noopener noreferrer">Autorzy i historia</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></div>`;
 }catch(err){if(target.isConnected)target.innerHTML=`<p>Nie udało się teraz wczytać opisu: ${esc(err.message)}</p><button class="secondary-button" id="retryArticle">Spróbuj ponownie</button>`;el('retryArticle')?.addEventListener('click',()=>readArticle(c,section,known));}
}
function renderComparison(c){
 const panel=document.createElement('section');panel.className='wiki-panel comparison-panel';
 panel.innerHTML=`<h2>Porównaj dwie wersje</h2><div class="compare-controls">${['A','B'].map((label,i)=>`<label>Wersja ${label}<select id="compare${label}">${c.variants.map((v,j)=>`<option value="${j}" ${j===i?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label>`).join('')}</div><div class="compare-table-wrap" id="compareTable"></div>`;
 document.querySelector('.profile-content').prepend(panel);
 const render=()=>{
  const a=c.variants[Number(el('compareA').value)],b=c.variants[Number(el('compareB').value)];
  el('compareTable').innerHTML=`<table class="compare-table"><thead><tr><th scope="col">Element</th><th scope="col">${esc(a.name)}</th><th scope="col">${esc(b.name)}</th></tr></thead><tbody>${[['Medium','medium'],['Ciągłość','world'],['Geneza mocy','origin'],['Punkt zwrotny','turning'],['Straty i losy','losses'],['Moce','abilities'],['Dzieła źródłowe','works']].map(([title,key])=>`<tr><th scope="row">${title}</th><td>${esc(a[key]||'Nie opisano')}</td><td>${esc(b[key]||'Nie opisano')}</td></tr>`).join('')}</tbody></table>`;
 };
 el('compareA').onchange=render;el('compareB').onchange=render;render();
}
document.addEventListener('click',async event=>{
 const button=event.target.closest('[data-history]');if(!button)return;
 const id=button.dataset.history;button.disabled=true;
 try{
  const response=await apiFetch('/api/history?'+new URLSearchParams({id}));const result=await response.json();if(!response.ok)throw Error(result.error);
  const old=document.querySelector('.history-panel');old?.remove();
  const panel=document.createElement('section');panel.className='wiki-panel history-panel';panel.innerHTML=`<h2>Historia zmian</h2>${result.revisions.length?result.revisions.map(r=>`<details class="history-entry"><summary>Wersja ${r.revision} · ${esc(new Date(r.saved_at).toLocaleString('pl-PL',{timeZone:'Europe/Warsaw'}))}</summary><h3>${esc(r.data.name)}</h3><p>${esc(r.data.bio||r.data.summary||'')}</p><p>${esc(r.data.origin||'')}</p></details>`).join(''):'<p>Ten wpis nie był jeszcze edytowany na stronie. Treść pochodzi z opublikowanej bazy źródłowej.</p>'}`;
  document.querySelector('.profile-content').prepend(panel);panel.scrollIntoView({behavior:'smooth',block:'center'});
 }catch(err){toast('Historia jest niedostępna: '+err.message,true);}finally{button.disabled=false;}
});
document.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||el('editorModal').hidden)return;
 const nodes=[...el('editorModal').querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled)')].filter(n=>n.offsetParent!==null);
 if(!nodes.length)return;
 if(event.shiftKey&&document.activeElement===nodes[0]){event.preventDefault();nodes.at(-1).focus();}
 else if(!event.shiftKey&&document.activeElement===nodes.at(-1)){event.preventDefault();nodes[0].focus();}
});

setup();
loadEnrichmentIndex();
loadFullIndex();
loadShared();
})();
