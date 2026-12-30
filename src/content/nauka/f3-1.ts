import type { LessonDoc } from "@/lib/lesson";

const starter = `O1000 (PLYTKA)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06
G00 G43 H1 Z50.
S2500 M03
M08
G00 X40. Y25. (NAD SRODKIEM PLYTKI)
(DOPISZ NAJAZD NAD X-20 Y10 I ZJAZD NA Z5)

M09
M05
M30`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = starter.replace("(DOPISZ NAJAZD NAD X-20 Y10 I ZJAZD NA Z5)\n", "G00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG00 Z5.");

export const f3_1: LessonDoc = {
  id: "F3.1",
  seoOpis: "Ruch szybki G00 na frezarce: prędkość z parametrów maszyny, tor po linii łamanej i bezpieczna kolejność najazdu i odjazdu, najpierw XY, potem Z.",
  slug: "f3-1-g00-ruch-szybki",
  title: "G00: ruch szybki",
  minutes: 13,
  goal: "Zaprogramujesz najazd i odjazd ruchem szybkim w kolejności, która nie zależy od ustawień maszyny.",

  theory: [
    { t: "h", x: "Prędkość ruchu szybkiego", id: "szybko" },
    { t: "p", x: "Kod [[G00]] oznacza ruch szybki. Narzędzie przemieszcza się z prędkością zapisaną w parametrach maszyny, często kilkadziesiąt metrów na minutę. Adres F nie ma na nią wpływu. Operator może ją zmniejszyć korektorem, na przykład do 25% podczas pierwszego uruchomienia programu." },
    { t: "p", x: "Ruch szybki służy tylko do przejazdów poza materiałem: dojazdu do miejsca obróbki, odjazdu i przejścia do następnej operacji. Ruch, podczas którego narzędzie skrawa, programujesz kodem G01, G02 albo G03 z posuwem." },

    { t: "h", x: "Tor nie zawsze jest odcinkiem prostym", id: "tor" },
    { t: "p", x: "Na wielu maszynach każda oś wykonuje ruch szybki niezależnie, z własną prędkością. Osie kończą wtedy ruch w różnych chwilach, a narzędzie porusza się po linii łamanej. O sposobie ruchu decyduje parametr sterowania." },
    { t: "p", x: "Ten sam blok może więc na jednej maszynie ominąć przedmiot, a na drugiej doprowadzić do kolizji. Zmień prędkości osi na rysunku i sprawdź, którędy przemieści się frez, gdy jeden blok łączy ruch w osiach X, Y i Z." },
    { t: "diagram", id: "f31-tor" },

    { t: "h", x: "Bezpieczna kolejność ruchów", id: "kolejnosc" },
    { t: "p", x: "Osobny ruch w osiach X i Y oraz osobny ruch w osi Z dają tor, którego przebieg w pionie nie zależy od prędkości osi." },
    { t: "ul", items: [
      "**Najazd:** najpierw przejazd w X i Y na [[wysokość bezpieczna|wysokości bezpiecznej]], ponad wszystkimi elementami mocowania. Potem zjazd w osi Z na 2–5 mm nad materiał.",
      "**Odjazd:** najpierw ruch w osi Z do góry, a dopiero potem przejazd w X i Y.",
      "Ostatnie milimetry przed materiałem narzędzie pokonuje z posuwem, kodem G01 (lekcja F3.2).",
    ] },
    { t: "note", kind: "warn", x: "Ruch szybki przez materiał może złamać narzędzie, przesunąć przedmiot albo uszkodzić maszynę. Przed uruchomieniem sprawdź cały tor względem [[półfabrykat|półfabrykatu]] i mocowania, także dla oprawki. Bezpieczne położenie końcowe nie oznacza jeszcze bezpiecznego przejazdu." },
  ],

  worked: {
    title: "Najazd na początek konturu płytki",
    intro: "Frez znajduje się nad środkiem płytki i ma dojechać do punktu, od którego zacznie się kontur. Punkt ten leży obok lewej krawędzi, w położeniu X−20 Y10. Rysunek pokazuje widok z boku i dwa sposoby zapisania najazdu.",
    data: [
      ["Położenie początkowe", "X40 Y25 Z50, po blokach `G00 G43 H1 Z50.` i `G00 X40. Y25.`"],
      ["Wysokość przejazdu", "Z50 leży w tym przykładzie powyżej szczęk i pozostałych elementów mocowania"],
      ["Półfabrykat", "zaczyna się w położeniu X−2"],
      ["Narzędzie", "frez ⌀10 mm, promień 5 mm"],
      ["Położenie docelowe", "X−20 Y10 Z5, czyli 5 mm nad powierzchnią płytki"],
    ],
    fig: "f31-approach",
    steps: [
      { x: "Krok 1: przejazd w osiach X i Y na wysokości Z50. Frez przemieszcza się ponad płytką i mocowaniem.", code: "G00 X-20. Y10.", line: 10 },
      { x: "Sprawdź odstęp od półfabrykatu. Krawędź freza bliższa płytce znajduje się w położeniu X−15, a półfabrykat zaczyna się od X−2. Zostaje 13 mm. Odstęp od szczęk sprawdzasz osobno.", code: "−20 + 5 = −15" },
      { x: "Krok 2: zjazd w osi Z na wysokość 5 mm nad powierzchnią płytki.", code: "G00 Z5.", line: 11 },
      { x: "Dalej frez schodzi obok płytki na głębokość konturu, już z posuwem (lekcja F3.2).", code: "G01 Z-5. F150", line: 12 },
    ],
    result: "Jeden blok `G00 X-20. Y10. Z-5.` byłby krótszy. Jego tor zależy jednak od maszyny. Jeżeli oś Z zakończy ruch wcześniej niż oś X, frez wejdzie ruchem szybkim w płytkę (czerwona linia).",
    story: { program: story, from: 9, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz najazd w miejscu komentarza. Program sprawdza położenie końcowe i kolejność ruchów. Żaden ruch szybki nie może łączyć przejazdu w X i Y ze zjazdem w osi Z. Zapis może się różnić od wzorcowego.",
      starter,
      checks: [
        { t: "approach", x: -20, y: 10, z: 5, label: "Najpierw przejazd w X i Y na wysokości bezpiecznej, potem osobny zjazd w osi Z" },
        { t: "end", x: -20, y: 10, z: 5, label: "Frez kończy ruch w położeniu X−20 Y10 Z5" },
        { t: "forbid", codes: ["G01"] },
      ],
      hints: ["Pierwszy blok zawiera G00 oraz współrzędne X i Y. Wysokość Z50 się nie zmienia.", "Drugi blok zawiera G00 i samą współrzędną Z."],
      solution: starter.replace("(DOPISZ NAJAZD NAD X-20 Y10 I ZJAZD NA Z5)\n", "G00 X-20. Y10.\nG00 Z5."),
    },
    {
      kind: "drill",
      intro: "Sprawdź, czy ruch szybki jest bezpieczny.",
      questions: [
        { kind: "choice", q: "Na trasie przejazdu znajduje się docisk o wysokości 20 mm nad Z0. Program zawiera kolejno bloki `G00 Z5.` i `G00 X-20. Y10.`. Co może się stać w drugim bloku?", options: ["frez zderzy się z dociskiem", "sterowanie podniesie frez nad docisk", "frez zwolni do posuwu roboczego", "frez ominie docisk w osi Y"], answer: 0, why: "Po pierwszym bloku frez jest na wysokości Z5, a docisk sięga Z20. Sterowanie nie zna położenia docisku i wykonuje ruch tak, jak go zapisano." },
        { kind: "choice", q: "Frez zakończył kontur i znajduje się w położeniu Z5 nad przedmiotem. Ma przejechać w inne miejsce. Który ruch programujesz jako pierwszy?", options: ["G00 w osiach X i Y", "G00 w osi Z do góry", "G01 w osiach X i Y", "G00 we wszystkich osiach"], answer: 1, why: "Przy odjeździe najpierw zwiększasz odległość w osi Z, a dopiero potem przemieszczasz narzędzie w X i Y." },
        { kind: "token", q: "Wskaż blok, którego tor zależy od prędkości osi i może przebiegać nisko nad szczękami.", block: "G00 Z50. | G00 X-20. Y10. | G00 X-20. Y10. Z5.", answer: 2, why: "Ten blok łączy przejazd w X i Y ze zjazdem w osi Z. Gdy oś Z zakończy ruch wcześniej, reszta drogi przebiega na wysokości Z5." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zjazd w osi Z razem z przejazdem w X i Y", danger: true, x: "Blok `G00 X-20. Y10. Z5.` może sprowadzić narzędzie na Z5 jeszcze nad przedmiotem. Dalszy ruch przebiega wtedy nisko i może zakończyć się kolizją z dociskiem albo szczęką." },
    { title: "Kod G00 pozostawiony przed skrawaniem", danger: true, x: "Po bloku `G00 Z5.` zapisano samo `Z-5.`. Kod G00 nadal obowiązuje, więc frez schodzi w materiał ruchem szybkim (lekcja F1.2)." },
    { title: "Zbyt mała wysokość przejazdu", danger: true, x: "Wysokość Z10 wystarcza nad płytką, ale nie nad śrubą docisku, która wystaje 25 mm ponad Z0. Wysokość bezpieczną ustalasz od najwyższej przeszkody na trasie, a nie od powierzchni przedmiotu." },
    { title: "Pełna prędkość przy pierwszym uruchomieniu", danger: true, x: "Przy korektorze ruchu szybkiego ustawionym na 100% nie zdążysz zareagować na błąd w programie. Pierwszą sztukę wykonuj blok po bloku, z ograniczonym ruchem szybkim." },
  ],

  controllers: {
    rows: [
      ["Ruch szybki", "`G00`", "`G0`"],
      ["Tor ruchu szybkiego", "wybiera parametr: po prostej albo niezależnie w każdej osi", "`RTLION` po prostej, `RTLIOF` niezależnie w każdej osi"],
      ["Prędkość", "parametry maszyny i korektor", "dane maszynowe i korektor"],
    ],
    note: "Na obu sterowaniach tor zależy od ustawień. Rozdzielenie ruchu w X i Y od ruchu w Z usuwa tę zależność w pionie. Nie zastępuje jednak sprawdzenia zespołu narzędziowego, zamocowania i zakresu ruchu osi.",
  },

  quiz: [
    { kind: "choice", review: "F2.4", q: "W którym miejscu programu płytki zapisano kod `M08`?", options: ["po włączeniu obrotów, a przed najazdem", "przed wymianą narzędzia kodem M06", "po kodzie M30 na końcu programu", "w bloku startowym razem z G90"], answer: 0, why: "Ciecz ma dopływać do ostrza, zanim frez zacznie skrawać." },
    { kind: "choice", q: "Od czego zależy prędkość ruchu `G00 X100.`?", options: ["od wartości F z poprzedniego bloku", "od parametrów maszyny i ustawienia korektora", "od prędkości obrotowej wrzeciona", "od długości drogi podanej w bloku"], answer: 1, why: "Kod G00 nie korzysta z adresu F. Prędkość jest zapisana w parametrach, a operator może ją zmniejszyć korektorem." },
    { kind: "choice", q: "W jakiej kolejności programujesz najazd nad przedmiot?", options: ["zjazd w Z, potem przejazd w X i Y", "przejazd w X i Y wysoko, potem zjazd w Z", "wszystkie osie w jednym bloku", "kolejność nie ma znaczenia"], answer: 1, why: "Przejazd w X i Y odbywa się na wysokości bezpiecznej, a zjazd w osi Z jest osobnym ruchem." },
    { kind: "choice", q: "Dlaczego tor ruchu `G00` może być linią łamaną?", options: ["osie mogą poruszać się niezależnie i kończyć ruch w różnych chwilach", "sterowanie zaokrągla każdy ruch szybki łukiem", "korektor posuwu zmienia kierunek ruchu", "kod G17 ogranicza ruch do jednej osi"], answer: 0, why: "Każda oś porusza się wtedy z własną prędkością. Oś, która zakończy ruch wcześniej, zatrzymuje się, a pozostałe poruszają się dalej." },
    { kind: "choice", q: "Po bloku `G00 Z5.` zapisano blok `Z-5.`. Pod frezem znajduje się materiał. Co się stanie?", options: ["frez zejdzie z ostatnim posuwem F", "frez wejdzie w materiał ruchem szybkim", "sterowanie zgłosi brak kodu ruchu", "frez pozostanie na wysokości Z5"], answer: 1, why: "Kod G00 obowiązuje, dopóki nie zastąpi go inny kod ruchu. Przed wejściem w materiał potrzebny jest G01 z posuwem." },
    { kind: "gap", q: "Frez ⌀10 mm ma przejechać z lewej strony przedmiotu tak, aby jego krawędź była 10 mm od krawędzi X0. Oblicz współrzędną X środka freza.", template: "X{0}", answers: [["-15"]], why: "Krawędź freza ma być w położeniu X−10, a środek leży dalej o promień: −10 − 5 = −15." },
    { kind: "choice", q: "Co wyznacza najmniejszą wysokość przejazdu ruchem szybkim?", options: ["górna powierzchnia przedmiotu", "najwyższa przeszkoda na trasie razem z zapasem", "położenie punktu zerowego maszyny", "długość narzędzia zapisana w rejestrze H"], answer: 1, why: "Wartość Z podajesz względem punktu W. Dobierasz ją tak, aby cały zespół narzędziowy przeszedł z zapasem nad dociskiem, szczęką lub śrubą." },
  ],

  summary: [
    "Kod G00 to ruch szybki poza materiałem. Prędkość zależy od maszyny i korektora, a nie od adresu F.",
    "Tor ruchu szybkiego może być linią łamaną. Decyduje o tym parametr sterowania.",
    "Najazd: przejazd w X i Y na wysokości bezpiecznej, potem zjazd w Z. Odjazd: najpierw Z, potem X i Y.",
    "Wysokość bezpieczną ustalasz od najwyższej przeszkody na trasie.",
    "W materiał narzędzie wchodzi z posuwem, nigdy ruchem szybkim.",
  ],

  sources: [
    { id: "fanuc", where: "pozycjonowanie G00, interpolacja liniowa i nieliniowa przy ruchu szybkim, korektor", loc: "rozdz. 3.1, tab. 3.1, s. 71; rozdz. 4, s. 79; parametr 1401#1 LRP — rozdz. 7.2.11, s. 171" },
    { id: "sinumerik", where: "G0, RTLION i RTLIOF" },
  ],
};
