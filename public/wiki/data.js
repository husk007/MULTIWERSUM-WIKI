/* Multiwersum Wiki — autorska baza startowa. Dane celowo rozdzielają postaci od adaptacji. */
(function(){
'use strict';
const catalog = [];
function add(id,name,real,universe,role,group,summary,powers=[],debut='') {
  catalog.push({id,name,real,universe,role,group,summary,powers,debut, origin:'',weaknesses:[],allies:[],enemies:[],variants:[],sources:[],quality:'katalog'});
}
// MARVEL — rodzina Spider-Mana
add('peter-parker','Spider-Man','Peter Parker','Marvel','bohater','Spider-Verse','Nastolatek z Queens, który po ukąszeniu pająka uczy się odpowiedzialności za własne moce.',['pajęczy zmysł','siła','przyleganie do ścian','wyrzutnie sieci'],'Amazing Fantasy #15 (1962)');
add('miles-morales','Spider-Man','Miles Morales','Marvel','bohater','Spider-Verse','Młody Spider-Man z Brooklynu, którego historia różni się od losów Petera Parkera.',['kamuflaż','wyładowanie bioelektryczne','pajęczy zmysł'],'Ultimate Fallout #4 (2011)');
add('gwen-stacy','Ghost-Spider','Gwen Stacy','Marvel','bohater','Spider-Verse','Na Ziemi-65 pająk ukąsił Gwen, a jej przyjaciel Peter obrał tragiczną drogę.',['pajęczy zmysł','zwinność','przyleganie do ścian'],'Edge of Spider-Verse #2 (2014)');
add('miguel-ohara','Spider-Man 2099','Miguel O’Hara','Marvel','bohater','Spider-Verse','Genetyk z cyberpunkowej przyszłości, którego eksperyment nadał mu pajęcze zdolności.',['pazury','kły','siła','wyostrzone zmysły'],'Spider-Man 2099 #1 (1992)');
add('ben-reilly','Scarlet Spider','Ben Reilly','Marvel','antybohater','Spider-Verse','Klon Petera Parkera próbujący odnaleźć własną tożsamość.',['pajęczy zmysł','siła','sieci'],'The Amazing Spider-Man #149 (1975)');
add('kaine-parker','Scarlet Spider','Kaine Parker','Marvel','antybohater','Spider-Verse','Niestabilny klon Petera o brutalniejszym stylu walki.',['siła','pajęczy zmysł','pazury'],'Web of Spider-Man #119 (1994)');
add('jessica-drew','Spider-Woman','Jessica Drew','Marvel','bohater','Spider-Verse','Agentka i bohaterka o mocach pajęczych, ale odrębnej genezie.',['bioelektryczność','siła','feromony'],'Marvel Spotlight #32 (1977)');
add('silk','Silk','Cindy Moon','Marvel','bohater','Spider-Verse','Ugryziona przez tego samego pająka co Peter, przez lata żyła w ukryciu.',['organiczna sieć','pajęczy zmysł','zwinność'],'The Amazing Spider-Man #1 (2014)');
add('spider-punk','Spider-Punk','Hobie Brown','Marvel','bohater','Spider-Verse','Anarchistyczny bohater z alternatywnej rzeczywistości.',['pajęcze zdolności','sieci'],'The Amazing Spider-Man #10 (2015)');
add('pavitr-prabhakar','Spider-Man India','Pavitr Prabhakar','Marvel','bohater','Spider-Verse','Indyjski Spider-Man o odrębnej mitologii pochodzenia.',['siła','refleks','sieci'],'Spider-Man: India #1 (2004)');
add('penny-parker','SP//dr','Peni Parker','Marvel','bohater','Spider-Verse','Pilotka biomechanicznego pancerza SP//dr.',['mech','łączność neurobiologiczna'],'Edge of Spider-Verse #5 (2014)');
add('spider-ham','Spider-Ham','Peter Porker','Marvel','bohater','Spider-Verse','Antropomorficzny, humorystyczny pajęczy bohater.',['pajęcze zdolności','logika kreskówki'],'Marvel Tails #1 (1983)');
add('mayday-parker','Spider-Girl','May Parker','Marvel','bohater','Spider-Verse','Córka Petera i Mary Jane z alternatywnej przyszłości MC2.',['pajęczy zmysł','siła','sieci'],'What If...? #105 (1998)');
add('norman-osborn','Green Goblin','Norman Osborn','Marvel','zloczynca','Spider-Verse','Przemysłowiec Oscorpu i jeden z najgroźniejszych wrogów Spider-Mana.',['serum Goblina','szybowiec','broń'],'The Amazing Spider-Man #14 (1964)');
add('doc-ock','Doctor Octopus','Otto Octavius','Marvel','zloczynca','Spider-Verse','Genialny naukowiec połączony z czterema mechanicznymi ramionami.',['mechaniczne ramiona','intelekt'],'The Amazing Spider-Man #3 (1963)');
add('venom','Venom','Eddie Brock / inni nosiciele','Marvel','antybohater','Spider-Verse','Symbiont pochodzenia pozaziemskiego, związany z wieloma różnymi nosicielami.',['symbioza','regeneracja','morfowanie'],'The Amazing Spider-Man #300 (1988)');
add('carnage','Carnage','Cletus Kasady','Marvel','zloczynca','Spider-Verse','Zabójca połączony z czerwonym symbiontem.',['regeneracja','symbiotyczna broń'],'The Amazing Spider-Man #361 (1992)');
add('mysterio','Mysterio','Quentin Beck','Marvel','zloczynca','Spider-Verse','Mistrz iluzji, efektów specjalnych i manipulacji.',['iluzje','technologia'],'The Amazing Spider-Man #13 (1964)');
add('vulture','Vulture','Adrian Toomes','Marvel','zloczynca','Spider-Verse','Wynalazca wykorzystujący skrzydlaty egzoszkielet.',['lot','zaawansowany sprzęt'],'The Amazing Spider-Man #2 (1963)');
add('kingpin','Kingpin','Wilson Fisk','Marvel','zloczynca','Nowy Jork','Potężny boss przestępczy Nowego Jorku.',['strategia','siła fizyczna'],'The Amazing Spider-Man #50 (1967)');
add('black-cat','Black Cat','Felicia Hardy','Marvel','antybohater','Spider-Verse','Włamywaczka balansująca pomiędzy przestępstwem a heroizmem.',['akrobatyka','szczęście w części wersji'],'The Amazing Spider-Man #194 (1979)');
add('aunt-may','Ciocia May','May Parker','Marvel','postac','Spider-Verse','Opiekunka Petera Parkera; jej los zależy od konkretnego świata.',['wsparcie','empatia'],'Amazing Fantasy #15 (1962)');
add('uncle-ben','Wujek Ben','Ben Parker','Marvel','postac','Spider-Verse','Opiekun Petera, którego śmierć jest źródłem odpowiedzialności w wielu genezach.',['moralny autorytet'],'Amazing Fantasy #15 (1962)');
add('mary-jane','Mary Jane Watson','Mary Jane Watson','Marvel','postac','Spider-Verse','Ważna osoba w życiu Petera; jej rola bywa diametralnie różna.',['odwaga','wytrwałość'],'The Amazing Spider-Man #25 (1965, cameo)');
add('gwen-classic','Gwen Stacy (Ziemia-616)','Gwen Stacy','Marvel','postac','Spider-Verse','Ukochana Petera z klasycznych komiksów; nie jest Ghost-Spider z Ziemi-65.',['intelekt','odwaga'],'The Amazing Spider-Man #31 (1965)');
// MARVEL — Avengers i reszta
add('iron-man','Iron Man','Tony Stark','Marvel','bohater','Avengers','Wynalazca i przedsiębiorca korzystający z kolejnych pancerzy.',['zbroja','lot','repulsory','intelekt'],'Tales of Suspense #39 (1963)');
add('captain-america','Captain America','Steve Rogers','Marvel','bohater','Avengers','Żołnierz wzmocniony serum superżołnierza, symbol wytrwałości.',['serum superżołnierza','tarcza'],'Captain America Comics #1 (1941)');
add('sam-wilson','Captain America / Falcon','Sam Wilson','Marvel','bohater','Avengers','Bohater używający skrzydeł, który przejmuje tarczę i dziedzictwo Kapitana Ameryki.',['skrzydła','walka','tarcza'],'Captain America #117 (1969)');
add('bucky-barnes','Winter Soldier','Bucky Barnes','Marvel','antybohater','Avengers','Przyjaciel Steve’a, zmanipulowany i przemieniony w zabójcę.',['cybernetyczne ramię','walka'],'Captain America Comics #1 (1941)');
add('thor','Thor','Thor Odinson','Marvel','bohater','Asgard','Asgardzki bóg piorunów, dzierżący Mjolnir.',['błyskawice','siła','Mjolnir'],'Journey into Mystery #83 (1962)');
add('loki','Loki','Loki Laufeyson','Marvel','antybohater','Asgard','Mistrz iluzji i manipulacji, czasem przeciwnik, czasem nieoczekiwany sojusznik.',['magia','iluzje','zmiana postaci'],'Journey into Mystery #85 (1962)');
add('hulk','Hulk','Bruce Banner','Marvel','antybohater','Avengers','Naukowiec zmieniony przez promieniowanie gamma.',['olbrzymia siła','regeneracja'],'The Incredible Hulk #1 (1962)');
add('she-hulk','She-Hulk','Jennifer Walters','Marvel','bohater','Avengers','Prawniczka, której krew wzbogacona promieniowaniem gamma nadała moce.',['siła','regeneracja'],'The Savage She-Hulk #1 (1980)');
add('black-widow','Black Widow','Natasha Romanoff','Marvel','bohater','Avengers','Agentka i mistrzyni szpiegostwa.',['walka','infiltracja','technologia'],'Tales of Suspense #52 (1964)');
add('hawkeye','Hawkeye','Clint Barton','Marvel','bohater','Avengers','Łucznik o niezwykłej precyzji.',['łucznictwo','taktyka'],'Tales of Suspense #57 (1964)');
add('kate-bishop','Hawkeye','Kate Bishop','Marvel','bohater','Young Avengers','Utalentowana łuczniczka kontynuująca dziedzictwo Hawkeye’a.',['łucznictwo','walka'],'Young Avengers #1 (2005)');
add('scarlet-witch','Scarlet Witch','Wanda Maximoff','Marvel','antybohater','Avengers','Włada magią chaosu; jej natura i pochodzenie zmieniają się między adaptacjami.',['magia','zmiana rzeczywistości'],'X-Men #4 (1964)');
add('vision','Vision','Vision','Marvel','bohater','Avengers','Synthezoid zmagający się z ludzkimi emocjami.',['zmiana gęstości','lot','wiązka energii'],'The Avengers #57 (1968)');
add('quicksilver','Quicksilver','Pietro Maximoff','Marvel','antybohater','Avengers','Nadnaturalnie szybki brat Wandy.',['superszybkość'],'X-Men #4 (1964)');
add('doctor-strange','Doctor Strange','Stephen Strange','Marvel','bohater','Mistyczni','Chirurg, który po utracie sprawności rąk został mistrzem sztuk mistycznych.',['zaklęcia','artefakty','portale'],'Strange Tales #110 (1963)');
add('wong','Wong','Wong','Marvel','bohater','Mistyczni','Zaufany partner Strange’a i mistrz sztuk mistycznych.',['magia','walka'],'Strange Tales #110 (1963)');
add('black-panther','Black Panther','T’Challa','Marvel','bohater','Wakanda','Król i obrońca Wakandy wyposażony w wiedzę i vibranium.',['wzmocnione zmysły','walka','vibranium'],'Fantastic Four #52 (1966)');
add('shuri','Shuri','Shuri','Marvel','bohater','Wakanda','Genialna wynalazczyni, siostra T’Challi i jedna z osób dziedziczących płaszcz Pantery.',['technologia','taktyka'],'Black Panther #2 (2005)');
add('ant-man','Ant-Man','Scott Lang','Marvel','bohater','Avengers','Były złodziej, który dzięki technologii Pyma potrafi zmniejszać rozmiar.',['zmiana rozmiaru','komunikacja z mrówkami'],'The Avengers #181 (1979)');
add('wasp','Wasp','Janet van Dyne','Marvel','bohater','Avengers','Założycielka Avengers, mogąca zmniejszać się i latać.',['zmiana rozmiaru','lot'],'Tales to Astonish #44 (1963)');
add('captain-marvel','Captain Marvel','Carol Danvers','Marvel','bohater','Kosmos','Kosmiczna bohaterka o potężnej energii i umiejętności lotu.',['lot','energia','siła'],'Marvel Super-Heroes #13 (1968)');
add('ms-marvel','Ms. Marvel','Kamala Khan','Marvel','bohater','Young Avengers','Nastoletnia bohaterka, której moce różnią się w komiksach i MCU.',['zmiennokształtność lub konstrukty światła'],'Captain Marvel #14 (2013)');
add('moon-knight','Moon Knight','Marc Spector','Marvel','antybohater','Uliczni','Wojownik powiązany z egipskim bogiem Chonsu, borykający się z tożsamością.',['walka','sprzęt','mistyczna więź'],'Werewolf by Night #32 (1975)');
add('daredevil','Daredevil','Matt Murdock','Marvel','bohater','Uliczni','Niewidomy prawnik z wyostrzonymi zmysłami, broniący Hell’s Kitchen.',['radarowy zmysł','walka'],'Daredevil #1 (1964)');
add('punisher','Punisher','Frank Castle','Marvel','antybohater','Uliczni','Mściciel stosujący zabójczą przemoc wobec przestępców.',['broń palna','taktyka'],'The Amazing Spider-Man #129 (1974)');
add('jessica-jones','Jessica Jones','Jessica Jones','Marvel','bohater','Uliczni','Prywatna detektyw posiadająca nadludzką siłę.',['siła','odporność'],'Alias #1 (2001)');
add('luke-cage','Luke Cage','Luke Cage','Marvel','bohater','Uliczni','Bohater o niezniszczalnej skórze i ogromnej sile.',['odporność','siła'],'Luke Cage, Hero for Hire #1 (1972)');
add('iron-fist','Iron Fist','Danny Rand','Marvel','bohater','Uliczni','Mistrz sztuk walki władający energią chi.',['żelazna pięść','walka'],'Marvel Premiere #15 (1974)');
add('deadpool','Deadpool','Wade Wilson','Marvel','antybohater','X-Men','Najemnik o niezwykłej regeneracji, znany z łamania czwartej ściany.',['regeneracja','broń','walka'],'New Mutants #98 (1991)');
add('wolverine','Wolverine','Logan / James Howlett','Marvel','antybohater','X-Men','Mutant z adamantowymi pazurami i potężnym czynnikiem gojącym.',['regeneracja','pazury','zmysły'],'The Incredible Hulk #180–181 (1974)');
add('professor-x','Professor X','Charles Xavier','Marvel','bohater','X-Men','Telepata, twórca szkoły dla mutantów.',['telepatia'],'X-Men #1 (1963)');
add('magneto','Magneto','Max Eisenhardt / Erik Lehnsherr','Marvel','antybohater','X-Men','Mutant panujący nad magnetyzmem, obrońca mutantów często stosujący radykalne metody.',['magnetyzm'],'X-Men #1 (1963)');
add('cyclops','Cyclops','Scott Summers','Marvel','bohater','X-Men','Dowódca X-Men, emitujący niszczycielskie promienie optyczne.',['promienie optyczne'],'X-Men #1 (1963)');
add('jean-grey','Jean Grey / Phoenix','Jean Grey','Marvel','bohater','X-Men','Telepatka i telekinetyczka powiązana z potęgą Phoenix.',['telepatia','telekineza'],'X-Men #1 (1963)');
add('storm','Storm','Ororo Munroe','Marvel','bohater','X-Men','Mutantka panująca nad zjawiskami pogodowymi.',['kontrola pogody'],'Giant-Size X-Men #1 (1975)');
add('rogue','Rogue','Anna Marie','Marvel','bohater','X-Men','Dotyk pozwala jej przejmować moce i wspomnienia innych.',['absorpcja mocy'],'Avengers Annual #10 (1981)');
add('gambit','Gambit','Remy LeBeau','Marvel','bohater','X-Men','Mutant ładujący przedmioty energią kinetyczną.',['energia kinetyczna','walka'],'Uncanny X-Men Annual #14 (1990)');
add('nightcrawler','Nightcrawler','Kurt Wagner','Marvel','bohater','X-Men','Akrobatyczny mutant teleportujący się w kłębach dymu.',['teleportacja','zwinność'],'Giant-Size X-Men #1 (1975)');
add('mystique','Mystique','Raven Darkhölme','Marvel','zloczynca','X-Men','Zmiennokształtna infiltratorka z własnym kodeksem.',['zmiana wyglądu'],'Ms. Marvel #16 (1978)');
add('beast','Beast','Hank McCoy','Marvel','bohater','X-Men','Genialny naukowiec o mutacji zwiększającej fizyczne możliwości.',['siła','zwinność','intelekt'],'X-Men #1 (1963)');
add('colossus','Colossus','Piotr Rasputin','Marvel','bohater','X-Men','Mutant zmieniający ciało w organiczną stal.',['stalowa skóra','siła'],'Giant-Size X-Men #1 (1975)');
add('iceman','Iceman','Bobby Drake','Marvel','bohater','X-Men','Mutant kontrolujący lód i temperaturę.',['lód','kontrola temperatury'],'X-Men #1 (1963)');
add('apocalypse','Apocalypse','En Sabah Nur','Marvel','zloczynca','X-Men','Starożytny mutant i zwolennik brutalnej ewolucji.',['modyfikacja ciała','technologia'],'X-Factor #5 (1986)');
add('thanos','Thanos','Thanos','Marvel','zloczynca','Kosmos','Tytan o kosmicznych ambicjach i obsesji potęgi.',['siła','kosmiczna technologia'],'Iron Man #55 (1973)');
add('galactus','Galactus','Galan','Marvel','zloczynca','Kosmos','Kosmiczna istota, której przetrwanie wymaga pochłaniania energii planet.',['moc kosmiczna'],'Fantastic Four #48 (1966)');
add('silver-surfer','Silver Surfer','Norrin Radd','Marvel','bohater','Kosmos','Były herold Galactusa, przemierzający kosmos na srebrnej desce.',['moc kosmiczna','lot'],'Fantastic Four #48 (1966)');
add('doctor-doom','Doctor Doom','Victor von Doom','Marvel','zloczynca','Fantastic Four','Władca Latverii łączący geniusz technologiczny i mistycyzm.',['zbroja','magia','intelekt'],'Fantastic Four #5 (1962)');
add('mr-fantastic','Mr. Fantastic','Reed Richards','Marvel','bohater','Fantastic Four','Genialny badacz o elastycznym ciele.',['rozciąganie','intelekt'],'Fantastic Four #1 (1961)');
add('invisible-woman','Invisible Woman','Sue Storm','Marvel','bohater','Fantastic Four','Bohaterka tworząca niewidzialne pola siłowe.',['niewidzialność','pola siłowe'],'Fantastic Four #1 (1961)');
add('human-torch','Human Torch','Johnny Storm','Marvel','bohater','Fantastic Four','Członek Fantastycznej Czwórki władający ogniem.',['ogień','lot'],'Fantastic Four #1 (1961)');
add('thing','The Thing','Ben Grimm','Marvel','bohater','Fantastic Four','Pilot o skalistym ciele i niezwykłej sile.',['odporność','siła'],'Fantastic Four #1 (1961)');
add('star-lord','Star-Lord','Peter Quill','Marvel','bohater','Guardians','Kosmiczny awanturnik i lider Strażników Galaktyki.',['broń','pilotaż'],'Marvel Preview #4 (1976)');
add('gamora','Gamora','Gamora','Marvel','bohater','Guardians','Wojowniczka wychowana przez Thanosa, która się mu sprzeciwia.',['walka','zwinność'],'Strange Tales #180 (1975)');
add('rocket','Rocket Raccoon','Rocket','Marvel','bohater','Guardians','Genialny konstruktor i strzelec w ciele modyfikowanego szopa.',['technologia','strzelectwo'],'Marvel Preview #7 (1976)');
add('groot','Groot','Groot','Marvel','bohater','Guardians','Roślinopodobny kosmita o niezwykłej regeneracji.',['regeneracja','wzrost'],'Tales to Astonish #13 (1960)');
add('nebula','Nebula','Nebula','Marvel','antybohater','Guardians','Wojowniczka związana z Thanosem, stopniowo odzyskująca niezależność.',['cybernetyka','walka'],'The Avengers #257 (1985)');
add('kang','Kang','Nathaniel Richards','Marvel','zloczynca','Kosmos','Podróżnik w czasie mający liczne wcielenia i linie czasowe.',['technologia czasu'],'The Avengers #8 (1964)');
add('ultron','Ultron','Ultron','Marvel','zloczynca','Avengers','Sztuczna inteligencja ewoluująca w zagrożenie dla ludzkości.',['robotyka','AI'],'The Avengers #54 (1968)');
add('red-skull','Red Skull','Johann Schmidt','Marvel','zloczynca','Avengers','Wróg Kapitana Ameryki i nazistowski zbrodniarz.',['strategia','broń'],'Captain America Comics #7 (1941)');
// DC — rodzina Batmana
add('batman','Batman','Bruce Wayne','DC','bohater','Bat-Family','Detektyw i mściciel, który po śmierci rodziców walczy z przestępczością Gotham.',['dedukcja','walka','technologia'],'Detective Comics #27 (1939)');
add('nightwing','Nightwing','Dick Grayson','DC','bohater','Bat-Family','Pierwszy Robin, który buduje własną tożsamość bohatera.',['akrobatyka','walka'],'Detective Comics #38 (1940)');
add('red-hood','Red Hood','Jason Todd','DC','antybohater','Bat-Family','Były Robin, którego tragiczna śmierć i powrót odmienią relację z Batmanem.',['walka','broń'],'Batman #357 (1983, Jason Todd)');
add('red-robin','Red Robin','Tim Drake','DC','bohater','Bat-Family','Detektyw, który sam odkrył tożsamość Batmana i Robina.',['dedukcja','walka'],'Batman #436 (1989)');
add('robin-damian','Robin','Damian Wayne','DC','bohater','Bat-Family','Syn Bruce’a i Talii, wychowany w Lidze Zabójców.',['walka','taktyka'],'Batman #655 (2006)');
add('batgirl','Batgirl / Oracle','Barbara Gordon','DC','bohater','Bat-Family','Bohaterka i wybitna analityczka, działająca także jako Oracle.',['hakerstwo','walka'],'Detective Comics #359 (1967, Batgirl)');
add('batwoman','Batwoman','Kate Kane','DC','bohater','Bat-Family','Niezależna obrończyni Gotham o wojskowym wyszkoleniu.',['walka','technologia'],'52 #7 (2006)');
add('alfred','Alfred Pennyworth','Alfred Pennyworth','DC','postac','Bat-Family','Opiekun i zaufany współpracownik Bruce’a Wayne’a.',['medycyna','logistyka'],'Batman #16 (1943)');
add('commissioner-gordon','Jim Gordon','James Gordon','DC','postac','Bat-Family','Komisarz policji i kluczowy sojusznik Batmana.',['śledztwa','dowodzenie'],'Detective Comics #27 (1939)');
add('joker','Joker','Różne tożsamości','DC','zloczynca','Bat-Family','Chaotyczny wróg Batmana, którego pochodzenie nie ma jednej kanonicznej wersji.',['manipulacja','zbrodnie','chemia'],'Batman #1 (1940)');
add('harley-quinn','Harley Quinn','Harleen Quinzel','DC','antybohater','Bat-Family','Była psychiatra, partnerka Jokera, później często niezależna antybohaterka.',['akrobatyka','walka'],'Batman: The Animated Series (1992)');
add('catwoman','Catwoman','Selina Kyle','DC','antybohater','Bat-Family','Włamywaczka i skomplikowana sojuszniczka Batmana.',['akrobatyka','skradanie'],'Batman #1 (1940)');
add('riddler','Riddler','Edward Nygma','DC','zloczynca','Bat-Family','Przestępca budujący zbrodnie wokół zagadek.',['łamigłówki','intelekt'],'Detective Comics #140 (1948)');
add('two-face','Two-Face','Harvey Dent','DC','zloczynca','Bat-Family','Były prokurator Gotham, rozdarty między dwiema osobowościami i losem.',['strategia','broń'],'Detective Comics #66 (1942)');
add('penguin','Penguin','Oswald Cobblepot','DC','zloczynca','Bat-Family','Boss przestępczy Gotham, kierujący podziemnymi interesami.',['kontakty','broń'],'Detective Comics #58 (1941)');
add('bane','Bane','Bane','DC','zloczynca','Bat-Family','Strateg o nadludzkiej sile, znany ze złamania Batmana.',['Venom','strategia','siła'],'Batman: Vengeance of Bane #1 (1993)');
add('poison-ivy','Poison Ivy','Pamela Isley','DC','antybohater','Bat-Family','Botaniczka związana z roślinami i ekoterroryzmem.',['rośliny','toksyny'],'Batman #181 (1966)');
add('scarecrow','Scarecrow','Jonathan Crane','DC','zloczynca','Bat-Family','Psycholog stosujący toksynę strachu.',['toksyna strachu'],'World’s Finest Comics #3 (1941)');
add('mr-freeze','Mr. Freeze','Victor Fries','DC','zloczynca','Bat-Family','Naukowiec wykorzystujący technologię kriogeniczną.',['zamrażanie','pancerz'],'Batman #121 (1959)');
add('raas-al-ghul','Ra’s al Ghul','Ra’s al Ghul','DC','zloczynca','Bat-Family','Nieśmiertelny strateg stojący na czele Ligi Zabójców.',['walka','Łazarzowe Źródła'],'Batman #232 (1971)');
add('talia','Talia al Ghul','Talia al Ghul','DC','antybohater','Bat-Family','Córka Ra’sa i matka Damiana Wayne’a.',['szpiegostwo','walka'],'Detective Comics #411 (1971)');
add('deathstroke','Deathstroke','Slade Wilson','DC','zloczynca','Titans','Zabójczy najemnik i strategiczny przeciwnik Tytanów.',['wzmocnione zdolności','broń'],'The New Teen Titans #2 (1980)');
// DC — Liga i kosmos
add('superman','Superman','Clark Kent / Kal-El','DC','bohater','Justice League','Ocalony z Kryptona, który dorasta na Ziemi i staje się symbolem nadziei.',['lot','siła','wzrok cieplny'],'Action Comics #1 (1938)');
add('supergirl','Supergirl','Kara Zor-El','DC','bohater','Super-Family','Kryptońska kuzynka Supermana, szukająca miejsca na Ziemi.',['lot','siła','wzrok cieplny'],'Action Comics #252 (1959)');
add('superboy','Superboy','Kon-El / Conner Kent','DC','bohater','Super-Family','Klon związany z dziedzictwem Supermana.',['siła','telekineza dotykowa'],'Adventures of Superman #500 (1993)');
add('lois-lane','Lois Lane','Lois Lane','DC','postac','Super-Family','Reporterka Daily Planet i wieloletnia partnerka Clarka.',['dziennikarstwo','odwaga'],'Action Comics #1 (1938)');
add('lex-luthor','Lex Luthor','Lex Luthor','DC','zloczynca','Super-Family','Genialny biznesmen i największy rywal Supermana.',['intelekt','technologia'],'Action Comics #23 (1940)');
add('general-zod','General Zod','Dru-Zod','DC','zloczynca','Super-Family','Kryptoński dowódca marzący o odbudowie potęgi Kryptona.',['moce Kryptonian'],'Adventure Comics #283 (1961)');
add('brainiac','Brainiac','Vril Dox / różne','DC','zloczynca','Super-Family','Kosmiczny kolekcjoner i niszczyciel światów.',['intelekt','technologia'],'Action Comics #242 (1958)');
add('wonder-woman','Wonder Woman','Diana z Themysciry','DC','bohater','Justice League','Amazonka walcząca o pokój i sprawiedliwość.',['siła','lassa prawdy','walka'],'All Star Comics #8 (1941)');
add('cheetah','Cheetah','Barbara Ann Minerva','DC','zloczynca','Justice League','Archeolożka przemieniona w drapieżną przeciwniczkę Wonder Woman.',['szybkość','pazury'],'Wonder Woman #7 (1987, Barbara Minerva)');
add('flash-barry','Flash','Barry Allen','DC','bohater','Justice League','Policyjny naukowiec połączony z Speed Force.',['superszybkość','Speed Force'],'Showcase #4 (1956)');
add('flash-wally','Flash','Wally West','DC','bohater','Justice League','Dawny Kid Flash, jeden z najważniejszych następców Barry’ego.',['superszybkość','Speed Force'],'The Flash #110 (1959)');
add('flash-jay','Flash','Jay Garrick','DC','bohater','Justice Society','Pierwszy Flash, bohater Złotej Ery komiksu.',['superszybkość'],'Flash Comics #1 (1940)');
add('reverse-flash','Reverse-Flash','Eobard Thawne','DC','zloczynca','Justice League','Wróg Barry’ego, wykorzystujący moc prędkości i podróże w czasie.',['superszybkość','podróże w czasie'],'The Flash #139 (1963)');
add('green-lantern-hal','Green Lantern','Hal Jordan','DC','bohater','Green Lantern Corps','Pilot i członek Korpusu Zielonych Latarni.',['pierścień mocy','lot'],'Showcase #22 (1959)');
add('green-lantern-john','Green Lantern','John Stewart','DC','bohater','Green Lantern Corps','Architekt i żołnierz o niezwykłej sile woli.',['pierścień mocy'],'Green Lantern #87 (1971)');
add('sinestro','Sinestro','Thaal Sinestro','DC','zloczynca','Green Lantern Corps','Były Green Lantern wykorzystujący strach jako broń.',['żółty pierścień'],'Green Lantern #7 (1961)');
add('aquaman','Aquaman','Arthur Curry','DC','bohater','Justice League','Władca Atlantydy o ogromnej sile i związku z oceanem.',['oddychanie pod wodą','siła','telepatia morska'],'More Fun Comics #73 (1941)');
add('mera','Mera','Mera','DC','bohater','Atlantyda','Królowa Atlantydy manipulująca wodą.',['hydrokineza'],'Aquaman #11 (1963)');
add('cyborg','Cyborg','Victor Stone','DC','bohater','Titans','Człowiek połączony z zaawansowanymi systemami cybernetycznymi.',['cybernetyka','komputery'],'DC Comics Presents #26 (1980)');
add('shazam','Shazam','Billy Batson','DC','bohater','Justice League','Chłopiec przemieniający się w potężnego bohatera dzięki magii.',['magia','siła','błyskawice'],'Whiz Comics #2 (1940)');
add('black-adam','Black Adam','Teth-Adam','DC','antybohater','Justice League','Starożytny wojownik obdarzony boską mocą, kierujący się własną sprawiedliwością.',['magia','lot','siła'],'The Marvel Family #1 (1945)');
add('martian-manhunter','Martian Manhunter','J’onn J’onzz','DC','bohater','Justice League','Marsjański telepata i zmiennokształtny obrońca Ziemi.',['telepatia','zmiana postaci','lot'],'Detective Comics #225 (1955)');
add('green-arrow','Green Arrow','Oliver Queen','DC','bohater','Justice League','Łucznik i obrońca spraw społecznych.',['łucznictwo','walka'],'More Fun Comics #73 (1941)');
add('black-canary','Black Canary','Dinah Lance','DC','bohater','Justice League','Wojowniczka ze śmiercionośnym krzykiem dźwiękowym.',['krzyk kanarka','walka'],'Justice League of America #75 (1969, Dinah Lance)');
add('zatanna','Zatanna','Zatanna Zatara','DC','bohater','Mistyczni','Czarodziejka wypowiadająca zaklęcia od tyłu.',['magia'],'Hawkman #4 (1964)');
add('john-constantine','John Constantine','John Constantine','DC','antybohater','Mistyczni','Brytyjski okultysta, którego zwycięstwa nierzadko mają wysoką cenę.',['okultyzm','oszustwa','rytuały'],'The Saga of the Swamp Thing #37 (1985)');
add('swamp-thing','Swamp Thing','Alec Holland / avatar Zieleni','DC','bohater','Mistyczni','Obrońca natury związany z mistyczną Zielenią.',['rośliny','regeneracja'],'Swamp Thing #1 (1972)');
add('darkseid','Darkseid','Uxas','DC','zloczynca','Nowi Bogowie','Kosmiczny tyran poszukujący Równania Antyżycia.',['promienie Omega','siła'],'Superman’s Pal Jimmy Olsen #134 (1970)');
add('doomsday','Doomsday','Doomsday','DC','zloczynca','Super-Family','Ewolucyjna machina zniszczenia, znana z walki ze Supermanem.',['siła','adaptacja'],'Superman: The Man of Steel #17 (1992)');
add('raven','Raven','Rachel Roth','DC','bohater','Titans','Empatyczna czarodziejka i córka demona Trigona.',['magia','empatia','portale'],'DC Comics Presents #26 (1980)');
add('starfire','Starfire','Koriand’r','DC','bohater','Titans','Tamarańska księżniczka władająca energią gwiazd.',['lot','strzały energii'],'DC Comics Presents #26 (1980)');
add('beast-boy','Beast Boy','Garfield Logan','DC','bohater','Titans','Zmiennokształtny członek Tytanów przybierający postacie zwierząt.',['przemiana w zwierzęta'],'Doom Patrol #99 (1965)');
add('blue-beetle','Blue Beetle','Jaime Reyes','DC','bohater','Titans','Nastolatek związany z kosmicznym skarabeuszem.',['żywa zbroja','broń energetyczna'],'Infinite Crisis #3 (2006)');
add('peacemaker','Peacemaker','Christopher Smith','DC','antybohater','Justice League','Bezwzględny samozwańczy obrońca pokoju.',['broń','walka'],'Fightin’ 5 #40 (1966)');
add('amanda-waller','Amanda Waller','Amanda Waller','DC','postac','Suicide Squad','Pragmatyczna organizatorka tajnych operacji Task Force X.',['strategia','wpływy'],'Legends #1 (1986)');
add('king-shark','King Shark','Nanaue','DC','antybohater','Suicide Squad','Człowiek-rekin często współpracujący z Suicide Squad.',['siła','gryzienie','odporność'],'Superboy #0 (1994)');
// INNE — odrębne franczyzy i wydawcy
add('invincible','Invincible','Mark Grayson','Inne','bohater','Invincible','Syn Viltrumity, który odkrywa, że ojciec ma plany inne niż ratowanie ludzkości.',['lot','siła','odporność'],'Invincible #1 (2003)');
add('omni-man','Omni-Man','Nolan Grayson','Inne','antybohater','Invincible','Viltrumita skrywający prawdziwe cele swojej obecności na Ziemi.',['lot','siła','odporność'],'Invincible #1 (2003)');
add('atom-eve','Atom Eve','Samantha Eve Wilkins','Inne','bohater','Invincible','Bohaterka mogąca reorganizować materię.',['manipulacja materią'],'Invincible #2 (2003)');
add('robot-invincible','Robot','Rudolph Connors / Rex','Inne','antybohater','Invincible','Genialny strateg kierujący robotycznymi ciałami.',['robotyka','strategia'],'Invincible #2 (2003)');
add('battle-beast','Battle Beast','Thokk','Inne','antybohater','Invincible','Wojownik poszukujący godnego siebie przeciwnika.',['siła','walka'],'Invincible #19 (2004)');
add('spawn','Spawn','Al Simmons','Inne','antybohater','Spawn','Zamordowany agent wraca jako piekielny wojownik.',['nekroplazma','łańcuchy','regeneracja'],'Spawn #1 (1992)');
add('hellboy','Hellboy','Anung Un Rama','Inne','bohater','Hellboy','Demon wychowany przez ludzi, pracujący jako badacz zjawisk paranormalnych.',['siła','Prawa Ręka Zagłady'],'San Diego Comic-Con Comics #2 (1993)');
add('abe-sapien','Abe Sapien','Abe Sapien','Inne','bohater','Hellboy','Amfibijny badacz i członek B.P.R.D.',['oddychanie pod wodą','zmysły'],'Hellboy: Seed of Destruction #1 (1994)');
add('leonardo','Leonardo','Leonardo','Inne','bohater','TMNT','Przywódca czterech Wojowniczych Żółwi Ninja, mistrz dwóch katan.',['ninjutsu','katany'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('raphael','Raphael','Raphael','Inne','bohater','TMNT','Impulsywny żółw ninja używający sai.',['ninjutsu','sai'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('donatello','Donatello','Donatello','Inne','bohater','TMNT','Genialny konstruktor żółwi, walczący kijem bō.',['technologia','bō'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('michelangelo','Michelangelo','Michelangelo','Inne','bohater','TMNT','Najbardziej beztroski żółw ninja, walczy nunchaku.',['ninjutsu','nunchaku'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('splinter','Splinter','Hamato Yoshi / szczur (zależnie od wersji)','Inne','postac','TMNT','Mistrz żółwi, którego pochodzenie zmienia się pomiędzy adaptacjami.',['ninjutsu','nauczanie'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('shredder','Shredder','Oroku Saki','Inne','zloczynca','TMNT','Wódz Klanu Stopy i osobisty wróg Splintera.',['ninjutsu','pancerz'],'Teenage Mutant Ninja Turtles #1 (1984)');
add('homelander','Homelander','John Gillman / inne dane','Inne','zloczynca','The Boys','Najsilniejszy członek Siódemki, którego publiczna fasada skrywa okrucieństwo.',['lot','siła','wzrok cieplny'],'The Boys #3 (2006)');
add('billy-butcher','Billy Butcher','William Butcher','Inne','antybohater','The Boys','Przywódca grupy zwalczającej skorumpowanych superbohaterów.',['strategia','walka'],'The Boys #1 (2006)');
add('starlight','Starlight','Annie January','Inne','bohater','The Boys','Bohaterka próbująca zachować zasady w skorumpowanym świecie.',['energia świetlna'],'The Boys #3 (2006)');
add('queen-maeve','Queen Maeve','Maggie Shaw','Inne','antybohater','The Boys','Członkini Siódemki, której idealizm zderza się z realiami korporacji.',['siła','odporność'],'The Boys #3 (2006)');
add('geralt','Geralt z Rivii','Geralt','Inne','bohater','Wiedźmin','Zmutowany łowca potworów, kierujący się własnym kodeksem.',['znaki','szermierka','eliksiry'],'Wiedźmin (opowiadanie, 1986)');
add('ciri','Ciri','Cirilla Fiona Elen Riannon','Inne','bohater','Wiedźmin','Dziedziczka Starszej Krwi, posiadająca niezwykłe zdolności.',['Starsza Krew','walka'],'Miecz przeznaczenia (1992)');
add('yennefer','Yennefer','Yennefer z Vengerbergu','Inne','bohater','Wiedźmin','Potężna czarodziejka, ważna postać w losach Geralta i Ciri.',['magia'],'Ostatnie życzenie (chronologia opowiadań)');
add('darth-vader','Darth Vader','Anakin Skywalker','Inne','zloczynca','Star Wars','Jedi, który przeszedł na ciemną stronę Mocy.',['Moc','miecz świetlny'],'Star Wars (film, 1977)');
add('luke-skywalker','Luke Skywalker','Luke Skywalker','Inne','bohater','Star Wars','Młody bohater uczący się dróg Jedi.',['Moc','miecz świetlny'],'Star Wars (film, 1977)');
add('ahsoka','Ahsoka Tano','Ahsoka Tano','Inne','bohater','Star Wars','Była uczennica Anakina, która wybrała własną drogę.',['Moc','walka'],'The Clone Wars (2008)');
add('obi-wan','Obi-Wan Kenobi','Obi-Wan Kenobi','Inne','bohater','Star Wars','Mistrz Jedi i mentor dwóch pokoleń Skywalkerów.',['Moc','miecz świetlny'],'Star Wars (film, 1977)');
add('palpatine','Emperor Palpatine','Sheev Palpatine','Inne','zloczynca','Star Wars','Lord Sithów manipulujący galaktyką.',['ciemna strona','błyskawice Mocy'],'The Empire Strikes Back (1980)');
add('goku','Son Goku','Kakarot','Inne','bohater','Dragon Ball','Saiyanin nieustannie przekraczający swoje granice.',['ki','teleportacja','transformacje'],'Dragon Ball (manga, 1984)');
add('vegeta','Vegeta','Vegeta','Inne','antybohater','Dragon Ball','Książę Saiyan, niegdyś przeciwnik, później sojusznik Goku.',['ki','transformacje'],'Dragon Ball (manga, 1988)');
add('frieza','Frieza','Frieza','Inne','zloczynca','Dragon Ball','Kosmiczny tyran i rywal Saiyan.',['ki','transformacje'],'Dragon Ball (manga, 1989)');
add('optimus-prime','Optimus Prime','Orion Pax / Optimus Prime','Inne','bohater','Transformers','Dowódca Autobotów, obrońca wolności.',['transformacja','broń energetyczna'],'The Transformers (1984)');
add('megatron','Megatron','Megatron','Inne','zloczynca','Transformers','Przywódca Deceptikonów.',['transformacja','broń energetyczna'],'The Transformers (1984)');
add('scorpion','Scorpion','Hanzo Hasashi / Kuai Liang','Inne','antybohater','Mortal Kombat','Wojownik o ognistych mocach; tożsamość różni się między liniami czasu.',['ogień','kunai'],'Mortal Kombat (1992)');
add('sub-zero','Sub-Zero','Bi-Han / Kuai Liang','Inne','antybohater','Mortal Kombat','Wojownik Lin Kuei panujący nad lodem, o wielu tożsamościach.',['kriomancja'],'Mortal Kombat (1992)');
add('liu-kang','Liu Kang','Liu Kang','Inne','bohater','Mortal Kombat','Obrońca Earthrealm; w nowych liniach czasu także bóg ognia.',['sztuki walki','ogień'],'Mortal Kombat (1992)');
const details = {};
const version = (name,medium,world,origin,turning,losses,abilities,works,year='') => ({name,medium,world,origin,turning,losses,abilities,works,year});
const official = (title,url) => ({title,url});
function D(id, data){details[id]=data;}
D('peter-parker',{
 bio:'Peter Benjamin Parker jest jednym z najbardziej ludzkich bohaterów Marvela. Łączy pracę, naukę i związki z obowiązkiem ratowania innych. To samo miano Spider-Mana noszą jednak postacie z odrębnych rzeczywistości, a historia Petera wielokrotnie była opowiadana na nowo.',
 origin:'W głównej komiksowej ciągłości młodego Petera gryzie napromieniowany pająk. Odkrywa nadludzką siłę, zręczność i możliwość chodzenia po ścianach; sam konstruuje wyrzutnie sieci. Początkowo myśli o sławie i pieniądzach. Nie powstrzymuje złodzieja, który następnie zabija wujka Bena. Wina i odpowiedzialność stają się podstawą jego drogi.',
 weaknesses:['zwykła ludzka podatność na obrażenia mimo nadludzkiej wytrzymałości','poczucie winy, obowiązki rodzinne i finansowe','zagrożenie dla bliskich po ujawnieniu tożsamości'],
 allies:['miles-morales','aunt-may','mary-jane','gwen-classic','iron-man'],enemies:['norman-osborn','doc-ock','venom','mysterio','vulture'],
 events:['Ukąszenie przez pająka i odkrycie mocy','Zaniechanie zatrzymania złodzieja','Śmierć wujka Bena w głównej komiksowej genezie','Przyjęcie odpowiedzialności za innych','Liczne alternatywne losy w MCU, kinie i grach'],
 variants:[
 version('Peter Parker — komiksy główne','Komiks','Marvel, Ziemia-616','Ukąszony przez napromieniowanego pająka podczas pokazu naukowego; buduje własne wyrzutnie sieci.','Pozwala uciec złodziejowi, który później zabija Bena Parkera. Od tej chwili traktuje moce jako zobowiązanie.','Ben Parker ginie podczas genezy; los cioci May w komiksach zmienia się w różnych historiach, retconach i alternatywnych liniach.','Siła, refleks, pajęczy zmysł, przyleganie do powierzchni; techniczne wyrzutnie sieci.','Amazing Fantasy #15; The Amazing Spider-Man', '1962'),
 version('Ultimate Spider-Man — Peter','Komiks','Ultimate, Ziemia-1610 (oryginalna)','Nastolatek zostaje ukąszony przez genetycznie zmodyfikowanego pająka firmy Oscorp.','Śmierć wujka Bena oraz wybory Petera prowadzą go do roli bohatera.','W tej ciągłości Peter ginie podczas starcia z przeciwnikami; jego dziedzictwo inspiruje Milesa Moralesa.','Pajęcze zdolności i wyrzutnie sieci.','Ultimate Spider-Man (2000); The Death of Spider-Man','2000–2011'),
 version('Spider-Man — trylogia Sama Raimiego','Film','Filmy 2002–2007, osobna ciągłość','Pająk zmodyfikowany genetycznie gryzie Petera podczas szkolnej wycieczki. W tej wersji sieć wytwarzana jest organicznie.','Peter przepuszcza złodzieja po konflikcie z organizatorem walk; ten później zabija wujka Bena.','Ben umiera w pierwszym filmie; May żyje w trylogii. W „No Way Home” ten Peter wspomina utratę Bena.','Organiczne sieci, siła, refleks, pajęczy zmysł.','Spider-Man (2002), Spider-Man 2 (2004), Spider-Man 3 (2007)','2002–2007'),
 version('The Amazing Spider-Man — Peter','Film','Filmy Marca Webba, osobna ciągłość','Ukąszenie przez genetycznie zmienionego pająka w Oscorp; Peter buduje mechaniczne wyrzutnie.','Po kłótni Peter nie powstrzymuje przestępcy; wujek Ben ginie w następstwie późniejszych wydarzeń.','W drugim filmie ginie Gwen Stacy. W „No Way Home” Peter wciąż mierzy się z tą stratą.','Siła, zmysł pajęczy, sieci z urządzeń własnej konstrukcji.','The Amazing Spider-Man (2012), The Amazing Spider-Man 2 (2014)','2012–2014'),
 version('Peter Parker — MCU','Film','Marvel Cinematic Universe (oznaczenie 616 w filmach MCU)','Ukąszenie nie jest pokazane na ekranie. Peter ma moce już podczas spotkania z Tonym Starkiem w „Civil War”.','W „No Way Home” śmierć cioci May staje się szczególnie ważnym momentem dojrzewania bohatera i jego rozumienia odpowiedzialności.','May ginie wskutek ataku Zielonego Goblina. Śmierć wujka Bena nie jest w kinowym MCU pokazana jako geneza ani wyjaśniona tak jednoznacznie jak u Raimiego.','Pajęcze moce, mechaniczne sieci, początkowo także pancerze Starka.','Captain America: Civil War; Homecoming; Far From Home; No Way Home','2016–2021'),
 version('Peter B. Parker — Spider-Verse','Animacja','Filmowe Spider-Verse, osobna wersja Petera','Starszy, zmęczony Spider-Man ze świata równoległego ma klasyczne pajęcze zdolności.','Po osobistym kryzysie zostaje mentorem Milesa i odzyskuje wiarę w relacje.','Przeżywa trudności w małżeństwie; nie jest to Peter, który ginie w świecie Milesa w pierwszym filmie.','Pajęczy zmysł, siła, sieci, doświadczenie.','Spider-Man: Into the Spider-Verse; Across the Spider-Verse','2018–2023'),
 version('Peter Parker — gry Insomniac','Gra','Ziemia-1048 / Marvel’s Spider-Man','Peter ma już za sobą lata działalności, kiedy zaczyna się pierwsza gra; klasyczna geneza nie jest w niej szczegółowo odtwarzana.','Walcząc z epidemią Devil’s Breath musi wybierać między ratowaniem May a wyprodukowaniem szczepionki dla mieszkańców.','Ciocia May umiera w grze Marvel’s Spider-Man (2018). To inny przebieg zdarzeń niż MCU i inne filmy.','Akrobatyka, sieci, gadżety, później także zdolności związane z symbiontem (zależnie od gry).','Marvel’s Spider-Man (2018); Marvel’s Spider-Man 2 (2023)','2018–2023'),
 version('Spider-Man — serial z 1994 r.','Animacja','Spider-Man: The Animated Series','Peter ma moce pająka; w kolejnych odcinkach poznajemy jego dawne doświadczenia.','Odpowiedzialność po utracie wujka Bena jest istotna, lecz serial rozwija też motyw wielu alternatywnych Spider-Manów.','Adaptacja ma własną chronologię i wątki; nie należy wprost przypisywać jej tragedii z późniejszych filmów.','Klasyczne pajęcze moce i wyrzutnie sieci.','Spider-Man: The Animated Series','1994–1998'),
 version('The Spectacular Spider-Man','Animacja','Serial animowany, osobna adaptacja','Nastoletni Peter rozwija działalność Spider-Mana i mierzy się z nauką, pracą oraz Oscorpem.','Śmierć Bena stanowi fundament odpowiedzialności, ale serial kładzie nacisk na dojrzewanie i narastające konflikty.','Historia została przerwana po dwóch sezonach; nie należy dopisywać wydarzeń z innych adaptacji.','Pajęcze zdolności, sieci, szybkie reakcje.','The Spectacular Spider-Man','2008–2009'),
 version('Spider-Man — serial japoński','Serial','Spider-Man (Toei), osobna ciągłość','Takuya Yamashiro, a nie Peter Parker, otrzymuje zdolności od kosmity z planety Spider.','Motyw zemsty za ojca i walka z Iron Cross Army nadają tej wersji inną genezę.','Nie dotyczy go historia wujka Bena jako źródło przemiany.','Pajęcze umiejętności, specjalny kostium i ogromny robot Leopardon.','Spider-Man (Toei)','1978–1979')
 ],
 sources:[official('Marvel: Spider-Man (profil komiksowy)','https://www.marvel.com/characters/spider-man-peter-parker/in-comics'),official('Marvel: Historia Petera Parkera','https://www.marvel.com/characters/spider-man-peter-parker/in-comics/profile/')]
});
D('miles-morales',{
 bio:'Miles Gonzalo Morales nie jest młodszym Peterem Parkerem ani jedną z jego alternatywnych twarzy. To samodzielny Spider-Man, którego wybory, rodzina, straty i specjalne moce budują osobną legendę.',
 origin:'W oryginalnym Ultimate Universe Miles zostaje ukąszony przez pająka zmodyfikowanego przez Oscorp. Początkowo nie chce być bohaterem. Śmierć Petera Parkera z jego świata skłania go do przejęcia odpowiedzialności i miana Spider-Mana.',
 weaknesses:['brak wieloletniego doświadczenia w początkowych historiach','próby ukrywania tajemnicy przed rodziną','zmienny stopień panowania nad wyładowaniami bioelektrycznymi'],
 allies:['peter-parker','gwen-stacy','aunt-may'],enemies:['kingpin','norman-osborn'],
 events:['Ukąszenie zmienionego pająka','Śmierć Ultimate Petera i decyzja o działaniu','Spotkanie z innymi Spider-Manami','Rozwój osobnych mocy: kamuflażu i venom blast'],
 variants:[
 version('Miles Morales — oryginalne Ultimate','Komiks','Marvel, Ziemia-1610 (oryginalna)','Genetycznie zmodyfikowany pająk przemieszcza się do mieszkania jego wujka Aarona. Miles nabywa zdolności, których nie od razu rozumie.','Po śmierci miejscowego Petera Parkera Miles czuje, że mógł wcześniej pomóc i zostaje nowym Spider-Manem.','Nie ma „swojego” wujka Bena jako źródła genezy. Relacja z Aaronem Davisem, Prowlerem, jest wyjątkowo istotna.','Klasyczne moce pajęcze, niewidzialność, bioelektryczne wyładowania.','Ultimate Fallout #4; Ultimate Comics: Spider-Man','2011'),
 version('Miles Morales — po Secret Wars','Komiks','Marvel, główna Ziemia-616 po zmianach multiwersum','Miles trafia do odtworzonego głównego świata Marvela, zachowując swoją tożsamość Spider-Mana.','Współpracuje z Peterem, Champions i innymi bohaterami, coraz bardziej niezależnie.','To ciąg dalszy komiksowej drogi Milesa, a nie adaptacja filmowego Milesa z Brooklyn Visions Academy.','Kamuflaż, venom blast i zwinność.','Spider-Man (2016); Miles Morales: Spider-Man','2015+'),
 version('Miles — filmy Spider-Verse','Animacja','Filmowa Ziemia-1610B (odrębna od komiksowej 1610)','Zostaje ugryziony przez pająka pochodzącego z Ziemi-42. Poznaje alternatywnego Petera Parkera i następnie Petera B. Parkera.','Śmierć Spider-Mana z jego świata i nauka od pozostałych bohaterów prowadzą do jego własnego „skoku wiary”.','W filmach jego ojciec Jefferson żyje w pierwszej części. Ważna jest groźba jego utraty, nie śmierć Bena Parkera.','Kamuflaż, wyładowania bioelektryczne, sieci z urządzeń.','Into the Spider-Verse; Across the Spider-Verse','2018–2023'),
 version('Miles G. Morales — Prowler','Animacja','Filmowa Ziemia-42','Nie zostaje ukąszony przez pająka, który trafia do świata filmowego Milesa 1610B.','W odmiennych okolicznościach przejmuje rolę Prowlera.','Jego ojciec nie żyje; nie należy utożsamiać tej postaci z głównym filmowym Milesem.','Gadżety i zbroja Prowlera, brak typowych pajęczych mocy.','Across the Spider-Verse','2023'),
 version('Miles — gry Insomniac','Gra','Ziemia-1048','Po śmierci ojca Jeffersona Davisa i zdobyciu mocy Miles uczy się od Petera, ale rozwija własną drogę.','W Marvel’s Spider-Man: Miles Morales chroni Harlem przed zagrożeniem Roxxon i Tinkerera.','W tej ciągłości matka Rio żyje, a losy Phin Mason stanowią ważny punkt jego historii.','Kamuflaż, venom blast, sieci.','Marvel’s Spider-Man (2018); Miles Morales (2020); Spider-Man 2 (2023)','2018–2023')
 ],sources:[official('Marvel: Miles Morales','https://www.marvel.com/characters/spider-man-miles-morales/'),official('Marvel: profil komiksowy Milesa','https://www.marvel.com/characters/spider-man-miles-morales/in-comics')]
});
D('gwen-stacy',{
 bio:'Gwen Stacy z Ziemi-65 to bohaterka zupełnie inna od Gwen z Ziemi-616. W jej świecie to Gwen zostaje ukąszona przez pająka, a Peter Parker nie zostaje Spider-Manem. Muzyka, więź z ojcem i poczucie winy kształtują jej charakter.',
 origin:'Po ukąszeniu przez napromieniowanego pająka Gwen zostaje Spider-Woman. Przyjaciel Peter, chcąc mieć podobne moce i nie być już bezradnym, przeprowadza eksperyment, przemienia się w Jaszczura i ginie po konfrontacji z Gwen.',
 weaknesses:['poczucie winy po śmierci Petera','konflikt z ojcem — policjantem George’em Stacym','zależność od symbionta w części późniejszych komiksów'],allies:['miles-morales','peter-parker'],enemies:['kingpin'],
 events:['Gwen otrzymuje moce zamiast Petera','Peter staje się Jaszczurem i ginie','Ojciec ściga Spider-Woman, nie znając jej tożsamości','Gwen ujawnia ojcu, kim jest','Podróże między światami Spider-Verse'],
 variants:[
 version('Spider-Gwen / Ghost-Spider','Komiks','Marvel, Ziemia-65','Pająk gryzie Gwen, nie Petera. Gwen jest perkusistką zespołu The Mary Janes.','Peter próbuje sztucznie zdobyć moce, staje się Jaszczurem i umiera; Gwen jest obwiniana o jego śmierć.','W jej historii nie umiera wujek Ben jako punkt zwrotny Spider-Mana. To śmierć Petera nadaje jej wyborom ciężar moralny.','Pajęcze zmysły, siła i zwinność; w części historii dodatkowo więź z symbiontem.','Edge of Spider-Verse #2; Spider-Gwen','2014+'),
 version('Ghost-Spider — filmy animowane','Animacja','Filmowe Spider-Verse, wersja Gwen / Ziemia-65','Gwen zdobywa moce pająka; jej przyjaciel Peter przemienia się w Jaszczura i ginie w walce.','Odtrącenie przez ojca i spotkanie z Milesem stają się istotnymi elementami jej rozwoju.','Różnice w szczegółach, relacjach i podróżach między światami odróżniają filmy od komiksów.','Pajęcze zdolności, sieci, duża zwinność.','Into the Spider-Verse; Across the Spider-Verse','2018–2023'),
 version('Gwenom','Komiks','Ziemia-65, etap historii Gwen','Po utracie mocy Gwen wiąże się z syntetycznym symbiontem, aby je odzyskać.','Symbiont wzmacnia gniew Gwen i prowadzi ją ku brutalniejszym decyzjom.','Nie jest to Gwen z głównej Ziemi-616 ani osobna osoba z filmu.','Zdolności pajęcze zapewniane i wzmacniane przez symbiont.','Spider-Gwen (2015), wątek Gwenom','2017+')
 ],sources:[official('Marvel: Ghost-Spider — geneza i biografia','https://www.marvel.com/characters/ghost-spider-gwen-stacy/in-comics'),official('Marvel: profil Gwen Stacy','https://www.marvel.com/characters/spider-woman-gwen-stacy/in-comics/profile')]
});
D('miguel-ohara',{
 bio:'Miguel O’Hara jest genetykiem z dystopijnej przyszłości roku 2099. Nie ma związku z typową historią nastolatka ugryzionego podczas pokazu. Jego powstanie jest konsekwencją eksperymentów biotechnologicznych i konfliktu z korporacją Alchemax.',
 origin:'Gdy Miguel próbuje uwolnić się od uzależniającego środka Rapture, wykorzystuje urządzenie do przepisania własnego DNA. Sabotaż sprawia, że jego kod genetyczny miesza się z materiałem pająka i rozwija odmienne zdolności.',
 weaknesses:['potężni wrogowie korporacyjni','nadwrażliwość na światło w komiksach','odpowiedzialność za skutki eksperymentów i manipulacji'],allies:['peter-parker','miles-morales'],enemies:['venom'],
 events:['Praca w Alchemax','Próba zresetowania DNA','Sabotaż urządzenia i narodziny Spider-Mana 2099','Walka z dominacją megakorporacji','Konflikty o ochronę multiwersum w adaptacji filmowej'],
 variants:[
 version('Miguel O’Hara — komiksy Marvel 2099','Komiks','Marvel, Ziemia-928','Nie zostaje zwyczajnie ugryziony. Po sabotażu urządzenia eksperymentalnego uzyskuje domieszkę pajęczego DNA.','Zrywa z Alchemax i staje się obrońcą Nueva York.','Wujek Ben i ciocia May nie są elementami jego genezy.','Ostre pazury, kły z jadem, przyczepność, siła; w odróżnieniu od Petera zwykle nie ma klasycznego pajęczego zmysłu.','Spider-Man 2099 (1992)','1992+'),
 version('Miguel — Across the Spider-Verse','Animacja','Filmowe Spider-Verse 2099','Film przedstawia Miguela jako lidera Spider-Society; nie opowiada szczegółowo jego eksperymentu z komiksu.','Traci alternatywną rodzinę po wejściu do rzeczywistości, w której zajmuje miejsce innego siebie.','Ta tragedia napędza jego poglądy o tzw. wydarzeniach kanonicznych — nie jest to komiksowa geneza Ziemi-928.','Pazury, ogromna siła, zaawansowana technologia multiwersalna.','Spider-Man: Across the Spider-Verse','2023')
 ],sources:[official('Marvel: Spider-Man 2099','https://www.marvel.com/characters/spider-man-2099-miguel-o-hara')]
});
D('venom',{
 bio:'Venom jest symbiontem: pozaziemską istotą wiążącą się z nosicielem. Najsłynniejszym jest Eddie Brock, ale filmowe i growe wcielenia mogą łączyć organizm z innymi ludźmi. Dlatego „Venom” to nie zawsze ta sama osoba.',
 origin:'W komiksach symbiont najpierw łączy się z Peterem Parkerem, a następnie trafia do Eddiego Brocka, którego uraza wobec Petera podsyca konflikt. W innych mediach kolejność i źródło symbionta są inne.',
 weaknesses:['wiele wersji reaguje na silny dźwięk i wysoką temperaturę','konflikt woli między symbiontem a nosicielem'],allies:['peter-parker'],enemies:['carnage','peter-parker'],
 variants:[
 version('Venom — Eddie Brock','Komiks','Marvel, Ziemia-616','Pozaziemski symbiont wcześniej noszony przez Petera wiąże się z Eddiem, łącząc obie niechęci do Spider-Mana.','Od złoczyńcy ewoluuje ku antybohaterowi; relacja gospodarza i organizmu zmienia się przez lata.','Nie jest to pochodzenie tożsame z filmem z 2018 r.','Siła, sieci, zmiennokształtność, regeneracja.','The Amazing Spider-Man #300; Venom: Lethal Protector','1988+'),
 version('Venom — Spider-Man 3','Film','Trylogia Raimiego','Czarny symbiont trafia na Ziemię z meteorytem i początkowo wzmacnia Petera, później wiąże się z Eddiem Brockiem.','Rozpad związku Petera z symbiontem jest kluczem do jego dalszego rozwoju.','Filmowa wersja ma osobny finał i nie kontynuuje komiksowej historii Eddiego.','Zmiennokształtność, sieci, siła.','Spider-Man 3','2007'),
 version('Venom — filmy z Tomem Hardym','Film','Sony Spider-Man Universe / osobna seria','Symbiont przybywa na Ziemię jako obiekt badań Life Foundation i łączy się z dziennikarzem Eddiem Brockiem.','Od wzajemnej niechęci przechodzą do współpracy, walcząc z innymi symbiontami.','To odrębna filmowa geneza; Peter Parker nie jest pokazany jako wcześniejszy nosiciel.','Siła, transformacje, regeneracja.','Venom (2018); Let There Be Carnage (2021); The Last Dance (2024)','2018–2024'),
 version('Venom — gry Insomniac','Gra','Ziemia-1048','Symbiont zostaje związany z Harrym Osbornem, a później z Peterem; relacja ewoluuje w wielkie zagrożenie.','Dramat Harry’ego i konflikt z Peterem prowadzą do wydarzeń drugiej gry.','Głównym hostem Venoma w kulminacji gry jest Harry, nie Eddie Brock.','Symbiotyczna broń, siła, regeneracja.','Marvel’s Spider-Man 2','2023')
 ]
});
D('aunt-may',{
 bio:'May Parker jest jedną z najważniejszych osób w życiu Petera. Jej rola, wiedza o jego tożsamości oraz ostateczny los są różne w komiksach, filmach i grach.',
 origin:'W większości historii May i Ben wychowują osieroconego Petera. May nie musi ginąć, aby Peter stał się Spider-Manem.',
 allies:['peter-parker','uncle-ben','mary-jane'],
 variants:[
 version('May — komiksy Ziemi-616','Komiks','Marvel, Ziemia-616','Wychowuje Petera razem z Benem; po śmierci męża pozostaje dla niego ważną rodziną.','W wielu historiach przeżywa, pomaga Peterowi i staje się bardziej samodzielna.','Komiksowe śmierci, pozorne śmierci i retcony nie są jedną prostą chronologią.','Empatia, wytrwałość.','The Amazing Spider-Man','1962+'),
 version('May — MCU','Film','MCU','Młodsza niż w wielu komiksach, wspiera działalność Petera i pomaga potrzebującym.','Ginąc podczas wydarzeń „No Way Home”, przekazuje Peterowi ideę odpowiedzialności.','W tej ekranowej ciągłości to jej śmierć, nie pokazana na ekranie śmierć Bena, jest kluczowym punktem zwrotnym trzeciego filmu.','Odwaga i empatia.','Spider-Man: Homecoming; Far From Home; No Way Home','2017–2021'),
 version('May — gry Insomniac','Gra','Ziemia-1048','Pracuje w FEAST i wspiera ludzi w kryzysie.','Umiera wskutek epidemii Devil’s Breath, gdy Peter podejmuje bolesną decyzję o użyciu lekarstwa dla wielu innych ludzi.','To odrębna tragedia niż wydarzenia MCU.','Wsparcie społeczności.','Marvel’s Spider-Man','2018')
 ]
});
D('batman',{
 bio:'Bruce Wayne przekształca traumę po zabójstwie rodziców w wieloletnią misję obrony Gotham. Nie dysponuje supermocami, lecz wiedzą detektywistyczną, sztukami walki, technologią i środkami finansowymi. W różnych epokach komiksowych i adaptacjach ta sama tragedia prowadzi do różnych wersji Mrocznego Rycerza.',
 origin:'Po tym, jak Thomas i Martha Wayne giną podczas napadu na oczach małego Bruce’a, chłopiec postanawia walczyć z przestępczością. W dorosłym życiu uczy się walki i dedukcji, wraca do Gotham i przyjmuje symbol nietoperza.',
 weaknesses:['brak nadnaturalnej odporności','trauma i obsesyjna kontrola','zagrożenia wymierzone w rodzinę i sprzymierzeńców'],allies:['alfred','commissioner-gordon','nightwing','batgirl','robin-damian','superman'],enemies:['joker','two-face','bane','riddler','raas-al-ghul'],
 events:['Zabójstwo Thomasa i Marthy Wayne’ów','Szkolenie i powrót do Gotham','Powstanie Bat-Family','Śmierć Jasona Todda w historii A Death in the Family','Złamanie kręgosłupa przez Bane’a w Knightfall'],
 variants:[
 version('Batman — komiksy główne','Komiks','DC, główna ciągłość (różne epoki i restarty)','Śmierć rodziców i intensywne szkolenie prowadzą Bruce’a do rozpoczęcia walki z przestępczością.','Przyjmuje Dicka Graysona jako Robina, później tworzy rozległą Bat-Family.','Tragiczne losy Jasona Todda i innych podopiecznych zmieniają metody Batmana.','Śledztwa, przygotowanie, walka, gadżety.','Detective Comics #27 i #33; Batman: Year One; The Long Halloween','1939+'),
 version('Batman — trylogia Nolana','Film','Batman Begins / The Dark Knight / The Dark Knight Rises','Po śmierci rodziców Bruce szkoli się za granicą, poznaje Ligę Cieni i wraca do Gotham.','Konfrontacja z Jokerem i decyzje związane z Harveyem Dentem zmieniają obraz bohatera.','Rachel Dawes ginie w „Mrocznym Rycerzu”; wujek Ben nie ma związku z tą historią.','Sprzęt Wayne Enterprises, dedukcja, walka.','Batman Begins (2005); The Dark Knight (2008); The Dark Knight Rises (2012)','2005–2012'),
 version('Batman — filmy Tima Burtona','Film','Batman (1989) i Batman Returns (1992)','Bruce działa już jako Batman; geneza zostaje powiązana z tragiczną śmiercią rodziców.','W filmie z 1989 r. zabójcą Wayne’ów okazuje się młody Jack Napier, późniejszy Joker.','To szczegół charakterystyczny tej adaptacji, nie reguła wszystkich komiksów.','Technologia, walka, Batmobil.','Batman (1989); Batman Returns (1992)','1989–1992'),
 version('Batman — The Batman','Film','Film Matta Reevesa, oddzielna ciągłość','Bruce jest w drugim roku działalności; śmierć rodziców pozostaje źródłem jego misji.','Śledztwo w sprawie Riddlera uczy go, że Gotham potrzebuje także nadziei, a nie tylko zemsty.','Film nie jest częścią trylogii Nolana ani głównej ciągłości DCU.','Detektywistyka, walka, gadżety.','The Batman','2022'),
 version('Batman — DCAU','Animacja','Batman: The Animated Series / Justice League','W stylizowanym Gotham Batman współpracuje z Alfredem i komisarzem Gordonem, później z Ligą Sprawiedliwości.','Tragedia rodziców pozostaje podstawą jego misji; serial buduje rozbudowaną galerię antagonistów.','To inna ciągłość niż filmy aktorskie i komiksy New 52.','Taktyka, detektywistyka, technologia.','Batman: The Animated Series; Justice League','1992–2006'),
 version('Batman — Flashpoint','Komiks','DC, alternatywna linia Flashpoint','W zmienionej rzeczywistości ginie Bruce Wayne, a jego ojciec Thomas staje się Batmanem.','Thomas działa znacznie brutalniej niż zwykły Batman.','Martha Wayne staje się w tej linii Jokerem. To NIE Bruce Wayne w kolejnym kostiumie.','Broń, taktyka, medycyna.','Flashpoint (2011)','2011')
 ],sources:[official('DC: Batman — oficjalny profil','https://www.dc.com/characters/batman'),official('DC: Ewolucja genezy Batmana','https://www.dc.com/blog/2023/09/13/the-evolution-of-batman-s-origin')]
});
D('joker',{
 bio:'Joker jest jedną z najbardziej niejednoznacznych postaci DC. W komiksach często nie sposób wskazać jednej wiarygodnej wersji jego przeszłości. W filmach jego pochodzenie zmienia się radykalnie: od gangstera po samotnego komika.',
 origin:'Komiksy prezentowały różne opowieści o chemikaliach, Red Hoodzie, przestępstwie i tragediach. Część z nich nie jest pewnym, jedynym wyjaśnieniem. Nie należy traktować Arthura Flecka z filmu 2019 jako komiksowego Jokera.',
 weaknesses:['ludzka fizyczna podatność na obrażenia','obsesja na punkcie Batmana','nieprzewidywalność własnych planów'],allies:['harley-quinn'],enemies:['batman','commissioner-gordon'],
 variants:[
 version('Joker — różne komiksy','Komiks','DC, główne i alternatywne ciągłości','W „The Killing Joke” pojawia się możliwa opowieść o nieudanym komiku i upadku do chemikaliów.','Zależność między Jokerem a Batmanem definiuje większość jego historii.','Sam Joker podaje czasem sprzeczne wersje swojej przeszłości; nie istnieje jedna pewna geneza dla wszystkich opowieści.','Manipulacja, broń chemiczna, przestępczy geniusz.','Batman #1; The Killing Joke; Death of the Family','1940+'),
 version('Joker — The Dark Knight','Film','Trylogia Nolana','Historia pochodzenia jest ukryta. Joker podaje wzajemnie sprzeczne historie o bliznach.','Chce udowodnić, że każdy pod wpływem presji może porzucić zasady.','Nie jest Jackiem Napierem z filmu 1989 ani Arthurem Fleckiem z 2019.','Psychologiczna manipulacja, terroryzm, planowanie.','The Dark Knight','2008'),
 version('Jack Napier — Joker','Film','Batman (1989)','Gangster Jack Napier wpada do chemikaliów podczas starcia z Batmanem.','Wygląd i przemiana stają się podstawą jego nowej tożsamości.','W tej wersji to Jack zabił wcześniej rodziców Bruce’a Wayne’a.','Broń chemiczna, przestępcze kontakty.','Batman','1989'),
 version('Arthur Fleck — Joker','Film','Joker (2019), oddzielny świat','Arthur, odrzucony i niestabilny psychicznie komik, przeobraża się w symbol społecznego chaosu.','Przemoc i medialny rozgłos prowadzą do powstania mitu Jokera.','Nie jest to historia Jokera z filmów o Batmanie Nolana.','Ludzka postać, przemoc.','Joker (2019); Joker: Folie à Deux (2024)','2019–2024'),
 version('Joker — serial animowany','Animacja','DCAU','Znany jako przestępca związany z Batmanem i Harley Quinn.','Konflikt z Batmanem i jego środowiskiem trwa przez kolejne animacje.','Geneza i charakterystyczny humor różnią się od mrocznych filmów aktorskich.','Gadżety, pułapki, manipulacja.','Batman: The Animated Series; Batman Beyond: Return of the Joker','1992–2000')
 ]
});
D('harley-quinn',{
 bio:'Dr Harleen Quinzel zaczynała jako psychiatra w Arkham, jednak toksyczna relacja z Jokerem doprowadziła ją do świata przestępczego. Z biegiem lat wiele wersji Harley wyrywa się spod jego wpływu i działa samodzielnie.',
 origin:'Harley zadebiutowała w animacji, a dopiero potem została zaadaptowana do komiksów. Charakter jej przemiany — od manipulacji psychicznej po wypadek w substancjach chemicznych — zależy od wersji.',
 weaknesses:['impulsywność','toksyczne więzi i trauma','brak stałej nadludzkiej odporności w wielu wersjach'],allies:['poison-ivy','catwoman'],enemies:['batman','joker'],
 variants:[
 version('Harley — Batman: The Animated Series','Animacja','DCAU','Psychiatra pracująca w Arkham zakochuje się w Jokerze i zostaje jego wspólniczką.','Jej oddanie zostaje wielokrotnie wykorzystane; przyjaźń z Poison Ivy poszerza jej świat.','Debiut postaci nastąpił w telewizji, nie na kartach klasycznego komiksu.','Akrobatyka, gadżety, nieprzewidywalność.','Batman: The Animated Series','1992'),
 version('Harley — główne komiksy','Komiks','DC, w tym New 52 i Rebirth','Harleen porzuca karierę medyczną, stopniowo zrywa z Jokerem i buduje własne życie.','W wielu seriach przechodzi od złoczyńczyni do antybohaterki.','Szczegóły wypadku z chemikaliami i związku z Jokerem zależą od danej ciągłości.','Walka, akrobatyka, odporność w wybranych wersjach.','Harley Quinn (serie komiksowe)','1999+'),
 version('Harley — filmy DCEU','Film','Suicide Squad / Birds of Prey / The Suicide Squad','Psychiatra Arkham poznaje Jokera, a potem z nim zrywa i szuka autonomii.','W „Birds of Prey” rozstanie stanowi punkt wyjścia własnej drogi.','Filmowy wizerunek ma inną historię niż wersja animowana.','Walka, kij bejsbolowy, młot, akrobatyka.','Suicide Squad (2016); Birds of Prey (2020); The Suicide Squad (2021)','2016–2021')
 ]
});
D('superman',{
 bio:'Kal-El jako niemowlę zostaje wysłany z umierającego Kryptona na Ziemię. Wychowywany przez rodzinę Kentów w Smallville, łączy niezwykłe moce z pragnieniem pomocy ludziom. Kolejne wersje różnią się szczegółami Kryptona, śmiercią opiekunów i publiczną rolą Clarka.',
 origin:'Jor-El i Lara ratują syna przed katastrofą Kryptona. Na Ziemi Martha i Jonathan Kent nadają mu imię Clark, uczą współczucia i skromności. Zdolności rozwijają się dzięki żółtemu słońcu.',
 weaknesses:['kryptonit','promieniowanie czerwonego słońca','magia w wielu wersjach','zagrożenia wobec bliskich'],allies:['lois-lane','supergirl','batman','wonder-woman'],enemies:['lex-luthor','general-zod','brainiac','doomsday'],
 variants:[
 version('Superman — komiksy','Komiks','DC, główne ciągłości','Kal-El przybywa z Kryptona, wychowują go Kentowie.','Przyjmuje rolę obrońcy Metropolis i inspiruje innych bohaterów.','Los Kentów zmieniał się wraz z epokami: w części historii żyją długo, w innych umierają przed dorosłością Clarka.','Lot, siła, szybkość, wzrok cieplny i rentgenowski.','Action Comics #1; Superman: Birthright; Secret Origin','1938+'),
 version('Superman — Man of Steel / DCEU','Film','DCEU','Clark dorasta na Ziemi, odkrywa dziedzictwo Kryptona i mierzy się z Zodem.','Śmierć Jonathana Kenta oraz konflikt z Zodem wpływają na jego wybory.','Dalsze filmy rozwijają własną ciągłość odrębną od DCU rozpoczętego później.','Klasyczne kryptońskie moce.','Man of Steel (2013); Batman v Superman (2016); Justice League (2017)','2013–2017'),
 version('Clark — Smallville','Serial','Smallville, osobna ciągłość','Dorasta w Smallville, stopniowo poznaje swoje zdolności i sekrety pochodzenia.','Relacje z Jonathanem, Marthą, Lexem i Laną tworzą wielosezonową historię dojrzewania.','Przez większość serialu nie jest jeszcze klasycznie ubranym Supermanem.','Siła, szybkość, wzrok cieplny, później lot.','Smallville','2001–2011'),
 version('Superman — DCU','Film','Nowe filmowe DCU','Jest już działającym bohaterem; fabuła skupia się na jego relacjach i moralnym wyborze.','Kontrast między kryptońskim pochodzeniem a ludzkim wychowaniem jest centralnym motywem.','Nie jest tą samą postacią co Superman grany przez Henry’ego Cavilla.','Kryptońskie moce.','Superman (2025)','2025')
 ],sources:[official('DC: Superman','https://www.dc.com/characters/superman')]
});
D('wonder-woman',{
 bio:'Diana jest amazońską wojowniczką z Themysciry i ambasadorką pokoju. Jej komiksowe pochodzenie było wielokrotnie zmieniane, między innymi wątek uformowania z gliny i późniejsze powiązanie z Zeusem.',
 origin:'W klasycznej wersji Hippolita formuje córkę z gliny, a bogowie obdarzają ją życiem. W innych ciągłościach Diana jest córką Zeusa. Zwykle opuszcza Themyscirę, by chronić świat ludzi.',
 weaknesses:['magiczne zagrożenia','konflikt między powinnością wobec Amazonek a światem ludzi'],allies:['batman','superman'],enemies:['cheetah'],
 variants:[
 version('Diana — klasyczne komiksy','Komiks','DC, różne epoki','Diana rodzi się lub powstaje dzięki boskiej interwencji, zależnie od opowieści.','Wybiera misję poza Themyscirą, posługując się Lasssem Prawdy.','W New 52 ujawniono inne pochodzenie (córka Zeusa) niż w części starszych komiksów.','Siła, szybkość, lasso, tarcza i bransolety.','All Star Comics #8; Wonder Woman','1941+'),
 version('Wonder Woman — DCEU','Film','DCEU','Diana wychowuje się na Themyscirze; podczas I wojny światowej spotyka Steve’a Trevora.','Wychodzi do świata ludzi, wierząc, że może powstrzymać konflikt.','Tragiczny los Steve’a Trevora wpływa na nią w kolejnych dekadach.','Siła, walka, lasso.','Wonder Woman (2017); Wonder Woman 1984 (2020)','2017–2020'),
 version('Wonder Woman — animacje DC','Animacja','DCAU i filmy animowane — różne ciągłości','Pochodzi z Themysciry; każda seria prezentuje własny etap jej działalności.','Przystępuje do Ligi Sprawiedliwości lub ratuje świat niezależnie.','Nie ma jednej wspólnej chronologii wszystkich filmów animowanych DC.','Amazońskie zdolności, lasso, walka.','Justice League (2001); Wonder Woman (2009)','2001+')
 ]
});
D('flash-barry',{
 bio:'Barry Allen jest policyjnym naukowcem i jednym z najważniejszych Flashów. Otrzymuje nadludzką szybkość i dostęp do Speed Force. Część adaptacji koncentruje się na śmierci jego matki, ale nie wszystkie opowiadają tę historię w ten sam sposób.',
 origin:'W klasycznych historiach Barry zostaje porażony piorunem w laboratorium, a chemikalia powodują niezwykłą zmianę. Późniejsze kontinuacje rozwijają motyw Speed Force, podróży w czasie i zabójstwa matki.',
 weaknesses:['zakłócenia Speed Force','paradoksy podróży w czasie','ryzyko zmienienia historii bliskich'],allies:['flash-wally','batman','green-lantern-hal'],enemies:['reverse-flash'],
 variants:[
 version('Barry Allen — komiksy DC','Komiks','Główne kontinuum DC, różne restarty','Naukowiec zdobywa superszybkość podczas wypadku z piorunem i chemikaliami.','W późniejszych retellingach śmierć Nory Allen jest istotną częścią jego przeszłości; Flashpoint pokazuje konsekwencje próby jej uratowania.','Motyw zabójstwa matki nie był częścią wszystkich najstarszych historii Barry’ego.','Speed Force, wibracje, podróże w czasie.','Showcase #4; The Flash: Rebirth; Flashpoint','1956+'),
 version('Barry — serial The Flash','Serial','Arrowverse, Earth-1 / Earth-Prime po Crisis','Barry zyskuje moce w wybuchu akceleratora cząstek i uderzeniu pioruna.','Morderstwo Nory Allen i walka z Eobardem Thawne’em wyznaczają początek historii.','Serial ma własne warianty podróży w czasie, Flashpoint i innych speedsterów.','Szybkość, błyskawice, podróże w czasie.','The Flash (CW)','2014–2023'),
 version('Barry — film The Flash','Film','DCEU','Barry już posiada moce; próbuje zmienić przeszłość, by uratować matkę.','Ta decyzja prowadzi do katastrofalnych zmian w liniach czasowych.','Film nie należy do ciągłości serialowego Barry’ego.','Superszybkość, podróże w czasie.','The Flash','2023')
 ],sources:[official('DC: The Flash','https://www.dc.com/characters/the-flash')]
});
D('iron-man',{
 bio:'Tony Stark łączy technologię i bezkompromisowy charakter. W każdej epoce zbroja Iron Mana zmienia się, a jego pierwsza budowa jest odpowiedzią na kryzys, niewolę i zagrożenie życia.',
 origin:'W głównej wersji komiksowej Stark zostaje ciężko ranny i schwytany w strefie działań wojennych. Z pomocą naukowca Ho Yinsena buduje urządzenie podtrzymujące życie i pierwszy pancerz, który pomaga mu uciec.',
 weaknesses:['zależność od technologii','zagrożenia zdrowotne','ego i poczucie winy'],allies:['captain-america','war-machine','peter-parker'],enemies:['ultron','thanos'],
 variants:[
 version('Tony Stark — komiksy','Komiks','Marvel, Ziemia-616','Pojmany podczas konfliktu zbrojnego Stark buduje pierwszą zbroję razem z Ho Yinsenem.','Przemienia swoją działalność z producenta broni w misję ochrony innych.','Miejsce wojny było aktualizowane w późniejszych retellingach, więc nie istnieje jeden niezmienny współczesny kontekst historyczny.','Pancerze, repulsory, lot, sztuczna inteligencja.','Tales of Suspense #39','1963+'),
 version('Tony — MCU','Film','MCU','Podczas podróży w Afganistanie zostaje porwany, ranny i dzięki Yinsenowi konstruuje reaktor i pierwszą zbroję.','Przestaje produkować broń, współtworzy Avengers i bierze udział w walce z Thanosem.','Ginąc podczas finału „Endgame”, poświęca życie w odrębnej filmowej ciągłości.','Zbroje, nanotechnologia, AI, repulsory.','Iron Man (2008); Avengers: Endgame (2019)','2008–2019'),
 version('Iron Man — animacje','Animacja','Różne animowane światy Marvela','W wielu seriach Tony jest doświadczonym technologiem i członkiem Avengers.','Zależnie od produkcji początki są opowiadane od nowa lub pomijane.','Nie wolno automatycznie przypisywać im śmierci Tony’ego z Endgame.','Zbroje i technologia.','The Avengers: Earth’s Mightiest Heroes; Iron Man: Armored Adventures','2009–2012')
 ]
});
D('captain-america',{
 bio:'Steve Rogers jest symbolem odwagi nie dzięki sile, lecz dlatego, że był gotów stanąć po stronie słabszych jeszcze przed otrzymaniem serum.',
 origin:'Podczas II wojny światowej słaby fizycznie Steve zostaje uczestnikiem programu superżołnierza. Serum i promieniowanie w zależności od wersji tworzą Kapitana Amerykę.',
 weaknesses:['poczucie obowiązku i utraty swojego czasu','moralne konflikty z władzami','brak odporności na wszystkie rodzaje obrażeń'],allies:['bucky-barnes','sam-wilson','iron-man'],enemies:['red-skull','thanos'],
 variants:[
 version('Steve Rogers — komiksy','Komiks','Marvel, Ziemia-616','Ochotnik otrzymuje serum superżołnierza podczas II wojny światowej.','Po latach spędzonych w lodzie wraca do zmienionego świata i zostaje liderem Avengers.','W niektórych alternatywnych historiach tarcza trafia do innych osób, ale Sam Wilson jest odrębną postacią.','Wzmocnione zdolności, tarcza, taktyka.','Captain America Comics #1; The Avengers #4','1941+'),
 version('Steve Rogers — MCU','Film','MCU','Ochotnik przyjmuje serum Abrahama Erskine’a i walczy z Hydrą.','Po przebudzeniu we współczesności zostaje Avengersem; po Endgame przekazuje tarczę Samowi.','W MCU przeżywa własną, odrębną historię z Peggy Carter.','Serum, tarcza, dowodzenie.','Captain America: The First Avenger; Avengers: Endgame','2011–2019')
 ]
});
D('thor',{
 bio:'Thor to asgardzki bóg piorunów z mitu przetworzonego przez Marvela. Jest jednocześnie wojownikiem, królewskim dziedzicem i obrońcą Ziemi, którego najważniejsze historie dotyczą odpowiedzialności za władzę.',
 origin:'W komiksach Thor ma rozbudowaną historię z Donaldem Blake’em, Mjolnirem i Asgardem. W MCU jest asgardzkim księciem zesłanym na Ziemię przez Odyna, by nauczył się pokory.',
 weaknesses:['magiczne artefakty i przeciwnicy','duma','straty rodzinne'],allies:['loki','hulk','captain-america'],enemies:['thanos','loki'],
 variants:[
 version('Thor Odinson — komiksy','Komiks','Marvel, Ziemia-616','Asgardzki bóg związany z Mjolnirem i ludzką tożsamością Donalda Blake’a w pierwszych historiach.','Na przestrzeni dekad przejmuje różne role w Asgardzie.','Młot i bycie „godnym” są ważnymi motywami, lecz szczegóły zależą od epoki.','Pioruny, siła, lot przez Mjolnir.','Journey into Mystery #83; Thor','1962+'),
 version('Thor — MCU','Film','MCU','Odin zsyła pysznego Thora na Ziemię i pozbawia go mocy do chwili nauki pokory.','Straty bliskich, Asgardu i konfrontacja z Thanosem gruntownie go zmieniają.','Przeżywa inną drogę niż komiksowy Donald Blake.','Pioruny, Mjolnir, Stormbreaker.','Thor (2011); Ragnarok (2017); Love and Thunder (2022)','2011–2022')
 ]
});
D('loki',{
 bio:'Loki jest tricksterem, którego działania obejmują zazdrość, ambicję, zdradę, ale też zdolność do zmiany. Ważne, by odróżniać główną filmową wersję od wariantu po ucieczce z Tesseractem.',
 origin:'W komiksach to adoptowany syn Odyna i istota z Jotunheimu. W MCU przez lata uważa siebie za Asgardczyka, nim odkrywa pochodzenie.',
 weaknesses:['potrzeba uznania','przywiązanie do rodziny','magiczne ograniczenia'],allies:['thor'],enemies:['thor'],
 variants:[
 version('Loki — komiksy','Komiks','Marvel, Ziemia-616','Mistrz iluzji wychowany w Asgardzie, niejednokrotnie wróg Thora.','Przechodzi wiele przemian i wcieleń, w tym młodsze odrodzenia.','Nie jest tożsamy z serialowym Lokim, choć ich motywy są zbliżone.','Magia, iluzje, transformacje.','Journey into Mystery #85; Loki: Agent of Asgard','1962+'),
 version('Loki — główna linia MCU','Film','MCU, linia Avengers: Infinity War','Brat Thora, początkowo przeciwnik Avengers, stopniowo częściowo się zmienia.','Ginie z rąk Thanosa na początku Infinity War.','Nie kontynuuje bezpośrednio tej samej egzystencji w serialu Loki.','Iluzje, magia, sztylety.','Thor; The Avengers; Thor: Ragnarok; Infinity War','2011–2018'),
 version('Loki — wariant TVA','Serial','MCU, alternatywne odgałęzienie 2012','Po ucieczce z Tesseractem w alternatywnych wydarzeniach 2012 zostaje schwytany przez TVA.','Poznaje Sylvie i mechanikę linii czasu, przechodząc głęboką przemianę.','To wariant różniący się historią od Lokiego, który zginął w Infinity War.','Magia, iluzje, wpływ na czas w finale serialu.','Loki — sezon 1 i 2','2021–2023')
 ]
});
D('hulk',{
 bio:'Bruce Banner po wypadku z promieniowaniem gamma staje się Hulkiem, personifikacją siły i tłumionych emocji. Poszczególne wersje różnią się pochodzeniem, osobowością i stopniem kontroli.',
 origin:'Eksperyment związany z bombą gamma zamienia naukowca w Hulka. Późniejsze komiksy rozwijają mnogość osobowości i tożsamości Bannera.',
 weaknesses:['konflikt osobowości','specjalistyczne technologie i magia','zagrożenie dla otoczenia'],allies:['she-hulk','thor','iron-man'],enemies:['thanos'],
 variants:[
 version('Hulk — komiksy','Komiks','Marvel, Ziemia-616','Bruce przyjmuje olbrzymią dawkę promieniowania gamma, ratując nastolatka Ricka Jonesa.','Wieloletnie historie eksplorują traumę i różne postaci Hulka.','Warianty Savage, Grey, Professor i Immortal mają własne niuanse psychologiczne.','Siła rosnąca z gniewem, regeneracja.','The Incredible Hulk #1; Immortal Hulk','1962+'),
 version('Hulk — MCU','Film','MCU','Bruce przeprowadza eksperyment powiązany z serum superżołnierza i promieniowaniem gamma.','Po wielu latach łączy intelekt Bannera z ciałem Hulka jako Smart Hulk.','Geneza filmowa nie jest dokładnym odtworzeniem komiksowego testu bomby gamma.','Siła, skoki, regeneracja, inteligencja.','The Incredible Hulk (2008); Avengers; Endgame','2008–2019')
 ]
});
D('scarlet-witch',{
 bio:'Wanda Maximoff jest jedną z najpotężniejszych postaci Marvela. Jej komiksowa natura i rodzina były wielokrotnie redefiniowane, a ekranowa historia MCU zaczyna się w Sokovii i prowadzi przez wielką żałobę.',
 origin:'W komiksach zaczyna jako mutantka związana z Brotherhood of Evil Mutants, później jej moce wyjaśniano także przez magię. W MCU wraz z Pietro uczestniczy w eksperymentach Hydry z Kamieniem Umysłu, które wzmacniają jej uśpione zdolności.',
 weaknesses:['żałoba i emocjonalna niestabilność','wpływ Darkholdu w MCU','nieprzewidywalne skutki magii'],allies:['vision','quicksilver'],enemies:['thanos'],
 variants:[
 version('Wanda — komiksy','Komiks','Marvel, Ziemia-616','Jej pochodzenie i rodzicielstwo zmieniały się przez lata. Władza nad magią chaosu staje się kluczowa.','Historie House of M i późniejsze mierzą się z konsekwencjami zmieniania rzeczywistości.','Nie należy przedstawiać wszystkich retconów jako jednej niezmiennej genezy.','Magia chaosu, zakrzywianie prawdopodobieństwa i rzeczywistości.','X-Men #4; Avengers Disassembled; House of M','1964+'),
 version('Wanda — MCU','Film','MCU','Sokovianka posiadająca zdolności wzmocnione przez Kamień Umysłu podczas doświadczeń Hydry.','Strata Pietro i Visiona prowadzi do wydarzeń w Westview.','W Doctor Strange in the Multiverse of Madness wpływ Darkholdu zmienia jej decyzje.','Telekineza, magia chaosu, zmiana rzeczywistości.','Age of Ultron; WandaVision; Multiverse of Madness','2015–2022')
 ]
});
D('wolverine',{
 bio:'Logan, znany też jako James Howlett, jest mutantem obdarzonym regeneracją i kostnymi pazurami. Adamantium wszczepiono mu podczas brutalnych eksperymentów Weapon X. Wersje filmowe i komiksowe mają nieidentyczną historię.',
 origin:'Mutacja obejmuje naturalne pazury i niezwykle szybkie gojenie. Weapon X nie tworzy jego mutantowych mocy, lecz pokrywa szkielet adamantium i dodatkowo traumatyzuje bohatera.',
 weaknesses:['utrata pamięci i trauma','magnetyzm może działać na adamantium','specjalne sposoby blokowania regeneracji'],allies:['professor-x','storm','deadpool'],enemies:['magneto'],
 variants:[
 version('Logan — komiksy','Komiks','Marvel, Ziemia-616','Urodzony jako James Howlett manifestuje mutację; później trafia do programu Weapon X.','Stara się odzyskać pamięć i znaleźć równowagę między instynktem a empatią.','W wielu epokach umiera i powraca; ciągłość jest złożona.','Regeneracja, pazury, wyczulone zmysły.','The Incredible Hulk #181; Origin; Weapon X','1974+'),
 version('Logan — filmy X-Men','Film','Filmy Fox, złożone i zmieniane linie czasu','Mutant z XIX-wieczną przeszłością zostaje poddany eksperymentom Weapon X.','Przeszłość i więź z X-Men prowadzą do wydarzeń filmu Logan.','Film Logan (2017) pokazuje śmierć tej wersji; nie dotyczy to wszystkich ekranowych Wolverine’ów.','Regeneracja, adamantium, pazury.','X-Men; X-Men Origins: Wolverine; Logan','2000–2017'),
 version('Wolverine — Deadpool & Wolverine','Film','MCU / multiverse, wariant Logana','Deadpool sprowadza Logana z alternatywnej rzeczywistości.','Wariant zmaga się z odmienną traumą związaną z X-Men.','Nie jest to po prostu wskrzeszenie Wolverine’a z finału filmu Logan.','Regeneracja, adamantium, walka.','Deadpool & Wolverine','2024')
 ]
});
D('deadpool',{
 bio:'Wade Wilson to najemnik o potężnej regeneracji i makabrycznym poczuciu humoru. Słynie z komentowania własnej fikcyjności, lecz nie każda adaptacja wykorzystuje tę cechę w ten sam sposób.',
 origin:'W komiksach program eksperymentalny stymuluje jego możliwości regeneracyjne, prowadząc do wyniszczenia skóry i zmian psychicznych. W filmach z Ryanem Reynoldsem procedurę wiąże się z Ajaxem.',
 weaknesses:['psychiczne skutki traumy','przewlekły ból i powikłania','konflikt moralny z innymi bohaterami'],allies:['wolverine'],enemies:['carnage'],
 variants:[
 version('Deadpool — komiksy','Komiks','Marvel, Ziemia-616','Wade przechodzi brutalne eksperymenty programu Weapon X / instytucji pokrewnych w różnych retellingach.','Od najemnika bywa sojusznikiem X-Force i innych grup.','Humor i samoświadomość fikcyjności są wyraziste, ale nie zamieniają go w identyczną postać z MCU.','Regeneracja, broń, walka.','New Mutants #98; Deadpool','1991+'),
 version('Wade — filmy Deadpool','Film','Filmy Fox i późniejsze multiwersum MCU','Po diagnozie nowotworu godzi się na eksperymenty Ajaxa, które uruchamiają regenerację.','Próbuje odzyskać ukochaną Vanessę i samodzielnie kształtuje życie antybohatera.','Film X-Men Origins: Wolverine (2009) przedstawiał bardzo odmiennego „Weapon XI”, od którego późniejsza seria wyraźnie się dystansuje.','Regeneracja, miecze, broń.','Deadpool (2016); Deadpool 2 (2018); Deadpool & Wolverine (2024)','2016–2024')
 ]
});
D('doctor-strange',{
 bio:'Stephen Strange to znakomity chirurg, który po dramatycznym wypadku i utracie sprawności dłoni odkrywa świat mistycyzmu. W MCU i komiksach magia staje się dla niego sposobem służby innym, nie tylko odzyskania kariery.',
 origin:'Po wypadku samochodowym Strange szuka niemożliwego leczenia. Trafia do Przedwiecznego / Ancient One i rozpoczyna szkolenie magiczne.',
 weaknesses:['potężniejsza magia przeciwników','duma i lekkomyślność w początkach drogi','cena manipulacji czasem i wieloświatem'],allies:['wong','scarlet-witch'],enemies:['thanos'],
 variants:[
 version('Strange — komiksy','Komiks','Marvel, Ziemia-616','Chirurg traci sprawność rąk i zostaje uczniem Ancient One.','Staje się Sorcerer Supreme i obrońcą Ziemi przed mistycznymi bytami.','Komiksowy Ancient One i hierarchia mistyczna różnią się od MCU.','Zaklęcia, portale, artefakty.','Strange Tales #110; Doctor Strange','1963+'),
 version('Strange — MCU','Film','MCU','Po wypadku udaje się do Kamar-Taj; zostaje adeptem sztuk mistycznych.','W Infinity War oddaje Kamień Czasu zgodnie z wybraną strategią, by umożliwić zwycięstwo.','W Multiverse of Madness spotyka warianty siebie, w tym zepsutego przez mroczną magię.','Portale, zaklęcia, magiczne artefakty.','Doctor Strange (2016); Infinity War; Multiverse of Madness','2016–2022')
 ]
});
const characters = catalog.map(entry => ({...entry,...(details[entry.id] || {}),quality:details[entry.id]?'opracowana':'katalog'}));
window.MULTIWERSUM = {characters,editorialDate:'2026-11-14',formatVersion:1};
})();
