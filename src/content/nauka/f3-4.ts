import type { LessonDoc } from "@/lib/lesson";

const starter = `O1001 (ROWEK PIERSCIENIOWY)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10, OSTRZE PRZEZ SRODEK)
G00 G43 H1 Z50.
S2500 M03
M08
G00 X50. Y25.
G00 Z5.
(DOPISZ: G01 Z-2. F100 I PELNY OKRAG WOKOL X40 Y25)

G00 Z5.
M09
M05
M30`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = `O1000 (PLYTKA)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10)
G00 G43 H1 Z50.
S2500 M03
M08
G00 X40. Y25.
G00 X-20. Y10.
G00 Z5.
G01 Z-5. F150
G01 X-5. F400
G01 Y40.
G02 X10. Y55. I15. J0.
G01 X70.
G02 X85. Y40. I0. J-15.
G01 Y10.
G02 X70. Y-5. I-15. J0.
G01 X10.
G02 X-5. Y10. I0. J15.
G00 Z5.
M09
M05
M30`;

export const f3_4: LessonDoc = {
  id: "F3.4",
  seoOpis: "Łuk ze środkiem I, J na frezarce: jak obliczyć wektor od początku łuku do środka, zapisać pełny okrąg i kiedy wybrać R, a kiedy I, J.",
  slug: "f3-4-luki-i-j",
  title: "G02, G03: łuk ze środkiem I, J",
  minutes: 13,
  goal: "Zapiszesz łuk i pełny okrąg z adresami I oraz J. Przeliczysz zapis z promieniem R na położenie środka.",

  theory: [
    { t: "h", x: "Położenie środka zamiast promienia", id: "srodek" },
    { t: "p", x: "Zamiast promienia możesz podać położenie środka łuku. Adresy **I** oraz **J** podają położenie środka względem punktu początkowego łuku: I w osi X, a J w osi Y. Są to różnice współrzędnych ze znakiem. Wartość jest ujemna, gdy środek leży od punktu początkowego w kierunku ujemnym osi." },
    { t: "p", x: "Na frezarce ze sterowaniem Fanuc adresy I i J są przyrostowe także przy aktywnym kodzie G90. Niektóre sterowania pozwalają dodatkowo podać środek we współrzędnych absolutnych." },
    { t: "code", x: "I = X środka − X punktu początkowego\nJ = Y środka − Y punktu początkowego" },
    { t: "diagram", id: "g03" },

    { t: "h", x: "Pełny okrąg", id: "okrag" },
    { t: "p", x: "Punkt początkowy i środek wyznaczają okrąg jednoznacznie. Blok bez współrzędnych X i Y kończy łuk w punkcie początkowym, więc narzędzie wykonuje pełny okrąg. W ten sposób frezuje się rowki pierścieniowe, otwory i kieszenie okrągłe." },
    { t: "diagram", id: "f34-circle" },

    { t: "h", x: "Kiedy R, a kiedy I oraz J", id: "r-czy-ij" },
    { t: "ul", items: [
      "**Promień R** łatwo porównać z rysunkiem przedmiotu. Nie zapiszesz nim jednak pełnego okręgu.",
      "**Adresy I oraz J** działają dla każdego łuku. Są dokładniejsze przy łukach bliskich 180°, bo małe zaokrąglenie punktu końcowego mocno zmienia położenie środka obliczone z R.",
      "Programy z systemu CAM zawierają zwykle I oraz J. Podczas ręcznego pisania programu wygodniejszy bywa promień R.",
    ] },
    { t: "widget", id: "rij" },
  ],

  worked: {
    title: "Naroże płytki z adresami I oraz J",
    intro: "To samo naroże co w lekcji F3.3: łuk zaczyna się w położeniu X−5 Y40 i kończy w X10 Y55. Jego środek leży w położeniu X10 Y40. Oblicz I oraz J i zapisz blok bez promienia R. Numery kroków odpowiadają numerom na rysunku.",
    data: [
      ["Łuk", "początek X−5 Y40, koniec X10 Y55, środek X10 Y40, kierunek G02"],
      ["Tryb", "G90, a I oraz J przyrostowe od punktu początkowego"],
    ],
    fig: "f34-ij",
    steps: [
      { x: "Krok 1: I to różnica współrzędnych X środka i punktu początkowego, czyli 10 − (−5).", code: "I15.", line: 15 },
      { x: "Krok 2: J to różnica współrzędnych Y, czyli 40 − 40.", code: "J0.", line: 15 },
      { x: "Krok 3: kierunek pozostaje zgodny z ruchem wskazówek zegara.", code: "G02", line: 15 },
      { x: "Krok 4: dopisz punkt końcowy.", code: "G02 X10. Y55. I15. J0.", line: 15 },
    ],
    result: "Blok daje ten sam tor co `G02 X10. Y55. R15.`. Słowo `J0.` można pominąć, bo sterowanie przyjmuje brakującą wartość jako zero.",
    story: { program: story, from: 14, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Wykonaj rowek pierścieniowy o głębokości 2 mm. Oś freza ma przejść po okręgu o promieniu 10 mm i środku X40 Y25. Frez ⌀10 mm utworzy rowek o szerokości 10 mm, od promienia 5 do 15 mm. Znajduje się już nad położeniem X50 Y25, a jego ostrza sięgają środka czoła.",
      starter,
      checks: [
        { t: "cut", reference: "G90\nG00 X50. Y25.\nG00 Z5.\nG01 Z-2. F100\nG02 I-10. J0. F300\nG00 Z5.", tolerance: 0.05 },
        { t: "arcFormat", fmt: "IJ", label: "Okrąg zapisany z I oraz J, bez R" },
      ],
      hints: ["Punkt początkowy to X50 Y25, a środek to X40 Y25. Oblicz I jako 40 − 50.", "Pełny okrąg zapisujesz bez X i Y: `G02 I-10.`. Dopisz posuw, na przykład F300."],
      solution: starter.replace("(DOPISZ: G01 Z-2. F100 I PELNY OKRAG WOKOL X40 Y25)\n", "G01 Z-2. F100\nG02 I-10. J0. F300"),
    },
    {
      kind: "drill",
      intro: "Oblicz położenie środka względem punktu początkowego.",
      questions: [
        { kind: "choice", q: "Jaki łuk opisuje ten fragment?", code: "G90 G17 G00 X20. Y20.\nG02 X40. Y40. I20. J0.", options: ["ćwierć okręgu o środku X40 Y20", "ćwierć okręgu o środku X20 Y40", "półokrąg o środku X30 Y30", "trzy czwarte okręgu o środku X40 Y20"], answer: 0, why: "Środek leży 20 mm od punktu początkowego w kierunku X+, czyli w położeniu X40 Y20. Od X20 Y20 do X40 Y40 zgodnie z ruchem wskazówek zegara jest 90°." },
        { kind: "gap", q: "Łuk zaczyna się w położeniu X20 Y10, a jego środek to X20 Y30. Oblicz I oraz J.", template: "I{0} J{1}", answers: [["0"], ["20"]], why: "I = 20 − 20 = 0, a J = 30 − 10 = 20." },
        { kind: "gap", q: "Łuk zaczyna się w położeniu X60 Y40, a jego środek to X45 Y40. Oblicz I.", template: "I{0}", answers: [["-15"]], why: "I to 45 − 60, czyli −15. Środek leży od punktu początkowego w kierunku X−." },
        { kind: "choice", q: "Frez znajduje się w położeniu X−5 Y40. W bloku `G02 X10. Y55. I15. J0.` zmieniono I na `I-15.`. Co zrobi sterowanie Fanuc?", options: ["zgłosi alarm niezgodnych promieni", "wykona ten sam łuk w odbiciu", "wykona pełny okrąg o promieniu 15 mm", "przejedzie po prostej do X10 Y55"], answer: 0, why: "Środek wypada w położeniu X−20 Y40. Punkt początkowy leży 15 mm od niego, a końcowy ok. 33,5 mm. Różnica jest znacznie większa niż dopuszczalna, którą ustawia parametr." },
        { kind: "choice", q: "Łuk zaczyna się w położeniu X10 Y0, a blok zawiera `G03 I-10.`. Gdzie leży środek?", options: ["X0 Y0", "X20 Y0", "X−10 Y0", "X10 Y−10"], answer: 0, why: "Do współrzędnej X punktu początkowego dodajesz I, więc 10 − 10 = 0. Współrzędna Y się nie zmienia." },
      ],
    },
  ],

  pitfalls: [
    { title: "I oraz J liczone od punktu zerowego", x: "Zapisano współrzędne środka, `I40. J25.`, zamiast różnic względem punktu początkowego, `I-10. J0.`. Środek wypada wtedy daleko od przedmiotu. Sterowanie zgłasza alarm albo wykonuje łuk o zbyt dużym promieniu." },
    { title: "Pominięty znak minus", danger: true, x: "Środek leży od punktu początkowego w kierunku X−, więc wartość I powinna być ujemna. Bez minusa środek pełnego okręgu wypada po przeciwnej stronie i frez usuwa materiał w niewłaściwym miejscu." },
    { title: "Punkt końcowy poza okręgiem", x: "Współrzędne punktu końcowego zaokrąglono tak, że nie leży on na okręgu o podanym środku. Małą różnicę sterowanie przyjmuje, a przy większej zgłasza alarm. Granicę ustawia parametr." },
  ],

  controllers: {
    rows: [
      ["Środek łuku", "`I`, `J`, `K` przyrostowo od punktu początkowego", "`I`, `J`, `K` domyślnie przyrostowo od punktu początkowego"],
      ["Środek we współrzędnych absolutnych", "niedostępny na frezarce", "`I=AC(40) J=AC(25)`"],
      ["Pełny okrąg", "`G02 I… J…` bez X i Y", "`G2 I… J…` bez X i Y"],
    ],
    note: "Na obu sterowaniach I oraz J liczy się domyślnie od punktu początkowego. SINUMERIK pozwala podać środek w układzie przedmiotu, z użyciem `AC`.",
  },

  quiz: [
    { kind: "gap", review: "F3.3", q: "Naroże przedmiotu ma promień 5 mm, a frez ⌀6 mm obrabia je z zewnątrz. Oblicz promień łuku, po którym porusza się środek freza.", template: "R{0}", answers: [["8"]], why: "Promień naroża i promień freza się dodają: 5 + 3 = 8." },
    { kind: "choice", q: "Od którego punktu liczy się I oraz J na frezarce ze sterowaniem Fanuc?", options: ["od punktu początkowego łuku", "od punktu zerowego W", "od punktu końcowego łuku", "zależy od kodu G90 albo G91"], answer: 0, why: "Wartości I oraz J są przyrostowe względem punktu początkowego, także przy aktywnym kodzie G90." },
    { kind: "gap", q: "Łuk zaczyna się w położeniu X30 Y20, a jego środek to X30 Y5. Oblicz I oraz J.", template: "I{0} J{1}", answers: [["0"], ["-15"]], why: "I = 30 − 30 = 0, a J to 5 − 20, czyli −15." },
    { kind: "choice", q: "Frez znajduje się w położeniu X50 Y25. Który blok wykona pełny okrąg o promieniu 10 mm?", options: ["`G02 X50. Y25. R10.`", "`G02 I-10.`", "`G01 I-10.`", "`G02 R-10.`"], answer: 1, why: "Blok z adresem I, ale bez X i Y, kończy łuk w punkcie początkowym." },
    { kind: "choice", q: "Kiedy zapis z I oraz J jest dokładniejszy niż zapis z R?", options: ["przy łukach bliskich 180°", "przy łukach krótszych niż 90°", "przy ruchu w płaszczyźnie G17", "przy aktywnym kodzie G91"], answer: 0, why: "Położenie środka obliczone z R bardzo mocno zależy wtedy od zaokrąglenia punktu końcowego." },
    { kind: "token", q: "Wskaż słowo, które podaje położenie środka względem punktu początkowego **w osi Y**.", block: "G03 X20. Y40. I-10. J5.", answer: 4, why: "Adres J opisuje położenie środka w osi Y względem punktu początkowego." },
  ],

  summary: [
    "Adresy I oraz J podają położenie środka względem punktu początkowego łuku w osiach X i Y.",
    "Na frezarce ze sterowaniem Fanuc są przyrostowe także przy aktywnym kodzie G90.",
    "Pełny okrąg zapisujesz kodem G02 albo G03 z adresami I oraz J, bez X i Y.",
    "Promień R łatwo porównać z rysunkiem, a I oraz J są dokładniejsze przy łukach bliskich 180°.",
  ],

  sources: [
    { id: "fanuc", where: "interpolacja kołowa z I, J, K, pełny okrąg", loc: "rozdz. 3.1, tab. 3.1, s. 71; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "programowanie środka łuku, I=AC()" },
  ],
};
