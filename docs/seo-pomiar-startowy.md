# SEO — pomiar startowy (PageSpeed Insights, 8 grudnia 2026, 19:51)

Strona: `https://gcat.pl/` (tylko strona główna). Lighthouse 13.7.0. Raporty PDF od Łukasza.

| | Telefon (Moto G Power, 4G) | Komputer |
|---|---|---|
| Wydajność / Ułatwienia dostępu / Sprawdzone metody / SEO | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| First Contentful Paint | 1,5 s | 0,3 s |
| Largest Contentful Paint | 1,5 s | 0,3 s |
| Total Blocking Time | 10 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1,7 s | 0,8 s |
| Przeglądanie agentowe | 2/2 | 2/2 |

Dane terenowe (CrUX): brak, za mały ruch. Core Web Vitals w Search Console pojawią się dopiero przy większej liczbie wizyt.

## Rezerwy (bez oceny, do SEO-08)

1. **Nieużywany JavaScript:** 337 KiB (telefon), 578 KiB (komputer). Lokalny pomiar tej samej wersji: największy fragment na stronie głównej to dane treści (karty kodów, plan lekcji), ok. 466 KiB przed kompresją. Na komputerze dochodzą three.js (podglądy 3D) i KaTeX. Kandydat: dane do panelu i wyszukiwarki ładowane dopiero przy pierwszym użyciu.
2. **CSS blokujący renderowanie:** 4 pliki, 95,5 KiB, szacunkowo 600 ms na telefonie. Nieużywany CSS: 69 KiB.
3. **Starszy JavaScript:** 16 KiB polyfilli (`Array.prototype.at`, `flat`, `Object.fromEntries`…) z Next.js. Mały zysk.
4. **Animacje niekomponowane** (`background`): przy CLS 0 bez wpływu na wynik.
5. Łączny rozmiar strony 1138 KiB, czas wykonania JS 0,9 s (telefon).

Wniosek: strona główna nie wymaga pilnych poprawek. W SEO-01 zmierzyć też kartę kodu, artykuł Technologii, symulator i kalkulator, bo ładują CodeMirror i three.js.

## SEO-08 — podział JS (`feat/seo-08`, 13 grudnia 2026)

Pomiar lokalny: suma plików JS wczytywanych przez stronę (`<script>` w HTML po `npm run build`), przed kompresją.

| Strona | `main` | po zmianie |
|---|---|---|
| `/kody/g01` | 2053 KiB | 1220 KiB (gzip 387) |
| `/technologia/proces/drgania` (ma suwaki wzoru) | 2051 KiB | 1486 KiB |
| `/` | 864 KiB | 864 KiB (bez zmian — danych treści już tu nie ma) |
| `/nauka/frezowanie` | 989 KiB | 989 KiB |

Co zmienione:
1. Ciężkie bloki MDX (suwaki wzoru z KaTeX, model 3D z three.js, kalkulatory łuku, macierz materiałów, dekoder ISO) przez `next/dynamic` w komponencie klienta `src/components/mdx-lazy.tsx` — fragment JS tylko na stronie z blokiem; SSR bez zmian. Z komponentu serwerowego `next/dynamic` nie dzieli kodu (docs Next, „Lazy Loading”).
2. `Term` (dymek pojęcia) wyszukuje hasło na serwerze, do przeglądarki idzie tylko znalezione hasło (`TermPop`); wcześniej każda strona z dymkiem miała w JS cały słownik, wszystkie karty kodów, zadania i tabelę referencyjną (ok. 200 KiB).

Rezerwy na później: `/slownik` (1,9 MiB — cały słownik w komponencie klienta), lekcje (quiz i budowanie programu ładują KaTeX przez `Rich`), symulator (1,7 MiB).

## SEO-08 cz. 2 (`feat/seo-08b`, 14 grudnia 2026)

| Strona | przed | po |
|---|---|---|
| `/slownik` | 1908 KiB | 860 KiB |
| lekcja (np. `/nauka/frezowanie/f0-1-…`) | 1727 KiB | 1276 KiB |
| `/symulator` | 1736 KiB | 1203 KiB |

1. Słownik: karty kodów i źródła liczone na serwerze (`src/app/slownik/dane.ts`), hasła z serwera jako prop, rysunki kart (rejestr `diagrams`, rysownik) leniwie (`src/app/slownik/lazy.tsx`) — domyślny widok to spis bez kart.
2. Lekcje: quiz, zadanie i budowa programu składają wzory i dymki z danych serwera (`rich-serwer.ts` → `<RichDane>` → `RichKlient.tsx`) zamiast KaTeX i słownika w JS; widżet G96 (`CssWidget`) leniwie.
3. Symulator: lista programów z serwera — import `@/content/programy` w kliencie ciągnął plan kursu z treścią lekcji.

Zostaje: `/kalkulator` (KaTeX w kalkulatorach, 1,3 MiB), `/fiszki` (KaTeX przez `rich`).

## SEO-08 cz. 3 (2026-12-14)

JS strony (nieskompresowany, build produkcyjny):

| Strona | Przed | Po |
|---|---|---|
| `/kalkulator` | 1311 KiB | 1050 KiB — KaTeX ładowany osobno w przeglądarce, wzory z rezerwą miejsca (bez skoku układu) |
| `/fiszki` | 1456 KiB | 1006 KiB — talia z serwera jako props, `rich` z `RichKlient` (bez KaTeX i słownika w JS) |

Kontrola: `tests/seo-08c.test.ts`.

## SEO-08 cz. 4 (`feat/seo-paczka-1`, 24 grudnia 2026)

Od 14 grudnia waga wróciła do poziomu sprzed podziału: każda nowa grafika interaktywna wchodziła wprost do rejestru rysunków, wspólnego dla kart, lekcji i artykułów. Suma plików JS z `<script>` w HTML, przed kompresją (w nawiasie gzip):

| Strona | Przed | Po |
|---|---|---|
| karta kodu (`/kody/g00`) | 2041 KiB (661) | 906 KiB (283) |
| lekcja (`/nauka/frezowanie/f3-1-…`) | 2091 KiB (679) | 931 KiB (292) |
| dział i artykuł Technologii | 2401 KiB (764) | 919 KiB (288) |
| `/technologia` | 2292 KiB | 903 KiB (282) |

1. 169 grafik interaktywnych rejestru ładuje się osobno: `src/components/figs-lazy.tsx`. HTML bez zmian (SSR zostaje).
2. Symulator w treści, zadanie „dopisz do programu” i przykład przewijany: `mdx-lazy.tsx`.
3. Listy działów i wyszukiwarka Technologii dostają z serwera tylko pola, które pokazują; podpisy bez danych w `src/lib/technologia-etykiety.ts`.

Żeby nie wróciło: `tests/figs-lazy.test.ts` przechodzi importy sześciu tras i zgłasza drogę, którą ciężki moduł trafia do przeglądarki. Strona z modelem 3D dociąga swój fragment po wejściu, więc na niej łączny transfer jest większy niż w tabeli.

Zostaje: `/symulator` i `/zadania/*` (1,2 MiB), `/kalkulator` (1060 KiB), HTML galerii programów (`/programy` 2,2 MB).

## Pomiar 2026-12-30

PageSpeed strony głównej (gcat.pl, przed poprawką): telefon 80, FCP 1,8 s, LCP 4,8 s, TBT 10 ms, CLS 0; komputer 97, LCP 1,0 s. Ułatwienia dostępu, sprawdzone metody i SEO: 100.

Przyczyna spadku ze 100: od paczki 7a hasło (H1, element LCP) wchodziło animacją od `opacity: 0`.

Lighthouse 13 lokalnie, telefon, ta sama maszyna przed i po (wynik ogólny niższy niż w PageSpeed, bo TBT na tej maszynie jest wyższy):

| Strona | LCP przed | LCP po | Wynik przed | Wynik po |
|---|---|---|---|---|
| `/` | 8,3 s | 2,0 s | 62–63 | 86–90 |
| `/symulator` | 7,7 s | 2,3 s | 56 | 77–82 |
| `/kody/g01` | 1,8 s | 1,8 s | 84 | 85–87 |

Kroje: Inter 103 → 42 KB, Sora 33 → 27 KB, JetBrains Mono 42 → 38 KB. Adresy znajdowane przez robota: 612 → 447 (165 adresów `/symulator?kod=` i `?program=` zastąpiły linki z `#`).

Search Console (stan danych 25.12): 408 zindeksowanych, 79 niezindeksowanych: 46 stron alternatywnych z kanonicznym (najpewniej warianty `/symulator?…`), 15 wykrytych i 15 zeskanowanych bez indeksu, 2 noindex, 1 przekierowanie.

Rezerwa: arkusze stylów ok. 123 KiB na każdej stronie, z czego strona główna używa na telefonie ok. 11% (podział według działów, wymaga porównania wyglądu wszystkich stron).

## Search Console, 7–28.12.2026

- 25 kliknięć, ok. 1500 wyświetleń (tydzień 1: 207, tydzień 2: 539, 21–28.12: 760), CTR 1,7%. Telefon: średnia pozycja 7,7, komputer 20,0.
- Strony z mapy witryny: 292 zindeksowane, 15 czeka na pierwsze odwiedziny, żadna nie jest „zeskanowana bez indeksu”. Indeksowanie nie jest problemem.
- Działy: karty kodów 489 wyświetleń na pozycji 6,1; Technologia 303 (9,7); Pomiar 288 (33,6); kalkulatory 63 (45,3).
- Zapytania o kody mają zwykle numer i „fanuc”, „cnc” albo „gcode” (`g76 fanuc`, `m19 fanuc`, `gcode m5`), a tytuły kart tego nie miały.
- Pozycja ok. 80 przy zapytaniach `jaki otwór pod gwint m8`, `m6 jakie wiertło`, `kalkulator posuwu`, `tolerancja kształtu`.
- Zapytania bez własnej strony: oznaczenia i symbole chropowatości na rysunku (14 wyświetleń, pozycja 3–7), wiercenie głębokich otworów (ok. 20, pozycja 8–10; trafia na zadanie), tablica pasowań.

Zmiana z 2026-12-30: 35 tytułów i 11 opisów kart, 6 tytułów artykułów, tytuły z `TYTULY` w `src/content/seo-opisy.ts`, blok „Jakie wiertło pod gwint?”. Porównać z tym samym zestawem po 28 dniach (koniec stycznia 2027).
