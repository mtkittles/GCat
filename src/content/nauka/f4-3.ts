import type { LessonDoc } from "@/lib/lesson";

const body = `G01 Y40.
G02 X10. Y50. R10.
G01 X70.
G02 X80. Y40. R10.
G01 Y10.
G02 X70. Y0. R10.
G01 X10.
G02 X0. Y10. R10.`;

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
(DOPISZ NAJAZD: G41 D1 G01 X-10. Y0. F400 I LUK G03 DO X0 Y10 R10)
${body}
(DOPISZ ODJAZD: LUK G03 DO X-10 Y20 R10 I G40 G01 X-20. Y10.)
G00 Z5.
M09
M05
M30`;

const lead = { in: "G41 D1 G01 X-10. Y0. F400\nG03 X0. Y10. R10.", out: "G03 X-10. Y20. R10.\nG40 G01 X-20. Y10." };

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = starter
  .replace("(DOPISZ NAJAZD: G41 D1 G01 X-10. Y0. F400 I LUK G03 DO X0 Y10 R10)", lead.in)
  .replace("(DOPISZ ODJAZD: LUK G03 DO X-10 Y20 R10 I G40 G01 X-20. Y10.)", lead.out);

export const f4_3: LessonDoc = {
  id: "F4.3",
  seoOpis: "Styczny najazd na kontur i odjazd po łuku z korekcją promienia G41: kolejność bloków, promień łuku i wybór punktu wejścia na kontur.",
  slug: "f4-3-najazd-odjazd",
  title: "Najazd i odjazd od konturu",
  minutes: 12,
  goal: "Zaprogramujesz styczny najazd na kontur i odjazd z korekcją promienia, aby ograniczyć ślad w miejscu wejścia.",

  theory: [
    { t: "h", x: "Ślad w miejscu wejścia", id: "slad" },
    { t: "p", x: "Podczas najazdu prostopadłego frez dochodzi do ściany i zmienia kierunek o 90°. W tym miejscu zwalnia, a siły skrawania gwałtownie się zmieniają. Narzędzie ugina się inaczej niż na reszcie konturu, dlatego na ścianie zostaje widoczny ślad." },
    { t: "diagram", id: "comp-entry" },

    { t: "h", x: "Najazd po łuku stycznym", id: "luk" },
    { t: "p", x: "Ślad ograniczysz, gdy frez wejdzie na kontur po łuku stycznym. Kierunek ruchu na końcu łuku jest wtedy zgodny z kierunkiem konturu, więc frez nie musi gwałtownie skręcać. Odjazd wykonujesz w ten sam sposób." },
    { t: "ul", items: [
      "Korekcję włączasz na odcinku prostym **przed** łukiem, poza materiałem.",
      "Promień łuku jest większy niż promień freza. W przykładzie łuk ma promień 10 mm, a frez 5 mm.",
      "Kierunek łuku wynika z kierunku konturu. Przy kodzie G41 i obiegu zgodnym z ruchem wskazówek zegara łuk najazdu ma kierunek przeciwny, czyli `G03`.",
    ] },

    { t: "h", x: "Wybór punktu wejścia", id: "punkt" },
    { t: "p", x: "Na konturze zamkniętym punkt wejścia jest zwykle także punktem wyjścia. Wybierz go tam, gdzie łuk najazdu ma dość miejsca, a ewentualny ślad nie przecina ważnej powierzchni. Dobrym miejscem jest odcinek prosty z dala od naroży wewnętrznych. Na początku łuku frez sięga w stronę naroża na odległość równą promieniowi łuku. Odstęp od sąsiedniej ściany ma więc być większy niż promień łuku i naddatek na tej ścianie razem." },
    { t: "diagram", id: "f43-naroze" },
    { t: "p", x: "W programie płytki punktem wejścia jest X0 Y10. Kończy się tam łuk naroża, a zaczyna prosty odcinek lewej krawędzi." },
  ],

  worked: {
    title: "Najazd na kontur płytki i odjazd",
    intro: "Kontur płytki zaczyna się i kończy w położeniu X0 Y10, a obieg jest zgodny z ruchem wskazówek zegara. Frez znajduje się na głębokości Z−5 w położeniu X−20 Y10. Rysunek pokazuje lewy przedni narożnik płytki i tory zapisane w programie.",
    data: [
      ["Narzędzie", "frez ⌀10 mm, w rejestrze D1 promień 5,0 mm"],
      ["Łuki najazdu i odjazdu", "promień 10 mm, wspólny środek X−10 Y10"],
      ["Korekcja", "G41, frez po lewej stronie konturu"],
    ],
    fig: "f43-najazd",
    steps: [
      { x: "Włącz korekcję na odcinku prostym, który prowadzi do początku łuku.", code: "G41 D1 G01 X-10. Y0. F400", line: 12 },
      { x: "Wejdź na kontur łukiem stycznym do lewej krawędzi. Kierunek łuku jest przeciwny do ruchu wskazówek zegara.", code: "G03 X0. Y10. R10.", line: 13 },
      { x: "Po obejściu konturu odsuń frez łukiem o tym samym promieniu.", code: "G03 X-10. Y20. R10.", line: 22 },
      { x: "Wyłącz korekcję na odcinku prostym, poza materiałem.", code: "G40 G01 X-20. Y10.", line: 23 },
    ],
    result: "Frez wchodzi na kontur i schodzi z niego stycznie w tym samym punkcie X0 Y10. Obróbka konturu płytki jest gotowa. Następne operacje to nawiercanie, wiercenie i gwintowanie.",
    story: { program: story, from: 11, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Kontur jest już zapisany. W miejscach komentarzy dopisz najazd i odjazd po łukach.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\n${lead.in}\n${body}\n${lead.out}\nG00 Z5.`, tolerance: 0.05 },
        { t: "require", codes: ["G41", "G40", "G03"] },
      ],
      hints: ["Najazd to dwa bloki: `G41 D1 G01 X-10. Y0. F400` i `G03 X0. Y10. R10.`.", "Odjazd to także dwa bloki: `G03 X-10. Y20. R10.` i `G40 G01 X-20. Y10.`."],
      solution: story, // ten sam program co w przykładzie przewijanym
    },
    {
      kind: "drill",
      intro: "Sprawdź warunki poprawnego najazdu.",
      questions: [
        { kind: "choice", q: "Kontur jest obrabiany frezem ⌀16 mm z korekcją promienia. Który promień łuku najazdu jest za mały?", options: ["6 mm", "10 mm", "12 mm", "20 mm"], answer: 0, why: "Promień łuku musi być większy niż promień freza, który wynosi 8 mm." },
        { kind: "gap", q: "Łuk najazdu ma promień 8 mm, a na sąsiedniej ścianie jest 0,5 mm naddatku. Przy jakiej odległości punktu wejścia od gotowej ściany frez tylko dotknie naddatku? W programie dodasz do niej zapas.", template: "{0} mm", answers: [["8.5", "8,5"]], why: "Na początku łuku frez sięga w stronę naroża na 8 mm. Do tego dodajesz naddatek: 8 + 0,5 = 8,5 mm." },
        { kind: "choice", q: "Z programu usunięto łuki. Frez dojeżdża do ściany prostopadle blokiem `G41 D1 G01 X0. Y10.`. Co może być widoczne na lewej ścianie w okolicy Y10?", options: ["ślad w miejscu zmiany kierunku", "równomierne podcięcie całej ściany", "zaokrąglenie o promieniu freza", "naddatek o grubości promienia freza"], answer: 0, why: "Frez zwalnia przy ścianie i zmienia kierunek o 90°. Siły i ugięcie narzędzia są tam inne niż na reszcie konturu." },
        { kind: "choice", q: "W którym miejscu konturu najlepiej zaplanować wejście freza?", options: ["na odcinku prostym", "w narożu wewnętrznym", "na krótkim łuku wewnętrznym", "tuż przed narożem wewnętrznym"], answer: 0, why: "Na odcinku prostym jest miejsce na łuk styczny, a frez nie zbliża się do sąsiedniej ściany." },
      ],
    },
  ],

  pitfalls: [
    { title: "Korekcja włączana w bloku z łukiem", x: "Kod `G41` zapisano w bloku `G03`. Sterowanie Fanuc zgłasza alarm. Najpierw potrzebny jest odcinek prosty z kodem G41, a dopiero potem łuk." },
    { title: "Łuk najazdu mniejszy od promienia freza", x: "Przy kodzie G41 środek freza porusza się po wewnętrznej stronie łuku najazdu. Gdy łuk ma promień 4 mm, a frez 5 mm, taki tor nie istnieje i sterowanie zgłasza alarm." },
    { title: "Wejście w narożu wewnętrznym", danger: true, x: "Podczas najazdu frez może wciąć się w sąsiednią ścianę. Wybierz punkt wejścia na odcinku prostym. Jego odległość od sąsiedniej ściany ma być większa niż promień łuku i naddatek razem." },
  ],

  controllers: {
    rows: [
      ["Najazd styczny", "programowany ręcznie: odcinek i łuk", "ręcznie albo `G247` i `G347` z `DISR=`"],
      ["Odjazd styczny", "programowany ręcznie: łuk i odcinek", "ręcznie albo `G248` i `G348` z `DISR=`"],
    ],
    note: "SINUMERIK ma gotowe funkcje najazdu i odjazdu: G247 i G248 po ćwierci okręgu, G347 i G348 po półokręgu. Na sterowaniu Fanuc programujesz te ruchy tak jak w tej lekcji.",
  },

  quiz: [
    { kind: "choice", review: "F4.2", q: "Płytka jest obiegana zgodnie z ruchem wskazówek zegara, a frez ma być po lewej stronie konturu. Który kod zapiszesz?", options: ["G41", "G42", "G40", "G43"], answer: 0, why: "Kod G41 ustawia frez po lewej stronie konturu, patrząc w kierunku ruchu." },
    { kind: "choice", q: "Dlaczego najazd prostopadły zostawia ślad na ścianie?", options: ["frez zwalnia i zmienia kierunek, więc zmienia się jego ugięcie", "kod G01 ma mniejszą dokładność niż łuk G03", "ciecz nie dopływa do ostrza podczas ruchu po prostej", "korekcja promienia wyłącza się przy zmianie kierunku"], answer: 0, why: "Siły skrawania w tym miejscu są inne niż na reszcie konturu." },
    { kind: "choice", q: "W którym ruchu włączasz korekcję promienia podczas najazdu po łuku?", options: ["na odcinku prostym przed łukiem", "na łuku najazdu", "na pierwszym odcinku konturu", "podczas zejścia w osi Z"], answer: 0, why: "Korekcję włącza ruch po prostej. Łuk wykonuje się już z aktywną korekcją." },
    { kind: "choice", q: "Frez ma średnicę 10 mm. Który promień łuku najazdu jest poprawny?", options: ["3 mm", "4 mm", "5 mm", "8 mm"], answer: 3, why: "Promień łuku musi być większy niż promień freza, który wynosi 5 mm." },
    { kind: "order", q: "Ułóż najazd na kontur, obróbkę i odjazd.", items: ["G40 G01 X-20. Y10.", "G41 D1 G01 X-10. Y0. F400", "(KONTUR)", "G03 X0. Y10. R10.", "G03 X-10. Y20. R10."], answer: [1, 3, 2, 4, 0], why: "Najpierw odcinek z włączeniem korekcji i łuk najazdu. Po konturze łuk odjazdu i odcinek z wyłączeniem korekcji." },
  ],

  summary: [
    "Najazd prostopadły zostawia ślad, bo frez zwalnia i zmienia kierunek przy ścianie. Łuk styczny go ogranicza.",
    "Korekcję włączasz na odcinku prostym przed łukiem najazdu, a wyłączasz na odcinku po łuku odjazdu.",
    "Promień łuku najazdu jest większy niż promień freza.",
    "Punkt wejścia wybierasz na odcinku prostym, z dala od naroży wewnętrznych.",
  ],

  sources: [
    { id: "fanuc", where: "włączanie i wyłączanie korekcji promienia, przykłady najazdu", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 84; parametry 5003#0/#1 SUP/SUV — rozdz. 7.2.21, s. 233" },
    { id: "sinumerik", where: "miękki najazd i odjazd G247/G347, G248/G348" },
    { id: "sandvik", where: "wejście narzędzia w materiał przy frezowaniu konturu" },
  ],
};
