# Standard UI GCat (UI-4)

Jedno źródło prawdy dla wyglądu wszystkich działów: Programowanie CNC, Technologia, symulator, rysownik, edytor.
Wartości są w `src/design/tokens.ts` (→ `npm run tokeny`). Pilnuje go `tests/standard-ui.test.ts`.

## Marka

**GCat = G-Code Analysis & Technology** — po polsku **„Analiza G-kodu i Technologia”** (decyzja 2026-12-07).
Rozwinięcie **uzupełnia** hasło strony głównej, nie zastępuje go. Jedno źródło: `ROZWINIECIE` w `src/lib/jsonld.ts`.

| Miejsce | Zapis |
|---|---|
| `/` nad H1 (`.h3-eyebrow`) | etykieta mono 12 px, wersaliki: część angielska `--accent-ink` (`lang="en"`), polska `--muted` |
| stopka (`.footer-tag`) | `G-Code Analysis & Technology · Analiza G-kodu i Technologia` |
| tytuł i opis `/`, Open Graph, obraz karty | `GCat — Analiza G-kodu i Technologia` |
| JSON-LD | WebSite `alternateName`, Organization `alternateName` + `description` |

Hasło H1 (`Nauka, symulacja i technologia obróbki CNC.`) zostaje bez zmian.

## Kroje

| Krój | Do czego | Czego nie robi |
|---|---|---|
| **Inter** (`--font-sans`) | treść, przyciski, tytuły kart, nawigacja | — |
| **Sora** (`--font-display`) | tylko H1–H3 i hasło strony głównej | nie w kartach, tabelach ani przyciskach |
| **JetBrains Mono** (`--font-mono`) | G‑kod, adresy, liczby, etykiety wersalikami, kanwa symulatora | nie w zdaniach |

## Skala tekstu — 8 stopni

| Token | px | Użycie |
|---|---|---|
| `--fs-display` | 34–54 | tylko hasło na `/` |
| `--fs-h1` | 28–36 | H1 strony |
| `--fs-h2` | 22 | H2 sekcji |
| `--fs-h3` | 18 | H3, cel lekcji, pytanie testu |
| `--fs-text` (= `--fs-lesson`) | 16 | treść, listy, tytuły kart — także w lekcjach |
| `--fs-aux` | 14 | interfejs, podpisy, tabele, źródła |
| `--fs-small` = `--fs-code` | 13 | metadane; **bloki kodu i edytor** |
| `--fs-label` | 12 | etykiety: mono 600, wersaliki, odstęp .06em |

Wyjątki z własnym tokenem: `--fs-num` (28, mono) dla odczytów DRO i wyników kalkulatora,
`--fs-micro` (11) tylko w gęstych panelach narzędzi (rysownik, przyciski symulatora). Napisy w SVG mają własne
`--fig-text-*` (jednostki rysunku).

**Kod w zdaniu** jest o stopień mniejszy od tekstu wokół: `0,875 em`, zaokrąglone do pełnych px, min. 12 px
(16 → 14, 14 → 12). JetBrains Mono ma wyższe litery niż Inter, więc przy tym samym rozmiarze wygląda na większy.
Mono większe niż 14 px tylko dla nazw kodów jako tytułów kart (16) i odczytów (`--fs-num`).

**Reguły prozy** (`.article p/ul/ol`, lekcje, karty kodów) piszemy przez `:where(…)` i tylko dla list bez klasy —
nie mogą nadpisać komponentów osadzonych w treści (legenda i kod symulatora, tabele, żetony).

## Karty — 3 rodzaje

| Rodzaj | Tło | Ramka | Promień |
|---|---|---|---|
| **Karta** (sekcja, kafel, notatka, rysunek) | `--card` | `--line` | `--radius-lg` 14 |
| **Wnęka** (blok kodu, wiersz w karcie, pole) | `--surface` / `--bg` | `--line` | `--radius` / `--radius-sm` |
| **Uniesiona** (menu, dymek, aktywny przycisk) | `--surface-2` | `--line-strong` | `--radius` |

**Karta z podglądem** (strona główna, w duchu Framera; `components/pulpit/Shots.tsx`): na górze uproszczona makieta
ekranu serwisu (lekcja, symulator, kalkulator) na wnęce, wygaszona maską w dół i w prawo; pod nią tytuł Inter 500
18 px, opis 16 px wyciszony i odnośnik „… →”. Bez ramki ikony i numeru; ikony w makietach cienkie (lucide 1,5).

**Karty list (UI-7)** — ten sam układ na listach programów, zadań, artykułów Technologii: karta z wewnętrznym
odstępem 8 px, podgląd na wnęce (`calc(--radius-lg − 4px)`, linia wewnętrzna zamiast ramki dolnej), pod nim meta
(wyciszona), tytuł Inter 500 18 px, opis wyciszony, akcje lub „Czytaj →”. Bez plakietek z numerem („01 CNC”, „T03”)
i diod stanu na kartach i w panelu bocznym. Rysunki detali (`ProgramPreview`) w szarościach: jasna krawędź obróbki,
punkt W bez pomarańczu (`--pp-cut`, `--pp-w`); kolory ruchu tylko dla toru i kodu. Na liście z wieloma kartami
żadna akcja karty nie jest pomarańczowa (`btn ghost`).

Pigułki (przyciski, chipy, przełączniki): `999px`. Drobne detale (kbd, znaczniki, paski) ≤ 5 px.
Dok i arkusz dolny na telefonie mają własny, współśrodkowy promień.

## Kolor

- Tło strony czarne (`--bg #000`), karty `--card`; nic barwnego jako tło karty.
- **Pomarańcz** (`--accent`) tylko: główne CTA, stan aktywny, znacznik bieżącego miejsca, cel lekcji (ramka).
- **Kolory ruchu** tylko dla toru i kodu: G00 `#F59E0B`, G01 `#22C55E`, G02/G03 `#38BDF8`.
  Wyjątki (Łukasz, 2026-12-25): siły (Fc czerwona, Ff zielona, Fp niebieska), osie X, Y, Z, ciecz i wynik zgodne/niezgodne.
  Druga i trzecia seria wykresu, strefa, pole tolerancji i inne wielkości: `--s2` (fiolet) i `--s3` (malina), na rysunku
  rodzaje `s2` i `s3`; naddatek: `allow`. Punkt nazwany literą (W, M, R, P…) `pt-acc`, pozostałe punkty `pt`.
- **Znaczenie** (zielony/czerwony/niebieski) tylko w etykiecie i ramce notatki („Wskazówka”, „Uwaga”,
  „Warto wiedzieć”) oraz w wyniku sprawdzenia — nie jako wypełnienie.
- Chipy tematów (poziom, frezowanie/toczenie) neutralne; barwny tylko chip stanu (`szkic — do weryfikacji`,
  `zależy od…`) i `Pro`.

## Szkielet podstrony (UI-6)

Każda podstrona zaczyna się od `components/ui/PageHead.tsx`:

- okruszki (gdy strona jest głębiej niż jeden poziom),
- **tytuł** Sora 600 `--fs-h1`, **liczba** szarym tekstem przy tytule („55 kart”), bez pigułki,
- **opis** 16 px wyciszony (`--muted`), najwyżej ~62 znaki w wierszu,
- opcjonalnie `aside` (postęp, wybór talii) po prawej na komputerze, pod opisem na telefonie, i `icon` (ikona działu).

Nad tytułem nie ma napisów wersalikami ani zdjęć. Etykiety grup na listach („Ruch 3”, „Płyty i korpusy 9”) i etykiety
kart („Detal przewodni”) są zdaniem: Inter 500–600, 13–14 px. Wersaliki mono zostają tylko w nagłówkach tabel,
etykietach składni (FANUC / SINUMERIK w bloku kodu), odczytach DRO i makietach.

**Sterowanie list:**

| Element | Wygląd |
|---|---|
| Pole szukania | pigułka 44 px, tło `--surface`, ikona 17 px, fokus = `--line-strong` (bez pomarańczowej poświaty) |
| Przełącznik (2–4 opcje) | `TactileSegmentedControl`, bez diod (dioda tylko `led: true` w trybach symulatora) |
| Filtry (wiele opcji) | `.pill-f`; wybrany = `--surface-2` + `--line-strong`, nie pomarańcz |
| Przycisk | `.btn` 40 px, 14 px, pigułka; pomarańczowy tylko główne działanie strony |

**Pomarańcz na listach:** główny przycisk („Zacznij”), stan aktywny i znacznik „tu jesteś” (dioda przy następnej
lekcji, wskazana karta słownika). Numery lekcji, litery słownika, skróty, gwiazdki, rodzaje wyników — neutralnie.

## Strony robocze (UI-8)

Lekcja, karta kodu, artykuł Technologii, kalkulator, zadanie, program i symulator.

- **Ramki z treścią** (cel lekcji, dane przykładu, wynik kroku, typowe błędy, notatki, zadanie w lekcji) — tło karty;
  kolor znaczenia tylko w ramce i etykiecie (zielony wynik, czerwone „Groźne”, „Uwaga”). Cel lekcji: ramka `--line-strong`.
- **Numery sekcji lekcji** i kroków zadania — neutralny kwadrat/kółko (`--surface-2`), nie pomarańcz.
- **Nagłówki H2** w karcie kodu i artykule — bez pomarańczowej kreski; „tu jesteś” w spisie treści zostaje.
- **Etykiety** („Cel lekcji”, „Dane przykładu”, „Co zrobić”, „Stan sterowania”, wyniki kalkulatora) — zdaniem, Inter.
- **Akcje:** pomarańczowa jedna — „Następna lekcja”, „Sprawdź”, „Sprawdź program”, „Otwórz w symulatorze”;
  „Oznacz jako przeczytaną” — `btn ghost`. Odnośniki w tekście i źródła — kolor tekstu z podkreśleniem.
- **Chipy** poziomu i obróbki neutralne; kody wymagane w zadaniu w kolorze ruchu (`motionClass`).
- **Tabela danych** `.tbl` — jak tabela kodów; na telefonie przewijana w bok.
- **Rysunki i symulator** zachowują własną semantykę barw (narzędzie, nowy fragment programu, kolory ruchu).

## Jasny motyw — papier techniczny (UI-9)

W jasnym motywie rysunki leżą na **papierze technicznym** (`--paper` #F4EFE4, siatka
`--paper-grid`, linie `--paper-ink`); w ciemnym te tokeny równają się `--panel`, więc nic się nie zmienia.

- Na papierze: rysunki lekcji i kart (`.fig`), podglądy detali (`ProgramPreview`), przekroje kalkulatora,
  miniatury Technologii, okna podglądu na kafelkach obszarów.
- Symulator (kanwa 2D, scena 3D, pokaz w lekcjach, pełny ekran) ma od 2026-12-29 neutralne tło `--sim-tlo`, to samo co modele
  strony głównej: siatka blednie ku brzegom, metal jest jasny, detal rzuca cień.
- Barwy linii na papierze i na jasnym tle symulatora są ciemniejsze (kontrast ≥ 3:1): G00 #B45309, G01 #15803D, G02/G03 #0369A1,
  akcent #C2410C, błąd #B91C1C; kolory narzędzi `TOOL_COLORS_LIGHT`; pastelowe opisy osi 3D przez `ink()`.
- Kanwy czytają motyw w chwili rysowania (`simTheme.ts`): 2D przerysowuje się po zmianie motywu, scena 3D
  buduje się od nowa. Palety kanwy 2D: `simPalette.ts` (`SIM_DARK`, `SIM_LIGHT` — te same role).
- Bloki kodu zostają ciemną wyspą w obu motywach (jak w edytorach).
- Sterowanie symulatora też jest jasne: przyciski na podglądzie, menu „Widok”, powiększenie, pasek pozycji na telefonie, cały pełny ekran (pasek, stan, pulpit). `--panel` jest w jasnym motywie ciemny (bloki kodu), więc w symulatorze go nie używamy — tła to `--sim-tlo`, `--surface`, `--bg`.
- Pilnuje tego `tests/sim-theme.test.ts` (kontrast linii i opisów do tła, zgodność palet).

## Telefon

Strona główna: po otwarciu widać hasło, przyciski (40 px) i rysunek toru w oknie programu. Pasek okna to jeden
wiersz (detale + odtwarzanie); bez przełącznika Fanuc/Sinumerik — zapis Sinumerik należy do nauki.

Treść przewija się do samego dołu ekranu, pod dokiem i paskiem przeglądarki. Zamiast pełnego pasa jest
łagodne wygaszenie: pod paskiem górnym 20 px; na dole gradient do `--bg` (wysokość doku + 32 px) — poza iOS.
Na iPhonie dół wygasza sam Safari 26; element stały nie rysuje się pod jego paskiem, więc nasz gradient
zostawiałby tam jaśniejszy pas.
Symulator i panel klawiszy go nie mają.

Dok ma 86% szerokości ekranu (najwyżej 420 px). Safari 26 maluje pod swoim paskiem jednolity pas, gdy przy
krawędzi stoi stały element szerszy niż 90% widoku (WebKit `LocalFrameView::fixedContainerEdges`); węższy dok
jest pomijany. Nie poszerzaj doku ani nie dodawaj pełnej szerokości stałych pasków przy dolnej krawędzi.

## Kontrola

- `tests/standard-ui.test.ts` — rozmiary tylko z `--fs-*`, promienie z tokenów, kanwa przez `--font-mono`.
- Pomiar na żywo (17 stron): przed UI-4 31 par krój+rozmiar i 19 rodzajów kart; po UI-4 patrz PR.

## Treść: rysunki, wzory, programy (zatwierdzone 2026-11-22, PR #176)

Obowiązuje we wszystkich działach (Technologia, karty kodów, lekcje) po zatwierdzeniu pilota (artykuł „Frez palcowy walcowo-czołowy”).

- **Podpis rysunku** — jedno, dwa zdania: co widać i na co patrzeć. Bez listy numerów („1 chwyt · 2 szyjka…”).
  Legenda kolorów linii zostaje.
- **Lista oznaczeń** — numery części z rysunku objaśnia lista w tekście, zaraz pod rysunkiem. Zapis w pliku:
  `* **(1) Chwyt:** część mocowana…` — każdy punkt listy zaczyna się od `(n)` w pogrubieniu. Strona pokazuje numer
  w kółku jak znacznik na rysunku (`.ozn-nr`, styl `.fig .step`), bez kropek listy (`ul.oznaczenia`).
  Rysunek z rejestru (`Fig` w `figs*.tsx`, numery `Step`) dostaje tę listę z prop `marks` — pod podpisem i w powiększeniu
  (`FigMarks`, `ul.fig-marks`), więc działa wszędzie, gdzie rysunek jest użyty (karta, lekcja, artykuł).
- **Kalkulator** — „Jak to policzono”: każdy wzór w dwóch wierszach (wzór, potem podstawione liczby i wynik pogrubiony),
  skład KaTeX jak w ramce `<Wzor>` (`Wz` w `app/kalkulator/Calc.tsx`). Wzór w zdaniu widżetu — `tex(…, false)`.
- **Wzór** — wzór, z którego się liczy, idzie do ramki `<Wzor f="…" legend="…" caption="…" />` (`components/Wzor.tsx`):
  karta (`--card`, `--line`, `--radius-lg`), wzór wyśrodkowany, pod kreską legenda „symbol — znaczenie [jednostka]”
  (Inter `--fs-aux`, jednostka Mono), symbole w jednej pionowej linii (do lewej).
  **Skład matematyczny: KaTeX** (LaTeX → HTML + MathML dla czytników). Krój matematyczny KaTeX to jedyny wyjątek od
  trzech krojów serwisu i występuje tylko w ramce wzoru i w legendzie symboli. Ułamek zawsze jako licznik nad
  mianownikiem (`\frac{…}{…}`), indeksy `V_c`, potęgi `D^4`, pierwiastek `\sqrt{…}`, znaki `\cdot \approx \propto \le`,
  kilka wzorów w ramce: `\\` (jeden pod drugim, z odstępem); przy kilku wzorach podpis z opisem każdego, rozdzielony
  średnikiem w kolejności wierszy (`caption="Obroty wrzeciona; Posuw minutowy"` — opis nad każdym wzorem); z `&=` bez
  opisów wierszy — wyrównane do znaku. Przecinek dziesiętny wpisuje się zwyczajnie. Zmienne o 10% większe od cyfr
  (`--fs-math-var`, krój KaTeX ma niską wysokość x), symbole w legendzie w rozmiarze tekstu (`--fs-text`), opis `--fs-aux`.
  Znak w legendzie, gdy może być nieznany czytelnikowi (np. `\propto — jest proporcjonalne do`).
  W edytorze: przycisk „Wzór”, w panelu pole wzoru jak edytor równań w Wordzie (MathLive, `edytor/WzorPole.tsx`):
  wzór widać złożony, szablony wstawiają pola □ (ułamek: licznik/mianownik, indeks: mniejsze pole, pierwiastek, nawiasy,
  suma, całka, granica, klamra), Tab — następne pole, „Nowy wiersz”/Ctrl+Enter — kolejny wzór pod spodem. Paleta w
  zakładkach (Układ, Działania, Strzałki i geometria, Greckie, Funkcje) + klawiatura ekranowa MathLive. Zapis LaTeX
  podglądowo w „Zapis LaTeX”. Puste pole □ i błędny zapis — komunikat po polsku; build odrzuca błędny zapis.
  Indeksy dolne tylko w ramce; w zdaniach zostaje „Vc”, „fz”. Krótkie zależności w zdaniu („α + β + γ = 90°”) mogą zostać
  w tekście.
- **Obliczenie** — przykład z liczbami pod wzorem w tym samym składzie (ułamek, indeksy, jednostki `\ \text{obr/min}`),
  bez ramki i legendy: `<Wzor f="n = \frac{1000 \cdot 150}{3,14 \cdot 10} \approx 4777\ \text{obr/min}" kind="obliczenie" />`,
  opisy wierszy jak wyżej. Nie listą z „/” w tekście. W edytorze: blok „Wzór”, Rodzaj → Obliczenie.
  Wzór szerszy niż ramka na telefonie (390 px) łamie się w środowisku `\begin{aligned}…\end{aligned}` (dalszy ciąg od `&{}+`
  pod pierwszym członem) — bez przewijania w bok. Program na stronie dostaje listę „Przebieg programu” (niżej).
- **Przebieg programu** — pod symulatorem lista kroków; każdy krok zaczyna się fragmentem kodu, który jest linią programu
  z tej strony (`` `G01 Z-3. F300` ``). Fragment dostaje kolor ruchu tej linii jak w edytorze (G00 bursztyn, G01 zieleń,
  G02/G03 błękit; także linia bez słowa ruchu, np. `X10.` po G01), T/M/S zostają neutralne. Kliknięcie (albo Enter)
  przewija do symulatora i ustawia go na tej linii (`components/ProgLinks.tsx`, zdarzenie `gcat:prog-line`).
  Pozostały kod w zdaniu — jak dotąd: neutralny, kolor tylko samo słowo G00–G03.
- **Lekcje (TS)** — wzór w teorii to blok `{ t: "wzor", f, legend, caption, kind? }` (ten sam `<Wzor>`), przykład liczbowy
  `kind: "obliczenie"`. Rachunek w zdaniu (kroki przykładu, „dlaczego” w teście, podpowiedzi, podsumowanie, notatki programu
  narastającego) — wzór w zdaniu `\(…\)` w `rich()`: skład KaTeX w trybie `\displaystyle`, więc ułamek jest licznikiem nad
  mianownikiem także w zdaniu. W źródle TS ukośniki podwójne: `"\\(n = \\frac{1000 \\cdot 80}{\\pi \\cdot 10}\\)"`.
  `audit:nauka` sprawdza zapis każdego wzoru (blok, legenda, wzór w zdaniu).

## Grafiki ze sterowaniem (zatwierdzone 2026-12-25, paczka 2 audytu)

Jeden zestaw dla grafik 2D, modeli 3D, wzorów z suwakami i kalkulatorów. Elementy: `components/sterowanie.tsx`,
pasek `components/PasekRysunku.tsx`, powiększenie `components/okno-rysunku.tsx`, styl `app/sterowanie.css`.
Pilnuje `tests/sterowanie.test.ts`.

- **Pasek** — tytuł, „Powiększ” i „Zgłoś uwagę” w jednym rzędzie nad rysunkiem. `Fig` ma go sam, model 3D dostaje
  `<PasekRysunku title="…" skala={false} />` jako pierwszy element figury.
- **Powiększ** — na cały ekran idzie ten sam element razem ze sterowaniem, nie kopia. Telefon: rysunek stoi u góry,
  sterowanie przewija się pod nim. Komputer: rysunek po lewej, sterowanie po prawej. Rysunek płaski ma skalę 1×–3×.
- **Suwak** — `<Suwak n="Prędkość skrawania" sym="v_c" … />`: nazwa i symbol nad suwakiem, wartość po prawej, po bokach
  − i + (jeden krok, przytrzymanie powtarza). Symbol zapisuje się z podkreśleniem przed indeksem. We wzorze
  `<WzorSuwaki>` nazwa stoi w nawiasie po symbolu: `vc: v_c (prędkość skrawania) [m/min] 20–600 co 10 = 150`.
- **Suwak na telefonie** — jeden rząd wysokości 44 px: − i + na całą wysokość, między nimi nazwa z wartością i pod nimi suwak.
  Nazwa ma się zmieścić w jednym wierszu przy 390 px, więc piszemy ją krótko („Granica zużycia”, nie „Przyjęta granica zużycia”).
- **Telefon: rysunek i sterowanie naraz** — gdy sterowanie nie mieści się pod rysunkiem na jednym ekranie, rysunek zostaje
  pod paskiem strony, a suwaki, przyciski i wykres przewijają się pod nim. Robi to pasek (`useLepkiRysunek`) dla rysunku
  niższego niż pół ekranu; w grafice nic się nie dopisuje. Dlatego rysunek ze sterowaniem nie powinien być wyższy.
- **Wybór** — `<Przyciski label="…">`, nazwa nad przyciskami, wybrany pomarańczowy. Włącz/wyłącz: `<Przelaczniki label="Pokaż">`.
- **Ruch** — `<Odtworz>`: „Odtwórz” i „Zatrzymaj”. Żadna grafika w artykule nie rusza sama. Obraz przed ruchem ma już coś
  pokazywać, dlatego `useClock(true, start)` przyjmuje chwilę początkową. (Pokazy na stronie głównej: paczka 7.)
- **Ciągnięcie** — element rysunku z `onPointerDown` dostaje `ref={chwyt}` (`src/lib/ui/chwyt.ts`), inaczej telefon przewija stronę
  i przerywa ruch. To samo da się zawsze ustawić suwakiem.
- **Powrót** — `<Przywroc>`: „Przywróć przykład”, nieaktywny, dopóki nic się nie zmieniło. Grafika 2D z suwakami jest
  opakowana w `zPrzykladem(…)` i przycisk działa bez dopisywania czegokolwiek; model 3D podaje `onClick` i `zmienione`.
  Ćwiczenie zaczyna się od początku przyciskiem „Zacznij od nowa”.
- **Model 3D** — `<WidokPoczatkowy>`: „Widok początkowy”.
- **Miejsce** — sterowanie pod rysunkiem, w tej kolejności: wybór i suwaki, przyciski, wynik, objaśnienie i pytania.
- **Pulpit symulatora** (CYCLE START, FEED HOLD) naśladuje maszynę i zostaje; wspólny z grafikami jest tylko wygląd paska postępu.

## Napisy na rysunku i opisy do edycji (zatwierdzone 2026-12-25, paczka 3a audytu)

- **Najmniejszy napis: 11 px** na telefonie (390 px) i na komputerze. W polu 360 jednostek najmniejsze pismo ma 11 jednostek.
  `t-sm`, `t-tick` i `t-mono` różnią się krojem i kolorem, nie rozmiarem.
- **Telefon:** rysunek zajmuje całą szerokość ekranu wszędzie (karty, artykuły, lekcje, słownik, kalkulatory), a w ramce od krawędzi do krawędzi.
- **Pole szersze niż 400 jednostek** dostaje na telefonie pismo 12,5 (klasa `fig-szer`, dopisuje ją `Fig`). Nowe rysunki robimy w polu 360.
- **Napisy nie stykają się** ze sobą i nie wychodzą poza pole, także przy skrajnym położeniu suwaka.
- **Opisy zmienia się w edytorze**, nie w kodzie: `/edytor/rysunki` albo ołówek w pasku rysunku w trybie edycji. Liczby są zablokowane, bo wynikają z kształtu.
  Ten edytor działa też na telefonie: rysunek u góry, pola pod nim (`EditorShell telefon`).
- **Miniatura na liście** jest osobnym płaskim rysunkiem 320 × 180 (`Mini` w `components/technologia/mini-wspolne.tsx`), nie pomniejszonym
  rysunkiem z artykułu: jedna sylwetka albo jeden związek, akcent na tym, o czym mówi artykuł, bez legendy i numerów. Napis tylko wtedy,
  gdy bez niego rysunek nic nie znaczy, co najmniej 14 jednostek. Pilnuje `tests/katalogi-g2.test.ts`.
- `id` rysunku jest niepowtarzalne w całym serwisie; po nim nazywa się plik `content/opisy/<id>.yaml`.

## Tabela liczb i pokaz 3D (wzory 2026-12-07, pilot: `/labs/wiertlo-pod-gwint`)

**Tabela liczb — `<Table uklad="liczby">`.** Domyślnie tabela z ≥ 4 kolumnami na telefonie rozpada się na karty (`tbl-stack`),
co dla tabel liczb daje długą listę. Tabela liczb zostaje tabelą na każdej szerokości: mono 13 px z cyframi tej samej
szerokości, liczby do prawej, nagłówek bez wersalików (zawija się do dwóch linii), **pierwsza kolumna stała** (np. „Gwint”),
reszta przewija się w bok; cień przy prawej krawędzi pokazuje, że jest więcej. Obszar przewijany ma `tabindex="0"`,
`role="region"` i nazwę z podpisu (axe: `scrollable-region-focusable`). Klasa `tbl-num`, style w `globals.css`.
Inna wartość atrybutu = błąd przy budowaniu. W Keystatic pole „Układ na telefonie” bloku Tabela.

**Pokaz 3D — `<Sim widok="3d">` / `<Demo widok="3d">`.** Wiercenie i gwintowanie w widoku z góry to tylko punkt.
Pokaz startuje w 3D z **materiałem przezroczystym** — widać otwór na całej głębokości i tor narzędzia w środku;
pod podglądem przełącznik XY / 3D (każdy pokaz, także bez atrybutu). Brak atrybutu = 2D jak dotąd.

**Gdzie zastosować:** `npm run audit:wzory` — lista tabel liczb (≥ 4 kolumny, ≥ 60% liczb) i pokazów z cyklami
wiercenia/gwintowania bez łuków. Do zrobienia: przekrój XZ w 2D (osobna paczka — symulator).
