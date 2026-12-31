import type { LessonDoc } from "@/lib/lesson";

const starter = `O1000 (PLYTKA)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06
G00 G43 H1 Z50.
S2500 M03
M08
G00 X40. Y25.
G00 X-20. Y10.
G00 Z5.
(DOPISZ: ZEJSCIE NA Z-5, DOJAZD DO X-5 I OBIEG KONTURU)

G00 Z5.
M09
M05
M30`;

const cut = `G01 Z-5. F150
G01 X-5. F400
G01 Y55.
G01 X85.
G01 Y-5.
G01 X-5.
G01 Y10.`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = starter.replace("(DOPISZ: ZEJSCIE NA Z-5, DOJAZD DO X-5 I OBIEG KONTURU)\n", cut);

export const f3_2: LessonDoc = {
  id: "F3.2",
  seoOpis: "G01 na frezarce: ruch po odcinku prostym z posuwem F, wejście w materiał obok półfabrykatu i tor środka freza odsunięty o promień od konturu.",
  slug: "f3-2-g01-interpolacja-liniowa",
  title: "G01: interpolacja liniowa",
  minutes: 14,
  goal: "Zaprogramujesz wejście w materiał i kontur z odcinków prostych. Obliczysz położenie środka freza względem krawędzi przedmiotu.",

  theory: [
    { t: "h", x: "Ruch po odcinku prostym z posuwem", id: "g01" },
    { t: "p", x: "Kod [[G01]] przemieszcza narzędzie po odcinku prostym z posuwem F. Wszystkie osie podane w bloku zaczynają i kończą ruch w tej samej chwili. Tor jest więc prosty także wtedy, gdy porusza się kilka osi naraz. Nazywa się to interpolacją liniową." },
    { t: "diagram", id: "g01" },
    { t: "p", x: "Ruch G01 wymaga posuwu. Jeżeli sterowanie nie ma aktywnej wartości F, zgłasza alarm. Na części sterowań wartość F może pozostać po poprzednim programie, dlatego zapisujesz ją w pierwszym bloku G01. Obowiązuje ona do chwili, w której podasz następną." },

    { t: "h", x: "Zejście na głębokość i wejście w materiał", id: "wejscie" },
    { t: "p", x: "W programie płytki frez schodzi na głębokość obok półfabrykatu, w położeniu X−20. Blok `G01 Z-5. F150` nie skrawa żadnego materiału, a posuw 150 mm/min przyjęto w lekcji F2.3." },
    { t: "p", x: "Skrawanie zaczyna się w następnym bloku, `G01 X-5. F400`. Na ostatnich 2 mm drogi ostrza na obwodzie freza skrawają naddatek." },
    { t: "p", x: "Pionowe zejście w materiał wymaga freza z ostrzami sięgającymi do środka czoła i posuwu wgłębnego z katalogu. Lekcja F6.2 pokazuje łagodniejsze wejście po rampie." },

    { t: "h", x: "Tor środka freza", id: "tor-srodka" },
    { t: "p", x: "Bez korekcji promienia współrzędne w programie opisują położenie **środka** freza. Kontur gotowy ma wymiary 80 × 50 mm, a półfabrykat 84 × 54 mm, więc na każdym boku jest 2 mm naddatku." },
    { t: "p", x: "Krawędź freza ⌀10 mm ma przebiegać po konturze gotowym. Jego środek musi się więc znajdować o promień, czyli 5 mm, na zewnątrz. Tor środka obejmuje zakres od X−5 do X85 i od Y−5 do Y55. Lekcja F4.2 pokazuje, jak to przesunięcie oblicza sterowanie." },
    { t: "table", head: ["Krawędź gotowa", "Położenie środka", "Blok"], rows: [
      ["lewa, X0", "X−5", "`G01 Y55.`"],
      ["tylna, Y50", "Y55", "`G01 X85.`"],
      ["prawa, X80", "X85", "`G01 Y-5.`"],
      ["przednia, Y0", "Y−5", "`G01 X-5.`"],
    ] },
    { t: "p", x: "Kierunek obiegu decyduje o sposobie frezowania. Przy obrotach M03 obieg konturu zewnętrznego zgodny z ruchem wskazówek zegara daje [[frezowanie współbieżne]]. Ostrze zaczyna wtedy skrawać przy największej grubości wióra, a kończy przy najmniejszej. Zwykle poprawia to jakość powierzchni i trwałość ostrza." },
    { t: "p", x: "W kieszeni materiał znajduje się po drugiej stronie toru. Frezowanie współbieżne uzyskujesz tam przy obiegu przeciwnym do ruchu wskazówek zegara." },
    { t: "demo", mode: "mill", title: "Kontur płytki z odcinków prostych", src: "G21 G90 G94 G17 G54\nG00 Z50.\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nY55.\nX85.\nY-5.\nX-5.\nY10.\nG00 Z5.\nM30",
      caption: "Zielone odcinki to ruch roboczy G01, a przerywane linie to ruch szybki G00." },
  ],

  worked: {
    title: "Oblicz tor środka freza dla konturu płytki",
    intro: "Frez znajduje się obok półfabrykatu na głębokości Z−5 i ma obejść cały kontur zgodnie z ruchem wskazówek zegara. Rysunek przedmiotu podaje wymiary gotowe, a program ma podać położenie środka freza. Numery kroków odpowiadają krawędziom na rysunku.",
    data: [
      ["Punkt zerowy W", "lewy przedni narożnik konturu gotowego, Z0 na górnej powierzchni"],
      ["Półfabrykat", "84 × 54 × 20 mm, po 2 mm naddatku na każdy bok"],
      ["Narzędzie", "frez ⌀10 mm, promień 5 mm, S2500 M03"],
      ["Położenie początkowe", "X−20 Y10 Z−5, aktywne G01 i F150"],
      ["Posuw konturowy", "F400 (lekcja F2.3)"],
    ],
    fig: "f32-path",
    steps: [
      { x: "Krok 1: lewa krawędź leży na X0. Środek freza znajduje się na zewnątrz, więc 0 − 5.", code: "X-5.", line: 13 },
      { x: "Krok 2: tylna krawędź leży na Y50. Środek freza: 50 + 5.", code: "Y55.", line: 14 },
      { x: "Krok 3: prawa krawędź leży na X80. Środek freza: 80 + 5.", code: "X85.", line: 15 },
      { x: "Krok 4: przednia krawędź leży na Y0. Środek freza: 0 − 5.", code: "Y-5.", line: 16 },
    ],
    result: "Kolejne bloki to `Y55.`, `X85.`, `Y-5.`, `X-5.` i `Y10.`, który zamyka kontur w punkcie wejścia. Naroża przedmiotu są na razie ostre. Zaokrąglenia R10 powstaną w lekcji F3.3.",
    story: { program: story, from: 12, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz zejście na głębokość, dojazd i obieg konturu w miejscu komentarza. Program sprawdza tor roboczy, posuwy F150 i F400 oraz obieg zgodny z ruchem wskazówek zegara. Punkt początkowy obiegu i podział na bloki wybierasz samodzielnie.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 X-20. Y10.\nG00 Z5.\n${cut}\nG00 Z5.`, tolerance: 0.05 },
        { t: "feed", on: "plunge", f: 150, label: "Zejście w Z z aktywnym F150" },
        { t: "feed", on: "xy", f: 400, label: "Kontur z aktywnym F400" },
        { t: "winding", dir: "cw", label: "Obieg zgodny z ruchem wskazówek zegara: frezowanie współbieżne przy M03" },
      ],
      hints: ["Zejście to `G01 Z-5. F150`. Frez znajduje się już nad położeniem X−20 Y10.", "Kontur zaczyna się od X−5. Kolejne współrzędne to Y55, X85, Y−5, X−5 i Y10. Posuw F400 zapisz w pierwszym bloku konturu."],
      solution: story, // ten sam program co w przykładzie przewijanym
    },
    {
      kind: "drill",
      intro: "Przewidź wynik, zanim uruchomisz symulator.",
      questions: [
        { kind: "choice", q: "W obiegu z przykładu zamiast `Y-5.` zapisano `Y5.`. Następny blok to `X-5.`. Co zrobi frez ⌀10 mm na głębokości Z−5?", options: ["przejdzie przez płytkę i usunie pas od Y0 do Y10", "obejdzie płytkę w odległości 10 mm od krawędzi", "wykona taki sam kontur, bo znak nie ma znaczenia", "zatrzyma się, bo sterowanie zgłosi błędny wymiar"], answer: 0, why: "Środek freza na Y5 znajduje się nad płytką. Frez o promieniu 5 mm obejmuje wtedy zakres od Y0 do Y10 i usuwa materiał, który miał zostać." },
        { kind: "gap", q: "Frez ⌀16 mm obrabia z zewnątrz przednią krawędź przedmiotu na Y0. Oblicz współrzędną Y środka freza.", template: "Y{0}", answers: [["-8"]], why: "Środek leży o promień na zewnątrz: 0 − 8, czyli Y−8." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak posuwu w pierwszym bloku G01", x: "Gdy żadna wartość F nie jest aktywna, sterowanie zgłasza alarm. Jeżeli pozostała wartość z poprzedniego narzędzia, ruch się wykona, ale z niewłaściwym posuwem." },
    { title: "Pominięty promień freza", x: "Środek freza przebiega po samym konturze, od X0 do X80. Frez usuwa wtedy dodatkowe 5 mm z każdej strony i przedmiot jest o 10 mm mniejszy w obu wymiarach." },
    { title: "Zejście nad przedmiotem", danger: true, x: "Blok `G01 Z-5.` wykonano, gdy frez znajdował się nad płytką, a nie obok niej. Frez zagłębia się wtedy pionowo w pełny materiał. Jeżeli jego ostrza nie sięgają środka czoła, może się złamać." },
    { title: "Zagłębianie z posuwem konturowym", danger: true, x: "Przy zejściu w materiał pracują ostrza na czole freza. Posuw F400, dobrany dla obwodu, może je przeciążyć. Zejście obok półfabrykatu nie obciąża ostrzy." },
  ],

  controllers: {
    rows: [
      ["Interpolacja liniowa", "`G01`", "`G1`"],
      ["Posuw", "`F` w mm/min przy G94", "`F` w mm/min przy G94"],
      ["Faza i zaokrąglenie w bloku", "`,C` i `,R` jako opcja sterowania", "`CHF=` lub `CHR=` oraz `RND=`"],
    ],
    note: "Ruch liniowy działa tak samo na obu sterowaniach. SINUMERIK ma wbudowane fazowanie i zaokrąglanie naroży w bloku ruchu. Na sterowaniu Fanuc jest to funkcja opcjonalna.",
  },

  quiz: [
    { kind: "bughunt", q: "Po wymianie narzędzia i włączeniu obrotów to pierwszy fragment ruchu w programie, a żadna wartość F nie jest aktywna. Który blok wywoła alarm?", program: "G00 X-20. Y10.\nG00 Z5.\nG01 Z-5.\nG01 X-5. F400\nG01 Y55.", answer: 2, why: "Pierwszy ruch G01 nie ma posuwu. Zejście wymaga własnej wartości, na przykład F150." },
    { kind: "choice", q: "W jakim położeniu będzie frez po wykonaniu tego fragmentu?", code: "G90 G00 X10. Y10. Z5.\nG01 Z-2. F100\nX40.\nY30.\nG00 Z5.", options: ["X40 Y30 Z5", "X40 Y30 Z−2", "X10 Y30 Z5", "X40 Y10 Z5"], answer: 0, why: "Bloki `X40.` i `Y30.` wykonują się z aktywnym kodem G01. Ostatni blok zmienia tylko współrzędną Z." },
    { kind: "choice", review: "F3.1", q: "Po bloku `G00 Z5.` frez ma zejść na Z−5 z posuwem. Który blok zapiszesz?", options: ["`Z-5. F150`", "`G01 Z-5. F150`", "`G00 Z-5. F150`", "`G28 Z-5. F150`"], answer: 1, why: "Bez kodu G01 nadal obowiązuje G00, a ruch szybki nie korzysta z wartości F." },
    { kind: "choice", q: "Czym ruch G01 różni się od ruchu G00?", options: ["odbywa się po prostej z posuwem F", "odbywa się po łuku z posuwem F", "jest dozwolony tylko w osi Z", "nie wymaga podania współrzędnych"], answer: 0, why: "G01 to ruch roboczy po odcinku prostym, z posuwem zapisanym w programie." },
    { kind: "gap", q: "Frez ⌀12 mm obrabia z zewnątrz prawą krawędź przedmiotu na X60. Oblicz współrzędną X środka freza.", template: "X{0}", answers: [["66"]], why: "Środek leży o promień na zewnątrz: 60 + 6 = 66." },
    { kind: "choice", q: "Kontur wewnętrzny kieszeni, obroty M03. Który kierunek obiegu daje frezowanie współbieżne?", options: ["przeciwny do ruchu wskazówek zegara", "zgodny z ruchem wskazówek zegara", "dowolny, jeśli posuw jest stały", "zależny od głębokości kieszeni"], answer: 0, why: "W kieszeni materiał znajduje się na zewnątrz toru, odwrotnie niż przy konturze zewnętrznym. Odwrotny jest więc także kierunek obiegu." },
    { kind: "choice", q: "Kontur zewnętrzny, obieg zgodny z ruchem wskazówek zegara, obroty M03. Jaki to rodzaj frezowania?", options: ["współbieżne", "przeciwbieżne", "wgłębne", "czołowe"], answer: 0, why: "Ostrze zaczyna skrawać przy największej grubości wióra, a kończy przy najmniejszej." },
    { kind: "token", q: "Wskaż blok, w którym frez zaczyna **skrawać** naddatek. Półfabrykat zaczyna się od X−2, frez ma średnicę 10 mm i znajduje się na X−20.", block: "G00 Z5. | G01 Z-5. F150 | G01 X-5. F400", answer: 2, why: "Zejście na Z−5 odbywa się obok materiału. Podczas dojazdu do X−5 obwód freza dochodzi do X0, a na ostatnich 2 mm ostrza skrawają naddatek." },
    { kind: "choice", q: "Środek freza ⌀10 mm przebiega po samym konturze, od X0 do X80. Jaką długość będzie miał przedmiot?", options: ["70 mm", "75 mm", "80 mm", "90 mm"], answer: 0, why: "Frez usuwa z każdej strony dodatkowy promień: 80 − 10 = 70 mm." },
  ],

  summary: [
    "Kod G01 to ruch po odcinku prostym z posuwem F. Wszystkie osie zaczynają i kończą ruch razem.",
    "Pierwszy blok G01 wymaga wartości F. Obowiązuje ona do następnej zmiany.",
    "Zejście obok półfabrykatu nie skrawa. Materiał usuwa dopiero dojazd do konturu.",
    "Bez korekcji promienia program opisuje tor środka freza, odsunięty od konturu o promień.",
    "Kontur zewnętrzny zgodnie z zegarem i M03 to frezowanie współbieżne. W kieszeni kierunek jest odwrotny.",
  ],

  sources: [
    { id: "fanuc", where: "interpolacja liniowa G01, posuw", loc: "rozdz. 3.1, tab. 3.1, s. 71; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "G1, CHF/CHR i RND" },
    { id: "sandvik", where: "frezowanie współbieżne i przeciwbieżne" },
    { id: "storch", where: "rodzaje frezowania: współbieżne i przeciwbieżne", loc: "s. 77–79 (PDF 74–76)" },
  ],
};
