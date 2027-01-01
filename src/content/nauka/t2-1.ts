import type { LessonDoc } from "@/lib/lesson";
import { T1_TAIL } from "./t1-common";

const starter = `O2001 (WALEK)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.8)
G50 S3000
G96 S200 M03
M08
G00 X44. Z2.
G01 X36.4 F0.3
Z-54.8
X42.
G00 Z2.
(TU ZMIANA NOZA)
G01 X36. F0.15
Z-55.
X42.
G00 Z2.
${T1_TAIL}`;

const solution = starter.replace("(TU ZMIANA NOZA)", "G28 U0.\nG28 W0.\nT0202 (NOZ WYKANCZAJACY)\nG96 S250 M03\nG00 X44. Z2.");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t2_1: LessonDoc = {
  id: "T2.1",
  seoOpis: "Słowo T na tokarce Fanuc: pozycja w głowicy i numer korekcji, geometria i zużycie noża oraz poprawka średnicy po pomiarze przedmiotu.",
  slug: "t2-1-narzedzie-t0101",
  title: "T0101: nóż i jego korekcja",
  minutes: 13,
  goal: "Wywołasz nóż z głowicy z właściwą korekcją. Poprawisz średnicę przedmiotu korekcją zużycia.",

  theory: [
    { t: "h", x: "Słowo T na tokarce", id: "t" },
    { t: "p", x: "W kursie słowo T ma cztery cyfry. Dwie pierwsze wybierają **pozycję w głowicy**, a dwie ostatnie **numer rejestru korekcji**. `T0101` to nóż z pozycji 1 z korekcją nr 1. Kod M06 nie jest potrzebny, bo [[głowica rewolwerowa|głowica]] obraca się po odczytaniu słowa T." },
    { t: "note", kind: "info", x: "Liczbę cyfr i ich podział na pozycję i korekcję ustala parametr sterowania. Na innej maszynie sprawdź format słowa T w jej dokumentacji." },
    { t: "diagram", id: "t21-turret" },
    { t: "note", kind: "warn", x: "Głowica obraca się w miejscu, w którym się znajduje. Przed słowem T odsuń ją od przedmiotu, uchwytu i konika, na przykład do punktu referencyjnego. Uwzględnij najdłuższe narzędzie, bo podczas obrotu wystaje najdalej." },

    { t: "h", x: "Geometria i zużycie", id: "korekcje" },
    { t: "p", x: "Każdy nóż ma w tabeli korekcji dwie grupy wartości. **Geometria** to odległość ostrza od punktu bazowego głowicy w osiach X i Z, zmierzona podczas ustawiania noża. **Zużycie** to niewielka poprawka, którą operator zmienia po pomiarze przedmiotu. Sterowanie stosuje sumę obu wartości." },
    { t: "diagram", id: "t21-offsets" },
    { t: "p", x: "W tym samym wierszu tabeli zapisuje się promień naroża płytki R i kierunek ostrza. Potrzebuje ich korekcja promienia ostrza, którą omawia moduł T4." },

    { t: "h", x: "Poprawka średnicy po pomiarze", id: "zuzycie" },
    { t: "p", x: "Korekcja X jest zwykle podawana jako średnica, ale zależy to od ustawienia sterowania. Sprawdź je przed pierwszą poprawką. W zapisie średnicowym poprawka to różnica między średnicą z rysunku a zmierzoną. Nie dzielisz jej przez dwa." },
    { t: "wzor", f: "\\Delta X = D_{rys} - D_{zm} \\\\ \\Delta X = 30,00 - 30,04 = -0,04\\ \\text{mm}", legend: "\\Delta X — poprawka zużycia w osi X [mm]; D_{rys} — średnica z rysunku [mm]; D_{zm} — średnica zmierzona [mm]", caption: "Poprawka zużycia; Czop za duży o 0,04 mm" },
    { t: "p", x: "Poprawkę **dodajesz** do wartości, która już jest w tabeli. Gdyby ją zastąpiła, przepadłyby wcześniejsze poprawki." },
    { t: "table", head: ["Sztuka", "Pomiar", "Poprawka", "Zużycie X przed", "Zużycie X po"], rows: [
      ["pierwsza", "⌀30,04", "−0,04", "0,00", "−0,04"],
      ["dziesiąta", "⌀29,97", "+0,03", "−0,04", "−0,01"],
    ], caption: "Rysunek wymaga ⌀30,00. Ujemna poprawka przesuwa nóż w stronę osi, a dodatnia od osi." },
    { t: "note", kind: "warn", x: "Sprawdź, czy wprowadzana wartość dodaje się do poprzedniej, czy ją zastępuje. Zależy to od sterowania i użytego klawisza. Po zmianie odczytaj z ekranu nową wartość." },

    { t: "h", x: "Noże do wałka", id: "plan" },
    { t: "table", head: ["T", "Narzędzie", "Moduł"], rows: [
      ["`T0101`", "nóż zewnętrzny, płytka CNMG, naroże R0,8: planowanie i toczenie zgrubne", "T2, T3, T5"],
      ["`T0202`", "nóż wykańczający, płytka VBMT, naroże R0,4", "T3–T5"],
      ["`T0303`", "nóż do rowków, szerokość 3 mm", "T6"],
      ["`T0404`", "nóż do gwintów 60°, płytka na skok 1,5 mm", "T7"],
      ["`T0505`", "wiertło kręte ⌀8 mm", "T6"],
    ] },
  ],

  worked: {
    title: "Zmień nóż w programie wałka",
    intro: "Nóż zgrubny skończył przejście, a dalej ma pracować nóż wykańczający. Zapisz zmianę noża bez ryzyka uderzenia w przedmiot. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Położenie noża", "T0101 w położeniu X42 Z2, przy przedmiocie"],
      ["Następny nóż", "T0202, płytka VBMT z narożem R0,4"],
      ["Prędkość skrawania", "200 m/min zgrubnie, 250 m/min na gotowo"],
      ["Naddatek", "0,2 mm na stronę i 0,2 mm w osi Z"],
    ],
    fig: "t21-change",
    steps: [
      { x: "Odsuń głowicę do punktu referencyjnego: najpierw w osi X, potem w osi Z.", code: "G28 U0. → G28 W0.", line: 13, lineTo: 14 },
      { x: "Wywołaj nóż z pozycji 2 z korekcją nr 2. Głowica obraca się z dala od przedmiotu.", code: "T0202", line: 15 },
      { x: "Podaj prędkość skrawania dla nowego noża.", code: "G96 S250 M03", line: 16 },
      { x: "Przejedź ruchem szybkim przed czoło, na średnicę większą od pręta.", code: "G00 X44. Z2.", line: 17 },
    ],
    result: "Numer korekcji jest taki sam jak numer pozycji, więc pomyłkę łatwo zauważyć. Ograniczenie `G50 S3000` z początku programu nadal obowiązuje, bo jest modalne.",
    story: { program: story, from: 12, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task", mode: "lathe",
      intro: "Dopisz zmianę noża T0101 na T0202 w miejscu komentarza. Zacznij od odjazdu, a skończ na dojeździe przed czoło.",
      brief: ["Odjazd do punktu referencyjnego: oś X, potem oś Z.", "Nóż T0202, stała prędkość skrawania 250 m/min, obroty M03.", "Dojazd ruchem szybkim do X44 Z2."],
      starter,
      checks: [{ t: "require", codes: ["T0202", "G96", "S250", "M03"] }, { t: "retract", label: "Przed zmianą noża odjazd G28 U, potem G28 W" }, { t: "state", label: "Nóż T0202 skrawa przy G96", forTool: 202, css: true }, { t: "cut", reference: "G18 G99\nG00 X44. Z2.\nG01 X36.4 F0.3\nZ-54.8\nX42.\nG00 Z2.\nG00 X44. Z2.\nG01 X36. F0.15\nZ-55.\nX42.\nG00 Z2.", tolerance: 0.05 }],
      hints: ["Odjazd to dwa osobne bloki: `G28 U0.` i `G28 W0.`.", "Potem zapisz `T0202`, `G96 S250 M03` i `G00 X44. Z2.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Odczytaj słowo T i oblicz korekcję zużycia. Korekcja X jest podawana jako średnica.",
      questions: [
        { kind: "gap", q: "Wywołaj nóż z pozycji 4 z korekcją nr 4.", template: "T{0}", answers: [["0404"]], why: "Dwie cyfry pozycji i dwie cyfry numeru korekcji." },
        { kind: "gap", q: "Rysunek wymaga ⌀25,00, a zmierzono ⌀25,06. W tabeli zużycie X wynosi −0,02. Jaka wartość ma się w niej znaleźć po poprawce?", template: "{0}", answers: [["-0.08", "-0,08", "-.08"]], why: "Średnica jest za duża o 0,06 mm, więc poprawka wynosi −0,06. Dodajesz ją do −0,02 i otrzymujesz −0,08." },
        { kind: "gap", q: "Zamiast `T0202` zapisano `T0201`. Geometria X noża 1 to −182,400, a noża 2 to −176,100, obie jako średnica. O ile będą błędne średnice obrobione nożem 2?", template: "{0} mm", answers: [["6,3", "6.3"]], why: "Sterowanie stosuje wymiar noża 1 do noża 2. Różnica wynosi 182,4 − 176,1 = 6,3 mm na średnicy." },
        { kind: "choice", q: "Nóż z pozycji 1 pracuje z korekcją nr 1. Co robi słowo `T0100`?", options: ["wyłącza korekcję noża", "wybiera pozycję 100", "wywołuje korekcję nr 100", "zeruje wartości w tabeli"], answer: 0, why: "Numer korekcji 00 oznacza brak korekcji. Pozycja głowicy się nie zmienia." },
        { kind: "order", q: "Ułóż zmianę noża.", items: ["`T0202`", "`G28 W0.`", "`G96 S250 M03`, potem dojazd przed czoło", "`G28 U0.`"], answer: [3, 1, 0, 2], why: "Najpierw odjazd w osi X i w osi Z, potem obrót głowicy. Na końcu prędkość skrawania dla nowego noża i dojazd." },
      ],
    },
  ],

  pitfalls: [
    { title: "Słowo T zapisane przy przedmiocie", danger: true, x: "Po przejściu zapisano od razu `T0505`. Głowica obraca się tuż przy wałku, a wystające wiertło uderza w przedmiot albo konik. Przed każdą zmianą noża zapisz odjazd." },
    { title: "Korekcja innego noża", danger: true, x: "Słowo `T0201` łączy nóż 2 z wymiarami noża 1. Wszystkie położenia są przesunięte o różnicę geometrii obu noży, co może zakończyć się kolizją. W kursie numer korekcji jest równy numerowi pozycji." },
    { title: "Poprawka podzielona przez dwa", x: "Średnica jest za duża o 0,04 mm, a operator wpisuje −0,02. Korekcja X jest średnicą, więc wymiar poprawi się tylko o połowę." },
    { title: "Poprawka wpisana zamiast dodanej", x: "W tabeli jest −0,04, a nowa poprawka to +0,03. Operator wpisuje 0,03 i zastępuje poprzednią wartość. Średnica rośnie o 0,07 mm zamiast o 0,03 mm." },
  ],

  controllers: {
    rows: [
      ["Wybór noża i korekcji", "`T0101`", "`T1 D1` albo `T=\"NOZ_ZGR\" D1`"],
      ["Obrót głowicy", "po odczytaniu słowa T", "po słowie T albo po `M6`, zależnie od konfiguracji"],
      ["Wyłączenie korekcji", "`T0100`", "`D0`"],
      ["Korekcja X", "zwykle jako średnica", "zależnie od ustawień maszyny"],
    ],
    note: "Numer ostrza D na sterowaniu SINUMERIK pełni podobną funkcję jak dwie ostatnie cyfry słowa T na sterowaniu Fanuc.",
  },

  quiz: [
    { kind: "choice", review: "T1.3", q: "Dlaczego po toczeniu zewnętrznym nóż odjeżdża najpierw w osi X?", options: ["odsuwa się od powierzchni przed ruchem wzdłuż osi", "oś X porusza się szybciej niż oś Z", "kod G28 działa tylko w osi X", "głowica obraca się tylko w osi X"], answer: 0, why: "Ruch w osi Z przy powierzchni przedmiotu grozi porysowaniem średnicy albo zderzeniem w rowku." },
    { kind: "choice", q: "Co oznaczają dwie ostatnie cyfry w słowie `T0305`?", options: ["pozycję w głowicy", "numer rejestru korekcji", "numer płytki", "promień naroża"], answer: 1, why: "Cyfry 03 to pozycja w głowicy, a 05 to numer rejestru korekcji." },
    { kind: "choice", q: "Co powoduje obrót głowicy na tokarce Fanuc z tego kursu?", options: ["słowo T", "kod M06", "kod G28", "kod G50"], answer: 0, why: "Głowica obraca się po odczytaniu słowa T. Dlatego wcześniej trzeba ją odsunąć od przedmiotu." },
    { kind: "gap", q: "Rysunek wymaga ⌀40,00, a zmierzono ⌀40,05. W tabeli zużycie X wynosi 0. Jaka wartość ma się w niej znaleźć?", template: "{0}", answers: [["-0.05", "-0,05", "-.05"]], why: "Średnica jest za duża o 0,05 mm. Korekcja X jest średnicą, więc wpisujesz całą różnicę ze znakiem minus." },
    { kind: "choice", q: "Co zawiera korekcja geometrii noża?", options: ["odległość ostrza od punktu bazowego głowicy", "zalecaną prędkość skrawania i posuw", "poprawki wprowadzone po pomiarze przedmiotu", "liczbę sztuk wykonanych nożem"], answer: 0, why: "Dzięki tej wartości różne noże osiągają ten sam wymiar z programu." },
    { kind: "token", q: "Wskaż słowo, po którym **obraca się głowica**.", block: "G28 | T0202 | G96 | M03", answer: 1, why: "Słowo T0202 wybiera pozycję 2." },
  ],

  summary: [
    "Słowo T0101 wybiera pozycję w głowicy i numer korekcji. Kod M06 nie jest potrzebny.",
    "Przed zmianą noża odsuwasz głowicę od przedmiotu, uchwytu i konika.",
    "Geometria opisuje wymiary noża, a zużycie służy do poprawiania wymiaru przedmiotu.",
    "Poprawka X to różnica średnicy z rysunku i zmierzonej. Dodajesz ją do wartości z tabeli.",
  ],

  sources: [
    { id: "fanuc", where: "funkcja T na tokarce, korekcje geometrii i zużycia", loc: "ekran korekcji — rozdz. 1.6.1, s. 31; G10 dla geometrii i zużycia — rozdz. 4, s. 81" },
    { id: "mms-korekcje-tokarka", where: "korekcja geometrii i zużycia, sumowanie obu wartości, poprawka równa odchyłce średnicy" },
    { id: "sinumerik", where: "T i D na tokarce, dane narzędzia" },
    { id: "hoffmann-svjbr", where: "wymiary oprawki noża wykańczającego na rysunku: trzonek 25 mm, ostrze 32 mm od tylnej ściany, kąt przystawienia 93°" },
    { id: "mmc-vbmt160404", where: "wymiary płytki noża wykańczającego na rysunku: okrąg wpisany 9,525 mm, promień naroża 0,4 mm" },
  ],
};
