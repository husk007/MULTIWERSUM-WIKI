# Pochodzenie danych

`marvel-wikia-data.csv` i `dc-wikia-data.csv` pochodzą z FiveThirtyEight, repozytorium `fivethirtyeight/data`, katalog `comic-characters`.

- https://github.com/fivethirtyeight/data/tree/master/comic-characters
- Licencja danych: Creative Commons Attribution 4.0, pełny tekst w `LICENSE-FiveThirtyEight.txt`.
- Rekordy zebrano 24 sierpnia 2014; liczbę wystąpień 2 września 2014; daty debiutów 6 października 2014.
- To migawka historyczna. Nie jest pełnym ani aktualizowanym spisem wszystkich wydanych postaci.
- Zmiany: polskie etykiety, uporządkowanie zapisów ukośników, rozdzielenie końcowego oznaczenia świata od identyfikacji postaci, usunięcie wpisu testowego GenderTest, scalenie jednoznacznych duplikatów z bazą redakcyjną. Neutralny charakter nie jest automatycznie nazywany antybohaterem.

`superheroes.json` to publiczny zbiór Superhero API / akabab pobrany 14 listopada 2026:

- https://akabab.github.io/superhero-api/api/all.json
- https://github.com/akabab/superhero-api
- Faktyczna migawka zawiera 563 rekordy, mimo że identyfikatory sięgają 731. Puste ID nie są liczone jako postacie.
- Pola publisher zawierają również pseudonimy, a ta sama nazwa może dotyczyć różnych osób. Importer rozwiązuje te powiązania i dopasowuje ilustracje do tożsamości. Sporne dopasowania nie otrzymują ilustracji z automatu.
- Licencja kodu/danych repozytorium nie oznacza przejęcia praw autorskich do ilustracji. Przy profilach zachowano odnośniki do źródeł.

Pierwotne 652 wpisy, style, interfejs i 218 adaptacji pochodzą z projektu `multiwersum-wiki.zip` dostarczonego przez użytkownika. Oryginalna baza pozostaje w `public/wiki/data.js`, `extras.js` i `editorial.js`; korekty i nowe opracowania w `redaction.js` i `review.js`.

Czytnik źródeł podaje artykuł, historię autorów i licencję CC BY-SA 4.0. Tłumaczenia automatyczne nie otrzymują oznaczenia opracowania redakcyjnego. Dla alternatywnej Ziemi czytnik nie podstawia biografii z głównej ciągłości.

## Przegląd 14 listopada 2026

47 profili poprawiono lub uzupełniono na podstawie wskazanych przy nich źródeł. Po scaleniu pięciu par duplikatów i dodaniu osobnych osób baza redakcyjna ma 650 kart, w tym 98 biografii z genezą; 248 opisów wersji. Poprawiono dobór źródeł i grafik, aby wspólny pseudonim nie przesądzał o tożsamości. Rozdzielono filmową Shallę-Bal od komiksowej postaci z Ziemi-616. Stare identyfikatory scalonych kart są zachowane w `legacyIds`.

Zmiana liczby rekordów indeksu wynika także z usunięcia nieprawidłowych scaleń. Identyczne pseudonimy różnych osób (np. Hank Pym i Scott Lang) nie są już automatycznie jednym rekordem. Korekta pola wydawcy dla rekordu Chameleon w Superhero API jest jawna w importerze. Data przeglądu wybranych profili nie jest datą aktualności całej historycznej migawki.

## Informacje źródłowe — 15 listopada 2026

Do 22 663 kart przypisano dane z archiwalnych zrzutów stron Marvel Database i DC Database z 2020 r. Jednoznacznym kluczem jest numer strony MediaWiki, nie podobieństwo nazwiska ani pseudonimu. Przy każdym profilu zachowano tytuł i adres strony, datę rewizji oraz odnośnik do historii autorów. Migracja zachowuje krótkie fragmenty artykułów jako oznaczone cytaty w oryginalnym języku; nie są one ani tłumaczeniem, ani kompletną biografią. Archiwalne teksty społeczności Fandom są oznaczane licencją CC BY-SA 3.0.

Część danych Marvela pochodzi ponadto ze zbioru [EDITH Marvel Corpus](https://huggingface.co/datasets/Tomionkkas/edith-marvel-corpus), CC BY-SA 4.0. Jest on dopasowywany wyłącznie przy identycznym pełnym tytule strony obejmującym ciągłość. Importer tłumaczy tylko wybrane, jednoznaczne kategorie pochodzenia i zdolności; brak takiej etykiety nie oznacza, że postać nie ma mocy. Nie interpretuje ról, cech ani wydarzeń na podstawie samej nazwy.

Potencjalne adresy ilustracji pochodzą z pola obrazu na tej samej stronie źródłowej. Ich dostępność ani prawa do poszczególnych ilustracji nie zostały sprawdzone masowo; działanie odnośników zależy od zewnętrznego serwisu. Pakietu tych danych nie dopasowano do 1 140 kart, w tym kart pochodzących z innych zbiorów lub światów. Nie oznacza to, że wszystkie dopasowane artykuły mają pełną historię ani że ich treść została sprawdzona indywidualnie.

Indeksowy pseudonim powtórzony jako „tożsamość” nie jest sam w sobie podstawą do automatycznego łączenia kart ani sugerowania pokrewieństwa: dotyczy to m.in. odrębnych postaci ’Spinner i Spinner.
