/* Przegląd treści 14.11.2026. Osobne osoby i ciągłości zachowują własne genezy. */
(()=>{
  const entries=window.MULTIWERSUM.characters;
  const get=id=>{const c=entries.find(c=>c.id===id);if(!c)throw Error('Nie znaleziono wpisu: '+id);return c;};
  const source=(title,url)=>({title,url});
  const wiki=title=>source('Wikipedia — '+title,'https://en.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_')));
  const mark=c=>{c.reviewedAt='2026-11-14';return c;};
  const patch=(id,data)=>Object.assign(mark(get(id)),data);
  const sources=(id,...items)=>{const c=get(id);c.sources=[...new Map([...(c.sources||[]),...items].map(s=>[s.url,s])).values()];};
  const V=(name,medium,world,origin,turning,losses,abilities,works,year)=>({name,medium,world,origin,turning,losses,abilities,works,year});
  const merge=(id,oldId)=>{
    const main=get(id),old=get(oldId);
    if(old.bio&&!main.bio)for(const key of ['bio','origin','variants','weaknesses','events','quality'])if(old[key])main[key]=old[key];
    main.aliases=[...new Set([...(main.aliases||[]),old.name])];
    main.legacyIds=[...(main.legacyIds||[]),oldId];
    sources(id,...(old.sources||[]));mark(main);
    entries.splice(entries.indexOf(old),1);
    for(const c of entries)for(const key of ['allies','enemies'])c[key]=[...new Set((c[key]||[]).map(value=>value===oldId?id:value))];
  };
  merge('mr-fantastic','x-marvel-mister-fantastic-reed-richards');
  merge('jean-grey','x-marvel-jean-grey-jean-grey');
  merge('magneto','x-marvel-magneto-max-eisenhardt');
  merge('luke-cage','x-marvel-luke-cage-carl-lucas');
  merge('galactus','x-marvel-galactus-galactus');
  patch('luke-cage',{aliases:['Power Man','Carl Lucas','Luke Cage']});
  const identities={
    'ben-reilly':['Benjamin Reilly'],
    'flash-wally':['Wallace Rudolph West'],
    'x-marvel-angel-warren-worthington-iii':['Warren Kenneth Worthington III'],
    'jessica-jones':['Jessica Campbell Jones Cage'],
    'x-marvel-chameleon-dmitri-smerdyakov':['Dmitri Anatoly Smerdyakov Kravinoff'],
    'x-dc-huntress-helena-bertinelli':['Helena Rosa Bertinelli'],
    'x-marvel-scorpion-mac-gargan':['MacDonald Gargan'],
    'x-marvel-bullseye-benjamin-poindexter':['Lester'],
  };
  for(const [id,aliases]of Object.entries(identities))get(id).identityAliases=aliases;
  get('iron-man').allies=get('iron-man').allies.map(id=>id==='war-machine'?'x-marvel-war-machine-james-rhodes':id);

  // Jedno imię i nazwisko nie dowodzi, że chodzi o tę samą osobę.
  patch('aunt-may',{real:'May Reilly Parker',identityKey:'may-reilly-parker'});
  patch('mayday-parker',{real:'May „Mayday” Parker',identityKey:'mayday-parker',continuity:'Ziemia-982 / MC2',wiki:{lang:'en',title:'Spider-Girl (Mayday Parker)'}});
  sources('aunt-may',wiki('Aunt May'));
  sources('mayday-parker',wiki('Spider-Girl (Mayday Parker)'));
  sources('jean-grey',wiki('Jean Grey'));
  sources('magneto',wiki('Magneto (Marvel Comics)'));
  patch('x-marvel-morlan-morlun',{name:'Morlun',aliases:['Morlan']});
  patch('x-marvel-hobgoblin-roderick-kingsley',{debut:'Peter Parker, The Spectacular Spider-Man #43 (1980, Kingsley); The Amazing Spider-Man #238 (1983, Hobgoblin)'});
  patch('miguel-ohara',{debut:'The Amazing Spider-Man #365 (1992, zapowiedź); Spider-Man 2099 #1 (1992, pełny debiut)'});
  patch('peter-parker',{weaknesses:['możliwość zranienia mimo nadludzkiej odporności','poczucie winy, obowiązki rodzinne i finansowe','zagrożenie dla bliskich po ujawnieniu tożsamości']});
  const peter=get('peter-parker');
  const japanese=peter.variants.find(v=>v.works==='Spider-Man (Toei)');
  peter.variants=peter.variants.filter(v=>v!==japanese);
  entries.push({id:'takuya-yamashiro',name:'Spider-Man (Takuya Yamashiro)',real:'Takuya Yamashiro',universe:'Marvel',role:'bohater',group:'Spider-Verse',
    summary:'Japoński Spider-Man z serialu Toei. Kierowca wyścigowy korzystający ze Spider Bracelet i robota Leopardon.',
    bio:'Takuya jest odrębnym bohaterem, którego imię, rodzina i źródło zdolności różnią się od Petera Parkera. Serial łączy pajęcze przygody z walką wielkiego robota.',
    origin:'Kosmita Garia z planety Spider przekazuje mu pajęcze zdolności i wyposażenie do walki z Iron Cross Army.',
    debut:'Spider-Man (Toei, 1978)',powers:['pajęcze zdolności','Spider Bracelet','Leopardon'],weaknesses:['zagrożenie dla rodziny','zależność od wyposażenia w starciach z wielkimi przeciwnikami'],allies:[],enemies:[],variants:japanese?[japanese]:[],
    sources:[source('Marvel — japoński Spider-Man i Leopardon','https://www.marvel.com/articles/comics/weirdest-spider-heroes-variants-spider-verse-so-far-list?linkId=175870217')],quality:'opracowana',noAutoImage:true,sourceOnly:true,reviewedAt:'2026-11-14'});

  // Aktualizacje komiksowych genez i rozdzielenie filmowych adaptacji.
  const kamala=get('ms-marvel');mark(kamala);
  kamala.variants[0].losses='Kamala ginie, ratując Mary Jane w The Amazing Spider-Man (2021) #26. W 2023 r. zostaje wskrzeszona na Krakoa i dowiaduje się, że jest także mutantką. Terrigen aktywował wcześniej jej zdolności Inhumanki.';
  kamala.variants[0].works='Ms. Marvel (2014); The Amazing Spider-Man (2021) #26; X-Men: Hellfire Gala (2023) #1; Ms. Marvel: The New Mutant (2023)';
  sources('ms-marvel',source('Marvel — wskrzeszenie i podwójne pochodzenie Kamali','https://www.marvel.com/articles/comics/x-men-hellfire-gala-2023-most-shocking-moments-recap?cid=EML_Newsletter_2023728_WeeklyPulse_Story2'));
  const carolOrigin='Pierwotna geneza wiązała moce z eksplozją Psyche-Magnetronu Kree. The Life of Captain Marvel (2018) ujawnia, że Carol odziedziczyła pochodzenie Kree po matce Mari-Ell; wybuch obudził jej uśpiony potencjał.';
  patch('captain-marvel',{origin:carolOrigin+' W MCU otrzymuje energię po zniszczeniu eksperymentalnego napędu.'});
  get('captain-marvel').variants[0].origin=carolOrigin;
  get('captain-marvel').variants[0].works+='; The Life of Captain Marvel (2018) #4';
  sources('captain-marvel',source('The Life of Captain Marvel #4 — zmiana genezy','https://comicbook.com/comics/news/marvel-retcon-captain-marvel-got-her-name/'));
  patch('shuri',{origin:'W komiksach Shuri przechodzi próby związane z tradycją Black Panther i obejmuje ten tytuł w 2009 roku. W MCU syntetyzuje zioło w kształcie serca i zostaje Black Panther po śmierci brata i matki.'});
  get('shuri').variants.unshift(V('Shuri — komiksy','Komiks','Marvel, Ziemia-616','Wychowana w Wakandzie siostra T’Challi pragnie zostać obrończynią kraju.','Po początkowym niepowodzeniu w próbie Bast podejmuje walkę z Morlunem i zostaje Black Panther.','Pobyt w Djalii, duchowej pamięci Wakandy, przynosi jej później nowe zdolności.','Trening, technologia, zdolności Black Panther; później także moce Djalii.','Black Panther (2009) #4–5; Black Panther (2016) #8; Shuri (2018)','2009+'));
  sources('shuri',source('Marvel — Shuri, przewodnik po komiksach','https://www.marvel.com/comics/guides/2387/'));
  const ff2015=wiki('Fantastic Four (2015 film)'),ff2025=wiki('The Fantastic Four: First Steps');
  const reed=get('mr-fantastic');
  const reed2025=reed.variants.find(v=>v.year==='2025');
  Object.assign(reed2025,{name:'Reed Richards — First Steps',world:'MCU, Ziemia-828',origin:'Promieniowanie kosmiczne podczas misji nadaje mu elastyczność. Akcja filmu rozpoczyna się cztery lata po powstaniu zespołu.',turning:'Wraz z Sue odmawia oddania syna Franklina Galactusowi i szuka sposobu ocalenia Ziemi.',losses:'Zagrożenie dla nowo narodzonego syna stawia jego rodzinę w centrum konfliktu.'});
  reed.variants.splice(2,0,V('Reed Richards — film 2015','Film','Fantastic Four (2015), osobna ciągłość','Wyprawa do Planet Zero kończy się przemianą jego ciała.','Po ucieczce przed władzami wraca, by pomóc zatrzymać Victora.','To inni Reed i Sue niż w filmach z lat 2005–2007.','Elastyczność i nauka.','Fantastic Four (2015)','2015'));
  sources('mr-fantastic',ff2015,ff2025);
  const sue=get('invisible-woman');mark(sue);
  sue.variants=sue.variants.filter(v=>v.medium!=='Film');
  sue.variants.push(
    V('Sue Storm — filmy 2005–2007','Film','Fantastic Four (2005–2007)','Burza kosmiczna podczas misji zmienia jej ciało.','Współtworzy zespół, a spotkanie z Silver Surferem zmienia przebieg walki z Galactusem.','W filmie z 2007 r. zostaje śmiertelnie ranna; Surfer przywraca ją do życia.','Niewidzialność i pola siłowe.','Fantastic Four (2005); Rise of the Silver Surfer (2007)','2005–2007'),
    V('Sue Storm — film 2015','Film','Fantastic Four (2015), osobna ciągłość','Otrzymuje moce przy powrocie transportera z Planet Zero; nie uczestniczy w pierwszej wyprawie.','Pomaga powstrzymać Victora w innym wymiarze.','Przybrany ojciec Franklin Storm ginie z ręki Victora.','Niewidzialność i pola siłowe.','Fantastic Four (2015)','2015'),
    V('Sue Storm — First Steps','Film','MCU, Ziemia-828','Zdolności otrzymuje podczas misji kosmicznej.','Chroni Franklina przed Galactusem.','Umiera po wyczerpującym użyciu mocy, lecz Franklin przywraca ją do życia.','Niewidzialność i pola siłowe.','The Fantastic Four: First Steps (2025)','2025')
  );
  sources('invisible-woman',ff2015,ff2025,source('Wywiad z reżyserem — finał First Steps','https://ew.com/the-fantastic-four-first-steps-ending-explained-11777746'));
  const surfer=get('silver-surfer');mark(surfer);
  surfer.variants=surfer.variants.filter(v=>!v.name.includes('Shalla-Bal'));
  surfer.relatedIds=['shalla-bal'];
  entries.push({id:'shalla-bal',name:'Silver Surfer (Shalla-Bal)',real:'Shalla-Bal',universe:'Marvel',role:'antybohater',group:'Fantastic Four',continuity:'MCU, Ziemia-828',
    summary:'Heroldka Galactusa z First Steps. Odrębna osoba od Norrina Radda.',
    bio:'Filmowa Shalla-Bal przyjmuje rolę Silver Surfera w zamian za ocalenie Zenn-La. Służba Galactusowi wymaga jednak wskazywania kolejnych planet na zagładę.',
    origin:'Galactus nadaje jej kosmiczne zdolności i rolę heroldki.',debut:'The Fantastic Four: First Steps (2025, ta adaptacja)',
    powers:['moc kosmiczna','lot','przemieszczanie się na kosmicznej desce'],weaknesses:['zależność od Galactusa','konflikt między ocaleniem domu a losem innych planet'],allies:['human-torch'],enemies:['galactus'],relatedIds:['silver-surfer'],
    variants:[V('Shalla-Bal — First Steps','Film','MCU, Ziemia-828','Zostaje heroldką, aby ocalić Zenn-La.','Pod wpływem Johnny’ego przeciwstawia się Galactusowi.','Przepycha Galactusa przez portal i znika wraz z nim; film nie potwierdza jej śmierci.','Moc kosmiczna i lot.','The Fantastic Four: First Steps (2025)','2025')],
    sources:[ff2025],quality:'opracowana',noAutoImage:true,sourceOnly:true,reviewedAt:'2026-11-14'});
  const iron=get('iron-man');mark(iron);
  iron.variants=iron.variants.filter(v=>v.name!=='Iron Man — animacje');
  iron.variants.push(
    V('Iron Man — Armored Adventures','Animacja','Iron Man: Armored Adventures','Nastoletni Tony przeżywa katastrofę samolotu i uszkodzenie serca. Technologia pomaga podtrzymywać jego życie.','Z Pepper i Rhodeyem bada działania Stane’a i walczy z Mandarynem.','Howard Stark jest początkowo uznawany za zmarłego.','Zbroja, lot, repulsory i zdolności konstruktorskie.','Iron Man: Armored Adventures','2009–2012'),
    V('Iron Man — Earth’s Mightiest Heroes','Animacja','The Avengers: Earth’s Mightiest Heroes','Dorosły Tony działa jako Iron Man, korzystając z własnych pancerzy.','Po masowej ucieczce superprzestępców współtworzy Avengers.','Serial nie powtarza filmowej śmierci Tony’ego w Endgame.','Zbroje, lot i technologia.','The Avengers: Earth’s Mightiest Heroes','2010–2012')
  );
  sources('iron-man',wiki('Iron Man: Armored Adventures'),wiki('The Avengers: Earth\'s Mightiest Heroes'));

  // DC: Wally i Wallace to różne osoby; Watchmen pozostaje własną ciągłością DC.
  const wally=get('flash-wally');
  patch('flash-wally',{bio:'Wally West jest pierwszym Kid Flashem i następcą Barry’ego Allena jako Flash. Współtworzy Młodych Tytanów, a jego więź ze Speed Force staje się podstawą samodzielnej kariery.',
    origin:'Podczas wizyty u Barry’ego w laboratorium błyskawica trafia w chemikalia i oblewa Wally’ego. Zdobywa superszybkość. Nie jest Wallace’em Westem, późniejszym Kid Flashem.',
    debut:'The Flash #110 (1960)',aliases:['Kid Flash','Wally West'],quality:'opracowana',
    weaknesses:['przeciążenie i skutki ingerencji w czas','zagrożenie dla bliskich','utrata kontaktu ze Speed Force w części historii'],allies:['flash-barry','nightwing'],
    variants:[V('Wally West — komiksy','Komiks','DC, główne komiksowe ciągłości Wally’ego Westa','Wypadek z błyskawicą i chemikaliami nadaje mu superszybkość.','Po śmierci Barry’ego w Kryzysie na Nieskończonych Ziemiach przejmuje rolę Flasha.','Zniknięcie ze zmienionej historii i powrót w DC Universe: Rebirth są kolejnymi etapami tego życiorysu.','Superszybkość, wibracje i zdolności związane ze Speed Force.','The Flash #110; Crisis on Infinite Earths; DC Universe: Rebirth #1','1960+')]});
  sources('flash-wally',source('DC — Wally West i geneza Kid Flasha','https://www.dc.com/blog/2026-05-15/wally-west-comes-of-age-in-the-flash-born-to-run'),source('DC — Barry Allen i Wally West','https://www.dc.com/blog/2018/04/24/relationship-roundup-barry-allen-and-wally-west'));
  for(const c of entries.filter(c=>c.group==='Watchmen')){Object.assign(mark(c),{universe:'DC',continuity:'Watchmen — odrębna ciągłość',sourceOnly:true});c.sources.push(source('DC — Watchmen','https://www.dc.com/characters/watchmen'));}
  const ww=get('wonder-woman');mark(ww);
  for(const v of ww.variants)v.turning=v.turning.replace('Lasssem Prawdy','Lassem Prawdy');
  ww.variants=ww.variants.filter(v=>v.name!=='Wonder Woman — animacje DC');
  ww.variants.push(
    V('Wonder Woman — Liga Sprawiedliwości','Animacja','DCAU','Diana wychowuje się na Themyscirze.','Opuszcza wyspę wbrew matce i pomaga odeprzeć inwazję; zostaje członkinią Ligi.','Ta historia nie jest kontynuacją filmu animowanego z 2009 roku.','Amazońska siła, lot, lasso i bransolety.','Justice League; Justice League Unlimited','2001–2006'),
    V('Wonder Woman — film animowany 2009','Animacja','Wonder Woman (2009), osobny film','Diana dorasta na wyspie Amazonek.','Towarzyszy Steve’owi Trevorowi w świecie ludzi i rusza za Aresem.','Finał wojny z Aresem należy do tej adaptacji.','Siła, walka, lasso i bransolety.','Wonder Woman (2009)','2009')
  );
  sources('wonder-woman',wiki('Wonder Woman (2009 film)'),wiki('Wonder Woman (DC Animated Universe)'));
  const sup=get('superman');mark(sup);
  const dceu=sup.variants.find(v=>v.name.includes('DCEU'));
  dceu.losses='Jonathan Kent ginie podczas tornada w Man of Steel. W Batman v Superman Clark umiera w walce z Doomsdayem. Justice League przedstawia jego wskrzeszenie.';
  sup.variants.push(V('Superman — wersja Zacka Snydera','Film','DCEU, alternatywna wersja filmu Justice League','Film podejmuje wątek śmierci Clarka w Batman v Superman.','Bohaterowie przywracają go do życia z użyciem Mother Box.','Montaż z 2021 r. różni się od filmu kinowego z 2017 r.; nie jest jego dalszym ciągiem.','Kryptońska siła, lot i zmysły.','Zack Snyder’s Justice League (2021)','2021'));
  sources('superman',source('DC — Batman v Superman','https://www.dc.com/movies/batman-v-superman-dawn-of-justice-2016'),wiki('Zack Snyder\'s Justice League'));

  // Inne światy: konkretne pominięte wydarzenia i debiuty.
  patch('darth-vader',{origin:'Wychowany jako niewolnik na Tatooine Anakin zostaje uczniem Jedi. Strach przed utratą Padmé, manipulacje Palpatine’a i jego własne decyzje prowadzą go ku ciemnej stronie Mocy.'});
  Object.assign(get('darth-vader').variants[0],{year:'1977–2016',works:'Epizody I–VI (1977–2005); Rogue One (2016)',losses:'Po klęsce na Mustafarze zostaje okaleczony i otrzymuje pancerz podtrzymujący życie. Dowiaduje się o śmierci Padmé. W Powrocie Jedi ratuje Luke’a przed Imperatorem i umiera po pojednaniu z synem.'});
  sources('darth-vader',source('Star Wars — Anakin Skywalker','https://www.starwars.com/databank/anakin-skywalker'),source('Star Wars — Darth Vader','https://www.starwars.com/databank/darth-vader'));
  patch('x-inne-naruto-uzumaki-naruto-uzumaki',{summary:'Ninja, który od odrzuconego nosiciela Dziewięcioogoniastego przechodzi drogę do urzędu Siódmego Hokage.'});
  const naruto=get('x-inne-naruto-uzumaki-naruto-uzumaki');
  const boruto=naruto.variants.find(v=>v.name==='Naruto — Boruto');
  boruto.losses='Tryb Barionowy w walce z Isshikim kosztuje Kuramę życie. Naruto traci dostęp do jego chakry. W mandze Boruto: Two Blue Vortex Kurama odradza się później w Himawari.';
  boruto.works='Boruto: Naruto Next Generations (anime); dalsze losy Kuramy: manga Boruto: Two Blue Vortex';
  sources(naruto.id,source('Naruto — oficjalna baza: Kurama','https://naruto-official.com/en/news/01_1896'),source('Naruto — Tryb Barionowy','https://naruto-official.com/en/news/01_1895'));
  const ashId='x-inne-ash-ketchum-satoshi';
  patch(ashId,{group:'Pokémon',summary:'Trener z Pallet Town i partner Pikachu. Zdobywca mistrzostwa Aloli oraz zwycięzca turnieju Masters Eight.',
    bio:'Ash, w Japonii znany jako Satoshi, podróżuje z Pikachu i przyjaciółmi, poznając kolejne regiony oraz Pokémony. Jego wieloletnia historia w anime prowadzi od pierwszych porażek do tytułu mistrza świata.',
    origin:'Rozpoczyna podróż trenera z Pikachu otrzymanym od profesora Oaka. Jego rola opiera się na treningu, współpracy i więzi z Pokémonami.',debut:'Pokémon — odcinek 1 (1997)',quality:'opracowana',
    powers:['trening Pokémonów','strategia walki','współpraca z Pikachu'],weaknesses:['zależność od przygotowania drużyny','błędy i brak doświadczenia we wczesnych sezonach'],
    variants:[V('Ash — serial anime','Animacja','Główna historia Asha w anime Pokémon','Wyrusza z Pallet Town jako początkujący trener.','Wygrywa ligę Aloli, a następnie Masters Eight w Pokémon Journeys.','Jego zwycięstwo nad Leonem w 2022 r. kończy etap walki o światowe mistrzostwo.','Trening i taktyka, bez własnych supermocy Pokémonów.','Pokémon; Pokémon Ultimate Journeys','1997–2023')]});
  sources(ashId,source('The Pokémon Company — Ash mistrzem świata','https://press.pokemon.com/en/ASH-KETCHUM-BECOMES-WORLD-CHAMPION'));
  patch('x-inne-mario-mario',{debut:'Donkey Kong (1981, jako Jumpman)'});
  get('x-inne-mario-mario').bio+=' Debiutuje w Donkey Kong (1981), gdzie ratuje Pauline; Super Mario Bros. z 1985 r. jest późniejszym etapem jego historii.';
  get('x-inne-mario-mario').variants[0].year='1981+';
  get('x-inne-mario-mario').variants[0].works='Donkey Kong (1981); Super Mario Bros. (1985); Super Mario Odyssey; Super Mario Bros. Wonder';
  sources('x-inne-mario-mario',source('Nintendo — historia Donkey Konga i debiut Maria','https://www.nintendo.com/en-ca/whatsnew/get-to-know-the-king-of-swing/'));
  patch('x-inne-cloud-strife-cloud-strife',{summary:'Najemnik z Final Fantasy VII walczący przeciw Shinrze i Sephirothowi. Jego wspomnienia oraz twierdzenia o służbie w SOLDIER wymagają odkrycia prawdy.',
    origin:'Pochodzi z Nibelheim. Wstępuje do Shinry, marząc o SOLDIER, lecz służy jako zwykły żołnierz piechoty. Późniejsze przedstawianie się jako były SOLDIER jest częścią zagadki jego tożsamości.'});
  sources('x-inne-cloud-strife-cloud-strife',source('Square Enix — Cloud w Crisis Core','https://www.square-enix-games.com/en_GB/news/crisis-core-final-fantasy-vii-reunion-characters-combat'));

  // Uzupełnienie pustych kart kluczowych postaci.
  patch('uncle-ben',{bio:'Ben Parker, mąż May, wychowuje Petera po stracie jego rodziców. Jego śmierć staje się dla młodego bohatera lekcją odpowiedzialności.',
    origin:'W klasycznej genezie nie otrzymuje supermocy. Ginie z ręki włamywacza, którego Peter wcześniej mógł powstrzymać.',quality:'opracowana',allies:['peter-parker','aunt-may'],weaknesses:['brak nadludzkiej odporności'],
    variants:[V('Ben Parker — komiksy','Komiks','Marvel, Ziemia-616','Jest opiekunem osieroconego Petera.','Jego zabójstwo skłania Petera do trwałego przyjęcia odpowiedzialności.','Śmierć następuje w Amazing Fantasy #15. W tym zeszycie słynna zasada odpowiedzialności pada w narracji, a nie jako wypowiedź Bena.','Autorytet i opieka nad rodziną.','Amazing Fantasy #15 (1962)','1962')],wiki:{lang:'en',title:'Uncle Ben'}});
  sources('uncle-ben',wiki('Uncle Ben'));
  patch('mary-jane',{bio:'Mary Jane Watson jest aktorką, modelką i ważną osobą w życiu Petera. Jej własne wybory oraz praca wykraczają poza rolę partnerki superbohatera.',
    origin:'W klasycznych komiksach poznaje Petera dzięki rodzinnym znajomościom. Później zostaje także bohaterką Jackpot, korzystającą z bransolety nadającej zmienne zdolności.',quality:'opracowana',allies:['peter-parker','aunt-may','black-cat'],
    powers:['aktorstwo','odwaga','jako Jackpot: moce z bransolety'],weaknesses:['zależność od urządzenia jako Jackpot','narażenie na ataki wrogów Spider-Mana'],
    variants:[V('Mary Jane — komiksy','Komiks','Marvel, Ziemia-616','Aktorka i modelka staje się bliską osobą Petera.','Ich małżeństwo zostaje usunięte ze zmienionej historii w One More Day.','Późniejsze życie MJ obejmuje działalność jako Jackpot.','Zmienne moce zapewniane przez bransoletę Jackpot.','The Amazing Spider-Man; One More Day; Jackpot (2024)','1965+'),
      V('Mary Jane — trylogia Raimiego','Film','Spider-Man (2002–2007)','Sąsiadka Petera rozwija karierę aktorską.','Odkrywa jego tożsamość w Spider-Man 2.','Przeżywa zakończenie trylogii; nie dzieli losu Gwen z filmów Webba.','Odwaga, bez pajęczych mocy.','Spider-Man; Spider-Man 2; Spider-Man 3','2002–2007')],wiki:{lang:'en',title:'Mary Jane Watson'}});
  sources('mary-jane',source('Marvel — Mary Jane i Jackpot','https://www.marvel.com/characters/mary-jane-watson'));
  patch('gwen-classic',{bio:'Gwen z głównego świata Marvela jest studentką, córką kapitana George’a Stacy’ego i partnerką Petera. To odrębna osoba od superbohaterki Ghost-Spider z Ziemi-65.',
    origin:'Poznaje Petera na Empire State University. W klasycznej historii nie zostaje ukąszona przez pająka i nie ma pajęczych mocy.',quality:'opracowana',allies:['peter-parker','mary-jane'],enemies:['norman-osborn'],weaknesses:['brak supermocy','zagrożenie ze strony wrogów Petera'],
    variants:[V('Gwen Stacy — klasyczne komiksy','Komiks','Marvel, Ziemia-616','Studentka i córka policjanta poznaje Petera.','Śmierć jej ojca pogłębia konflikt wokół Spider-Mana.','Ginie podczas ataku Normana Osborna w The Amazing Spider-Man #121; próba zatrzymania upadku siecią okazuje się tragiczna.','Bez nadludzkich mocy.','The Amazing Spider-Man #31; #90; #121–122','1965–1973'),
      V('Gwen Stacy — filmy Webba','Film','The Amazing Spider-Man (2012–2014)','Uczennica i stażystka Oscorpu zna tajemnicę Petera.','Pomaga powstrzymywać zagrożenia związane z Oscorpem.','W The Amazing Spider-Man 2 ginie po upadku w wieży zegarowej podczas walki z Harrym Osbornem.','Wiedza naukowa, bez pajęczych mocy.','The Amazing Spider-Man; The Amazing Spider-Man 2','2012–2014')]});
  sources('gwen-classic',wiki('Gwen Stacy'));
  patch('norman-osborn',{bio:'Norman Osborn jest przemysłowcem i ojcem Harry’ego. Jako Green Goblin łączy wzmocnienie fizyczne z bronią oraz obsesyjną walką ze Spider-Manem.',
    origin:'W komiksach zostaje wystawiony na eksperymentalną formułę podczas eksplozji. Zyskuje siłę i zdolność regeneracji, a jego niestabilność się pogłębia.',quality:'opracowana',enemies:['peter-parker'],weaknesses:['niestabilność i obsesja','ryzyko związane z własną bronią'],
    variants:[V('Norman Osborn — komiksy','Komiks','Marvel, Ziemia-616','Eksplozja formuły wzmacniającej odmienia jego ciało.','Odkrywa tożsamość Petera i atakuje jego bliskich.','Odpowiada za śmierć Gwen; jego własna pozorna śmierć na szybowcu nie kończy komiksowej historii.','Siła, regeneracja, szybowiec i bomby.','The Amazing Spider-Man #14; #39–40; #121–122','1964+'),
      V('Norman — filmy Raimiego i No Way Home','Film','Świat trylogii Raimiego; gościnnie MCU','Testuje na sobie preparat Oscorpu.','Konflikt z Peterem prowadzi do śmierci na własnym szybowcu.','No Way Home sprowadza go z wcześniejszego momentu jego świata; zabija May, a Peterowie później go leczą.','Wzmocniona siła i sprzęt Goblina.','Spider-Man (2002); Spider-Man: No Way Home (2021)','2002–2021')],wiki:{lang:'en',title:'Norman Osborn'}});
  sources('norman-osborn',wiki('Norman Osborn'));
  patch('doc-ock',{bio:'Otto Octavius jest badaczem atomistyki i konstruktorem czterech ramion. Jego historia obejmuje zarówno rolę przeciwnika Petera, jak i próbę zastąpienia go jako Superior Spider-Man.',
    origin:'Wypadek z promieniowaniem wiąże układ nerwowy Octaviusa z mechanicznymi ramionami, które wcześniej zbudował do pracy badawczej.',quality:'opracowana',enemies:['peter-parker'],weaknesses:['ludzka odporność ciała','pycha i potrzeba kontroli'],
    variants:[V('Otto Octavius — komiksy','Komiks','Marvel, Ziemia-616','Wypadek laboratoryjny pozwala sterować ramionami mentalnie.','Zakłada Sinister Six; później przejmuje ciało Petera i działa jako Superior Spider-Man.','To okres przejęcia tożsamości, a nie nowa osoba o imieniu Peter.','Mechaniczne ramiona i intelekt.','The Amazing Spider-Man #3; #700; Superior Spider-Man (2013)','1963+'),
      V('Otto — Spider-Man 2','Film','Trylogia Raimiego; gościnnie MCU','Awaria eksperymentu fuzyjnego niszczy zabezpieczenie interfejsu ramion.','Peter pomaga mu odzyskać kontrolę; Otto zatapia reaktor.','W wypadku ginie Rosie. No Way Home sprowadza Ottona z jego świata przed finałową śmiercią i naprawia układ sterowania.','Ramiona i wiedza naukowa.','Spider-Man 2 (2004); No Way Home (2021)','2004–2021')],wiki:{lang:'en',title:'Doctor Octopus'}});
  sources('doc-ock',source('Marvel — geneza i ramiona Octaviusa','https://www.marvel.com/characters/doctor-octopus-otto-octavius/in-comics'));
  patch('carnage',{bio:'Carnage to czerwony symbiont, którego najbardziej znanym nosicielem jest seryjny morderca Cletus Kasady. Jego brutalność odróżnia go od wielu późniejszych wcieleń Venoma.',
    origin:'W komiksach potomstwo symbionta Venoma łączy się z Kasadym podczas jego pobytu w więzieniu.',quality:'opracowana',enemies:['venom','peter-parker'],weaknesses:['silne dźwięki w wielu historiach','podatność na ogień zależna od etapu historii'],
    debut:'The Amazing Spider-Man #344 (1991, Cletus); #360 (1992, zapowiedź Carnage’a); #361 (1992, pełny debiut)',
    variants:[V('Carnage — komiksy','Komiks','Marvel, Ziemia-616','Potomek Venoma wiąże się z Cletusem Kasadym.','Spider-Man i Venom zawierają sojusz przeciw niemu.','Nosiciele i zakres zdolności zmieniają się w późniejszych seriach.','Symbiotyczna broń, siła, regeneracja.','The Amazing Spider-Man #361–363; Maximum Carnage','1992+'),
      V('Carnage — film 2021','Film','Sony, filmy Venom','Kasady po ugryzieniu Eddiego ma kontakt z jego krwią i symbiotycznym materiałem.','Uwalnia się z więzienia i współdziała ze Shriek.','Venom pokonuje Carnage’a i zabija Cletusa w finale.','Broń symbiotyczna i regeneracja.','Venom: Let There Be Carnage (2021)','2021')],wiki:{lang:'en',title:'Carnage (character)'}});
  sources('carnage',wiki('Carnage (character)'));
  patch('mysterio',{bio:'Quentin Beck buduje pozory nadnaturalnej potęgi za pomocą efektów specjalnych i manipulacji. Jego filmowy występ w MCU to oszustwo, a nie dowód, że przybył z innej Ziemi.',
    origin:'W komiksach specjalista od efektów i kaskader wykorzystuje doświadczenie z planów filmowych do przestępczych mistyfikacji.',quality:'opracowana',enemies:['peter-parker'],weaknesses:['wykrycie mechanizmu iluzji','brak typowych nadludzkich mocy'],
    variants:[V('Quentin Beck — komiksy','Komiks','Marvel, Ziemia-616','Zamienia umiejętności z branży filmowej w arsenał przestępczy.','Próbuje skompromitować Spider-Mana i dołącza do Sinister Six.','Inne osoby również używały pseudonimu Mysterio.','Iluzje, chemia i urządzenia.','The Amazing Spider-Man #13; Annual #1','1964+'),
      V('Mysterio — MCU','Film','MCU','Były pracownik Stark Industries wykorzystuje technologię holograficzną i drony.','Oszukuje Petera, by przejąć EDITH.','Umiera podczas walki w Londynie; przygotowana manipulacja ujawnia tożsamość Petera.','Projekcje i uzbrojone drony, bez magii.','Spider-Man: Far From Home (2019)','2019')],wiki:{lang:'en',title:'Mysterio'}});
  sources('mysterio',wiki('Mysterio'));
  patch('ben-reilly',{bio:'Ben jest klonem Petera, a nie jego bratem z urodzenia. Próbuje zbudować własne życie jako Scarlet Spider i Spider-Man; późniejsze historie prowadzą go także ku tożsamości Chasm.',
    origin:'Miles Warren, Jackal, tworzy klona Petera. Ben wybiera imię wujka Bena oraz panieńskie nazwisko May, Reilly.',quality:'opracowana',allies:['peter-parker'],weaknesses:['kryzys tożsamości','manipulacje wspomnieniami'],
    variants:[V('Ben Reilly — komiksy','Komiks','Marvel, Ziemia-616','Powstaje w eksperymentach Jackala i dziedziczy wspomnienia Petera.','Wraca do Nowego Jorku i zostaje Scarlet Spider, później także Spider-Manem.','Śmierci, wskrzeszenia i utrata wspomnień wpływają na jego późniejszą rolę Chasma.','Pajęcza siła, zmysł i wyposażenie.','The Amazing Spider-Man #149; Clone Saga; Amazing Spider-Man: Beyond','1975+')],wiki:{lang:'en',title:'Ben Reilly'}});
  sources('ben-reilly',source('Marvel — Ben Reilly','https://www.marvel.com/characters/scarlet-spider-ben-reilly'));
  patch('silk',{bio:'Cindy Moon jest bohaterką Silk. Przez lata żyje w ukryciu, a po odzyskaniu wolności szuka rodziny i własnego miejsca w świecie.',
    origin:'Gryzie ją ten sam pająk, który ukąsił Petera. Ezekiel ukrywa ją przed Morlunem w izolowanym schronie.',quality:'opracowana',allies:['peter-parker'],enemies:['x-marvel-morlan-morlun'],weaknesses:['następstwa wieloletniej izolacji','zagrożenie ze strony łowców pajęczych totemów'],
    variants:[V('Cindy Moon — komiksy','Komiks','Marvel, Ziemia-616','Ten sam napromieniowany pająk gryzie Petera i Cindy.','Peter odnajduje jej schron i pomaga jej wyjść na wolność.','Nie ma historii śmierci wujka Bena jako własnej genezy.','Organiczna sieć, zwinność i wyostrzony pajęczy zmysł.','The Amazing Spider-Man (2014) #1, #4; Silk (2015)','2014+')],wiki:{lang:'en',title:'Silk (character)'}});
  sources('silk',wiki('Silk (character)'));
  // Wspólny pseudonim Psylocke nie oznacza jednej kobiety.
  patch('x-marvel-psylocke-kwannon-betsy-braddock',{name:'Psylocke (Kwannon)',real:'Kwannon',summary:'Japońska mutantka i wojowniczka używająca pseudonimu Psylocke. Odrębna osoba od Betsy Braddock.',
    bio:'Kwannon i Betsy przez lata łączyła skomplikowana historia zamiany ciał. Po odzyskaniu odrębności Kwannon działa jako Psylocke, a Betsy obejmuje rolę Captain Britain.',
    origin:'Telepatyczna mutantka wychowana jako zabójczyni; jej zdolności nie pochodzą z ukąszenia ani technologicznego pancerza.',quality:'opracowana',noAutoImage:true,relatedIds:['betsy-braddock'],wiki:{lang:'en',title:'Kwannon (character)'},
    variants:[V('Kwannon — Psylocke','Komiks','Marvel, Ziemia-616','Mutantka posiadająca telepatię i wyszkolenie bojowe.','Po rozdzieleniu losów z Betsy przyjmuje samodzielną rolę Psylocke.','Nie jest brytyjską siostrą Briana Braddocka.','Telepatia, psychiczne ostrze i walka.','X-Men (1991) #17; Fallen Angels (2019); Psylocke (2024)','1993+')]});
  sources('x-marvel-psylocke-kwannon-betsy-braddock',wiki('Psylocke'));
  entries.push({id:'betsy-braddock',name:'Captain Britain (Betsy Braddock)',real:'Elizabeth „Betsy” Braddock',universe:'Marvel',role:'bohater',group:'X-Men',
    summary:'Brytyjska mutantka, dawna Psylocke i siostra Briana Braddocka. Działa także jako Captain Britain.',
    bio:'Betsy łączy telepatię i telekinezę z wyszkoleniem bojowym. Po latach związku jej historii z ciałem Kwannon odzyskuje własne ciało i prowadzi Excalibur jako Captain Britain.',
    origin:'Jest mutantką z rodziny Braddocków. Jej psychiczne zdolności rozwijają się przed przyjęciem pseudonimu Psylocke.',debut:'Captain Britain #8 (1976)',identityAliases:['Betsy Braddock','Elizabeth Braddock'],powers:['telepatia','telekineza','psychiczne ostrza'],weaknesses:['konflikty rodzinne i Otherworld','zmienny zakres zdolności w kolejnych historiach'],allies:[],enemies:[],relatedIds:['x-marvel-psylocke-kwannon-betsy-braddock'],
    variants:[V('Betsy — Psylocke i Captain Britain','Komiks','Marvel, Ziemia-616','Rozwija mutanckie zdolności psychiczne.','Dołącza do X-Men, później przyjmuje rolę Captain Britain.','Historia Kwannon dotyczy drugiej osoby, mimo dawnej zamiany ciał.','Telepatia, telekineza i walka.','Captain Britain; Uncanny X-Men; Excalibur (2019)','1976+')],
    sources:[source('Marvel — Betsy Braddock','https://www.marvel.com/characters/psylocke')],quality:'opracowana',noAutoImage:true,wiki:{lang:'en',title:'Betsy Braddock'},reviewedAt:'2026-11-14'});
  // Identyfikatory archiwalne zostają, lecz opis wyjaśnia komiks i ekranową adaptację.
  patch('x-marvel-bullseye-benjamin-poindexter',{real:'Lester (komiksy); Benjamin „Dex” Poindexter (serial)',noAutoImage:true,
    summary:'Zabójca o niezwykłej celności. Komiksowy Lester i serialowy Benjamin Poindexter mają różne życiorysy.',
    origin:'Komiksy pozostawiają jego przeszłość niejednoznaczną. Serial Daredevil przedstawia go jako agenta FBI Benjamina Poindextera manipulowanego przez Fiska.'});
  sources('x-marvel-bullseye-benjamin-poindexter',wiki('Bullseye (character)'));
  for(const c of entries){
    if(c.bio&&c.origin)c.quality='opracowana';
    for(const v of c.variants||[])if(v.abilities)v.abilities=v.abilities.replace(/lassa prawdy/gi,'Lassa Prawdy');
  }
})();
