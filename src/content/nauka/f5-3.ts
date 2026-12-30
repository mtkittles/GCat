import type { LessonDoc } from "@/lib/lesson";

const starter = `O1005 (GWINTY M6)
G21 G90 G94 G17
G40 G49 G80
G54
T4 M06 (GWINTOWNIK M6X1)
G00 G43 H4 Z50.
S500 M03
(DOPISZ: M29 S500, CYKL G84 DLA CZTERECH OTWOROW)
(Z-15. R5. F500, NA KONIEC G80)

M09
M05
M30`;

const cycle = `M29 S500
M08
G84 X10. Y10. Z-15. R5. F500
X70.
Y40.
X10.
G80`;

const solution = starter.replace("(DOPISZ: M29 S500, CYKL G84 DLA CZTERECH OTWOROW)\n(Z-15. R5. F500, NA KONIEC G80)\n", cycle);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f5_3: LessonDoc = {
  id: "F5.3",
  seoOpis: "Gwintowanie cyklem G84: posuw ze skoku F = S · P, gwintowanie sztywne M29, długość nakroju oraz głębokość otworu pod gwint M6.",
  slug: "f5-3-g84-gwintowanie",
  title: "G84: gwintowanie",
  minutes: 15,
  goal: "Dobierzesz średnicę i głębokość otworu pod gwint. Obliczysz posuw i zaprogramujesz gwintowanie sztywne cyklem G84.",

  theory: [
    { t: "h", x: "Posuw wynika ze skoku gwintu", id: "posuw" },
    { t: "p", x: "W czasie jednego obrotu gwintownik przesuwa się w głąb o [[skok gwintu]]. Gwinty w kursie są jednokrotne, więc skok jest równy podziałce P. Posuw nie jest parametrem do wyboru. Obliczasz go z prędkości obrotowej i skoku:" },
    { t: "wzor", f: "F = S \\cdot P", legend: "F — posuw przy G94 [mm/min]; S — prędkość obrotowa [obr/min]; P — skok gwintu [mm]", caption: "Posuw gwintowania (G94)" },
    { t: "wzor", f: "F = 500 \\cdot 1 = 500\\ \\text{mm/min} \\\\ F = 400 \\cdot 1,25 = 500\\ \\text{mm/min}", caption: "M6 × 1, S500; M8 × 1,25, S400", kind: "obliczenie" },
    { t: "diagram", id: "f53-tap" },
    { t: "p", x: "Cykl [[G84]] wprowadza gwintownik z obrotami w prawo do położenia Z. Na dnie zmienia kierunek obrotów i wykręca narzędzie z tym samym posuwem do płaszczyzny R." },
    { t: "p", x: "Podczas gwintowania korektor posuwu zwykle nie działa. Zmiana posuwu bez zmiany prędkości obrotowej uszkodziłaby gwint. Część sterowań pozwala odblokować korektor parametrem." },

    { t: "h", x: "Gwintowanie sztywne", id: "sztywne" },
    { t: "p", x: "Podczas [[gwintowanie sztywne|gwintowania sztywnego]] sterowanie synchronizuje obrót wrzeciona z ruchem osi Z. Gwintownik jest wtedy zamocowany w zwykłej oprawce. Na sterowaniu Fanuc tryb ten włącza kod M ustawiony parametrem, najczęściej `M29 S…` tuż przed cyklem G84." },
    { t: "p", x: "Na obrabiarkach Haas cykl G84 gwintuje sztywno bez kodu M29. Sposób włączania sprawdź w dokumentacji swojej maszyny. Maszyny bez synchronizacji wymagają oprawki kompensacyjnej, która wyrównuje różnice między obrotami a posuwem." },
    { t: "note", kind: "info", x: "Gwint lewy na frezarce ze sterowaniem Fanuc wykonuje cykl `G74`. Gwintownik wchodzi wtedy z obrotami w lewo, a wychodzi z obrotami w prawo." },

    { t: "h", x: "Współrzędna Z określa koniec gwintownika", id: "glebokosc" },
    { t: "p", x: "Rysunek przedmiotu podaje długość **pełnego gwintu**. Gwintownik ma na końcu nakrój, czyli kilka zwojów ściętych stożkowo. Nie wykonują one jeszcze pełnego zarysu. Koniec gwintownika musi więc zejść głębiej o długość nakroju." },
    { t: "p", x: "Głębokości liczysz po kolei, każdą od powierzchni Z0:" },
    { t: "ul", items: [
      "**Koniec gwintownika**, czyli Z w bloku G84: pełny gwint i nakrój.",
      "**Pełna średnica otworu:** pełny gwint, nakrój i zapas na wióry.",
      "**Wierzchołek wiertła**, czyli Z w bloku G83: pełna średnica otworu i stożek wiertła.",
    ] },
    { t: "p", x: "Długość nakroju zależy od jego formy. Forma C ma zwykle 2–3 zwoje, a forma E 1,5–2. W lekcji przyjmujemy 3 zwoje, czyli 3 mm dla gwintu M6 × 1. Dla innego gwintownika weź wartość z katalogu i oblicz głębokości od nowa." },
    { t: "diagram", id: "f53-kalkulator" },
    { t: "p", x: "W otworze nieprzelotowym stosuje się zwykle gwintownik z rowkami śrubowymi, który wyprowadza wiór do góry. Zapas pod gwintownikiem mieści pozostałe wióry i zabezpiecza przed uderzeniem w dno." },

    { t: "h", x: "Średnica otworu pod gwint", id: "otwor" },
    { t: "p", x: "Dla gwintu metrycznego zwykłego i gwintownika skrawającego średnica wiertła to w przybliżeniu średnica gwintu pomniejszona o skok. Dla M6 × 1 jest to 5 mm. Wygniatak nie usuwa materiału i wymaga większego otworu, którego średnicę podaje producent." },
    { t: "table", head: ["Gwint", "Skok P [mm]", "Wiertło"], rows: [
      ["M4", "0,7", "⌀3,3"], ["M5", "0,8", "⌀4,2"], ["M6", "1", "⌀5,0"],
      ["M8", "1,25", "⌀6,8"], ["M10", "1,5", "⌀8,5"], ["M12", "1,75", "⌀10,2"],
    ], caption: "Gwintownik skrawający. Tabele producentów mogą się nieco różnić, na przykład ⌀6,7 albo ⌀6,8 mm dla M8. Decyduje zalecenie dla wybranego gwintownika." },
    { t: "p", x: "Płaszczyznę R ustawia się przy gwintowaniu często wyżej niż przy wierceniu. W przykładzie jest to R5. Wrzeciono i oś Z mają wtedy odcinek na wspólne rozpędzenie się przed wejściem w materiał. Potrzebny odstęp zależy od maszyny i prędkości obrotowej." },
  ],

  worked: {
    title: "Gwinty M6 w płytce",
    intro: "W płytce są już cztery otwory ⌀5 mm z lekcji F5.2. Trzeba wykonać w nich gwint M6 × 1 z pełnym zarysem do głębokości 12 mm. Numery kroków odpowiadają numerom na rysunku.",
    data: [
      ["Otwory", "wierzchołek wiertła na Z−18, pełna średnica do Z−17"],
      ["Gwintownik", "maszynowy M6 × 1 z rowkami śrubowymi, nakrój 3 zwoje"],
      ["Prędkość obrotowa", "S500, wartość przyjęta w przykładzie"],
      ["Sterowanie", "Fanuc, G94, gwintowanie sztywne włącza M29"],
    ],
    fig: "f53-run",
    steps: [
      { x: "Krok 1: włącz gwintowanie sztywne przed cyklem.", code: "M29 S500", line: 8 },
      { x: "Krok 2: ustaw płaszczyznę R 5 mm nad materiałem. Od tej wysokości obroty i ruch osi Z są zsynchronizowane.", code: "R5.", line: 10 },
      { x: "Krok 3: oblicz posuw. Gwintownik przesuwa się o 1 mm na obrót, więc 500 · 1 = 500 mm/min.", code: "F500", line: 10 },
      { x: "Krok 4: oblicz położenie końca gwintownika: 12 + 3 = 15 mm.", code: "Z-15.", line: 10 },
      { x: "Krok 5: sprawdź zapas. Pełna średnica otworu kończy się na głębokości 17 mm, więc pod gwintownikiem zostaje 2 mm.", code: "17 − 15 = 2" },
      { x: "Krok 6: na dnie cykl zmienia kierunek obrotów i wykręca gwintownik do R5. Kroki od 2 do 6 opisuje jeden blok.", code: "G84 X10. Y10. Z-15. R5. F500", line: 10 },
      { x: "Podaj współrzędne pozostałych otworów i wyłącz cykl.", code: "X70. → Y40. → X10. → G80", line: 11, lineTo: 14 },
    ],
    result: "Pełny gwint sięga głębokości 12 mm, koniec gwintownika 15 mm, pełna średnica otworu 17 mm, a wierzchołek wiertła 18 mm. Dla gwintownika z innym nakrojem oblicz współrzędną Z i sprawdź zapas od nowa.",
    story: { program: story, from: 7, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 6 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz gwintowanie sztywne czterech otworów. Program sprawdza tor roboczy, kody M29, G84 i G80 oraz posuw aktywny w cyklu.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\n${cycle}`, tolerance: 0.05 },
        { t: "require", codes: ["G84", "G80", "M29"] },
        { t: "tapFeed", pitch: 1, label: "Posuw w cyklu G84 zgodny ze skokiem M6×1 (G94: F = S · P)" },
      ],
      hints: ["Koniec gwintownika schodzi na głębokość 12 + 3 = 15 mm. Zapisz `M29 S500`, a potem `G84 X10. Y10. Z-15. R5. F500`.", "Następne bloki to `X70.`, `Y40.`, `X10.` i `G80`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz posuw, średnicę otworu i głębokość gwintowania.",
      questions: [
        { kind: "gap", q: "Wykonujesz gwint M10 × 1,5 cyklem G84 przy S300 i aktywnym kodzie G94. Oblicz posuw F.", template: "F{0}", answers: [["450"]], why: "\\(F = S \\cdot P = 300 \\cdot 1,5 = 450\\) mm/min." },
        { kind: "gap", q: "Dobierz średnicę wiertła pod gwint M8 × 1,25 dla gwintownika skrawającego.", template: "⌀{0}", answers: [["6.8", "6,8", "6.75", "6,75", "6.7", "6,7"]], why: "Średnica gwintu pomniejszona o skok: 8 − 1,25 = 6,75 mm. Typowe wiertło ma średnicę 6,8 mm, a część producentów podaje 6,7 mm." },
        { kind: "gap", q: "Gwint M6 × 1 ma mieć pełny zarys do głębokości 10 mm, a nakrój gwintownika ma 3 zwoje. Z0 leży na powierzchni. Oblicz współrzędną Z w bloku G84.", template: "Z{0}", answers: [["-13", "-13.", "-13.0"]], why: "Nakrój ma długość 3 · 1 = 3 mm, więc koniec gwintownika schodzi na głębokość 10 + 3 = 13 mm." },
        { kind: "choice", q: "Rysunek wymaga pełnego gwintu M6 × 1 do głębokości 12 mm, a w bloku G84 zapisano `Z-12.`. Nakrój ma 3 zwoje. Do jakiej głębokości powstanie pełny zarys?", options: ["ok. 9 mm", "ok. 12 mm", "ok. 15 mm", "ok. 17 mm"], answer: 0, why: "Na ostatnich 3 mm pracuje nakrój, który nie wykonuje pełnego zarysu. Pełny gwint kończy się na głębokości 12 − 3 = 9 mm." },
        { kind: "choice", q: "Gwintownik M6 × 1 pracuje przy S600, a w programie zapisano F500. Jaki może być skutek?", options: ["uszkodzony gwint albo złamany gwintownik", "poprawny gwint o mniejszej głębokości", "poprawny gwint o mniejszym skoku", "gwint lewy zamiast prawego"], answer: 0, why: "Przy S600 posuw powinien wynosić 600 mm/min. Niezgodność ze skokiem obciąża gwintownik wzdłuż osi." },
      ],
    },
  ],

  pitfalls: [
    { title: "Posuw niezgodny ze skokiem", danger: true, x: "Zmieniono prędkość obrotową, a posuw pozostał bez zmian. Gwintownik jest wtedy ciągnięty albo dociskany do zwojów. Może uszkodzić gwint albo złamać się w otworze." },
    { title: "Współrzędna Z równa długości gwintu", x: "Dla gwintu o długości 12 mm zapisano `Z-12.`. Pełny zarys kończy się wtedy na głębokości ok. 9 mm, a sprawdzian gwintowy nie wejdzie na wymaganą głębokość." },
    { title: "Zbyt płytki otwór", danger: true, x: "Otwór wywiercono tylko na długość gwintu. Nakrój uderza w dno, zanim gwint osiągnie wymaganą głębokość, i gwintownik może się złamać." },
    { title: "Brak kodu M29", danger: true, x: "Gwintownik jest zamocowany w zwykłej oprawce, a cykl G84 pracuje bez synchronizacji. Oprawka nie wyrównuje różnic między obrotami a posuwem, więc przejmuje je gwintownik." },
    { title: "Zbyt mały odstęp płaszczyzny R", x: "Wrzeciono i oś Z mogą nie osiągnąć zadanych prędkości przed wejściem w materiał. Pierwsze zwoje są wtedy niedokładne. Odstęp dobierz według instrukcji maszyny." },
  ],

  controllers: {
    rows: [
      ["Gwintowanie sztywne", "`M29 S…` i `G84`", "`CYCLE84(…)`"],
      ["Oprawka kompensacyjna", "`G84` bez M29", "`CYCLE840(…)`"],
      ["Gwint lewy", "`G74`", "`CYCLE84` z obrotami w lewo"],
      ["Skok w cyklu", "przez posuw \\(F = S \\cdot P\\) przy G94", "podany wprost albo jako rozmiar gwintu"],
    ],
    note: "SINUMERIK przyjmuje skok gwintu i sam oblicza posuw. Na sterowaniu Fanuc obliczasz F albo używasz kodu G95, przy którym F jest równe skokowi.",
  },

  quiz: [
    { kind: "gap", review: "F5.2", q: "Wiertło ⌀5 mm ma kąt wierzchołkowy 135°. Oblicz długość stożka z dokładnością do 0,1 mm.", template: "{0} mm", answers: [["1", "1.0", "1,0"]], why: "\\(l = \\frac{2,5}{\\tan 67,5^{\\circ}} \\approx \\frac{2,5}{2,41} \\approx 1,0\\) mm." },
    { kind: "gap", q: "Gwintownik M6 × 1 pracuje przy S450 i aktywnym kodzie G94. Oblicz posuw F w bloku G84.", template: "F{0}", answers: [["450"]], why: "\\(F = 450 \\cdot 1 = 450\\) mm/min." },
    { kind: "choice", q: "Co robi cykl G84 na dnie otworu?", options: ["zmienia kierunek obrotów i wychodzi z posuwem", "zatrzymuje obroty i wychodzi ruchem szybkim", "wykonuje postój i wychodzi ruchem szybkim", "cofa narzędzie o wartość Q i wierci dalej"], answer: 0, why: "Gwintownik musi się wykręcić z gwintu, z posuwem zgodnym ze skokiem." },
    { kind: "choice", q: "Do czego służy zwykle kod `M29` na sterowaniu Fanuc?", options: ["włącza gwintowanie sztywne", "włącza chłodziwo przez wrzeciono", "włącza wiercenie z wycofaniem", "włącza korekcję promienia"], answer: 0, why: "Sterowanie synchronizuje wtedy obrót wrzeciona z ruchem osi Z." },
    { kind: "gap", q: "Dobierz średnicę wiertła pod gwint M12 × 1,75 dla gwintownika skrawającego.", template: "⌀{0}", answers: [["10.2", "10,2", "10.25", "10,25"]], why: "Średnica gwintu pomniejszona o skok: 12 − 1,75 = 10,25 mm. Typowe wiertło ma średnicę 10,2 mm." },
    { kind: "choice", q: "Dlaczego korektor posuwu zwykle nie działa podczas cyklu G84?", options: ["zmiana posuwu uszkodziłaby gwint", "cykl wykonuje tylko ruchy szybkie", "posuw jest wtedy podany w mm/obr", "korektor działa tylko w ruchu G01"], answer: 0, why: "Posuw musi odpowiadać prędkości obrotowej i skokowi gwintu." },
    { kind: "token", q: "Gwint M6 × 1, prędkość 500 obr/min, aktywny kod G94. Wskaż słowo, którego wartość wynika z iloczynu **S · P**.", block: "G84 X10. Y10. Z-15. R5. F500", answer: 5, why: "Posuw to 500 · 1 = 500 mm/min." },
  ],

  summary: [
    "Posuw gwintowania obliczasz ze wzoru \\(F = S \\cdot P\\). Po zmianie prędkości obrotowej oblicz go od nowa.",
    "Cykl G84 wprowadza gwintownik, na dnie zmienia kierunek obrotów i wykręca narzędzie do płaszczyzny R.",
    "Gwintowanie sztywne na sterowaniu Fanuc włącza zwykle M29. Część maszyn nie wymaga tego kodu.",
    "Współrzędna Z to pełny gwint i nakrój razem, ze znakiem minus. Otwór musi być głębszy o zapas.",
    "Dla gwintownika skrawającego średnica wiertła to w przybliżeniu średnica gwintu pomniejszona o skok.",
  ],

  sources: [
    { id: "haas", where: "G84: F, R, Z i uruchamianie wrzeciona w tym sterowaniu", url: "https://www.haascnc.com/service/codes-settings.type%3Dgcode.machine%3Dmill.value%3DG84.html" },
    { id: "fanuc", where: "G84, G74, gwintowanie sztywne M29", loc: "rozdz. 3.1, tab. 3.1, s. 73; rozdz. 4, s. 89 (wspólny schemat cykli); M29 — parametry 5200#0 i 5210, rozdz. 7.2.23, s. 240–241; alarmy 0203–0205, rozdz. 8.1.1, s. 360" },
    { id: "sinumerik", where: "CYCLE84 i CYCLE840" },
    { id: "sandvik", where: "gwintowanie, średnice otworów pod gwint" },
    { id: "vergnano", where: "formy nakroju gwintowników (C: 2–3 zwoje, E: 1,5–2)" },
    { id: "seco-gwintowniki", where: "gwintownik z rowkami śrubowymi do otworów nieprzelotowych, formy nakroju C i E" },
    { id: "abrams-din371", where: "wymiary gwintownika M6 na rysunku" },
  ],
};
