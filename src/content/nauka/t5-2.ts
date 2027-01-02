import type { LessonDoc } from "@/lib/lesson";

const head = `O2005 (KOLNIERZ)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.8)
G50 S2500
G96 S200 M03
M08
G00 X64. Z2.`;

const profile = `N10 G00 Z-15.
G01 X30. F0.1
Z-1.
N20 X28. Z0.`;

const tail = `G28 U0.
G28 W0.
T0202 (NOZ WYKANCZAJACY VBMT R0.4)
G96 S250 M03
G41 G00 X64. Z2.
G70 P10 Q20
G40 G00 X66. Z5.
M09
M05
G28 U0.
G28 W0.
M30`;

const program = `${head}\nG72 W2. R0.5\nG72 P10 Q20 U0.4 W0.1 F0.25\n${profile}\n${tail}`;

const starter = `${head}
(DOPISZ DWA BLOKI G72: GLEBOKOSC 2 W Z, WYCOFANIE 0.5)
(KONTUR N10-N20, NADDATEK 0.4 NA SREDNICY I 0.1 W Z, F0.25)

${profile}
${tail}`;

export const t5_2: LessonDoc = {
  id: "T5.2",
  seoOpis: "Cykl G72 na tokarce Fanuc: obróbka zgrubna przejściami poprzecznymi, zapis dwublokowy, kontur od uchwytu do czoła i wybór między G71 a G72.",
  slug: "t5-2-g72-planowanie",
  title: "G72: przejścia poprzeczne",
  minutes: 14,
  goal: "Rozpoznasz przedmiot, dla którego przejścia poprzeczne są lepsze niż wzdłużne. Zaprogramujesz go cyklem G72.",

  theory: [
    { t: "h", x: "Przejścia poprzeczne", id: "g72" },
    { t: "p", x: "Cykl [[G72]] usuwa naddatek warstwami równoległymi do czoła. W każdej warstwie nóż przesuwa się w osi X od zewnątrz w stronę osi obrotu. Potem cykl przechodzi do następnej warstwy w osi Z." },
    { t: "diagram", id: "t52-g72" },
    { t: "code", x: "G72 W2. R0.5\nG72 P10 Q20 U0.4 W0.1 F0.25", caption: "W pierwszym bloku W to głębokość warstwy w osi Z. W drugim bloku U i W to naddatki, a F to posuw." },

    { t: "h", x: "G71 czy G72", id: "wybor" },
    { t: "table", head: ["Kryterium", "G71, wzdłużnie", "G72, poprzecznie"], rows: [
      ["naddatek", "długi w osi Z, mały na promieniu", "krótki w osi Z, duży na promieniu"],
      ["przykład", "wałek stopniowany", "kołnierz, tarcza"],
      ["pierwszy blok konturu typu I", "ruch tylko w osi X", "ruch tylko w osi Z"],
      ["głębokość warstwy", "U w pierwszym bloku", "W w pierwszym bloku"],
    ] },
    { t: "p", x: "Porównaj tarczę ⌀120 z piastą ⌀40 o długości 20 mm. Cykl G71 z warstwą 2 mm wykona ok. 20 przejść o długości ok. 20 mm. Cykl G72 wykona ok. 10 przejść po ok. 40 mm." },
    { t: "p", x: "Kołnierz z tej lekcji jest przypadkiem pośrednim. Naddatek ma 15 mm na stronę i 15 mm długości, więc oba cykle wykonają podobną liczbę przejść." },
    { t: "demo", mode: "lathe", title: "Kołnierz cyklami G72 i G70", src: program, caption: "Najpierw przejścia poprzeczne, potem przejście po konturze z naddatkiem i wykończenie cyklem G70." },

    { t: "h", x: "Kontur dla cyklu G72", id: "kontur" },
    { t: "ul", items: [
      "Pierwszy blok N10 zawiera ruch tylko w osi Z, od punktu początkowego na głębokość konturu.",
      "Kontur biegnie od uchwytu w stronę czoła. Współrzędna Z nie może wracać w stronę uchwytu.",
      "Punkt początkowy leży nad prętem i przed czołem, tak jak w cyklu G71.",
    ] },
    { t: "p", x: "Na rysunku wybierz przykład i przechodź blok po bloku. Każdy punkt z rysunku przedmiotu to jeden blok konturu." },
    { t: "diagram", id: "g72-kontur" },
    { t: "note", kind: "info", x: "Kontur wykańczasz tu w stronę czoła, więc nóż znajduje się po lewej stronie kierunku ruchu. Dlatego przed G70 włączasz korekcję kodem G41, a nie G42 (lekcja T4.1)." },
  ],

  worked: {
    title: "Wykonaj kołnierz z pręta ⌀60",
    intro: "Przedmiot ma piastę i kołnierz. Zapisz kontur dla cyklu G72, a potem oba bloki cyklu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "pręt ⌀60 mm, stal 42CrMo4 ulepszona, Z0 na czole pręta"],
      ["Piasta", "⌀30 na długości 15 mm, faza 1 × 45°"],
      ["Punkt początkowy", "X64 Z2, 2 mm nad prętem"],
      ["Warstwa i naddatki", "2 mm w osi Z, 0,4 mm w średnicy, 0,1 mm w osi Z"],
    ],
    fig: "t52-layers",
    steps: [
      { x: "Zacznij kontur ruchem tylko w osi Z, na głębokość czoła kołnierza.", code: "N10 G00 Z-15." },
      { x: "Zapisz czoło kołnierza do ⌀30, a potem piastę w stronę czoła przedmiotu.", code: "G01 X30. F0.1 → Z-1." },
      { x: "Zakończ kontur fazą 1 × 45°.", code: "N20 X28. Z0." },
      { x: "Nad konturem wpisz oba bloki cyklu: warstwę 2 mm oraz naddatki.", code: "G72 W2. R0.5 → G72 P10 Q20 U0.4 W0.1 F0.25" },
    ],
    result: "Kontur dla G72 zaczyna się przy uchwycie i kończy na czole. Kontur dla G71 ma kierunek przeciwny. Naddatek usuwa potem nóż wykańczający w cyklu G70.",
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Kontur kołnierza i wykończenie są gotowe. Dopisz oba bloki G72. Sprawdzany jest tor całego programu.",
      starter,
      checks: [
        { t: "cut", reference: program, tolerance: 0.05 },
        { t: "require", codes: ["G72"] },
      ],
      hints: ["Pierwszy blok to `G72 W2. R0.5`.", "Drugi blok to `G72 P10 Q20 U0.4 W0.1 F0.25`."],
      solution: program,
    },
    {
      kind: "drill",
      intro: "Wybierz cykl i oblicz położenie warstwy.",
      questions: [
        { kind: "choice", q: "Tarcza ⌀120 ma piastę ⌀40 o długości 20 mm. Który cykl zgrubny wykona dłuższe i mniej liczne przejścia?", options: ["`G72`", "`G71`", "`G70`", "`G76`"], answer: 0, why: "Naddatek ma 40 mm na stronę i 20 mm długości. Przejścia poprzeczne są więc dłuższe, a warstw jest mniej." },
        { kind: "choice", q: "Kontur ma być typu I. Jaki ruch zapiszesz w pierwszym bloku konturu dla cyklu G72?", options: ["tylko w osi Z", "tylko w osi X", "w obu osiach", "po łuku G02"], answer: 0, why: "W cyklu G71 jest odwrotnie: pierwszy blok ma ruch tylko w osi X." },
        { kind: "gap", q: "Cykl startuje z Z2, a czoło pręta leży na Z0. W pierwszym bloku zapisano `G72 W5. R0.5`. Na jakiej współrzędnej Z przebiegnie pierwsze przejście?", template: "Z{0}", answers: [["-3"]], why: "Cykl odlicza warstwy od punktu początkowego: \\(2 - 5 = -3\\). Pierwsza warstwa usuwa więc 3 mm materiału, a następne po 5 mm." },
      ],
    },
  ],

  pitfalls: [
    { title: "Kontur z cyklu G71 użyty w G72", x: "Kontur zaczyna się ruchem w osi X i biegnie w stronę uchwytu. Cykl G72 typu I wymaga pierwszego ruchu w osi Z. Sterowanie zgłosi alarm." },
    { title: "Pomylone znaczenia adresu W", x: "W pierwszym bloku zapisano `G72 W0.1 R0.5`. Adres W oznacza tam głębokość warstwy, więc cykl wykonuje przejścia co 0,1 mm." },
    { title: "Punkt początkowy tuż nad prętem", danger: true, x: "Cykl startuje z X61 przy pręcie ⌀60. Ruch szybki w osi Z przebiega 0,5 mm od powierzchni pręta. Przy biciu albo większej średnicy pręta nóż dotknie materiału." },
    { title: "Korekcja G42 przepisana z wałka", danger: true, x: "Kontur G72 biegnie w stronę czoła. Przy kodzie G42 sterowanie przesuwa naroże na stronę materiału i nóż wchodzi za głęboko. Dla tego kierunku właściwy jest kod G41." },
  ],

  controllers: {
    rows: [
      ["Obróbka zgrubna poprzeczna", "`G72`, dwa bloki", "`CYCLE95` albo `CYCLE952`, wariant poprzeczny"],
      ["Głębokość warstwy", "W w pierwszym bloku", "parametr cyklu"],
    ],
    note: "Na sterowaniu SINUMERIK kierunek przejść wybiera parametr tego samego cyklu, a nie osobny kod.",
  },

  quiz: [
    { kind: "choice", review: "T5.1", q: "Co oznacza adres U w drugim bloku G71?", options: ["naddatek w osi X, w średnicy", "głębokość skrawania na stronę", "przyrost współrzędnej X", "wycofanie po przejściu"], answer: 0, why: "Głębokość podaje adres U w pierwszym bloku." },
    { kind: "choice", q: "W którą stronę nóż przesuwa się podczas przejścia zgrubnego cyklu G72?", options: ["w osi X, w stronę osi obrotu", "w osi Z, w stronę uchwytu", "w osi Z, w stronę czoła", "w obu osiach jednocześnie"], answer: 0, why: "Warstwy są równoległe do czoła przedmiotu." },
    { kind: "choice", q: "Co oznacza adres W w **pierwszym** bloku G72?", options: ["naddatek w osi Z", "głębokość warstwy w osi Z", "przyrost współrzędnej Z", "długość całego konturu"], answer: 1, why: "Naddatek w osi Z podaje adres W w drugim bloku." },
    { kind: "choice", q: "Dla którego przedmiotu cykl G72 jest lepszym wyborem niż G71?", options: ["krótki kołnierz o dużej średnicy", "długi wałek o małym naddatku", "cienki pręt podparty kłem", "wałek z samym gwintem"], answer: 0, why: "Naddatek jest krótki w osi Z i duży na promieniu." },
    { kind: "choice", q: "Którym cyklem wykończysz kontur obrobiony zgrubnie cyklem G72?", options: ["`G70`", "`G73`", "`G74`", "`G75`"], answer: 0, why: "Cykl G70 wykonuje bloki P–Q bez względu na to, który cykl wykonał obróbkę zgrubną." },
  ],

  summary: [
    "Cykl G72 usuwa naddatek przejściami poprzecznymi, warstwami w osi Z. Pasuje do kołnierzy i tarcz.",
    "Pierwszy blok podaje głębokość W i wycofanie R. Drugi podaje kontur P–Q, naddatki U i W oraz posuw F.",
    "Kontur typu I zaczyna się ruchem tylko w osi Z i biegnie w stronę czoła.",
    "Kontur wykańcza cykl G70. Przy ruchu w stronę czoła korekcję włącza kod G41.",
  ],

  sources: [
    { id: "fanuc", where: "cykl wielokrotny G72", loc: "rozdz. 3.2, tab. 3.2, s. 77; rozdz. 4, s. 90; parametry 5132–5134: rozdz. 7.2.22, s. 238" },
    { id: "fanuc-0itd-tokarka", where: "zapis G72, przejścia równoległe do osi X, pierwszy blok konturu", loc: "rozdz. 4.2.2, s. 75–76" },
    { id: "fanuc-0if-tokarka", where: "cykl G72, strona korekcji G41 i G42", loc: "rozdz. 4.2.2; rozdz. 5.2.4, s. 157" },
    { id: "sandvik", where: "planowanie i toczenie poprzeczne" },
  ],
};
