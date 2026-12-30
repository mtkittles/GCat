import type { LessonDoc } from "@/lib/lesson";
import { T1_TAIL, T1_TOOL } from "./t1-common";

const head = `O2002 (PRZYROSTOWO)
G18 G21 G40 G80 G99
G54
${T1_TOOL}`;

const starter = `${head}
(DOPISZ PRZEJSCIE TYLKO ADRESAMI U I W)
(NA FI36, WZDLUZ DO Z-55, WYJSCIE NA FI42)
(POWROT RUCHEM SZYBKIM PRZED CZOLO)

${T1_TAIL}`;

const pass = `G01 U-8. F0.2
W-57.
U6.
G00 W57.`;

const solution = starter.replace("(DOPISZ PRZEJSCIE TYLKO ADRESAMI U I W)\n(NA FI36, WZDLUZ DO Z-55, WYJSCIE NA FI42)\n(POWROT RUCHEM SZYBKIM PRZED CZOLO)\n", pass);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t1_2: LessonDoc = {
  id: "T1.2",
  seoOpis: "Wymiary absolutne X i Z oraz przyrosty U i W na tokarce Fanuc. Dlaczego w systemie kodów A kod G90 oznacza cykl toczenia.",
  slug: "t1-2-g90-g91-u-w",
  title: "X, Z, U, W: wymiary absolutne i przyrostowe",
  minutes: 14,
  goal: "Zapiszesz ruch noża we współrzędnych absolutnych i przyrostowych. Rozpoznasz znaczenie kodu G90 na tokarce ze sterowaniem Fanuc.",

  theory: [
    { t: "h", x: "Adresy X, Z oraz U, W", id: "uw" },
    { t: "p", x: "Na tokarkach Fanuc, które korzystają z systemu kodów A ([[system A]]), rodzaj wymiaru wybiera adres. **X** i **Z** podają położenie docelowe względem punktu zerowego W. **U** i **W** podają przyrost, czyli odległość od bieżącego położenia. W jednym bloku możesz połączyć oba sposoby." },
    { t: "diagram", id: "t12-uw" },
    { t: "code", x: "G01 X36. F0.2    (DO SREDNICY 36)\nG01 U-8. F0.2    (SREDNICA MNIEJSZA O 8 MM)\nG01 X30. W-20.   (DO FI30 I 20 MM DO UCHWYTU)", caption: "Przyrost U dotyczy średnicy. Słowo U-8. przesuwa nóż o 4 mm w stronę osi obrotu." },

    { t: "h", x: "Kod G90 na tokarce", id: "g90" },
    { t: "p", x: "Na frezarce kod [[G90]] wybiera wymiary absolutne. Na tokarce Fanuc w systemie A kody G90, G92 i G94 uruchamiają **cykle**. G90 to cykl toczenia wzdłużnego, G92 to cykl toczenia gwintu, a G94 to cykl planowania." },
    { t: "p", x: "Blok `G90 X30. Z-20. F0.2` wykonuje w systemie A cztery ruchy: dojazd na średnicę, toczenie, wyjście z materiału i powrót do punktu początkowego." },
    { t: "table", head: ["Sterowanie", "Absolutnie", "Przyrostowo", "Znaczenie G90"], rows: [
      ["Fanuc, system A", "`X Z`", "`U W`", "cykl toczenia"],
      ["Fanuc, systemy B i C", "`G90` + `X Z`", "`G91` + `X Z`", "wymiary absolutne"],
      ["SINUMERIK", "`G90` + `X Z`", "`G91` albo `X=IC(…)`", "wymiary absolutne"],
    ], caption: "System kodów wybiera parametr sterowania. Program dla systemu A nie działa poprawnie w systemie B ani C." },

    { t: "h", x: "Kiedy stosować przyrosty", id: "kiedy" },
    { t: "ul", items: [
      "**Odjazd o znaną odległość.** Po planowaniu słowo `W2.` odsuwa nóż 2 mm od czoła.",
      "**Przejazd do punktu referencyjnego.** Bloki `G28 U0.` i `G28 W0.` omawia lekcja T1.3.",
      "**Kształt powtarzany w kilku miejscach.** Podprogram z przyrostami działa względem położenia, z którego go wywołano (lekcja T8.1).",
    ] },
    { t: "note", kind: "tip", x: "Kontur wykańczający zapisuj we współrzędnych absolutnych. Każdą wartość porównasz z rysunkiem, a błąd w jednym bloku nie przesunie pozostałych punktów." },
  ],

  worked: {
    title: "Zapisz przejście na ⌀36 przyrostami",
    intro: "Nóż ma stoczyć pręt na ⌀36 mm, wyjść z materiału i wrócić przed czoło. Zapisz ruchy samymi adresami U i W. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Położenie początkowe", "X44 Z2"],
      ["Przedmiot", "pręt ⌀40 mm, Z0 na czole"],
      ["Przejście", "⌀36 mm do Z−55"],
      ["Wyjście z materiału", "⌀42 mm, czyli 1 mm nad powierzchnią pręta"],
    ],
    fig: "t12-run",
    steps: [
      { x: "Średnica maleje z 44 na 36 mm, czyli o 8 mm.", code: "G01 U-8. F0.2", line: 9 },
      { x: "Nóż przesuwa się z Z2 do Z−55. Droga wynosi 2 + 55 = 57 mm w stronę uchwytu.", code: "W-57.", line: 10 },
      { x: "Wyjście z ⌀36 na ⌀42: 42 − 36 = 6.", code: "U6.", line: 11 },
      { x: "Powrót przed czoło ruchem szybkim, o tę samą odległość 57 mm.", code: "G00 W57.", line: 12 },
    ],
    result: "Ten sam tor we współrzędnych absolutnych to `G01 X36. F0.2`, `Z-55.`, `X42.` i `G00 Z2.`. Suma przyrostów W wynosi zero, więc nóż wraca do początkowej współrzędnej Z.",
    story: { program: story, from: 8, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz przejście z przykładu adresami U i W. Tor ma być taki sam jak przy zapisie absolutnym.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\nG01 X36. F0.2\nZ-55.\nX42.\nG00 Z2.`, tolerance: 0.05 },
        { t: "require", codes: ["U", "W"] },
      ],
      hints: ["Zmiana średnicy z 44 na 36 mm to `U-8.`.", "Potem zapisz `W-57.`, `U6.` i `G00 W57.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz przyrosty i położenie noża. X jest średnicą.",
      questions: [
        { kind: "choice", q: "Gdzie znajdzie się nóż po wykonaniu tych bloków?", code: "G00 X44. Z2.\nG01 U-8. F0.2\nW-20.\nU6.", options: ["X42 Z−18", "X36 Z−18", "X42 Z−20", "X38 Z−22"], answer: 0, why: "Średnica: 44 − 8 = 36, a potem 36 + 6 = 42. Współrzędna Z zmienia się z 2 o 20 mm w stronę uchwytu, czyli do −18." },
        { kind: "gap", q: "W kroku 1 przykładu zapisano `U-4.` zamiast `U-8.`. Pozostałe bloki są bez zmian. Podaj średnicę w kroku 2 i po kroku 3.", template: "krok 2: X{0}, krok 3: X{1}", answers: [["40"], ["46"]], why: "Po kroku 1: 44 − 4 = 40, więc nóż przesuwa się po powierzchni pręta. Po kroku 3: 40 + 6 = 46. Błąd jednego przyrostu przechodzi na wszystkie następne." },
        { kind: "gap", q: "Nóż znajduje się na średnicy 40 mm i ma przejść na 32 mm. Podaj przyrost.", template: "U{0}", answers: [["-8", "-8."]], why: "Średnica maleje o 40 − 32 = 8 mm, więc przyrost ma znak minus." },
        { kind: "gap", q: "Nóż znajduje się w położeniu X30 Z−20 i wykonuje blok `U6. W-15.`. Podaj nowe położenie.", template: "X{0} Z{1}", answers: [["36"], ["-35"]], why: "Średnica: 30 + 6 = 36. Współrzędna Z zmienia się z −20 o 15 mm w stronę uchwytu, czyli do −35." },
        { kind: "choice", q: "Tokarka Fanuc pracuje w systemie A. Co zrobi blok `G90 X30. Z-20. F0.2`?", options: ["wykona cykl toczenia wzdłużnego", "ustawi wymiary absolutne", "wykona jeden ruch do X30 Z−20", "wyłączy wymiary przyrostowe"], answer: 0, why: "W systemie A kod G90 uruchamia cykl złożony z czterech ruchów." },
      ],
    },
  ],

  pitfalls: [
    { title: "Kod G90 przepisany z frezarki", danger: true, x: "Na początku programu tokarskiego zapisano `G90`, aby wybrać wymiary absolutne. W systemie A ten kod należy do cyklu toczenia. Skutek takiego bloku zależy od sterowania, dlatego nie zapisuj go w bloku startowym." },
    { title: "Przyrost U liczony jak promień", x: "Nóż miał zbliżyć się do osi o 4 mm, a zapisano `U-4.`. Przyrost dotyczy średnicy, więc nóż przesunie się o 2 mm. Potrzebny jest zapis `U-8.`." },
    { title: "Powrót po powierzchni pręta", danger: true, x: "Nóż wychodzi na ⌀40, czyli dokładnie na średnicę pręta, i wraca ruchem szybkim. Pręt ma odchyłkę średnicy i bicie, więc ostrze może uderzyć w jego powierzchnię. W kursie wyjście kończy się 1 mm nad prętem, na ⌀42." },
    { title: "Program dla innego systemu kodów", danger: true, x: "Program z kodami G90 i G91 dla systemu B uruchomiono na tokarce z systemem A. Bloki z G90 zostaną odczytane jako cykle, a wymiary przyrostowe się nie włączą. Przed uruchomieniem sprawdź, dla którego systemu powstał program." },
  ],

  controllers: {
    rows: [
      ["Przyrost w osi X", "`U`, podawany jako średnica", "`G91` albo `X=IC(…)`"],
      ["Przyrost w osi Z", "`W`", "`G91` albo `Z=IC(…)`"],
      ["Znaczenie G90", "system A: cykl toczenia", "wymiary absolutne"],
    ],
    note: "W trybie ISO sterowanie SINUMERIK może przyjmować adresy U i W. W języku natywnym przyrosty zapisujesz kodem G91 albo słowem IC.",
  },

  quiz: [
    { kind: "choice", review: "T1.1", q: "Które słowo działa tylko w swoim bloku?", options: ["`G01`", "`G04`", "`F0.2`", "`G00`"], answer: 1, why: "Postój G04 dotyczy jednego bloku." },
    { kind: "choice", q: "Co oznacza `W-10.` na tokarce Fanuc w systemie A?", options: ["ruch o 10 mm w stronę uchwytu", "ruch do współrzędnej Z−10", "zmianę średnicy o 10 mm", "postój przez 10 s"], answer: 0, why: "W to przyrost w osi Z, liczony od bieżącego położenia." },
    { kind: "gap", q: "Nóż znajduje się na średnicy 36 mm i wykonuje blok `U-6.`. Podaj nową średnicę.", template: "X{0}", answers: [["30"]], why: "Średnica: 36 − 6 = 30." },
    { kind: "choice", q: "O ile milimetrów w stronę osi obrotu przesunie nóż słowo `U-6.`?", options: ["1,5 mm", "3 mm", "6 mm", "12 mm"], answer: 1, why: "Przyrost U dotyczy średnicy, a odległość od osi zmienia się o połowę." },
    { kind: "choice", q: "Jak zapiszesz przyrost w osi X w natywnym języku SINUMERIK?", options: ["`X=IC(-6)`", "`U-6`", "`G90 X-6`", "`W-6`"], answer: 0, why: "Zapis IC oznacza wymiar przyrostowy dla jednej współrzędnej." },
    { kind: "token", q: "Wskaż słowo z wymiarem **absolutnym**.", block: "G01 U-4. Z-30. F0.2", answer: 2, why: "Z-30. to położenie względem punktu W, a U-4. to przyrost." },
  ],

  summary: [
    "W systemie A adresy X i Z podają wymiary absolutne, a U i W przyrosty.",
    "Przyrost U dotyczy średnicy: U−8 przesuwa nóż o 4 mm w stronę osi.",
    "Kod G90 na tokarce Fanuc w systemie A uruchamia cykl toczenia.",
    "Kontur zapisujesz absolutnie. Przyrosty przydają się w odjazdach i podprogramach.",
  ],

  sources: [
    { id: "fanuc", where: "systemy kodów G A, B i C, programowanie absolutne i przyrostowe na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 75–78; parametry 3401#6/#7 GSB/GSC — rozdz. 7.2.16, s. 200" },
    { id: "sinumerik", where: "G90, G91, IC i AC na tokarce" },
  ],
};
