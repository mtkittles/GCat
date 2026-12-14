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
