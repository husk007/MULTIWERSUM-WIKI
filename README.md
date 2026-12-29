# MULTIWERSUM Wiki

Polska encyklopedia postaci. **Źródło i publikacja:** [husk007/MULTIWERSUM-WIKI](https://github.com/husk007/MULTIWERSUM-WIKI). [Otwórz encyklopedię](https://husk007.github.io/MULTIWERSUM-WIKI/). Stworzone przez [huSk](https://husk-labs.com).

## GitHub Pages

Strona jest samodzielna i publikowana z `main`, katalog `/docs`. `husk-labs.com` zawiera wyłącznie odnośniki. Gotowe pliki statyczne są w repozytorium — hosting nie wymaga npm, płatnego API ani własnego serwera. Po zmianach danych:

```sh
node scripts/validate-enrichment.mjs
node scripts/validate-source-facts.mjs
node scripts/validate-content.mjs
node scripts/build-github-pages.mjs
node scripts/test-github-pages.mjs
```

Zapisz źródła, postęp i eksport `docs/` razem. Pierwsze uruchomienie wymaga ustawienia **Settings → Pages → Deploy from a branch → main → /docs → Save**. Automatyzacja treści jest osobnym zadaniem ChatGPT; GitHub Pages publikuje zapisany wynik.

Edytor przeglądarkowy zachowuje poprawki lokalnie i pobiera plik JSON. Publikacja poprawki dla wszystkich wymaga `node scripts/apply-owner-edit.mjs /ścieżka/poprawka.json`, kontroli i ponownego eksportu. Nie ma publicznego API zapisu ani tokenów w stronie. [Szczegóły migracji](docs/GITHUB_MIGRATION.md).

## Zachowane źródło poprzedniego hostingu

Poniżej opisano zachowaną implementację Worker/D1. Na GitHub Pages działa statyczny interfejs; Worker nie jest tam wykonywany.

Rozwinięcie polskiego projektu dostarczonego przez użytkownika. Zachowano układ, nawigację, ręczną bazę i identyfikatory profili. Dane, ilustracje i historyczne katalogi mają odnośniki do źródeł.

## Zawartość

- Baza redakcyjna i szeroki indeks Marvela/DC. Aktualne, rzeczywiste liczniki: `public/data/report.json`.
- Osobne genezy, punkty zwrotne, straty, moce i dzieła dla każdej opisanej adaptacji.
- Porównanie dwóch wersji, wyszukiwanie nazw, aliasów, mocy i ciągłości, filtry, ulubione.
- Ilustracje dopasowane do tożsamości; różne osoby pod tą samą maską nie dostają automatycznie tej samej grafiki.
- Edytor profilu zapisujący do D1, historia zmian i kontrola konfliktów pomiędzy urządzeniami.
- Czytnik Wikipedii z oznaczeniem źródeł, autorów, licencji i automatycznych tłumaczeń. Zależny od dostępności zewnętrznych usług.
- Import i eksport JSON zachowane z projektu wejściowego. Importy i ulubione są lokalne; profil zapisany przez edytor trafia do wspólnej bazy. Stan zapisu jest widoczny na górnej belce.

To rozwojowa encyklopedia: indeks archiwalny **nie oznacza pełnej biografii każdej postaci**, nie jest też kompletnym spisem wszystkich postaci powstałych po 2014 roku. Wpisy źródłowe mają oddzielne oznaczenia. Nigdy nie należy zastępować biografii alternatywnej Ziemi genezą z głównej ciągłości.

## Uruchomienie i zmiany

Projekt korzysta z React/Vinext i Cloudflare Worker do hostowania oryginalnego interfejsu oraz obsługi odczytu źródeł i wspólnego zapisu.

```sh
npm ci
node scripts/enrich-catalog.mjs
npm run db:generate
npm run build
npm run dev
```

Schemat i migracje D1 są w `db/schema.ts` i `drizzle/`. Migracje lokalne trzeba zastosować do lokalnej bazy po wygenerowaniu konfiguracji Worker; publikacja stosuje migracje produkcyjne. Nie zmieniaj zastosowanych migracji.

- Edytuj dane redakcyjne w `public/wiki/data.js`, `extras.js`, `editorial.js`, `redaction.js`, `review.js`.
- Po zmianach uruchom `node scripts/enrich-catalog.mjs`, aby odtworzyć gotową bazę, ilustracje, powiązania i raport.
- `public/wiki/app.js`, `style.css` i `index.html` są interfejsem rozwiniętym z dostarczonego projektu.
- `lib/wiki-api.ts` zawiera tylko odczytowe, ograniczone adresami źródeł API oraz zapis wpisów i historii.
- `source-data/README.md` opisuje źródła, daty i przekształcenia danych.

## Weryfikacja

```sh
node --check public/wiki/app.js
node scripts/validate-content.mjs
npm run build
```

Walidacja obejmuje unikalność ID, identyfikatory ciągłości, odnośniki, zgodność liczników, aliasy oraz regresje dopasowania ilustracji do Bruce’a Wayne’a, Barry’ego Allena, Wally’ego Westa, Scotta Langa i innych osób.

Prywatna witryna korzysta z uwierzytelnienia platformy. Zapis jest dostępny dla zalogowanego odwiedzającego; lokalny podgląd ma własną bazę testową. Wymuszenie oczekiwanej rewizji chroni przed nadpisaniem zmian z innej sesji.
