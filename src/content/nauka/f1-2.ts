import type { LessonDoc } from "@/lib/lesson";

export const f1_2: LessonDoc = {
  id: "F1.2",
  seoOpis: "Które kody G działają do odwołania, a które tylko w jednym bloku. Grupy kodów, pamiętane wartości F i S oraz stan sterowania po włączeniu.",
  slug: "f1-2-modalnosc",
  title: "Modalność",
  minutes: 12,
  goal: "Odróżnisz funkcje modalne od działających tylko w jednym bloku. Określisz, co jest aktywne w dowolnej linii programu.",

  theory: [
    { t: "h", x: "Funkcje modalne", id: "zostaja" },
    { t: "p", x: "Większość kodów G to [[funkcja modalna|funkcje modalne]]. Po wywołaniu działają w kolejnych blokach do chwili, gdy zastąpi je inny kod z tej samej grupy." },
    { t: "p", x: "Podobnie zachowują się wartości F i S. Sterowanie pamięta ostatnio zadany posuw i prędkość obrotową, dopóki nie podasz nowych. Dzięki temu nie musisz powtarzać `G01` i `F200` w każdej linii." },
    { t: "diagram", id: "f12-carry" },
    { t: "code", x: "G01 X10. Y0. F200\nG01 X50. Y0. F200\nG01 X50. Y30. F200", caption: "Pełny zapis." },
    { t: "code", x: "G01 X10. Y0. F200\nX50.\nY30.", caption: "Ten sam tor w krótszym zapisie. Współrzędnej, która się nie zmienia, też nie trzeba powtarzać." },

    { t: "h", x: "Grupy kodów G", id: "grupy" },
    { t: "p", x: "Kody G są podzielone na grupy. W każdej grupie modalnej aktywny jest jeden kod, a wywołanie innego wyłącza poprzedni. Kody z różnych grup mogą być zapisane w jednym bloku." },
    { t: "table", head: ["Grupa", "Kody", "Co wybiera"], rows: [
      ["ruch", "`G00` `G01` `G02` `G03`", "rodzaj ruchu"],
      ["wymiary", "`G90` `G91`", "wymiary absolutne albo przyrostowe"],
      ["płaszczyzna", "`G17` `G18` `G19`", "płaszczyzna łuków i korekcji promienia"],
      ["jednostki", "`G20` `G21`", "cale albo milimetry"],
      ["układ współrzędnych", "od `G54` do `G59`", "punkt zerowy przedmiotu"],
      ["korekcja promienia", "`G40` `G41` `G42`", "wyłączona albo strona konturu"],
    ], caption: "Fanuc numeruje grupy: 01 to ruch, 02 płaszczyzna, 03 wymiary. Numeracja zależy od sterowania, ale zasada jest taka sama." },

    { t: "h", x: "Funkcje działające w jednym bloku", id: "jednorazowe" },
    { t: "p", x: "Niektóre kody działają tylko w bloku, w którym są zapisane. Na sterowaniu Fanuc należą do grupy 00. Są to na przykład `G04` (postój), `G28` (przejazd do punktu referencyjnego) i `G53` (ruch w układzie maszynowym). W następnym bloku obowiązują tryby aktywne wcześniej." },

    { t: "h", x: "Stan po włączeniu", id: "stan" },
    { t: "p", x: "Po włączeniu sterowanie przyjmuje stan domyślny, na przykład `G17`, `G90` i `G54`. Dokładny zestaw zależy od parametrów maszyny. Stan mógł też zmienić poprzedni program albo operator. Dlatego każdy program powinien sam ustawić potrzebne tryby w pierwszych blokach. Omawia to lekcja F1.5." },
  ],

  worked: {
    title: "Określ stan sterowania w linii 5",
    intro: "Fragment programu płytki ma pięć linii: (1) `G90 G54 G17`, (2) `G00 X-20. Y10.`, (3) `Z5.`, (4) `G01 Z-5. F150`, (5) `X-5. F400`. Jakie tryby obowiązują w linii 5 i gdzie znajdzie się frez po jej wykonaniu? Numery na rysunku to numery linii.",
    data: [
      ["Położenie początkowe", "nad punktem W (X0 Y0), na wysokości Z50"],
      ["Rysunek", "widok z przodu, osie X i Z. Od linii 2 współrzędna Y10 się nie zmienia"],
      ["Półfabrykat", "zaczyna się od X−2, czyli ma 2 mm naddatku"],
    ],
    fig: "f12-run",
    steps: [
      { x: "Linie 2 i 3: kod G00 z linii 2 działa także w linii 3. Zejście na Z5 jest więc ruchem szybkim.", code: "G00" },
      { x: "Linia 4: kod G01 zastępuje G00, bo należy do tej samej grupy. Słowo F150 ustawia posuw.", code: "G01 F150" },
      { x: "Linia 5: nie ma kodu ruchu, więc nadal działa G01. Słowo F400 zastępuje F150.", code: "G01 F400" },
      { x: "Kody G90 i G54 z linii 1 nadal obowiązują, bo żadna kolejna linia ich nie zmieniła.", code: "G90 G54" },
      { x: "Współrzędna X pochodzi z linii 5, Y z linii 2, a Z z linii 4.", code: "X−5 Y10 Z−5" },
    ],
    result: "W linii 5 frez wykonuje ruch roboczy z posuwem 400 mm/min do położenia X−5 Y10 Z−5. Linie 3 i 5 nie zawierają kodu ruchu, bo obowiązuje w nich kod wywołany wcześniej.",
  },

  practice: [
    {
      kind: "state",
      intro: "Wybierz dowolną linię, aby zobaczyć stan sterowania po jej wykonaniu. Wyróżnione pola zmieniły się właśnie w tej linii.",
      program: "G90 G54 G17\nT1 M06\nG00 G43 H1 Z50.\nS2500 M03\nG00 X-20. Y10.\nZ5.\nG01 Z-5. F150\nX-5. F400\nY40.\nG02 X10. Y55. R15.\nG01 X70.\nG00 Z5.\nG91 G28 Z0.\nG90\nM05",
    },
    {
      kind: "drill",
      intro: "Określ stan sterowania bez podglądu.",
      questions: [
        { kind: "choice", q: "Program z przykładu ma linie: `G90 G54 G17`, `G00 X-20. Y10.`, `Z5.`, `G01 Z-5. F150`. Jaki stan obowiązuje tuż przed wykonaniem linii 4, jeżeli wcześniej nie zadano posuwu?", options: ["G00, bez zadanego posuwu", "G01 z posuwem F150", "G01, bez zadanego posuwu", "G00 z posuwem F150"], answer: 0, why: "Przed linią 4 działa G00 z linii 2. Kod G01 i posuw F150 zaczynają obowiązywać dopiero w linii 4." },
        { kind: "choice", q: "Po bloku `G01 Z-5. F150` występuje blok `X-5.`. Jaki ruch wykona frez?",
          options: ["ruch szybki G00", "ruch roboczy G01 z F150", "ruch roboczy G01 bez posuwu", "żaden, sterowanie zgłosi alarm"], answer: 1, why: "Kod G01 jest modalny, a posuw F150 jest pamiętany, więc obowiązują także w następnym bloku." },
        { kind: "token", q: "Wskaż słowo, którego działanie **obejmuje także następne bloki**.", block: "X-5. F400", answer: 1,
          why: "Posuw F400 obowiązuje do chwili podania nowej wartości. Słowo X-5. określa tylko położenie docelowe tego ruchu." },
        { kind: "token", q: "Wskaż słowo, które działa **tylko w tym bloku** i nie jest współrzędną.", block: "G91 G28 Z0.", answer: 1,
          why: "Kod G28 działa w jednym bloku. Kod G91 pozostaje aktywny, dlatego w programie płytki w następnej linii jest G90." },
        { kind: "choice", q: "W przykładzie linię 5 skrócono do `X-5.`, bez słowa F400. Z jakim posuwem frez dojedzie do płytki?", options: ["150 mm/min", "400 mm/min", "z prędkością ruchu szybkiego", "550 mm/min"], answer: 0, why: "Bez nowego słowa F obowiązuje ostatni zadany posuw, czyli F150 z linii 4. Program jest poprawny, ale obróbka trwa dłużej." },
        { kind: "choice", q: "W programie dla sterowania Fanuc 0i-F zapisano blok `G00 G01 X10.`. Który kod zadziała?",
          options: ["G00, pierwszy w bloku", "G01, ostatni w bloku", "oba, jeden po drugim", "żaden z nich"], answer: 1,
          why: "Fanuc 0i-F stosuje ostatni kod z tej samej grupy. Inne sterowania mogą zgłosić alarm, a taki zapis jest zwykle pomyłką." },
      ],
    },
  ],

  pitfalls: [
    { title: "Aktywny ruch szybki zamiast roboczego", danger: true, x: "Po bloku `G00 Z5.` programista dopisuje `X30.`, zakładając ruch roboczy. Kod G00 nadal działa, więc frez wykona ruch szybki. Przed każdym wejściem w materiał sprawdź, który kod ruchu jest aktywny." },
    { title: "Stan pozostawiony przez poprzedni program", danger: true, x: "Poprzedni program zakończył się w trybie `G91` albo z włączoną korekcją `G41`. Część sterowań nie przywraca wszystkich trybów domyślnych po M30 lub resecie. Program bez bloku startowego rozpocznie wtedy pracę w niewłaściwym stanie." },
    { title: "Posuw poprzedniego narzędzia", x: "Wartość F pozostaje w pamięci po wymianie narzędzia. Jeżeli nie podasz nowej, następne narzędzie będzie pracować z posuwem poprzedniego." },
    { title: "Dwa kody z jednej grupy w bloku", x: "W bloku `G00 G01` Fanuc 0i-F zastosuje ostatni kod, a inne sterowania mogą zgłosić alarm. Z każdej grupy zapisuj w bloku najwyżej jeden kod." },
  ],

  controllers: {
    rows: [
      ["Grupy kodów G", "numerowane: 01 ruch, 02 płaszczyzna, 03 wymiary", "opisane w tabeli funkcji G w dokumentacji"],
      ["Stan po włączeniu", "zależy od parametrów", "zależy od danych maszynowych"],
      ["Podgląd aktywnych kodów", "ekran MODAL", "okno aktywnych funkcji G"],
    ],
    note: "Zasada modalności jest wspólna dla obu sterowań. Różnią się stany domyślne, dlatego tryby ustawia program.",
  },

  quiz: [
    { kind: "choice", review: "F1.1", q: "Co oznacza zapis `X60` bez kropki w języku natywnym SINUMERIK?",
      options: ["60 mm", "0,060 mm", "60 m", "6,0 mm"], answer: 0, why: "SINUMERIK odczytuje wartość bez kropki jako 60 mm. Zależność od parametru dotyczy sterowania Fanuc." },
    { kind: "choice", q: "Co oznacza, że kod `G01` jest modalny?",
      options: ["działa tylko w bloku, w którym jest zapisany", "działa do wywołania innego kodu z tej samej grupy", "działa do końca programu bez względu na inne kody", "musi być zapisany w każdym bloku ruchu"], answer: 1,
      why: "Funkcja modalna obowiązuje do chwili, gdy zastąpi ją inny kod z tej samej grupy." },
    { kind: "choice", q: "Kolejne bloki programu to: `G01 X10. F200`, `G00 Z5.`, `X0.`. Jaki ruch wykona ostatni blok?",
      options: ["ruch roboczy G01 z F200", "ruch szybki G00", "ruch roboczy G01 bez posuwu", "żaden, sterowanie zgłosi alarm"], answer: 1, why: "Kod G00 z drugiego bloku zastąpił G01 i nadal obowiązuje." },
    { kind: "gap", q: "Kolejne bloki programu to: `G01 X10. F200`, `Y20.`, `X40. F350`, `Y0.`. Jaki posuw obowiązuje w ostatnim bloku?",
      template: "F{0}", answers: [["350"]], why: "Wartość F350 z trzeciego bloku zastąpiła F200 i nadal obowiązuje." },
    { kind: "token", q: "Wskaż kod, który działa **tylko w tym bloku**.", block: "G90 G04 X2.", answer: 1,
      why: "Kod G04 oznacza postój wykonywany w jednym bloku. Kod G90 jest modalny." },
    { kind: "choice", q: "Które kody mogą być zapisane razem w jednym bloku?",
      options: ["`G00 G01`", "`G90 G91`", "`G90 G54 G17`", "`G17 G18`"], answer: 2, why: "Kody G90, G54 i G17 należą do trzech różnych grup." },
    { kind: "choice", q: "Dlaczego program powinien ustawiać potrzebne tryby w pierwszych blokach?",
      options: ["bo sterowanie nie wczyta programu bez kodu G", "bo stan mógł zmienić poprzedni program albo operator", "bo tryby działają tylko w pierwszych blokach", "bo wymaga tego norma ISO 841"], answer: 1,
      why: "Funkcje modalne mogą pozostać aktywne po poprzednim programie, a stan domyślny zależy od parametrów maszyny." },
  ],

  summary: [
    "Funkcja modalna działa do chwili, gdy zastąpi ją inny kod z tej samej grupy.",
    "W grupie modalnej aktywny jest jeden kod. W jednym bloku łączysz tylko kody z różnych grup.",
    "Wartości F i S sterowanie pamięta do chwili podania nowych.",
    "Kody `G04`, `G28` i `G53` działają tylko w bloku, w którym są zapisane.",
    "Potrzebne tryby ustawia program, bo stan sterowania na początku pracy może być różny.",
  ],

  sources: [
    { id: "fanuc", where: "grupy kodów G, kody modalne i działające w jednym bloku (grupa 00), dwa kody jednej grupy w bloku, stan po włączeniu", loc: "rozdz. 3, s. 69; tab. 3.1, s. 71–73" },
    { id: "sinumerik", where: "tabela funkcji G, działanie modalne i blokowe" },
  ],
};
