/* Source-linked editorial corrections and additional continuity information. */
(()=>{
 const entries=window.MULTIWERSUM.characters;
 const peter=entries.find(c=>c.id==='peter-parker');
 if(peter){
  const raimi=peter.variants.find(v=>v.name.includes('Raimiego'));
  if(raimi){raimi.turning='Peter przepuszcza złodzieja Dennisa Carradine’a. Początkowo uważa go za zabójcę Bena. W Spider-Man 3 dowiaduje się, że śmiertelny strzał przypadkowo oddał Flint Marko, wspólnik Carradine’a.';}
  const oldUltimate=peter.variants.find(v=>v.world.includes('1610'));
  if(oldUltimate)oldUltimate.losses='W historii The Death of Spider-Man zostaje uznany za zmarłego po walce z przeciwnikami. Jego dziedzictwo inspiruje Milesa Moralesa. Nie jest to ten sam Peter co dorosły bohater nowej Ziemi-6160.';
  if(!peter.variants.some(v=>v.world.includes('6160')))peter.variants.push({name:'Ultimate Spider-Man — dorosły Peter',medium:'Komiks',world:'Nowe Ultimate, Ziemia-6160',year:'2024+',origin:'Maker zapobiegł jego pierwotnej przemianie. Dopiero jako dorosły mąż Mary Jane i ojciec Richarda oraz May Peter otrzymuje możliwość przyjęcia pajęczych mocy od Tony’ego Starka.',turning:'Sam wybiera zostanie Spider-Manem, wiedząc, że jego życie zostało wcześniej zmanipulowane.',losses:'Wujek Ben żyje na początku tej serii. Ciocia May zginęła w upozorowanym ataku, za który publicznie obwiniono Starków. To inne wydarzenia niż na Ziemi-1610 i w MCU.',abilities:'Pajęcza siła, refleks, przyleganie do ścian i wyposażenie Spider-Mana; zakres rozwija się w tej serii.',works:'Ultimate Spider-Man (2024) #1–6; Ultimate Universe (2023) #1'});
  peter.sources.push({title:'Nowe Ultimate Spider-Man (2024) — Marvel',url:'https://www.marvel.com/comics/collection/112986/'},{title:'Spider-Man 3 — opis fabuły i zakończenia',url:'https://en.wikipedia.org/wiki/Spider-Man_3'});
 }
 const panther=entries.find(c=>c.id==='black-panther');
 if(panther)Object.assign(panther,{
  bio:'T’Challa jest władcą i obrońcą Wakandy. Black Panther to dziedziczony tytuł, a jego tożsamość łączy obowiązki wobec państwa z ochroną ludzi. Strój i technologia vibranium uzupełniają jego własne zdolności; nie są jedynym źródłem sprawności bohatera.',
  origin:'Spożycie wakandyjskiego zioła w kształcie serca wzmacnia siłę, szybkość i instynkt. Dokładne okoliczności przejęcia tytułu i następstwa rodzinnych tragedii trzeba rozpatrywać osobno w komiksie i MCU.',
  powers:['wzmocniona siła i szybkość','wyostrzone zmysły','trening walki','strój z vibranium','wiedza i taktyka'],
  weaknesses:['odpowiedzialność polityczna','ograniczenia stroju i utrata jego ochrony','możliwość odebrania wzmocnienia w rytuale'],allies:['shuri'],
  variants:[{name:'T’Challa — komiksy',medium:'Komiks',world:'Marvel, Ziemia-616',year:'1966+',origin:'Dziedzic wakandyjskiej tradycji Black Panther; jego zdolności wspiera zioło w kształcie serca.',turning:'Przyjmuje odpowiedzialność obrońcy Wakandy i działa również poza jej granicami.',losses:'Komiksowej historii nie należy utożsamiać z chorobą i śmiercią pokazanymi w Wakanda Forever.',abilities:'Siła, szybkość, zmysły, trening oraz technologia Wakandy.',works:'Fantastic Four #52 (1966); komiksy Black Panther'},
  {name:'T’Challa — MCU',medium:'Film',world:'Marvel Cinematic Universe',year:'2016–2022',origin:'Wzmocnienie ziołem w kształcie serca oraz wakandyjski kostium pomagają mu pełnić rolę Black Panther.',turning:'Śmierć T’Chaki w Civil War prowadzi do kryzysu sukcesji i konfrontacji z zemstą.',losses:'W Wakanda Forever T’Challa umiera na chorobę. Film opowiada następnie o żałobie jego bliskich i kontynuacji dziedzictwa.',abilities:'Wzmocnione zdolności fizyczne i strój z vibranium.',works:'Captain America: Civil War; Black Panther; Black Panther: Wakanda Forever'}],
  sources:[...(panther.sources||[]),{title:'Black Panther — oficjalny pakiet Disney / Marvel, rola zioła',url:'https://impact.disney.com/app/uploads/2022/01/Black-Panther-Activity-Packet-Final.pdf'},{title:'Black Panther: Wakanda Forever — fabuła i źródła',url:'https://en.wikipedia.org/wiki/Black_Panther:_Wakanda_Forever'}]
 });
 const shuri=entries.find(c=>c.id==='shuri');
 if(shuri)Object.assign(shuri,{
  bio:'Shuri jest siostrą T’Challi i postacią związaną z dziedzictwem Wakandy. Filmowa wersja wyróżnia się pracą naukową i projektowaniem technologii. Własną tożsamość jako Black Panther kształtuje w innych okolicznościach niż jej brat.',
  origin:'W filmie Wakanda Forever odtwarza zioło nadające zdolności Black Panther, korzystając z rośliny związanej z Talokanem. Przyjmuje je i zakłada kostium obrońcy Wakandy.',
  powers:['wynalazczość','technologia Wakandy','po przemianie: siła i zwinność','strój Black Panther'],weaknesses:['żałoba i pokusa zemsty','możliwość zranienia mimo wzmocnienia'],allies:['black-panther'],
  variants:[{name:'Shuri — Wakanda Forever',medium:'Film',world:'Marvel Cinematic Universe',year:'2022',origin:'Syntetyzuje i spożywa odtworzone zioło w kształcie serca, a następnie przyjmuje rolę Black Panther.',turning:'Po śmierci T’Challi i Ramondy mierzy się z żałobą oraz decyzją o zemście na Namorze.',losses:'Utrata matki i brata wpływa na jej wybory. W finale oszczędza Namora i wybiera porozumienie.',abilities:'Wzmocnione zdolności fizyczne, kostium i zaawansowana wiedza technologiczna.',works:'Black Panther: Wakanda Forever (2022)'}],
  sources:[...(shuri.sources||[]),{title:'Shuri i odtworzenie zioła — analiza fabuły',url:'https://www.gamesradar.com/black-panther-wakanda-forever-ending-explained/'},{title:'Black Panther: Wakanda Forever — opis adaptacji',url:'https://en.wikipedia.org/wiki/Black_Panther:_Wakanda_Forever'}]
 });
 const pictures={
  'miles-morales':{image:'https://cdn.marvel.com/u/prod/marvel/i/mg/5/70/5d360c005b62b/background.jpg',title:'Miles Morales: Spider-Man — okładka Marvel',url:'https://www.marvel.com/comics/issue/75408/miles_morales_spider-man_trade_paperback'},
  'invincible':{image:'https://vigiato.net/wp-content/uploads/2025/02/1-4-1024x788.webp',title:'Invincible — ilustracja postaci, Vigiato',url:'https://vigiato.net/p/178723'},
  'homelander':{image:'https://images.gamebanana.com/img/ss/requests/67559034a5b75.jpg',title:'Homelander — portret postaci',url:'https://gamebanana.com/requests/69018'}
 };
 for(const [id,pic] of Object.entries(pictures)){const c=entries.find(c=>c.id===id);if(c){c.image=pic.image;c.imageSource={title:pic.title,url:pic.url};}}
})();
