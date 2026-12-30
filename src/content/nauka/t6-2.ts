import type { LessonDoc } from "@/lib/lesson";

const head = `O2007 (OTWOR OSIOWY)
G18 G21 G40 G80 G99
G54
T0505 (WIERTLO FI8 HSS-E)
G97 S600 M03
M08
G00 X0. Z2.`;

const cyc = `G74 R0.5
G74 Z-15. Q3000 F0.08`;

const tail = `G00 Z5.
M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `${head}
(DOPISZ CYKL G74: WYCOFANIE 0.5, WIERCENIE DO Z-15)
(WEJSCIA PO 3 MM, POSUW 0.08)

${tail}`;

const solution = starter.replace("(DOPISZ CYKL G74: WYCOFANIE 0.5, WIERCENIE DO Z-15)\n(WEJSCIA PO 3 MM, POSUW 0.08)\n", `${cyc}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t6_2: LessonDoc = {
  id: "T6.2",
  seoOpis: "Cykl G74 na tokarce Fanuc: wiercenie w osi przedmiotu, stałe obroty G97, adres Q bez kropki i głębokość otworu ze stożkiem wiertła.",
  slug: "t6-2-g74-wiercenie-osiowe",
  title: "G74: wiercenie w osi",
  minutes: 12,
  goal: "Wywiercisz otwór w osi przedmiotu cyklem G74. Obliczysz obroty wiertła i głębokość otworu.",

  theory: [
    { t: "h", x: "Wiercenie na tokarce", id: "tokarka" },
    { t: "p", x: "Podczas wiercenia w osi obraca się przedmiot, a wiertło jest nieruchome obrotowo. Jest zamocowane w głowicy tak, aby jego oś pokrywała się z osią obrotu, czyli z X0. Ruch posuwowy odbywa się tylko w osi Z." },
    { t: "diagram", id: "t62-drill" },

    { t: "h", x: "Stałe obroty G97", id: "obroty" },
    { t: "p", x: "W osi średnica jest równa zeru. Przy G96 sterowanie zwiększyłoby obroty aż do ograniczenia G50 (lekcja T2.2). Dlatego przed wierceniem włączasz G97, a obroty obliczasz dla średnicy wiertła." },
    { t: "wzor", f: "n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D} \\\\ n = \\frac{1000 \\cdot 16}{\\pi \\cdot 8} \\approx 637\\ \\text{obr/min}", legend: "n — prędkość obrotowa [obr/min]; v_c — prędkość skrawania [m/min]; D — średnica wiertła [mm]", caption: "Obroty wiertła; Wiertło HSS-E ⌀8, vc = 16 m/min" },
    { t: "p", x: "Wałek jest ze stali 42CrMo4 ulepszonej. Dla stali o wytrzymałości do 1100 N/mm² karta wiertła HSS-E podaje 16 m/min. W programie przyjmujemy S600, czyli ok. 15 m/min." },

    { t: "h", x: "Cykl G74", id: "g74" },
    { t: "code", x: "G74 R0.5\nG74 Z-15. Q3000 F0.08" },
    { t: "table", head: ["Adres", "Blok", "Znaczenie"], rows: [
      ["**R**", "pierwszy", "wycofanie po każdym wejściu"],
      ["**Z**", "drugi", "położenie wierzchołka wiertła na dnie"],
      ["**Q**", "drugi", "głębokość jednego wejścia, bez kropki"],
      ["**F**", "drugi", "posuw na obrót"],
    ], caption: "Q podaje się w najmniejszych przyrostach. Przy systemie 0,001 mm wartość 3000 to 3 mm." },
    { t: "p", x: "Krótkie wycofanie ma ułatwić łamanie wióra, tak jak w cyklu G73 na frezarce. Wiertło nie wychodzi jednak z otworu, więc cykl nie usuwa z niego wiórów. Głęboki otwór wymaga pełnych wycofań." },
    { t: "p", x: "Po dodaniu adresów X i P ten sam cykl wykonuje rowki na czole. W tej lekcji służy tylko do wiercenia." },
    { t: "note", kind: "info", x: "Z podaje położenie wierzchołka wiertła. Dla kąta 118° stożek ma długość ok. 0,3 · D. Pełna średnica ⌀8 kończy się więc ok. 2,4 mm przed dnem, na Z−12,6." },
    { t: "note", kind: "info", x: "Wiertło może zboczyć na początku otworu. Sprawdź w karcie narzędzia, czy wolno wiercić bez nawiercenia. Czoło powinno być wcześniej splanowane, bez czopa w środku." },
  ],

  worked: {
    title: "Wywierć otwór ⌀8 w czole wałka",
    intro: "Po toczeniu z G96 trzeba wywiercić otwór w osi wałka. Zapisz obroty, dojazd i oba bloki cyklu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Otwór", "⌀8 mm, wierzchołek wiertła na Z−15, Z0 na czole"],
      ["Wiertło", "T0505, HSS-E, kąt wierzchołkowy 118°"],
      ["Materiał", "42CrMo4 ulepszona"],
      ["Wejście i posuw", "3 mm, 0,08 mm/obr"],
    ],
    fig: "t62-pecks",
    steps: [
      { x: "Włącz stałe obroty dla wiertła ⌀8. Kod G97 wyłącza stałą prędkość skrawania.", code: "G97 S600 M03", line: 5 },
      { x: "Dojedź do osi obrotu, 2 mm przed czoło.", code: "G00 X0. Z2.", line: 7 },
      { x: "Podaj wycofanie 0,5 mm po każdym wejściu.", code: "G74 R0.5", line: 8 },
      { x: "Podaj głębokość, wejście 3 mm i posuw.", code: "G74 Z-15. Q3000 F0.08", line: 9 },
    ],
    result: "Droga od Z2 do Z−15 ma 17 mm. Cykl wykonuje sześć wejść, a ostatnie ma 2 mm. Potem wiertło wraca do Z2 i odjeżdża od czoła.",
    story: { program: story, from: 4 },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz oba bloki G74. Sprawdzany jest tor wiertła i praca przy stałych obrotach.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\n${cyc}\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["G74"] },
        { t: "state", inLine: "G74", css: false, label: "Wiercenie G74 przy stałych obrotach (G97)" },
      ],
      hints: ["Pierwszy blok to `G74 R0.5`.", "Drugi blok to `G74 Z-15. Q3000 F0.08`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz obroty i liczbę wejść. Z0 leży na czole, a system wejściowy ma 0,001 mm.",
      questions: [
        { kind: "gap", q: "Po toczeniu nadal działa `G96 S200` z ograniczeniem `G50 S3000`. Z jaką prędkością obrotową będzie wiercony otwór w X0?", template: "{0} obr/min", answers: [["3000"]], why: "W osi obliczone obroty rosną do ograniczenia. Dla ⌀8 daje to \\(v_c = \\pi \\cdot 8 \\cdot 3000 / 1000 \\approx 75\\) m/min zamiast ok. 15 m/min." },
        { kind: "gap", q: "Wiertło ma ⌀10 mm, a prędkość skrawania wynosi 25 m/min. Oblicz obroty dla G97, w pełnych obr/min.", template: "S{0}", answers: [["796", "795", "800"]], why: "\\(n = \\frac{1000 \\cdot 25}{\\pi \\cdot 10} \\approx 796\\) obr/min." },
        { kind: "choice", q: "Dlaczego przed wierceniem w osi włączasz G97?", options: ["w osi G96 zwiększa obroty do ograniczenia", "w osi G96 zatrzymuje obroty wrzeciona", "cykl G74 zgłasza alarm przy kodzie G96", "kod G97 skraca drogę wiertła do dna"], answer: 0, why: "Obroty przy G96 zależą od średnicy, a w osi jest ona równa zeru." },
        { kind: "gap", q: "Wiertło startuje z Z2, a dno leży na Z−10. W cyklu zapisano `Q4000`. Ile wejść wykona cykl?", template: "{0}", answers: [["3"]], why: "Droga ma \\(2 + 10 = 12\\) mm, czyli trzy wejścia po 4 mm. Pierwsze z nich częściowo przebiega przed czołem." },
      ],
    },
  ],

  pitfalls: [
    { title: "Wiercenie przy kodzie G96", danger: true, x: "Po toczeniu nie zapisano G97. Wrzeciono przyspiesza do ograniczenia G50, a wiertło pracuje z kilkakrotnie za dużą prędkością. Krawędzie szybko się zużywają." },
    { title: "Wiertło poza osią obrotu", danger: true, x: "Korekcja X wiertła jest błędna, więc X0 w programie nie trafia w oś. Otwór jest za duży, a wiertło zgina się podczas obrotu przedmiotu i może pęknąć." },
    { title: "Kropka w adresie Q", x: "Zapisano `Q3.` zamiast `Q3000`. Zależnie od parametru pojawi się alarm albo wejście 0,003 mm." },
    { title: "Głębokość bez stożka wiertła", x: "Rysunek wymaga pełnej średnicy ⌀8 do 15 mm, a program ma `Z-15.`. Pełna średnica kończy się wtedy na ok. 12,6 mm. Do głębokości dodaj długość stożka." },
  ],

  controllers: {
    rows: [
      ["Wiercenie z łamaniem wióra", "`G74` na tokarce w systemie A", "`CYCLE83`"],
      ["Stałe obroty", "`G97 S…`", "`G97 S…`"],
      ["Głębokość wejścia", "Q bez kropki", "parametr cyklu w milimetrach"],
    ],
    note: "Na frezarce Fanuc kod G74 oznacza inny cykl: gwintowanie lewe.",
  },

  quiz: [
    { kind: "choice", review: "T6.1", q: "Co oznacza adres P w drugim bloku G75?", options: ["głębokość jednego wejścia na stronę", "średnicę dna całego rowka", "przesunięcie noża w osi Z", "posuw wcinania na obrót"], answer: 0, why: "Wartość podaje się bez kropki, w najmniejszych przyrostach." },
    { kind: "choice", q: "Na jakiej współrzędnej X znajduje się wiertło podczas wiercenia w osi?", options: ["X0", "X4", "X8", "X16"], answer: 0, why: "Oś wiertła pokrywa się z osią obrotu przedmiotu." },
    { kind: "choice", q: "Którego kodu użyjesz do obrotów przy wierceniu w osi?", options: ["`G96`", "`G97`", "`G50`", "`G99`"], answer: 1, why: "Obroty mają być stałe i obliczone dla średnicy wiertła." },
    { kind: "gap", q: "Wiertło ma ⌀10 mm i kąt 118°. Stożek ma długość 0,3 · D. Na jakiej współrzędnej Z zakończysz ruch, aby pełna średnica sięgała do Z−20?", template: "Z{0}", answers: [["-23"]], why: "Stożek ma \\(0,3 \\cdot 10 = 3\\) mm. Wierzchołek musi znaleźć się 3 mm dalej: 20 + 3 = 23." },
    { kind: "choice", q: "Co podaje adres Z w drugim bloku G74 przy wierceniu?", options: ["położenie wierzchołka wiertła na dnie", "koniec pełnej średnicy otworu", "głębokość jednego wejścia", "położenie punktu początkowego"], answer: 0, why: "Pełna średnica kończy się wcześniej, o długość stożka." },
    { kind: "token", q: "Wskaż słowo, które podaje **głębokość jednego wejścia**.", block: "G74 Z-15. Q3000 F0.08", answer: 2, why: "Q3000 oznacza 3 mm przy systemie 0,001 mm." },
  ],

  summary: [
    "Podczas wiercenia w osi obraca się przedmiot, a wiertło przesuwa się w osi Z na współrzędnej X0.",
    "Przed wierceniem włączasz G97 i obroty obliczone dla średnicy wiertła oraz materiału.",
    "Pierwszy blok G74 podaje wycofanie R. Drugi podaje dno Z, wejście Q i posuw F.",
    "Z oznacza położenie wierzchołka. Pełna średnica kończy się wcześniej, dla kąta 118° o ok. 0,3 · D.",
  ],

  sources: [
    { id: "fanuc", where: "cykl G74 na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 77; rozdz. 4, s. 90; parametr 5139: rozdz. 7.2.22, s. 238" },
    { id: "fanuc-0if-tokarka", where: "G74 bez adresów X i P: samo wiercenie w osi Z, Q bez kropki dziesiętnej", loc: "rozdz. 4.2.5, s. 78–79" },
    { id: "hoffmann-hsse-8", where: "wiertło HSS-E ⌀8 z kątem 118°: prędkość skrawania 16 m/min dla stali do 1100 N/mm²" },
    { id: "sinumerik", where: "cykle wiercenia na tokarce" },
  ],
};
