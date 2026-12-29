# Sprawdzenie aktualizacji treści 2.1 — 14 listopada 2026

- Przegląd merytoryczny i uzupełnienia obejmują 47 profili; źródła są przy wpisach. Pełny wykaz zmian: `CONTENT_REVIEW.md`.
- Cały katalog 23 803 rekordów przeszedł kontrolę unikalności ID, poprawności URL, relacji i liczników. Baza ma 98 rozbudowanych biografii oraz 248 opisów wersji.
- Regresje sprawdzają rozdzielenie May i Mayday, Petera i Takuyi, Norrina i Shalli-Bal oraz Betsy i Kwannon. Sprawdzają też dawny link dla pięciu scalonych par, źródła poprawianych wpisów, brak ilustracji innego nosiciela i zachowanie komiksowej Shalli-Bal na Ziemi-616.
- Przeszły składnia JavaScript, TypeScript i budowa produkcyjna.
- W Chrome sprawdzono wyszukanie Reeda, odczyt rozbudowanej biografii na głównym ID i pod dawnym ID, porównanie komiksowej Ziemi-616 z filmową Ziemią-828 oraz odrębną kartę Wally’ego.

Podgląd ma osobną bazę i zgłasza kopię lokalną, ponieważ nie uruchamiano w nim migracji. Aktualizacja nie zmienia schematu zapisu. Produkcyjna tabela wpisów była pusta przy odczycie przed pracą. Nie wprowadzano testowych danych do produkcji.

Zewnętrzny czytnik Wikipedii nie zwrócił opisu w podglądzie; kompletne lokalne opracowania, porównania i linki do źródeł działają niezależnie od niego. Telefoniczny rozmiar viewportu nie był osobno testowany; zmiany nie przebudowują układu strony.

Poniżej zachowano zapis weryfikacji wcześniejszej wersji.

---

# Sprawdzenie wersji 2

Sprawdzono w Chrome: nawigację katalog → profil → wersje, zmianę wybranego wcielenia w tabeli porównania, wyszukiwanie Black Panther i powiązanej Shuri, edytor, zapis w D1, odczyt po odświeżeniu oraz historię rewizji. Zweryfikowano załadowanie 18 pierwszych ilustracji w katalogu. Zmiany testowe dotyczyły lokalnej bazy podglądu, bez dodawania fikcyjnych postaci.

Automatycznie przeszły: sprawdzenie składni aplikacji, TypeScript, walidacja 23 781 unikalnych wpisów i poprawne zbudowanie witryny. Walidacja sprawdza źródła, ciągłości, aliasy, liczniki i regresje mylenia różnych osób pod tym samym pseudonimem.

## Zgodność z projektem użytkownika

| Element | Punkt odniesienia | Wynik |
| --- | --- | --- |
| Układ | Stały lewy panel, górna belka i główny katalog | Zachowano strukturę i szerokości paneli |
| Kolory | Ciemne tło, granatowe panele, fioletowe akcje | Zachowano paletę |
| Typografia | Hierarchia dużego nagłówka, mniejszych etykiet i nazw postaci | Zachowano; nowe tabele i komunikaty mają jawne rozmiary |
| Tekst pierwszego widoku | Oryginalny nagłówek i opis | Zachowano; zmieniono numer wersji, liczniki, stan zapisu i nazwę licznika wpisów |
| Karty | Oryginalna anatomia i oznaczenia jakości | Dodano rzeczywiste ilustracje i większą ramkę grafiki |
| Profile | Biografia, wersje, moce, relacje, źródła | Zachowano i dodano porównanie oraz historię |
| Ciągłości | Osobne historie wcieleń | Nie podmieniamy opisu alternatywnej Ziemi biografią głównej postaci |

Punkt odniesienia: dostarczone archiwum projektu i zrzut pierwszej opublikowanej wersji. Interfejs sprawdzono wizualnie w przeglądarce; nie generowano nowej koncepcji graficznej. Celowe różnice: liczniki, dopasowane ilustracje, porównanie dwóch wersji, zapis wspólny, dodatkowe źródła i oznaczenie archiwalnych danych.

## Granice sprawdzenia

Podgląd nie może pobrać zewnętrznych opisów Wikipedia/Google Translate; zewnętrzny czytnik wymaga ponownego sprawdzenia w środowisku opublikowanej witryny. Katalog, redakcyjne biografie i porównania działają niezależnie od tych usług. Narzędzie przeglądarkowe nie udostępniło zmiany rozmiaru viewportu; telefoniczny układ zachowuje reguły responsywne z projektu, ale nie zgłaszamy osobnego testu urządzenia mobilnego.

Dane archiwalne są datowane na 2014 rok i oznaczone. Liczba wpisów nie jest liczbą kompletnych, zweryfikowanych biografii. Aktualny zakres opracowań podaje `public/data/report.json`.
