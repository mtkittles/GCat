import type { LessonDoc } from "@/lib/lesson";

const head = `O2009 (GWINT G32)
G18 G21 G40 G80 G99
G54
T0404 (NOZ DO GWINTOW 60ST)
G97 S1200 M03
M08
G00 X22. Z5.`;

/** sześć przejść z rozkładu Sandvik Coromant dla skoku 1,5 mm, przeliczonego na wysokość zwoju 0,92 mm (lib/przejscia-gwintu.ts) */
const passes = [19.55, 19.18, 18.84, 18.57, 18.35, 18.16];
const block = (x: number) => `G00 X${x}\nG32 Z-17. F1.5\nG00 X22.\nZ5.`;

const tail = `M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `${head}
${block(passes[0])}
${block(passes[1])}
(DOPISZ CZTERY PRZEJSCIA:)
(FI18.84, FI18.57, FI18.35 I FI18.16)

${tail}`;

const solution = starter.replace("(DOPISZ CZTERY PRZEJSCIA:)\n(FI18.84, FI18.57, FI18.35 I FI18.16)\n", `${passes.slice(2).map(block).join("\n")}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t7_2: LessonDoc = {
  id: "T7.2",
  seoOpis: "Kody G32 i G33 na tokarce: jedno przejście gwintu blok po bloku, skok w adresie F albo K, głębokości przejść i gwint wielokrotny.",
  slug: "t7-2-g32-g33",
  title: "G32, G33: jedno przejście gwintu",
  minutes: 12,
  goal: "Zapiszesz przejścia gwintu bez cyklu. Sprawdzisz, co cykl G76 oblicza za programistę.",

  theory: [
    { t: "h", x: "Gwint blok po bloku", id: "g32" },
    { t: "p", x: "Kod [[G32]] wykonuje jedno przejście gwintu. Nóż przesuwa się po prostej, a na jeden obrót wrzeciona pokonuje skok podany w adresie F. Wejście na głębokość, wycofanie i powrót zapisujesz osobno." },
    { t: "diagram", id: "t72-g32" },
    { t: "code", x: "G00 X19.55       (WEJSCIE NA GLEBOKOSC)\nG32 Z-17. F1.5   (PRZEJSCIE GWINTU)\nG00 X22.         (WYCOFANIE Z BRUZDY)\nZ5.              (POWROT DO POCZATKU)" },
    { t: "note", kind: "warn", x: "Przy dosuwie prostopadłym każde przejście zaczyna się na tej samej współrzędnej Z i przy tych samych obrotach. Sterowanie czeka na znacznik położenia wrzeciona. Zmiana Z przesuwa bruzdę." },

    { t: "h", x: "Głębokości przejść", id: "glebokosci" },
    { t: "p", x: "Przy dosuwie prostopadłym skrawają obie krawędzie noża. Bruzda poszerza się z głębokością, dlatego kolejne wejścia muszą być płytsze. W przykładzie użyto rozkładu producenta płytek dla skoku 1,5 mm i sześciu przejść." },
    { t: "table", head: ["Przejście", "Średnica", "Wejście na stronę"], rows: [
      ["1", "⌀19,55", "0,225 mm"],
      ["2", "⌀19,18", "0,185 mm"],
      ["3", "⌀18,84", "0,17 mm"],
      ["4", "⌀18,57", "0,135 mm"],
      ["5", "⌀18,35", "0,11 mm"],
      ["6", "⌀18,16", "0,095 mm"],
    ], caption: "M20 × 1,5, wysokość zwoju 0,92 mm. Dla innej płytki i materiału skorzystaj z tabeli producenta." },

    { t: "h", x: "G32 czy cykl G76", id: "kiedy" },
    { t: "p", x: "Do typowego gwintu wygodniejszy jest cykl. Sam oblicza głębokości, dosuwa nóż wzdłuż boku zarysu i dodaje przejście wykańczające. Kod G32 przydaje się przy nietypowym zarysie albo wtedy, gdy każde przejście ma być zapisane jawnie." },
    { t: "p", x: "W gwincie wielokrotnym adres F podaje skok Ph, a nie podziałkę P. Kolejny zwój zaczyna się pod innym kątem wrzeciona. Fanuc 0i-F podaje ten kąt w adresie Q bloku G32." },

    { t: "h", x: "G32 a G33", id: "g33" },
    { t: "p", x: "Na tokarce Fanuc w [[systemie A]] przejście gwintu zapisuje kod G32, a w systemach B i C kod G33. Skok podaje adres F." },
    { t: "p", x: "Na sterowaniu SINUMERIK jest to kod G33, ale skok podaje inny adres. Dla gwintu wzdłuż osi Z jest to K, na przykład `G33 Z-17 K1.5`. Adresu F nie przenosi się do tego bloku." },
  ],

  worked: {
    title: "Zapisz sześć przejść gwintu M20 × 1,5",
    intro: "Wykonaj gwint z lekcji T7.1 bez cyklu. Użyj głębokości z tabeli i dosuwu prostopadłego. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Gwint", "M20 × 1,5, jednokrotny, rdzeń ⌀18,16"],
      ["Punkt początkowy", "X22 Z5, koniec przejścia na Z−17"],
      ["Wrzeciono", "G97 S1200"],
    ],
    fig: "t72-depths",
    steps: [
      { x: "Wykonaj pierwsze przejście, 0,225 mm na stronę. Po nim wycofaj nóż w osi X i wróć na Z5.", code: "X19.55", line: 8, lineTo: 11 },
      { x: "Powtórz te same bloki dla dwóch następnych średnic.", code: "X19.18 → X18.84", line: 12, lineTo: 19 },
      { x: "Zmniejsz wejścia do 0,135 mm i 0,11 mm.", code: "X18.57 → X18.35", line: 20, lineTo: 27 },
      { x: "Zakończ przejściem na średnicy rdzenia.", code: "X18.16", line: 28, lineTo: 31 },
    ],
    result: "Program ma 24 bloki, a między przejściami zmienia się tylko X. Cykl G76 zapisuje cały gwint w dwóch blokach, dlatego zostaje w programie wałka.",
    story: { program: story, from: 7 },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dwa pierwsze przejścia są zapisane. Dopisz cztery następne w tym samym układzie bloków.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\n${passes.map(block).join("\n")}\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["G32"] },
      ],
      hints: ["Jedno przejście to `G00 X…`, `G32 Z-17. F1.5`, `G00 X22.` i `Z5.`.", "Średnice to kolejno 18.84, 18.57, 18.35 i 18.16."],
      solution,
    },
    {
      kind: "drill",
      intro: "Sprawdź położenie bruzdy, kolejność bloków i zapis skoku.",
      questions: [
        { kind: "gap", q: "Gwint ma skok 1,5 mm. Trzecie przejście zaczęto z Z3 zamiast z Z5, a reszta jest bez zmian. O ile milimetrów w osi Z przesunie się bruzda względem zwoju?", template: "{0} mm", answers: [["0,5", "0.5"]], why: "Początek jest przesunięty o 2 mm. Po odjęciu jednego skoku zostaje 2 − 1,5 = 0,5 mm. Na gwincie powstanie druga bruzda." },
        { kind: "order", q: "Ułóż bloki jednego przejścia gwintu.", items: ["Z5.", "G32 Z-17. F1.5", "G00 X22.", "G00 X19.55"], answer: [3, 1, 2, 0], why: "Kolejno: wejście na głębokość, przejście, wycofanie w osi X i powrót w osi Z." },
        { kind: "choice", q: "Który blok w języku natywnym SINUMERIK odpowiada `G32 Z-17. F1.5`?", options: ["`G33 Z-17 K1.5`", "`G33 Z-17 F1.5`", "`G76 Z-17 K1.5`", "`G92 Z-17 F1.5`"], answer: 0, why: "Skok gwintu wzdłuż osi Z podaje tam adres K." },
        { kind: "gap", q: "Gwint dwukrotny ma podziałkę P = 1,5 mm. Jaką wartość wpiszesz w adresie F bloku G32?", template: "F{0}", answers: [["3", "3.", "3.0", "3,0"]], why: "Skok to krotność razy podziałka: \\(2 \\cdot 1,5 = 3\\) mm." },
      ],
    },
  ],

  pitfalls: [
    { title: "Inna współrzędna Z na początku przejścia", x: "Pierwsze przejście zaczyna się na Z5, a drugie na Z3. Bruzda przesuwa się o część skoku, więc na czopie powstają dwa ślady. Gwint nie pasuje do nakrętki." },
    { title: "Powrót bez wycofania w osi X", danger: true, x: "Po bloku G32 zapisano od razu `Z5.`. Nóż jest jeszcze w bruździe i podczas powrotu niszczy zwoje. Najpierw wycofaj go w osi X." },
    { title: "Równe wejścia w kolejnych przejściach", danger: true, x: "Każde przejście ma wejście 0,3 mm. Bruzda się poszerza, dlatego trzeci wiór ma pięć razy większy przekrój niż pierwszy. Grozi to wykruszeniem ostrza." },
  ],

  controllers: {
    rows: [
      ["Przejście gwintu", "`G32` w systemie A, `G33` w B i C", "`G33`"],
      ["Skok wzdłuż osi Z", "adres `F`", "adres `K`"],
      ["Cykl gwintu", "`G76`, `G92`", "`CYCLE97` albo `CYCLE99`"],
    ],
    note: "Ten sam kod G33 ma na obu sterowaniach inny adres skoku. Przy przenoszeniu programu zmień F na K.",
  },

  quiz: [
    { kind: "choice", review: "T7.1", q: "Co oznacza adres P w drugim bloku G76?", options: ["wysokość zwoju na stronę", "skok gwintu na obrót", "liczbę przejść zgrubnych", "kąt zarysu gwintu"], answer: 0, why: "Zapis P920 oznacza 0,92 mm przy systemie 0,001 mm." },
    { kind: "choice", q: "Co robi blok `G32 Z-17. F1.5`?", options: ["wykonuje jedno przejście gwintu", "wykonuje wszystkie przejścia gwintu", "wycofuje nóż z bruzdy gwintu", "ustawia obroty dla gwintu"], answer: 0, why: "Każde następne przejście wymaga osobnego bloku G32." },
    { kind: "choice", q: "Po bloku G32 nóż znajduje się w bruździe. Jaki ruch wykonasz najpierw?", options: ["wycofanie w osi X kodem G00", "powrót w osi Z kodem G00", "powrót w osi Z kodem G32", "zmianę noża słowem T"], answer: 0, why: "Dopiero po wycofaniu z bruzdy można wrócić na początek przejścia." },
    { kind: "choice", q: "Dlaczego przy dosuwie prostopadłym każde przejście zaczyna się na tej samej współrzędnej Z?", options: ["aby nóż trafił w tę samą bruzdę", "aby skrócić drogę noża w powrocie", "aby wrzeciono zmieniło obroty", "aby włączyć korekcję promienia"], answer: 0, why: "Ruch zaczyna się zawsze przy tym samym położeniu kątowym wrzeciona." },
    { kind: "token", q: "Wskaż słowo, które na sterowaniu SINUMERIK podaje **skok gwintu**.", block: "G33 Z-17 K1.5", answer: 2, why: "Dla gwintu wzdłuż osi Z jest to adres K." },
  ],

  summary: [
    "Kod G32 w systemie A wykonuje jedno przejście gwintu, a skok podaje adres F. W systemach B i C jest to G33.",
    "Na sterowaniu SINUMERIK kod G33 podaje skok wzdłuż osi Z w adresie K.",
    "Przejście to wejście w osi X, ruch G32, wycofanie w osi X i powrót na tę samą współrzędną Z.",
    "Kolejne wejścia są coraz płytsze. Typowy gwint wygodniej zapisać cyklem G76.",
  ],

  sources: [
    { id: "fanuc", where: "G32 na tokarce, systemy kodów", loc: "rozdz. 3.2, tab. 3.2, s. 75; rozdz. 4, s. 84; parametry 3401#6/#7: rozdz. 7.2.16, s. 200" },
    { id: "fanuc-0if-tokarka", where: "G32: znacznik wrzeciona i stałe obroty, gwint wielokrotny z adresem Q", loc: "rozdz. 3.2, s. 24–27; rozdz. 3.6, s. 32–33" },
    { id: "sinumerik", where: "G33, skok w adresie K" },
    { id: "sandvik-wzory-gwinty", where: "rozkład głębokości przejść, przykład dla skoku 1,5 mm i sześciu przejść" },
    { id: "sandvik-dosuw-gwint", where: "dosuw prostopadły i wzdłuż boku zarysu" },
  ],
};
