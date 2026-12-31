import type { LessonDoc } from "@/lib/lesson";

/*
  Zadanie końcowe ścieżki toczenia: inny wałek (pręt ⌀50, średnice ⌀26/⌀36/⌀46)
  i nóż zgrubny o innym promieniu ostrza (R0,4 zamiast R0,8). Uczeń pisze cały program.
*/

const solution = `O2002 (WALEK 2 - ZADANIE KONCOWE)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.4)
G50 S3000
G96 S200 M03
M08
G00 X54. Z0.
G01 X-0.8 F0.15
G00 Z2.
G00 X52.
G71 U1.5 R0.5
G71 P10 Q20 U0.4 W0.1 F0.25
N10 G00 X19.
G01 X26. Z-1.5 F0.1
Z-22.
X34.
X36. Z-23.
Z-38.
X44.
G03 X46. Z-39. R1.
G01 Z-50.
N20 X52.
G28 U0.
G28 W0.
T0202 (NOZ WYKANCZAJACY VBMT R0.2)
G96 S250 M03
G42 G00 X52. Z2.
G70 P10 Q20
G40 G00 X54. Z5.
M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `O2002 (WALEK 2 - ZADANIE KONCOWE)
(SUROWKA: PRET FI50, ZERO W: OS OBROTU, CZOLO DETALU)
(T0101: NOZ ZGRUBNY CNMG R0.4, KIERUNEK OSTRZA 3)
(T0202: NOZ WYKANCZAJACY VBMT R0.2, KIERUNEK OSTRZA 3)
(NAPISZ CALY PROGRAM: PLANOWANIE, G71, G70 Z KOREKCJA, KONIEC)
M30`;

export const t9_1: LessonDoc = {
  id: "T9.1",
  seoOpis: "Zadanie końcowe z toczenia: cały program nowego wałka, planowanie czoła, G71, G70 z korekcją G42 i kontur obliczony z rysunku.",
  slug: "t9-1-zadanie-koncowe-walek",
  title: "Zadanie końcowe: nowy wałek",
  minutes: 25,
  goal: "Samodzielnie napiszesz program toczenia wałka o nowych wymiarach. Użyjesz noży o innych promieniach naroża niż w kursie.",

  theory: [
    { t: "h", x: "Co się zmienia", id: "zmiany" },
    { t: "p", x: "Program wałka z kursu powstawał lekcja po lekcji. Teraz masz nowy rysunek i piszesz cały program: planowanie czoła, obróbkę zgrubną G71 i wykończenie G70 z korekcją promienia. Układ programu znasz, a wszystkie liczby są nowe." },
    { t: "table", head: ["", "Wałek z kursu", "Nowy wałek"], rows: [
      ["Pręt", "⌀40", "⌀50"],
      ["Średnice", "⌀20, ⌀30, ⌀36", "⌀26, ⌀36, ⌀46"],
      ["Fazy i promienie", "1 × 45°, R1, R0,5", "1,5 × 45°, 1 × 45°, R1"],
      ["Nóż zgrubny", "CNMG R0,8", "CNMG R0,4"],
      ["Nóż wykańczający", "VBMT R0,4", "VBMT R0,2"],
    ] },
    { t: "diagram", id: "t91-part" },

    { t: "h", x: "Planowanie i promień naroża", id: "planowanie" },
    { t: "p", x: "Czoło planujesz bez korekcji promienia. Punkt P musi więc minąć oś obrotu o rε, aby zaokrąglone naroże obrobiło środek czoła. Współrzędna X jest średnicą, dlatego koniec ruchu ma wartość \\(X = -2 \\cdot r_{\\varepsilon}\\) (lekcja T2.3)." },
    { t: "p", x: "Dla noża R0,8 było to `X-1.6`, a dla R0,4 jest to `X-0.8`. Dłuższy ruch za oś nie poprawia czoła. Zbyt krótki zostawia w środku czop." },
    { t: "note", kind: "info", x: "Wzór dotyczy noża z kierunkiem ostrza 3 i wyłączonej korekcji promienia. Przy innym ustawieniu ostrza oblicz koniec ruchu z geometrii narzędzia." },

    { t: "h", x: "Kontur dla cyklu G71", id: "kontur" },
    { t: "p", x: "Pierwszy blok konturu typu I ma ruch tylko w osi X. Kontur zaczyna się więc na tej samej współrzędnej Z co cykl, tutaj na Z2. Fazę przy czole przedłużasz do tego miejsca." },
    { t: "p", x: "Faza 1,5 × 45° na ⌀26 kończy się na Z−1,5. Od Z2 jest to 3,5 mm drogi, a średnica zmienia się dwa razy szybciej, czyli o 7 mm. Początek konturu ma więc X19." },
    { t: "diagram", id: "t91-contour" },

    { t: "h", x: "Plan programu", id: "plan" },
    { t: "ul", items: [
      "**Blok startowy:** płaszczyzna G18, jednostki, wyłączenie korekcji i cykli, posuw na obrót, G54 (lekcja T1.3).",
      "**Nóż zgrubny:** T0101, ograniczenie obrotów G50, potem G96 i chłodziwo (lekcje T2.1 i T2.2).",
      "**Planowanie:** od X54 do X−0,8 i odjazd w osi Z.",
      "**Obróbka zgrubna:** punkt początkowy X52 Z2, dwa bloki G71 i kontur N10–N20 (lekcja T5.1).",
      "**Wykończenie:** zmiana noża, dojazd z G42, cykl G70 i odjazd z G40 (lekcja T4.1).",
      "**Zakończenie:** chłodziwo, wrzeciono, odjazd do punktu referencyjnego i M30.",
    ] },
  ],

  worked: {
    title: "Oblicz kontur N10–N20",
    intro: "Kontur ma opisać gotowy wałek od przedłużonej fazy przy czole do wyjścia nad pręt. Oblicz jego punkty po kolei. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Średnice", "⌀26 do Z−22, ⌀36 do Z−38, ⌀46 do Z−50"],
      ["Fazy", "1,5 × 45° przy czole, 1 × 45° na krawędzi ⌀36"],
      ["Promień", "R1 na krawędzi ⌀46"],
      ["Punkt początkowy cyklu", "X52 Z2, pręt ⌀50, Z0 na czole"],
    ],
    fig: "t91-contour",
    steps: [
      { x: "Przedłuż fazę do Z2. Na 3,5 mm drogi średnica zmienia się o 7 mm: 26 − 7 = 19.", code: "N10 G00 X19." },
      { x: "Zapisz fazę do ⌀26, a potem walec do pierwszego stopnia.", code: "G01 X26. Z-1.5 F0.1  Z-22." },
      { x: "Tocz czoło stopnia do początku fazy, czyli do 36 − 2 = 34, a potem fazę.", code: "X34.  X36. Z-23." },
      { x: "Tocz walec ⌀36 i czoło do początku łuku: 46 − 2 = 44. Zaokrąglij krawędź.", code: "Z-38.  X44.  G03 X46. Z-39. R1." },
      { x: "Tocz walec ⌀46 i wyjdź nad pręt.", code: "G01 Z-50.  N20 X52." },
    ],
    result: "Średnice i długości pochodzą wprost z rysunku. Początki faz i łuku wynikają z ich wymiarów. Ten sam kontur służy cyklom G71 i G70.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Zanim napiszesz program, przewidź skutki kilku decyzji. X jest średnicą, a Z0 leży na czole.",
      questions: [
        { kind: "choice", q: "Planowanie zakończono na `X-0.8`, ale w głowicy jest nóż R0,8 zamiast R0,4. Korekcja promienia jest wyłączona. Co zostanie na środku czoła?", options: ["czop o średnicy ok. 0,8 mm", "czop o średnicy ok. 1,6 mm", "wgłębienie o średnicy ok. 0,8 mm", "płaska powierzchnia bez czopa"], answer: 0, why: "Nóż R0,8 wymaga ruchu do X−1,6. Brakuje 0,8 mm w średnicy, więc zostaje czop \\(2 \\cdot (0,8 - 0,4) = 0,8\\) mm." },
        { kind: "gap", q: "Faza 1,5 × 45° na ⌀26 jest przedłużona do Z2. Jaką współrzędną X zapiszesz w bloku N10?", template: "X{0}", answers: [["19"]], why: "Od Z2 do Z−1,5 jest 3,5 mm, więc średnica zmienia się o \\(2 \\cdot 3,5 = 7\\) mm." },
        { kind: "choice", q: "Nóż wykańczający R0,4 wymieniono na R0,2. Program używa korekcji G42. Co trzeba zmienić?", options: ["promień R w tabeli korekcji", "współrzędne faz w konturze", "kod G42 na kod G41", "współrzędną X w bloku N10"], answer: 0, why: "Kontur zawiera wymiary z rysunku. Sterowanie oblicza przesunięcie naroża z danych w tabeli." },
      ],
    },
    {
      kind: "task",
      mode: "lathe",
      intro: "Napisz cały program wałka z rysunku. Planowanie: z X54 Z0 do X−0,8, F0,15. Zgrubnie: T0101, G50 S3000, G96 S200, cykl z X52 Z2, U1,5, R0,5, naddatki U0,4 i W0,1, F0,25. Na gotowo: T0202, G96 S250, dojazd z G42 do X52 Z2, kontur z F0,1, odjazd z G40 do X54 Z5. Sprawdzany jest tor całego programu.",
      starter,
      checks: [
        { t: "cut", reference: solution, tolerance: 0.05 },
        { t: "require", codes: ["G50", "G96", "G71", "G70", "G42", "G40"] },
        { t: "order", first: "G50", then: "G96", label: "Limit G50 przed G96" },
        { t: "state", nRange: [10, 20], comp: 42, label: "Korekcja G42 aktywna w wykańczaniu G70" },
        { t: "coolant", label: "Chłodziwo na ruchach roboczych", offBeforeStop: true },
      ],
      hints: [
        "Planowanie to `G00 X54. Z0.`, `G01 X-0.8 F0.15` i `G00 Z2.`.",
        "Cykl zgrubny to `G00 X52.`, `G71 U1.5 R0.5` i `G71 P10 Q20 U0.4 W0.1 F0.25`.",
        "Kontur: `N10 G00 X19.`, `G01 X26. Z-1.5 F0.1`, `Z-22.`, `X34.`, `X36. Z-23.`, `Z-38.`, `X44.`, `G03 X46. Z-39. R1.`, `G01 Z-50.`, `N20 X52.`",
        "Wykończenie to `T0202`, `G96 S250 M03`, `G42 G00 X52. Z2.`, `G70 P10 Q20` i `G40 G00 X54. Z5.`.",
      ],
      solution,
    },
  ],

  pitfalls: [
    { title: "Liczby z poprzedniego wałka", danger: true, x: "Program przerobiono z wałka z kursu i zostało `G00 X42.` przed cyklem. Pręt ma teraz ⌀50, więc punkt początkowy leży poniżej jego powierzchni. Każdą liczbę sprawdź z nowym rysunkiem i nową kartą narzędzi." },
    { title: "Punkt początkowy poniżej średnicy pręta", danger: true, x: "Z punktu X42 pierwsze przejście ma średnicę 39 mm. Z pręta ⌀50 usuwa 5,5 mm na stronę zamiast 1,5 mm i przeciąża ostrze. Cykl zacznij z X52, 1 mm nad prętem." },
    { title: "Rowek w konturze typu I", x: "Między N10 i N20 wpisano podcięcie, więc średnica maleje. Sterowanie zgłosi alarm. W typie I średnica nie może maleć, a Z nie może wracać w stronę czoła. Rowek wykonaj osobną operacją (lekcja T6.1)." },
  ],

  controllers: {
    rows: [
      ["Obróbka zgrubna", "`G71` i kontur N10–N20", "`CYCLE95` z konturem w podprogramie"],
      ["Wykończenie", "`G70 P10 Q20`", "`CYCLE95` z innym VARI"],
      ["Korekcja promienia", "`G42` i dane R, T", "`G42` i dane ostrza D"],
      ["Prędkość skrawania", "`G96 S200`, ograniczenie `G50 S3000`", "`G96 S200`, ograniczenie `LIMS=3000`"],
    ],
    note: "Plan programu jest taki sam. Zapis konturu i cyklu na SINUMERIK opisuje lekcja T5.3.",
  },

  quiz: [
    { kind: "choice", review: "T2.3", q: "Nóż R0,4 ma kierunek ostrza 3, a korekcja promienia jest wyłączona. Na jakiej współrzędnej X zakończysz planowanie czoła?", options: ["X−0,8", "X−0,4", "X0", "X−1,6"], answer: 0, why: "Punkt P mija oś o rε = 0,4 mm, a X jest średnicą: \\(2 \\cdot 0,4 = 0,8\\)." },
    { kind: "choice", review: "T5.1", q: "Cykl G71 startuje z Z2, a kontur jest typu I. Dlaczego kontur N10–N20 też zaczyna się na Z2?", options: ["pierwszy blok konturu ma ruch tylko w osi X", "punkt zerowy G54 leży zawsze na Z2", "faza przy czole musi mieć długość 2 mm", "korekcja G42 działa tylko przed czołem"], answer: 0, why: "Współrzędna Z nie zmienia się w pierwszym bloku, więc jest taka jak w punkcie początkowym cyklu." },
    { kind: "gap", q: "Faza 1 × 45° na krawędzi ⌀36 zaczyna się na czole stopnia, na Z−22. Podaj współrzędną X początku fazy.", template: "X{0}", answers: [["34"]], why: "Średnica zmniejsza się o dwie długości fazy: 36 − 2 = 34." },
    { kind: "choice", q: "Pręt ma ⌀50. Który punkt początkowy cyklu G71 leży nad prętem i przed czołem?", options: ["X52 Z2", "X46 Z2", "X50 Z−2", "X26 Z2"], answer: 0, why: "Punkt X52 leży 1 mm nad powierzchnią pręta, a Z2 leży przed czołem." },
    { kind: "choice", q: "Program używa G42. Nóż R0,2 zastąpiono nożem R0,4 z tym samym kierunkiem ostrza. Co trzeba sprawdzić przed uruchomieniem?", options: ["promień naroża w tabeli korekcji", "numery N pierwszego bloku konturu", "adres U w pierwszym bloku G71", "kierunek obrotów po słowie M03"], answer: 0, why: "Przy starym promieniu średnice byłyby poprawne, ale fazy i łuki miałyby odchyłkę." },
  ],

  summary: [
    "Nowy przedmiot wymaga nowych liczb: z rysunku, z karty narzędzi i ze średnicy pręta.",
    "Podczas planowania punkt P mija oś o rε. W średnicy daje to \\(X = -2 \\cdot r_{\\varepsilon}\\).",
    "Kontur typu I zaczyna się na współrzędnej Z punktu początkowego cyklu. Średnica w nim nie maleje.",
    "Przy korekcji G42 promień naroża zmieniasz w tabeli, a nie w konturze.",
  ],

  sources: [
    { id: "fanuc", where: "G71, G70, G96, G50, korekcja promienia ostrza G41/G42", loc: "rozdz. 3.2, tab. 3.2, s. 76–78; rozdz. 4, s. 85, 86, 90 i 92" },
    { id: "fanuc-0if-tokarka", where: "kontur typu I: pierwszy blok i wymagania", loc: "rozdz. 4.2.1, s. 55–56" },
    { id: "sinumerik", where: "G96 z ograniczeniem LIMS, korekcja promienia ostrza: porównanie" },
  ],
};
