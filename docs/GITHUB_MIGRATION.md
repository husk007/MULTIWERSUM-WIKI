# Migracja na GitHub Pages

Źródłem jest eksport witryny Sites w wersji 154 (commit `5f43e3c2`). `public/` to dane i interfejs, a `docs/` to wygenerowany z nich eksport — nie edytuj w nim ręcznie `index.html`, skryptów ani `data/`.

| Dawny Worker | GitHub Pages |
| --- | --- |
| `/api/wiki`, `/api/article` | `static-api.js` pyta Wikipedię i tłumacza bezpośrednio z przeglądarki |
| `GET /api/entries`, `/api/history` (D1) | `data/owner-edits.json` oraz poprawki z pamięci przeglądarki |
| `POST /api/entries` | zapis w przeglądarce i pobranie pliku poprawki JSON |

Tabele D1 były w chwili eksportu puste, więc `owner-edits.json` zaczyna bez wpisów.

Poprawkę publikuje się tak:

```sh
node scripts/apply-owner-edit.mjs /ścieżka/poprawka.json
node scripts/build-github-pages.mjs
node scripts/test-github-pages.mjs
```

`ENRICHMENT_WORKFLOW.md` opisuje jeszcze publikację przez Sites. Zadanie uzupełniające treść musi zapisywać wyniki w tym repozytorium i odtwarzać `docs/`, inaczej nowe opracowania nie pojawią się na GitHub Pages.

Ilustracje pozostają odnośnikami do zewnętrznych serwisów. Archiwa ZIP, pusta baza D1 i historia Git z Sites nie są częścią repozytorium.

Fandom (`static.wikia.nocookie.net`) odrzuca osadzanie grafik na obcych stronach i odpowiada wtedy kodem 404. Takie karty pokazują inicjały zamiast ilustracji; odnośnik do źródła działa.
