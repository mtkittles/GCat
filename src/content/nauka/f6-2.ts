import type { LessonDoc } from "@/lib/lesson";

const rough = `G00 X23. Y25.
G00 Z5.
G01 Z0. F200
G01 X37. Z-0.5
X23. Z-1.
X37. Z-1.5
X23. Z-2.
X37. Z-2.5
X23. Z-3.
X37. Z-3.5
X23. Z-4.
X37. F400
Y29.
X23.
Y21.
X37.
Y25.`;

const finish = `G41 D1 G01 X24. Y21.
G03 X30. Y15. R6.
G01 X37.
G03 X43. Y21. R6.
G01 Y29.
G03 X37. Y35. R6.
G01 X23.
G03 X17. Y29. R6.
G01 Y21.
G03 X23. Y15. R6.
G01 X30.
G03 X36. Y21. R6.
G40 G01 X30. Y25.`;

const starter = `O1007 (KIESZEN 26X20)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10)
G00 G43 H1 Z50.
S2500 M03
M08
${rough}
(DOPISZ WYKANCZANIE SCIAN: G41, NAJAZD PO LUKU R6 NA PRZEDNIA SCIANE)
(OBIEG PRZECIWNIE DO RUCHU WSKAZOWEK, ODJAZD PO LUKU, G40)

G00 Z5.
M09
M05
M30`;

const solution = starter.replace("(DOPISZ WYKANCZANIE SCIAN: G41, NAJAZD PO LUKU R6 NA PRZEDNIA SCIANE)\n(OBIEG PRZECIWNIE DO RUCHU WSKAZOWEK, ODJAZD PO LUKU, G40)\n", finish);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f6_2: LessonDoc = {
  id: "F6.2",
  seoOpis: "Kieszeń prostokątna krok po kroku: wejście po rampie, obróbka zgrubna z naddatkiem, wykończenie ścian z korekcją G41 i dobór freza do promienia naroża.",
  slug: "f6-2-kieszen-prostokatna",
  title: "Kieszeń prostokątna",
  minutes: 18,
  goal: "Zaprogramujesz kieszeń: wejście po rampie, obróbkę zgrubną z naddatkiem i wykończenie ścian z korekcją promienia.",

  theory: [
    { t: "h", x: "Czym kieszeń różni się od konturu", id: "trudnosci" },
    { t: "p", x: "[[Kieszeń]] to zagłębienie otoczone ścianami. Frez nie może zejść na głębokość obok przedmiotu, jak przy konturze zewnętrznym. Przed napisaniem programu trzeba rozwiązać trzy zadania:" },
    { t: "ul", items: [
      "**Wejście w materiał.** Frez musi osiągnąć głębokość kieszeni w pełnym materiale.",
      "**Naroża.** Frez nie wykona naroża o promieniu mniejszym niż jego własny promień.",
      "**Usuwanie wiórów.** Wióry zostają między ścianami i ostrza mogą przecinać je ponownie. Usuwa je strumień chłodziwa albo powietrza.",
    ] },

    { t: "h", x: "Wejście po rampie", id: "rampa" },
    { t: "p", x: "[[Wejście po rampie|Rampa]] to ruch, w którym frez przesuwa się w bok i jednocześnie schodzi w osi Z. Pracują wtedy ostrza na obwodzie, a czoło freza jest mniej obciążone niż podczas wejścia pionowego. Kąt rampy obliczasz z głębokości i długości jednego odcinka:" },
    { t: "wzor", f: "\\alpha = \\arctan\\frac{h}{L}", legend: "\\alpha — kąt rampy; h — zejście w osi Z na jednym odcinku [mm]; L — długość odcinka w płaszczyźnie XY [mm]", caption: "Kąt rampy" },
    { t: "wzor", f: "\\alpha = \\arctan\\frac{0,5}{14} \\approx 2,0^{\\circ}", caption: "Kieszeń płytki", kind: "obliczenie" },
    { t: "p", x: "W kieszeni płytki frez schodzi o 0,5 mm na każde 14 mm drogi. Porusza się wzdłuż osi kieszeni raz w jedną, raz w drugą stronę, dlatego głębokość 4 mm osiąga po ośmiu odcinkach. Przy zejściu o 1 mm wystarczyłyby cztery odcinki, ale kąt wzrósłby do 4,1°." },
    { t: "diagram", id: "f62-ramp" },
    { t: "note", kind: "warn", x: "Dopuszczalny kąt rampy podaje katalog freza. Helical Solutions zaleca dla stali 1–3° na początek i rampa w tym programie mieści się w tym zakresie. Przed obróbką na maszynie sprawdź dane swojego narzędzia." },

    { t: "h", x: "Obróbka zgrubna i wykańczająca", id: "kolejnosc" },
    { t: "p", x: "Obróbka zgrubna usuwa materiał z wnętrza kieszeni i zostawia na ścianach [[naddatek]]. W tej lekcji naddatek wynosi 1 mm. Obróbka wykańczająca usuwa go jednym przejściem z korekcją promienia. Warstwa ma wtedy stałą grubość, więc frez ugina się podobnie na całej długości ściany." },
    { t: "table", head: ["Etap", "Tor", "Warunki"], rows: [
      ["Rampa", "środek freza: X23…X37, Y25", "pełny rowek, szerokość skrawania równa średnicy freza"],
      ["Przejście zgrubne po obwodzie", "środek freza: X23…X37, Y21…Y29", "na ścianach zostaje 1 mm"],
      ["Wykończenie ścian", "kontur z rysunku z G41 D1", "obieg przeciwny do ruchu wskazówek zegara"],
    ] },
    { t: "note", kind: "info", x: "W kieszeni kierunek obiegu jest odwrotny niż na konturze zewnętrznym z lekcji F4.2. Przy obrotach w prawo [[frezowanie współbieżne]] wymaga tu obiegu przeciwnego do ruchu wskazówek zegara. W obu przypadkach ściana leży po prawej stronie freza, patrząc w kierunku ruchu." },

    { t: "h", x: "Promień naroża", id: "naroza" },
    { t: "p", x: "Naroża kieszeni mają promień 6 mm, a frez 5 mm. Środek freza porusza się w narożu po łuku o promieniu 1 mm, więc ruch jest ciągły." },
    { t: "p", x: "Gdy oba promienie są równe, środek freza zatrzymuje się w narożu i zmienia kierunek o 90°. Ostrza obejmują wtedy dużą część ściany naraz. Siły rosną, a narzędzie łatwiej wpada w drgania. Dlatego na rysunku przedmiotu warto przewidzieć naroża o promieniu większym niż promień freza." },
  ],

  worked: {
    title: "Tor przejścia zgrubnego",
    intro: "Kieszeń ma wymiary 26 × 20 mm. Przejście zgrubne ma zostawić 1 mm naddatku na każdej ścianie. Oblicz, po jakim torze porusza się środek freza. Na rysunku tor zgrubny jest zielony, a kontur wykańczany niebieski.",
    data: [
      ["Ściany kieszeni", "X17 i X43, Y15 i Y35, naroża R6"],
      ["Głębokość", "4 mm, Z0 na górnej powierzchni płytki"],
      ["Narzędzie", "frez ⌀10 mm, naddatek 1 mm na stronę"],
    ],
    fig: "f62-pocket",
    steps: [
      { x: "Oblicz odległość środka freza od ściany. To promień freza i naddatek: 5 + 1 = 6 mm.", code: "6 mm" },
      { x: "Wyznacz zakres w osi X: 17 + 6 = 23 i 43 − 6 = 37.", code: "X23. X37." },
      { x: "Wyznacz zakres w osi Y: 15 + 6 = 21 i 35 − 6 = 29.", code: "Y21. Y29." },
      { x: "Zapisz obwód przeciwnie do ruchu wskazówek zegara, zaczynając od osi kieszeni.", code: "Y29. X23. Y21. X37. Y25.", line: 21, lineTo: 25 },
    ],
    result: "Tor biegnie 4 mm od osi kieszeni, a frez ma promień 5 mm. Przejście po obwodzie obejmuje więc całe wnętrze. Na ścianach zostaje 1 mm dla przejścia wykańczającego.",
    story: { program: story, from: 20, part: { x: [17, 43], y: [15, 35], r: 6 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Rampa i przejście zgrubne są już zapisane. Dopisz wykończenie ścian z korekcją promienia.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\n${rough}\n${finish}\nG00 Z5.`, tolerance: 0.05 },
        { t: "require", codes: ["G41", "G40", "G03"] },
      ],
      hints: ["Najazd to dwa bloki: `G41 D1 G01 X24. Y21.` i `G03 X30. Y15. R6.`.", "Przednia i prawa ściana: `G01 X37.`, `G03 X43. Y21. R6.`, `G01 Y29.`, `G03 X37. Y35. R6.`. Tylną i lewą ścianę zapisz w ten sam sposób, aż do `G01 X30.`.", "Odjazd: `G03 X36. Y21. R6.` i `G40 G01 X30. Y25.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz tor freza i dobierz narzędzie do kieszeni.",
      questions: [
        { kind: "gap", q: "Ściany kieszeni leżą na X10 i X50. Frez ma średnicę 12 mm, a naddatek wynosi 0,5 mm na stronę. Podaj zakres X, w którym porusza się środek freza podczas obróbki zgrubnej.", template: "X{0}…X{1}", answers: [["16.5", "16,5"], ["43.5", "43,5"]], why: "Środek freza jest odsunięty od ściany o 6 + 0,5 = 6,5 mm: 10 + 6,5 = 16,5 i 50 − 6,5 = 43,5." },
        { kind: "choice", q: "W przykładzie użyto freza ⌀12 mm, ale tor przejścia zgrubnego pozostał bez zmian: X23…X37, Y21…Y29. Jaki naddatek zostanie na ścianach?", options: ["0 mm", "1 mm", "2 mm", "0,5 mm"], answer: 0, why: "Tor przebiega 6 mm od ścian, a frez ma promień 6 mm. Krawędź freza dochodzi do ściany i na wykończenie nie zostaje materiał." },
        { kind: "choice", q: "Naroża kieszeni mają promień 4 mm. Który frez wykona je ruchem po łuku, bez zatrzymania w narożu?", options: ["⌀6 mm", "⌀8 mm", "⌀10 mm", "⌀12 mm"], answer: 0, why: "Promień freza musi być mniejszy niż 4 mm. Frez ⌀8 mm ma promień równy promieniowi naroża." },
        { kind: "choice", q: "Ściany kieszeni wykańczasz współbieżnie, z obrotami w prawo (M03) i kodem G41. Jaki kierunek ma obieg w widoku z góry?", options: ["przeciwny do ruchu wskazówek zegara", "zgodny z ruchem wskazówek zegara", "zmienny, inny na każdej ścianie", "dowolny, bo decyduje kod G41"], answer: 0, why: "Wewnątrz kieszeni frezowanie współbieżne wymaga obiegu przeciwnego niż na konturze zewnętrznym." },
      ],
    },
  ],

  pitfalls: [
    { title: "Obieg kieszeni zgodny z ruchem wskazówek zegara", danger: true, x: "Z kodem G41 frez znajdzie się wtedy po zewnętrznej stronie ściany i wetnie się w przedmiot. Z kodem G42 obrobi ścianę przeciwbieżnie, a powierzchnia będzie zwykle gorsza." },
    { title: "Promień naroża równy promieniowi freza", x: "Naroże R5 obrabiasz frezem ⌀10 mm. Środek freza zatrzymuje się w narożu, a siły rosną. W narożu może zostać ślad drgań." },
    { title: "Obróbka zgrubna bez naddatku", x: "Przejście zgrubne dochodzi do samej ściany. Frez pracuje pod dużym obciążeniem i się ugina, dlatego ściana ma błąd kształtu, którego nie ma już z czego poprawić." },
    { title: "Wióry w kieszeni", x: "Bez strumienia chłodziwa albo powietrza wióry zostają na dnie. Podczas wykańczania trafiają pod ostrza i rysują ścianę oraz dno." },
  ],

  controllers: {
    rows: [
      ["Kieszeń prostokątna", "ruchy zapisane ręcznie, Manual Guide i albo CAM", "cykl `POCKET3(…)`"],
      ["Wejście w materiał", "zapisane w programie: rampa albo linia śrubowa", "parametr cyklu: pionowo, po rampie albo po linii śrubowej"],
      ["Naddatek na wykończenie", "osobne przejście z G41", "parametr cyklu i drugie wywołanie w trybie wykańczania"],
    ],
    note: "Cykl POCKET3 sam oblicza przejścia, wejście w materiał i naddatki. Program z tej lekcji pokazuje te same etapy zapisane ręcznie.",
  },

  quiz: [
    { kind: "gap", review: "F6.1", q: "Przedmiot zaczyna się na X0. Głowica ⌀63 mm ma się znaleźć 8,5 mm przed nim. Jakie X ma jej oś?", template: "X{0}", answers: [["-40", "−40"]], why: "Oś leży w odległości promienia głowicy i odstępu: 31,5 + 8,5 = 40 mm przed krawędzią." },
    { kind: "choice", q: "Dlaczego w pełnym materiale stosuje się rampę zamiast wejścia pionowego?", options: ["czoło freza jest mniej obciążone", "korekcja G41 wymaga ruchu ukośnego", "rampa zawsze skraca czas obróbki", "frez może mieć mniejsze obroty"], answer: 0, why: "Podczas rampy materiał usuwają głównie ostrza na obwodzie freza." },
    { kind: "gap", q: "Frez schodzi o 1 mm na każde 20 mm drogi. Oblicz kąt rampy z dokładnością do 0,1°.", template: "{0}°", answers: [["2.9", "2,9"]], why: "\\(\\alpha = \\arctan\\frac{1}{20} \\approx 2,9^{\\circ}\\)." },
    { kind: "choice", q: "Jaki powinien być promień naroża kieszeni w porównaniu z promieniem freza?", options: ["większy", "równy", "mniejszy", "dwa razy mniejszy"], answer: 0, why: "Środek freza porusza się wtedy w narożu po łuku i nie zatrzymuje się." },
    { kind: "choice", q: "Po co zostawia się naddatek po obróbce zgrubnej?", options: ["żeby ostatnie przejście usunęło cienką, równą warstwę", "żeby korekcja promienia miała miejsce na włączenie", "żeby wióry łatwiej wypływały z dna kieszeni", "żeby frez mógł zejść po krótszej rampie"], answer: 0, why: "Małe i stałe obciążenie oznacza małe ugięcie freza, a więc dokładniejszą ścianę." },
    { kind: "order", q: "Ułóż etapy obróbki kieszeni.", items: ["wykończenie ścian z G41", "przejście zgrubne po obwodzie", "rampa do pełnej głębokości", "wyrównanie dna na osi kieszeni"], answer: [2, 3, 1, 0], why: "Najpierw wejście i wyrównanie dna po rampie, potem obwód z naddatkiem, na końcu ściany na wymiar." },
  ],

  summary: [
    "Kieszeń obrabiasz w trzech etapach: wejście w materiał, przejście zgrubne z naddatkiem i wykończenie ścian.",
    "Kąt rampy obliczasz z zejścia i długości odcinka, a dopuszczalną wartość sprawdzasz w katalogu freza.",
    "Tor zgrubny jest odsunięty od ściany o promień freza i naddatek.",
    "Przy obrotach w prawo frezowanie współbieżne w kieszeni wymaga obiegu przeciwnego do ruchu wskazówek zegara.",
    "Promień naroża powinien być większy niż promień freza.",
  ],

  sources: [
    { id: "sandvik", where: "frezowanie kieszeni, promienie naroży" },
    { id: "sandvik-rampa", where: "wejście po rampie, kąt zależny od narzędzia, rampa w obu kierunkach" },
    { id: "helical-guidebook", where: "kąt rampy na początek: 1–3° dla stali" },
    { id: "sinumerik-cycles", where: "POCKET3: wejście w materiał, naddatki" },
    { id: "fanuc", where: "korekcja promienia na konturach wewnętrznych", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 84" },
  ],
};
