import type { LessonDoc } from "@/lib/lesson";
import { T3_FIN_HEAD } from "./t3-common";

const contour = `G01 X20. Z-1. F0.1
Z-20.
X28.
X30. Z-21.
Z-39.
G02 X32. Z-40. R1.
G01 X35.
G03 X36. Z-40.5 R0.5
G01 Z-55.
X42.`;

const demo = (comp: boolean) => `G18 G21 G40 G80 G99
G54
T0101 (NOZ R0.8, KIERUNEK OSTRZA 3)
G50 S3000
G96 S200 M03
${comp ? "G42 " : ""}G00 X14. Z2.
G01 X20. Z-1. F0.1
Z-5.
G02 X24. Z-7. R2.
G01 X26.
G03 X28. Z-8. R1.
G01 Z-12.
${comp ? "G40 " : ""}G00 X32.
M05
M30`;

const starter = `${T3_FIN_HEAD}
(DOPISZ DOJAZD DO X14 Z2 Z WLACZENIEM KOREKCJI)

${contour}
(DOPISZ ODJAZD NA Z2 Z WYLACZENIEM KOREKCJI)

M09
M05
G28 U0.
G28 W0.
M30`;

const solution = starter
        .replace("(DOPISZ DOJAZD DO X14 Z2 Z WLACZENIEM KOREKCJI)\n", "G42 G00 X14. Z2.\n")
        .replace("(DOPISZ ODJAZD NA Z2 Z WYLACZENIEM KOREKCJI)\n", "G40 G00 Z2.\n");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t4_1: LessonDoc = {
  id: "T4.1",
  seoOpis: "G41 i G42 na tokarce: skąd bierze się błąd fazy i promienia, po której stronie konturu jest nóż i jak włączyć korekcję promienia ostrza.",
  slug: "t4-1-g41-g42-tokarka",
  title: "G41, G42, G40: korekcja promienia ostrza",
  minutes: 15,
  goal: "Wyjaśnisz, skąd bierze się błąd kształtu na fazach i łukach. Włączysz korekcję promienia ostrza dla konturu wałka.",

  theory: [
    { t: "h", x: "Punkt, którego położenie podaje program", id: "punkt" },
    { t: "p", x: "Płytka tokarska ma zaokrąglone naroże o promieniu rε, na przykład 0,4 albo 0,8 mm. Program podaje położenie punktu P, czyli teoretycznego wierzchołka ostrza. Punkt P jest przecięciem stycznych do naroża w kierunkach X i Z, więc leży poza płytką." },
    { t: "diagram", id: "t41-point" },
    { t: "p", x: "Przy toczeniu średnicy i czoła naroże dotyka przedmiotu na tej samej współrzędnej co punkt P. Wymiar jest wtedy poprawny. Na fazie, stożku i łuku miejsce styku leży gdzie indziej, dlatego powstaje odchyłka kształtu." },
    { t: "diagram", id: "t41-chamfer" },
    { t: "wzor", f: "\\delta = (\\sqrt{2} - 1) \\cdot r_{\\varepsilon} \\approx 0,414 \\cdot r_{\\varepsilon} \\\\ \\delta = 0,414 \\cdot 0,8 \\approx 0,33\\ \\text{mm}", legend: "\\delta — odchyłka fazy 45° mierzona prostopadle do niej [mm]; r_{\\varepsilon} — promień naroża [mm]", caption: "Odchyłka fazy 45°; Naroże R0,8" },
    { t: "demo", mode: "lathe", title: "Bez korekcji: G40", src: demo(false), caption: "Szeroki ślad pokazuje drogę naroża R0,8. Na średnicach i czole dotyka on konturu, a na fazie i obu promieniach pozostaje odstęp." },

    { t: "h", x: "Korekcja promienia ostrza", id: "g41-g42" },
    { t: "p", x: "Po włączeniu korekcji sterowanie utrzymuje środek naroża w odległości rε od konturu z programu. Zasada jest taka sama jak przy korekcji promienia freza. Program zawiera wymiary z rysunku, a sterowanie oblicza przesunięty tor." },
    { t: "p", x: "Kod [[G42]] umieszcza nóż po prawej stronie konturu, a [[G41]] po lewej. Stronę oceniasz, patrząc w kierunku ruchu, na rysunku z osią Z w prawo i osią X w górę." },
    { t: "diagram", id: "t41-sides" },
    { t: "table", head: ["Powierzchnia", "Ruch w stronę uchwytu", "Ruch w stronę czoła"], rows: [
      ["zewnętrzna", "`G42`", "`G41`"],
      ["wewnętrzna, wytaczanie", "`G41`", "`G42`"],
    ], caption: "Korekcję wyłącza kod `G40`." },
    { t: "demo", mode: "lathe", title: "Z korekcją: G42", src: demo(true), caption: "Ten sam kontur z kodami G42 i G40. Ślad naroża dotyka konturu na całej długości, także na fazie i promieniach." },

    { t: "h", x: "Włączanie i wyłączanie", id: "wlaczanie" },
    { t: "ul", items: [
      "Korekcję włącza i wyłącza ruch po prostej z kodem G00 albo G01. Na sterowaniu Fanuc 0i-F łuk w takim bloku powoduje alarm PS0034.",
      "Ruch włączający wykonujesz poza materiałem, najlepiej jako dojazd do punktu początkowego konturu.",
      "W kursie ten ruch jest dłuższy niż rε. To zalecenie, a warunki dla swojej obrabiarki sprawdź w instrukcji.",
      "Korekcję wyłączasz na odjeździe, gdy nóż nie dotyka już przedmiotu.",
      "W tabeli korekcji muszą być wpisane promień naroża R i kierunek ostrza T (lekcja T4.2).",
    ] },
    { t: "note", kind: "info", x: "W cyklach G74, G75, G76 i G92 sterowanie Fanuc nie stosuje korekcji promienia ostrza. Przed takim cyklem wyłącz ją kodem G40." },
  ],

  worked: {
    title: "Dodaj korekcję do programu wałka",
    intro: "Kontur wałka z lekcji T3.3 ma fazy i dwa promienie. Dodaj korekcję tak, aby współrzędne konturu się nie zmieniły. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Narzędzie", "T0202, płytka VBMT, naroże R0,4, kierunek ostrza 3"],
      ["Ruch", "od czoła w stronę uchwytu, powierzchnia zewnętrzna"],
      ["Bez korekcji", "faza 45° ma odchyłkę 0,414 · 0,4 ≈ 0,17 mm"],
      ["Widok", "Z w prawo, X w górę, głowica za osią obrotu"],
    ],
    fig: "t41-run",
    steps: [
      { x: "Nóż znajduje się nad konturem, po prawej stronie kierunku ruchu. Włącz korekcję G42 na dojeździe do punktu początkowego.", code: "G42 G00 X14. Z2.", line: 8 },
      { x: "Pozostaw kontur z wymiarami z rysunku. Sterowanie przesuwa naroże tak, aby było styczne do faz i promieni.", code: "G01 X20. Z-1. F0.1 …", line: 10, lineTo: 18 },
      { x: "Zakończ kontur na średnicy większej niż pręt. Nóż nie dotyka już przedmiotu.", code: "X42.", line: 19 },
      { x: "Wyłącz korekcję na odjeździe w osi Z.", code: "G40 G00 Z2.", line: 20 },
    ],
    result: "Program ma tylko dwa nowe kody: G42 i G40. Przy poprawnych wartościach R i T w tabeli usuwają one odchyłkę faz oraz obu promieni. Średnice i czoła były poprawne także bez korekcji.",
    story: { program: story, from: 7, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz dojazd z włączeniem korekcji i odjazd z jej wyłączeniem. Sprawdzany jest tor z programu oraz działanie kodów G42 i G40. Potem porównaj w symulatorze „Tor ostrza P” i „Tor programowany”.",
      starter,
      checks: [
        { t: "cut", reference: `${T3_FIN_HEAD}\nG00 X14. Z2.\n${contour}\nG00 Z2.`, tolerance: 0.05 },
        { t: "require", codes: ["G42", "G40"] },
        { t: "state", comp: 42, label: "Korekcja G42 aktywna na ruchach konturu" },
      ],
      hints: ["Dojazd to `G42 G00 X14. Z2.`.", "Odjazd to `G40 G00 Z2.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz odchyłkę i wybierz stronę korekcji. Oś Z jest skierowana w prawo, a oś X w górę.",
      questions: [
        { kind: "gap", q: "Faza 45° powstaje bez korekcji nożem z narożem R1,2. Oblicz jej odchyłkę mierzoną prostopadle, z dokładnością do 0,01 mm.", template: "{0} mm", answers: [["0.5", "0,5", "0.50", "0,50"]], why: "\\(0,414 \\cdot 1,2 \\approx 0,50\\) mm." },
        { kind: "choice", q: "W programie są kody G42 i G40, ale w tabeli korekcji promień noża R0,4 ma wartość 0. Jaka będzie odchyłka fazy 45°?", options: ["ok. 0,17 mm", "ok. 0,33 mm", "ok. 0,40 mm", "0 mm"], answer: 0, why: "Sterowanie przesuwa naroże o promień z tabeli. Przy wartości 0 nie ma przesunięcia, więc zostaje odchyłka \\(0,414 \\cdot 0,4 \\approx 0,17\\) mm." },
        { kind: "choice", q: "Wytaczak toczy otwór w stronę uchwytu. Którym kodem włączysz korekcję?", options: ["`G41`", "`G42`", "`G40`", "`G43`"], answer: 0, why: "Nóż znajduje się pod konturem, czyli po lewej stronie kierunku ruchu." },
        { kind: "choice", q: "Korekcja jest wyłączona. Na którym odcinku konturu wymiar mimo to będzie poprawny?", options: ["na średnicy toczonej wzdłuż osi Z", "na fazie 45° przy czole", "na stożku o zbieżności 1:10", "na promieniu R1 w narożu"], answer: 0, why: "Na średnicy naroże dotyka przedmiotu na tej samej współrzędnej X co punkt P." },
      ],
    },
  ],

  pitfalls: [
    { title: "Korekcja włączona na łuku", x: "W bloku `G42 G02 …` ruchem włączającym jest łuk. Sterowanie Fanuc 0i-F zgłosi alarm PS0034. Najpierw zapisz dojazd po prostej z kodem G42." },
    { title: "Włączenie tuż przy przedmiocie", danger: true, x: "Nóż znajduje się 0,2 mm od czoła, a program ma `G42 G01 X20. Z0.`. Sterowanie przesuwa naroże już podczas tego ruchu, dlatego ostrze może wejść w materiał. Włącz korekcję wcześniej, przed czołem." },
    { title: "Promień 0 w tabeli korekcji", x: "Kody G42 i G40 są poprawne, ale sterowanie przesuwa naroże o 0 mm. Fazy mają taką samą odchyłkę jak bez korekcji, a program nie zgłasza błędu." },
    { title: "Zamienione kody G41 i G42", danger: true, x: "Nóż zewnętrzny pracuje z kodem G41. Sterowanie umieszcza naroże po stronie materiału, więc średnice są mniejsze o ok. 4 · rε. Dla R0,4 jest to ok. 1,6 mm." },
  ],

  controllers: {
    rows: [
      ["Korekcja z lewej i z prawej strony", "`G41` / `G42`", "`G41` / `G42`"],
      ["Wyłączenie korekcji", "`G40`", "`G40`"],
      ["Dane ostrza", "R i T w tabeli korekcji", "promień i położenie ostrza w danych narzędzia"],
    ],
    note: "Kody są takie same. Oba sterowania potrzebują promienia naroża i kierunku ostrza.",
  },

  quiz: [
    { kind: "choice", review: "T3.3", q: "Nóż przesuwa się od czoła w stronę uchwytu. Którym kodem zapiszesz promień wklęsły w narożu stopnia?", options: ["`G02`", "`G03`", "`G01`", "`G04`"], answer: 0, why: "Przy osi Z w prawo i osi X w górę łuk przebiega zgodnie z ruchem wskazówek zegara." },
    { kind: "choice", q: "Czym jest punkt P noża tokarskiego?", options: ["przecięciem stycznych do naroża w X i Z", "środkiem łuku zaokrąglonego naroża", "najdalej wysuniętym punktem oprawki", "punktem bazowym głowicy narzędziowej"], answer: 0, why: "Do tego punktu mierzy się nóż, a program podaje jego położenie." },
    { kind: "choice", q: "Toczysz powierzchnię zewnętrzną od czoła w stronę uchwytu. Którym kodem włączysz korekcję?", options: ["`G41`", "`G42`", "`G40`", "`G49`"], answer: 1, why: "Nóż znajduje się nad konturem, po prawej stronie kierunku ruchu." },
    { kind: "gap", q: "Faza 45° powstaje bez korekcji nożem z narożem R0,8. Oblicz jej odchyłkę mierzoną prostopadle, z dokładnością do 0,01 mm.", template: "{0} mm", answers: [["0.33", "0,33"]], why: "\\(0,414 \\cdot 0,8 \\approx 0,33\\) mm." },
    { kind: "choice", q: "Jakim ruchem włącza się korekcję promienia ostrza?", options: ["ruchem po prostej z G00 albo G01", "ruchem po łuku z G02 albo G03", "blokiem z kodem G96 i prędkością", "blokiem postoju z kodem G04"], answer: 0, why: "Na odcinku prostym sterowanie stopniowo przesuwa naroże o promień z tabeli." },
    { kind: "token", q: "Wskaż kod, który **wyłącza** korekcję.", block: "G42 | G01 | G40 | G00", answer: 2, why: "Korekcję promienia ostrza wyłącza kod G40." },
  ],

  summary: [
    "Program podaje położenie punktu P, a skrawa zaokrąglone naroże. Na fazach, stożkach i łukach powstaje odchyłka kształtu.",
    "Faza 45° wykonana bez korekcji ma odchyłkę ok. 0,414 · rε.",
    "Przy toczeniu zewnętrznym w stronę uchwytu stosujesz G42, a przy wytaczaniu G41. Dla ruchu w stronę czoła kody się zamieniają.",
    "Korekcję włączasz i wyłączasz ruchem po prostej, poza materiałem. W tabeli muszą być poprawne wartości R i T.",
  ],

  sources: [
    { id: "fanuc", where: "korekcja promienia ostrza na tokarce, punkt teoretyczny ostrza", loc: "rozdz. 3.2, tab. 3.2, s. 76; rozdz. 4, s. 85" },
    { id: "fanuc-0if-tokarka", where: "strona korekcji G41 i G42, włączenie tylko ruchem G00 albo G01 (alarm PS0034), brak korekcji w cyklach G74–G76 i G92", loc: "rozdz. 5.2.4, s. 157; rozdz. 5.2.5, s. 164; rozdz. 5.3, s. 166" },
    { id: "sinumerik", where: "korekcja promienia ostrza G41/G42 na tokarce" },
    { id: "sandvik", where: "promień naroża i dokładność kształtu przy toczeniu" },
    { id: "sandvik-a16r-sducr07", where: "wymiary wytaczaka na rysunku: trzonek ⌀16, ostrze 11 mm od osi trzonka" },
  ],
};
