# SEO-01 — audyt odczytowy (8 grudnia 2026)

Odpowiedź na `docs/seo-raport-2026-12.md`, pkt 0 i 16: weryfikacja, błędy oddzielone od usprawnień, projekt pierwszej paczki. Audyt bez zmian w kodzie. Zakres paczki wybrał Łukasz 2026-12-08 → PR #247; paczka 2 (B2, B4, U1, poprawka B3) → `feat/seo-02`.

## 1. Jak sprawdzono

| Co | Jak | Ograniczenie |
|---|---|---|
| Kod SEO | `src/lib/seo.ts`, `site.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/layout.tsx`, `next.config.ts` (przekierowania), `lib/jsonld.ts`, strony z listy 4.1 raportu | — |
| Wszystkie strony | build produkcyjny (main + PR #246), `next start`, przejście **266 adresów**: wszystkie z sitemap + każdy adres znaleziony w linkach `<a href>`. HTML bez JavaScriptu, czyli pierwszy odczyt robota | adres kanoniczny lokalnie to localhost (porównywana ścieżka) |
| Produkcja | `gcat.pl/robots.txt`, `gcat.pl/sitemap.xml`, przekierowania `www.gcat.pl` i `gcat-alpha.vercel.app` (WebFetch), panel Vercel (Łukasz) | powłoka nie ma dostępu do gcat.pl; brak surowych nagłówków HTTP — WebFetch nie podaje wiarygodnie kodu przekierowania |
| Wydajność | PageSpeed strony głównej (PDF od Łukasza), `docs/seo-pomiar-startowy.md` | tylko strona główna, tylko dane laboratoryjne |
| Search Console, Bing | **nie sprawdzono** (brak dostępu) | dane do pozyskania od Łukasza (pkt 8) |

## 2. Co działa (bez zmian)

- **Domena kanoniczna:** `SITE_DOMENA = https://gcat.pl`, na Vercelu zawsze ta domena. Sitemap produkcyjna: 228 adresów, wszystkie `https://gcat.pl/…`. `robots.txt`: `Allow: /`, blokady `/szukaj`, `/keystatic`, `/api/`, mapa `https://gcat.pl/sitemap.xml`.
- **`www.gcat.pl` → `gcat.pl`** z zachowaniem ścieżki (`/kody/g00`).
- **Wszystkie 266 adresów: HTTP 200.** Żaden link wewnętrzny nie prowadzi do przekierowania ani błędu.
- **Canonical = adres strony** na każdej stronie z sitemap. Żadna strona z sitemap nie ma `noindex`.
- **Każda strona ma własny `title` i `description`.** Opisy do 160 znaków (funkcja `opis()`).
- **Brak stron osieroconych:** każdy adres z sitemap ma co najmniej jeden link wchodzący z innej strony.
- **Strony robocze poza indeksem:** `/edytor`, `/rysownik`, `/edycja`, `/keystatic` (`noindex, nofollow`), `/szukaj`, `/konto` (`noindex, follow`), nieistniejący kod (404 + `noindex`).
- **Przekierowania kodów zbiorczych:** `/kody/g43` → 308 → `/kody/g43-g49`, `/kody/g41` → `/kody/g40-g42` (z `next.config.ts`). Osobnej karty `/kody/g43` nie tworzymy (pkt 4.2 raportu).
- **Obrazy:** żaden `<img>` bez `alt`. Własny obraz OG dla kart kodów i artykułów (#241).
- **Dane strukturalne:** WebSite + Organization na `/`, Article w Labs.
- **Wydajność strony głównej:** 100/100/100/100 (telefon i komputer), LCP 1,5 s / 0,3 s, CLS 0.

## 3. Błędy (rzeczywiste)

| # | Problem | Gdzie | Skutek |
|---|---|---|---|
| B1 | **H1 kart kodów ma tekst podwójny:** animowany kod `aria-hidden` + ten sam kod `sr-only` → tekst nagłówka „G00G00”. H1 nie zawiera też nazwy funkcji („Ruch szybki” jest w `<p>` pod spodem) | 55 kart `/kody/*`; `src/components/ui/PageBanner.tsx` (`Decode`) | robot czyta nagłówek „G00G00”, bez słów kluczowych |
| B2 | **Dwa H1 na symulatorze:** `sr-only` „Symulator G-kodu 2D/3D” i widoczny „Symulator” | `/symulator` | **naprawione w `feat/seo-02`**: baner „Symulator” był ukryty CSS-em na każdej szerokości (drugi H1 + wczytywane zdjęcie) — usunięty; zostaje jeden H1 „Symulator G-kodu 2D/3D” (`sr-only`) |
| B3 | ~~`gcat-alpha.vercel.app` → `gcat.pl` daje 302~~ — **błędny odczyt WebFetch**. Panel Vercel (Settings → Domains) pokazuje 308 (stałe), tak jak `www.gcat.pl` | ustawienie domeny w Vercel | **brak błędu**; źródłem prawdy dla przekierowań jest panel Vercel |
| B4 | **Powtórzone opisy** w lekcjach P.1–P.3 obu ścieżek (frezowanie i toczenie): ten sam opis, treść w ok. 75% wspólna | `/nauka/frezowanie/p-1…3`, `/nauka/toczenie/p-1…3` | **naprawione w `feat/seo-02`**: osobne opisy frezarka/tokarka (`seoOpis` w `LessonDoc`, `podstawy.ts`); treść lekcji bez zmian |
| B5 | Tytuły stron tagów „Mocowanie”, „Materiały” takie same jak tytuły działów | PR #246 | **naprawione w #246** (tytuł „…: artykuły”, opis z definicji i tytułów artykułów) |

## 4. Usprawnienia (nie błędy)

| # | Co | Zakres |
|---|---|---|
| U1 | Krótkie opisy (< 70 znaków) kart kodów, m.in. G00 („Przemieszczenie z maksymalną prędkością, bez skrawania.”) i G43–G49 | 16 kart: g00, g01, g02, g20-g21, g28, g43-g49, g54-g59, g68-g69, g76, g81-g83, g90-g91, g94-g95, m03-m05, m08-m09, m30, m98-m99 — **zrobione**: g00 i g43-g49 w #247, pozostałe 14 (`seoDescription`, 129–146 zn.) w `feat/seo-02` |
| U2 | Tytuły dłuższe niż 60 znaków | 12 stron (7 kart, 2 programy, 1 artykuł, 2 wpisy Labs) — **zrobione w `feat/seo-03`**: `seoTitle` (≤ 53 zn.) w kartach, programach, Technologii i Labs; po buildzie 0 tytułów > 60 |
| U3 | Tytuły kluczowych stron (propozycje w pkt 5) | `/`, `/kody`, `/symulator`, `/kalkulator`, `/kody/g00`, `/kody/g43-g49` |
| U4 | `lastmod` w sitemap tylko w 2 wpisach Labs | Technologia ma `dodano`, kody i lekcje — brak daty zmiany (SEO-14) — **`feat/seo-03`**: data ostatniego commita pliku (`src/lib/lastmod.ts`) dla kart, Technologii i Labs; tylko przy pełnej historii git (Vercel: `VERCEL_DEEP_CLONE=true`), w płytkim klonie bez lastmod (Labs: data wpisu) |
| U5 | `priority` i `changeFrequency` w sitemap — Google je pomija | nieszkodliwe, zostają |
| U6 | Dane strukturalne: brak `BreadcrumbList` (karty, lekcje, artykuły) i `Article` w Technologii | SEO-13 (P2) — **`feat/seo-13`**: `BreadcrumbList` z widocznych okruszków (komponent `Breadcrumbs`, każda strona z okruszkami), `Article` w publicznych artykułach Technologii |
| U7 | Warianty G0/G1/G2: `/kody/g0` daje 404 | opcjonalne przekierowania 308 (g0→g00, g1→g01, g2/g3→g02, g4→g04) |
| U8 | Wydajność: ok. 466 KiB danych treści w JS strony głównej, three.js i KaTeX na komputerze | SEO-08 — **`feat/seo-08`**: strona główna dziś 864 KiB JS (bez danych treści); na kartach i w artykułach KaTeX, three.js, słownik i karty kodów w JS każdej strony → podział (patrz `docs/seo-pomiar-startowy.md`) |
| U9 | IndexNow — brak w repo | SEO-10 |

## 5. Tabela próbki (stan obecny)

| URL | Status | Canonical | Title (znaki) | Description | H1 | Indeks |
|---|---|---|---|---|---|---|
| `/` | 200 | `/` | GCat — Analiza G-kodu i Technologia · nauka G-kodu (50) | 149 zn. | „Nauka, symulacja i technologia obróbki CNC.” | tak |
| `/kody` | 200 | `/kody` | Lista kodów G i M — GCat (24) | 129 zn. | „Katalog kodów G i M” | tak |
| `/kody/g00` | 200 | `/kody/g00` | G00 — Ruch szybki (pozycjonowanie) — GCat (41) | **55 zn.** | **„G00G00”** (B1) | tak |
| `/kody/g43-g49` | 200 | `/kody/g43-g49` | G43 G44 G49 — Korekcja długości narzędzia — GCat (48) | **61 zn.** | **„G43 G44 G49G43 G44 G49”** (B1) | tak |
| `/kody/g43` | 308 → `/kody/g43-g49` | — | — | — | — | przekierowanie |
| `/symulator` | 200 | `/symulator` | Symulator G-kodu — GCat (23) | 124 zn. | **2 × H1** (B2) | tak |
| `/kalkulator` | 200 | `/kalkulator` | Kalkulator obrotów i posuwu — GCat (34) | 137 zn. | „Kalkulator skrawania” | tak |
| `/nauka` | 200 | `/nauka` | Nauka G-kodu krok po kroku — GCat (33) | 120 zn. | „Nauka” | tak |
| `/technologia` | 200 | `/technologia` | Technologia obróbki skrawaniem — GCat (37) | 130 zn. | „Technologia” | tak |
| `/programy` | 200 | `/programy` | Gotowe programy CNC — frezowanie i toczenie — GCat (50) | 140 zn. | „Gotowe programy” | tak |

## 6. Propozycje tytułów i opisów (do akceptacji)

Konwencja serwisu zostaje: „Temat — GCat”, myślnik długi, bez `|`.

| URL | Proponowany title (znaki) | Proponowany description |
|---|---|---|
| `/` | Nauka G-kodu i programowania CNC, symulator 2D/3D — GCat (56) | bez zmian (zawiera rozwinięcie marki) |
| `/kody` | Kody G i M CNC: tabela Fanuc i Sinumerik — GCat (47) | bez zmian |
| `/symulator` | Symulator CNC online 2D/3D: frezarka i tokarka — GCat (53) | Testuj programy CNC w przeglądarce: tor narzędzia 2D/3D dla frezowania i toczenia, ubytek materiału i błędy G-kodu wskazane przez walidator. |
| `/kalkulator` | Kalkulator CNC: obroty, posuw, moc skrawania — GCat (51) | Oblicz obroty wrzeciona, posuw, moc i moment dla frezowania, toczenia i wiercenia. Prędkość skrawania na start dla grup ISO, ze źródłem. |
| `/kody/g00` | G00 (G0) — ruch szybki, pozycjonowanie CNC — GCat (49) | G00 (G0) w CNC: szybki dojazd bez skrawania, składnia Fanuc i Sinumerik, różnice G00 i G01, przykłady ruchu narzędzia. |
| `/kody/g43-g49` | G43 G44 G49 — korekcja długości narzędzia (H) — GCat (52) | Jak działa G43 H w Fanuc? Korekcja długości narzędzia, rejestr H, G44 i G49, przykład programu i typowe błędy. |

Opisy G00 i G43–G49 są zgodne z sekcjami kart (składnia, różnice sterowań, przykład, typowe błędy) — do potwierdzenia przy wdrożeniu.

## 7. Projekt paczki SEO-01 (kod)

| Zmiana | Pliki | Ryzyko |
|---|---|---|
| Tytuły i opisy `/`, `/kody`, `/symulator`, `/kalkulator` | `src/app/page.tsx`, `src/app/kody/page.tsx`, `src/app/symulator/page.tsx`, `src/app/kalkulator/page.tsx` | brak; Google i tak może przepisać tytuł |
| Opcjonalne pola karty kodu `seo.tytul`, `seo.opis` (fallback: `code — name`, `short`), wypełnione dla G00 i G43–G49 | `src/lib/mdx/schema.ts`, `src/lib/gcodes.ts`, `src/app/kody/[slug]/page.tsx`, `keystatic.config.ts`, `content/kody/g00.mdx`, `content/kody/g43-g49.mdx`, testy (roundtrip Keystatic) | **Keystatic musi znać pole** — inaczej zapis w Keystatic je usunie; pilnuje tego test roundtrip |
| B1: H1 karty = jeden tekst (kod + nazwa), animacja bez podwójnego tekstu; wygląd bez zmian | `src/components/ui/PageBanner.tsx` (`Decode`) | zmiana komponentu wspólnego dla wszystkich banerów z `mono` — zrzuty 390 px przed i po |
| B2: jeden H1 na symulatorze | `src/app/symulator/page.tsx` albo `SimPage` | brak |
| B4: opisy lekcji P.1–P.3 z rozróżnieniem frezarka/tokarka | plan kursu (`src/lib/course.ts` lub frontmatter lekcji) | brak |
| (opcja) U7: przekierowania `/kody/g0`→`g00` itd. | `next.config.ts` (`codeRedirects`) | brak |

**Poza paczką:** U1/U2 (pozostałe karty — paczka treści), U4 `lastmod`, U6 dane strukturalne, U8 wydajność, U9 IndexNow, kalkulatory dedykowane (SEO-09).

## 8. Do zrobienia przez Łukasza (nie da się sprawdzić z sesji)

1. ~~Vercel: `gcat-alpha.vercel.app` → 308~~ — sprawdzone przez Łukasza 2026-12-08: w panelu już jest 308, nic do zmiany.
2. **Search Console** (<https://search.google.com/search-console>): Indeksowanie → Strony (eksport), Indeksowanie → Mapy witryn (czy 228 adresów przetworzonych), Skuteczność → 28 dni (eksport CSV: zapytania i strony).
3. **Bing Webmaster Tools** (<https://www.bing.com/webmasters/>): „Importuj z Google Search Console” → wybrać gcat.pl → potwierdzić mapę witryny.

## 9. Backlog (stan po audycie)

| ID | Stan | Następny krok |
|---|---|---|
| SEO-01 | zrobione | #247 (tytuły 4 stron, pola SEO kart, H1 kart B1, `/kody/g0` → `g00`); paczka 2 `feat/seo-02` (B2, B4, U1, B3 = brak błędu) |
| SEO-02 | sitemap i robots poprawne | `lastmod` (SEO-14) |
| SEO-03 | brak danych | eksporty od Łukasza (pkt 8.2) |
| SEO-04 | nie zaczęte | Łukasz: import z GSC (pkt 8.3) |
| SEO-05 | 6 stron w pkt 6 | PR #247 |
| SEO-06 | pola `seoTitle`, `seoDescription` w kartach; 16 kart z krótkim opisem uzupełnione; U2 — `seoTitle` też w Labs, Technologii, programach | — |
| SEO-07 | linki bez błędów, brak sierot | — |
| SEO-08 | cz. 4 (`feat/seo-paczka-1`): karta, lekcja i artykuł ok. 0,9 MiB zamiast 2,0–2,4, z testem importów | `feat/seo-08`: JS kart i artykułów −25…−40 %; dalej: słownik (`/slownik`, 1,9 MiB), lekcje (KaTeX przez quiz), symulator |
| SEO-09 | `feat/kalkulatory-gwint-czas` (26.12.2026): `/kalkulator/otwor-pod-gwint`, `/kalkulator/czas-obrobki`, kalkulatory w wyszukiwarce serwisu | po danych z Search Console: osobne strony obrotów i posuwu tylko wtedy, gdy mają inną treść niż `/kalkulator` |
| SEO-10 | brak IndexNow | po SEO-04 |
| SEO-11 | `alt` kompletne | — |
| SEO-12 | — | strona „O GCat”: treść tylko za zgodą Łukasza |
| SEO-13 | WebSite, Organization, Article (Labs i Technologia), BreadcrumbList — `feat/seo-13` | walidacja w Rich Results Test po wdrożeniu; Course (ścieżki) — `feat/seo-course`: `/nauka/frezowanie` i `/nauka/toczenie`, lekcje jako `hasPart`; Google nie pokazuje wyniku „Course Info” od 2025 (blog Search Central 12.06.2025), znaczniki dla innych wyszukiwarek i modeli |
| SEO-14 | `lastmod` z historii git (karty, Technologia, Labs) — `feat/seo-03` | lekcje i programy (pliki TS z wieloma pozycjami) |
| SEO-15, 16 | — | po zebraniu 28 dni danych |

## 10. Ponowne przejście (24 grudnia 2026, `feat/seo-paczka-1`)

Wszystkie adresy z mapy witryny i z odnośników, build produkcyjny lokalnie.

| Sprawdzane | Przed | Po |
|---|---|---|
| Adresy, wszystkie HTTP 200 | 339 | 431 (92 strony haseł słownika) |
| Opis ucięty wielokropkiem | 40 | 0 |
| Opis krótszy niż 70 znaków | 5 | 0 |
| Powtórzony tytuł albo opis, tytuł > 60 znaków, zły canonical, brak `alt`, strona bez odnośnika, zła kotwica | 0 | 0 |

- **Słownik:** każde hasło ma stronę `/slownik/<hasło>` z definicją, wzorami, rysunkiem i źródłami w HTML, `DefinedTerm` i okruszkami w JSON-LD oraz odnośnikami do artykułów, lekcji i kart. Wcześniej definicje pojawiały się dopiero po uruchomieniu JS. Dawne `/slownik#<kotwica>` dalej otwiera kartę w słowniku.
- **Opisy:** własne opisy w `src/content/seo-opisy.ts`; `tests/seo-opisy.test.ts` nie przepuści opisu uciętego, za krótkiego ani powtórzonego. Opis tagu składa się z tytułów artykułów, bo definicję ma strona hasła.
- **Do obserwacji w Search Console:** 28 dni po wdrożeniu sprawdzić, które strony haseł zostały zaindeksowane. Najkrótsze (np. Blok, Adres, Kolizja) mają poniżej 100 słów; jeśli Google je pominie, trzeba je rozbudować albo wyłączyć z indeksu.
- **Nie wybrane:** lżejszy HTML galerii programów (`/programy` 2,2 MB).
