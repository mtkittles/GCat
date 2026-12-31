import type { LessonDoc } from "@/lib/lesson";

const starter = `O1000 (PLYTKA)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10)
G00 G43 H1 Z50.
S2500 M03
M08
G00 X-20. Y10.
G00 Z5.
G01 Z-5. F150
(DOPISZ: G41 D1 NA DOJEZDZIE DO X0)
(KONTUR 80X50 Z NAROZAMI R10 WYMIARAMI Z RYSUNKU)
(G40 NA ODJEZDZIE DO X-20)

G00 Z5.
M09
M05
M30`;

const contour = `G41 D1 G01 X0. F400
G01 Y40.
G02 X10. Y50. R10.
G01 X70.
G02 X80. Y40. R10.
G01 Y10.
G02 X70. Y0. R10.
G01 X10.
G02 X0. Y10. R10.
G40 G01 X-20.`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = starter.replace("(DOPISZ: G41 D1 NA DOJEZDZIE DO X0)\n(KONTUR 80X50 Z NAROZAMI R10 WYMIARAMI Z RYSUNKU)\n(G40 NA ODJEZDZIE DO X-20)\n", contour);

export const f4_2: LessonDoc = {
  id: "F4.2",
  seoOpis: "Korekcja promienia narzędzia G41, G42 i G40: program opisuje kontur z rysunku, a wymiar przedmiotu korygujesz w rejestrze D bez zmiany programu.",
  slug: "f4-2-g41-g42-korekcja-promienia",
  title: "G41, G42, G40: korekcja promienia",
  minutes: 16,
  goal: "Zaprogramujesz kontur wymiarami z rysunku. Skorygujesz wymiar przedmiotu w rejestrze korekcji, bez zmiany programu.",

  theory: [
    { t: "h", x: "Program opisuje kontur przedmiotu", id: "idea" },
    { t: "p", x: "W lekcjach F3.2 i F3.3 tor środka freza trzeba było obliczyć: X−5, Y55 i łuki R15. Korekcja promienia zmienia ten podział pracy. Program podaje kontur z rysunku, a sterowanie odsuwa środek freza o promień zapisany w rejestrze **D**." },
    { t: "p", x: "Ten sam program można więc wykonać frezem ⌀10 mm albo ⌀12 mm. Zmienia się wartość w rejestrze, a współrzędne pozostają bez zmian. Nowy frez musi zmieścić się w narożach wewnętrznych i na łuku najazdu. Posuw i prędkość obrotową obliczasz dla niego od nowa." },

    { t: "h", x: "Frez po lewej albo po prawej stronie konturu", id: "strona" },
    { t: "p", x: "Kod [[G41]] ustawia frez po **lewej** stronie konturu, gdy patrzysz w kierunku ruchu. Kod [[G42]] ustawia go po **prawej** stronie. Kod [[G40]] wyłącza korekcję." },
    { t: "p", x: "Dla freza prawotnącego i obrotów M03 kod G41 daje [[frezowanie współbieżne]], a G42 przeciwbieżne." },
    { t: "diagram", id: "g40-g42" },
    { t: "p", x: "Płytka jest obiegana zgodnie z ruchem wskazówek zegara. Materiał znajduje się po prawej stronie toru, a frez po lewej, więc program zawiera kod `G41`." },

    { t: "h", x: "Włączanie i wyłączanie korekcji", id: "wlaczanie" },
    { t: "ul", items: [
      "Korekcję włącza i wyłącza **ruch po prostej**, zapisany kodem G00 albo G01. Nie może to być łuk.",
      "Ruch włączający odbywa się poza materiałem i jest dłuższy niż promień freza.",
      "Na końcu ruchu włączającego środek freza jest już odsunięty od konturu o promień. Podczas wyłączania wraca na tor zapisany w programie.",
    ] },

    { t: "h", x: "Korekta wymiaru w rejestrze D", id: "zuzycie" },
    { t: "p", x: "Rejestr D ma zwykle dwie wartości: wymiar narzędzia i korekcję zużycia. Sterowanie odsuwa środek freza o ich sumę. Gdy zmniejszysz korekcję zużycia, frez przysunie się do konturu i usunie z każdej strony więcej materiału." },
    { t: "p", x: "Na sterowaniu Fanuc rejestr zawiera **promień** albo **średnicę**, zależnie od parametru. Sprawdź to przed pierwszą korektą. W kursie rejestr D zawiera promień." },
    { t: "p", x: "Na rysunku wybierz „korekta wymiaru” i doprowadź płytkę do długości 80 mm. Po wybraniu „dobór freza” zobaczysz skutek niewłaściwej wartości w rejestrze." },
    { t: "diagram", id: "f42-rejestr" },
    { t: "table", head: ["Pomiar płytki", "Odchyłka", "Zmiana korekcji zużycia", "Zmiana obu wymiarów"], rows: [
      ["80,04 × 50,04 mm", "+0,04 mm", "−0,02 mm", "−0,04 mm"],
      ["79,97 × 49,97 mm", "−0,03 mm", "+0,015 mm", "+0,03 mm"],
    ], caption: "Dwie różne płytki. Zmiana promienia działa po obu stronach konturu, więc wymiar zmienia się o podwójną wartość korekty." },
    { t: "note", kind: "warn", x: "Jedna wartość D zmienia oba wymiary płytki w tę samą stronę. Jeżeli długość jest za duża, a szerokość za mała, korekta D nie pomoże. Sprawdź współrzędne w programie, luz osi i ugięcie narzędzia." },
  ],

  worked: {
    title: "Program płytki z korekcją promienia",
    intro: "Kontur płytki z lekcji F3.3 zapiszesz teraz wymiarami z rysunku: od X0 do X80, od Y0 do Y50, z narożami R10. Przesunięcie o promień freza obliczy sterowanie. Zielony kontur na rysunku to program, a linia przerywana to tor środka freza.",
    data: [
      ["Położenie początkowe", "X−20 Y10 Z−5, obok półfabrykatu"],
      ["Narzędzie", "frez ⌀10 mm, w rejestrze D1 promień 5,0 mm"],
      ["Obieg", "zgodny z ruchem wskazówek zegara, frez po lewej stronie konturu"],
    ],
    fig: "f42-comp",
    steps: [
      { x: "Krok 1: włącz korekcję podczas dojazdu do lewej krawędzi. Ruch ma 20 mm, czyli więcej niż promień freza.", code: "G41 D1 G01 X0. F400", line: 12 },
      { x: "Krok 2: zaprogramuj lewą krawędź do początku naroża.", code: "G01 Y40.", line: 13 },
      { x: "Krok 3: zapisz naroże z promieniem z rysunku. Punkt końcowy leży na konturze przedmiotu.", code: "G02 X10. Y50. R10.", line: 14 },
      { x: "Krok 4: w ten sam sposób zapisz pozostałe krawędzie i naroża. Ostatni łuk kończy się w położeniu X0 Y10.", code: "G02 X0. Y10. R10.", line: 20 },
      { x: "Wyłącz korekcję podczas odjazdu od konturu.", code: "G40 G01 X-20.", line: 21 },
    ],
    result: "Każdą współrzędną konturu możesz porównać bezpośrednio z rysunkiem. Promień freza jest zapisany w rejestrze D1. Tam także operator koryguje wymiar przedmiotu.",
    story: { program: story, from: 11, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz kontur z korekcją promienia, używając wymiarów z rysunku przedmiotu. Program sprawdza tor zapisany w blokach, czyli kontur płytki.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\n${contour}\nG00 Z5.`, tolerance: 0.05 },
        { t: "require", codes: ["G41", "G40"] },
      ],
      hints: ["Pierwszy blok włącza korekcję: `G41 D1 G01 X0. F400`.", "Kontur ma ten sam układ co w lekcji F3.3, ale współrzędne X0, X80, Y0, Y50 i promienie R10. Na końcu zapisz `G40 G01 X-20.`."],
      solution: story, // ten sam program co w przykładzie przewijanym
    },
    {
      kind: "drill",
      intro: "Wybierz stronę korekcji i oblicz korektę wymiaru.",
      questions: [
        { kind: "bughunt", q: "Fragment programu z korekcją promienia. Który blok wywoła alarm?", program: "G00 X-20. Y10.\nG01 Z-5. F150\nG41 D1 G03 X0. Y10. R10. F400\nG01 Y55.\nG40 G01 X-20.", answer: 2, why: "Korekcji nie można włączyć w bloku z łukiem. Najpierw zapisujesz odcinek prosty z kodem G41, a dopiero po nim łuk." },
        { kind: "gap", q: "Zmierzona szerokość płytki wynosi 50,06 mm, a powinna 50,00 mm. W rejestrze D jest promień. O ile milimetrów zmienisz korekcję zużycia?", template: "{0}", answers: [["-0.03", "-0,03"]], why: "Wymiar jest za duży o 0,06 mm. Na każdą stronę przypada połowa, więc korekcję zmniejszasz o 0,03 mm." },
        { kind: "gap", q: "Zamocowano frez ⌀8 mm, a w rejestrze D1 pozostał promień 5,0 mm. Jakie wymiary zewnętrzne będzie miała płytka zamiast 80 × 50 mm?", template: "{0} × {1}", answers: [["82"], ["52"]], why: "Sterowanie odsuwa środek freza o 5 mm, a frez ma promień 4 mm. Na każdej stronie zostaje 1 mm materiału, więc oba wymiary są większe o 2 mm." },
        { kind: "choice", q: "Kieszeń jest obiegana przeciwnie do ruchu wskazówek zegara. Frez ma się znajdować po lewej stronie konturu, patrząc w kierunku ruchu. Który kod zapiszesz?", options: ["G41", "G42", "G40", "G43"], answer: 0, why: "Kod G41 ustawia frez po lewej stronie, niezależnie od tego, czy kontur jest zewnętrzny, czy wewnętrzny." },
        { kind: "choice", q: "Który ruch może włączyć korekcję promienia?", options: ["odcinek prosty z kodem G01", "łuk z kodem G02 i promieniem R", "łuk z kodem G03 oraz I i J", "postój z kodem G04"], answer: 0, why: "Korekcję włącza i wyłącza ruch po prostej, G00 albo G01." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zbyt krótki ruch włączający", x: "Frez znajduje się 3 mm od konturu, a jego promień wynosi 5 mm. Sterowanie nie ma miejsca na odsunięcie środka. Zgłasza alarm albo frez wcina się w przedmiot." },
    { title: "Kod G42 zamiast G41", danger: true, x: "Środek freza przebiega 5 mm wewnątrz konturu zamiast 5 mm na zewnątrz. Frez ⌀10 mm usuwa z każdej strony dodatkowe 10 mm materiału i przedmiot jest brakiem." },
    { title: "Promień wewnętrzny mniejszy od promienia freza", x: "Naroże wewnętrzne ma promień 3 mm, a frez 5 mm. Frez nie zmieści się w takim łuku i sterowanie zgłasza alarm. Dobierz frez o promieniu mniejszym niż promień naroża." },
    { title: "Średnica wpisana zamiast promienia", danger: true, x: "Sterowanie oczekuje promienia, a wpisano średnicę 10 mm. Krawędź freza przebiega wtedy 5 mm od konturu i mija boki półfabrykatu. Groźniejsza jest pomyłka odwrotna: promień 5 mm wpisany jako średnica przysuwa frez do konturu i przedmiot jest o 5 mm za mały." },
  ],

  controllers: {
    rows: [
      ["Korekcja z lewej albo z prawej", "`G41` albo `G42` z adresem `D`", "`G41` albo `G42`, promień z aktywnego ostrza D"],
      ["Wyłączenie", "`G40`", "`G40`"],
      ["Miejsce zapisania promienia", "rejestr D: wymiar i zużycie", "dane ostrza: promień i zużycie"],
    ],
    note: "Na sterowaniu Fanuc numer D zapisujesz w bloku z kodem G41 albo G42. Na sterowaniu SINUMERIK ostrze D jest zwykle aktywne od wymiany narzędzia, więc wystarcza sam kod G41.",
  },

  quiz: [
    { kind: "choice", review: "F4.1", q: "Co włącza zapis `G43 H1`?", options: ["korekcję długości z rejestru 1", "korekcję promienia z rejestru 1", "układ współrzędnych nr 1", "wymianę na narzędzie nr 1"], answer: 0, why: "Kod G43 włącza korekcję długości, a adres H podaje numer rejestru." },
    { kind: "choice", q: "Co opisują współrzędne w programie z aktywnym kodem G41?", options: ["kontur przedmiotu z rysunku", "tor środka freza", "położenie wrzeciona", "długość narzędzia"], answer: 0, why: "Przesunięcie środka freza o promień oblicza sterowanie." },
    { kind: "choice", q: "Gdzie znajduje się frez przy aktywnym kodzie G41?", options: ["po lewej stronie konturu, patrząc w kierunku ruchu", "po prawej stronie konturu, patrząc w kierunku ruchu", "po lewej stronie stołu, patrząc od przodu maszyny", "nad konturem, w odległości równej promieniowi"], answer: 0, why: "Stronę określa się względem kierunku ruchu, a nie względem maszyny." },
    { kind: "gap", q: "Zmierzona długość płytki wynosi 79,96 mm, a powinna 80,00 mm. W rejestrze D jest promień. O ile milimetrów zmienisz korekcję zużycia?", template: "{0}", answers: [["+0.02", "0.02", "+0,02", "0,02"]], why: "Wymiar jest za mały o 0,04 mm. Frez ma się odsunąć o połowę tej wartości z każdej strony, więc korekcję zwiększasz o 0,02 mm." },
    { kind: "choice", q: "Dlaczego ruch włączający korekcję musi być dłuższy niż promień freza?", options: ["bo w tym ruchu sterowanie odsuwa środek freza o promień", "bo krótszy ruch nie osiąga zaprogramowanego posuwu", "bo korekcja długości wymaga ruchu w osi Z", "bo kod G41 działa dopiero w następnym bloku"], answer: 0, why: "Przesunięcie musi się zakończyć, zanim frez dojdzie do konturu." },
    { kind: "choice", q: "Kontur zewnętrzny jest obiegany zgodnie z ruchem wskazówek zegara, a wrzeciono ma obroty M03. Który kod daje frezowanie współbieżne?", options: ["G41", "G42", "G40", "G49"], answer: 0, why: "Materiał znajduje się po prawej stronie toru, a frez po lewej." },
    { kind: "token", q: "Wskaż słowo, które podaje numer **rejestru promienia**.", block: "G41 D1 G01 X0. F400", answer: 1, why: "Słowo D1 wskazuje rejestr korekcji promienia nr 1." },
  ],

  summary: [
    "Przy aktywnym kodzie G41 albo G42 program opisuje kontur z rysunku, a sterowanie odsuwa środek freza o wartość z rejestru D.",
    "G41 ustawia frez po lewej stronie konturu, a G42 po prawej, patrząc w kierunku ruchu. G40 wyłącza korekcję.",
    "Korekcję włącza i wyłącza ruch po prostej, poza materiałem, dłuższy niż promień freza.",
    "Zmiana promienia w rejestrze D zmienia wymiar zewnętrzny o podwójną wartość.",
    "Rejestr D zawiera promień albo średnicę, zależnie od parametru sterowania. Sprawdź to przed korektą.",
  ],

  sources: [
    { id: "fanuc", where: "korekcja promienia G40/G41/G42, włączanie i wyłączanie korekcji, tabela korekcji", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 84" },
    { id: "sinumerik", where: "korekcja promienia narzędzia G40/G41/G42" },
    { id: "sandvik", where: "frezowanie współbieżne i przeciwbieżne" },
  ],
};
