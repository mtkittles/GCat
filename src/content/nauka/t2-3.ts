import type { LessonDoc } from "@/lib/lesson";
import { T1_TAIL } from "./t1-common";

const head = `O2001 (WALEK - PLANOWANIE)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.8)
G50 S3000
G96 S200 M03
M08`;

const face = `G00 X44. Z0.
G01 X-1.6 F0.15
G00 Z2.`;

const starter = `${head}
(DOPISZ PLANOWANIE CZOLA NA Z0)
(DOJAZD, PRZEJSCIE ZA OS, ODJAZD W Z)

${T1_TAIL}`;

const solution = starter.replace("(DOPISZ PLANOWANIE CZOLA NA Z0)\n(DOJAZD, PRZEJSCIE ZA OS, ODJAZD W Z)\n", `${face}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t2_3: LessonDoc = {
  id: "T2.3",
  seoOpis: "Posuw na obrót G99 i G95 na tokarce: posuw a teoretyczna chropowatość Rt i Ra, promień naroża płytki i planowanie czoła za oś.",
  slug: "t2-3-posuw-na-obrot",
  title: "G99, G95: posuw na obrót",
  minutes: 14,
  goal: "Dobierzesz posuw na obrót do obróbki zgrubnej i wykańczającej. Oszacujesz chropowatość i splanujesz czoło wałka.",

  theory: [
    { t: "h", x: "Posuw na obrót", id: "posuw" },
    { t: "p", x: "Na tokarce posuw podaje się zwykle na jeden obrót wrzeciona. Zapis `F0.2` oznacza, że podczas obrotu nóż przesuwa się o 0,2 mm. Na sterowaniu Fanuc w systemie A włącza to kod [[G99]]. W systemach B i C oraz na sterowaniu SINUMERIK robi to kod `G95`." },
    { t: "p", x: "Posuw na obrót nie zależy od prędkości obrotowej. Przy G96 wrzeciono zmienia obroty, ale droga noża na jeden obrót się nie zmienia. Jeżeli kąt przystawienia też jest stały, grubość wióra pozostaje taka sama. Do obliczenia czasu potrzebny jest posuw minutowy:" },
    { t: "wzor", f: "v_f = f \\cdot n \\\\ v_f = 0,2 \\cdot 1592 \\approx 318\\ \\text{mm/min}", legend: "v_f — posuw minutowy [mm/min]; f — posuw na obrót [mm/obr]; n — prędkość obrotowa [obr/min]", caption: "Posuw minutowy; F0.2 na ⌀40 przy G96 S200" },

    { t: "h", x: "Posuw a chropowatość", id: "chropowatosc" },
    { t: "p", x: "Naroże płytki zostawia na powierzchni ślad podobny do drobnego gwintu. Odległość między rowkami jest równa posuwowi. Dwa razy większy posuw daje w przybliżeniu cztery razy większą wysokość nierówności, a większy promień naroża ją zmniejsza." },
    { t: "wzor", f: "R_t \\approx \\frac{f^2}{8 \\cdot r_{\\varepsilon}} \\cdot 1000 \\\\ R_a \\approx \\frac{R_t}{4}", legend: "R_t — teoretyczna wysokość nierówności [µm]; R_a — średnia arytmetyczna odchyłek profilu [µm]; f — posuw na obrót [mm/obr]; r_{\\varepsilon} — promień naroża [mm]", caption: "Wysokość nierówności; Średnia arytmetyczna" },
    { t: "p", x: "Zmień posuw, promień naroża i nóż na rysunku. Sprawdź, kiedy ślad tworzy samo naroże, a kiedy także krawędź pomocnicza." },
    { t: "diagram", id: "t23-slad" },
    { t: "p", x: "Wzór zakłada, że powierzchnię kształtuje tylko naroże. Dla noża T0101 z narożem R0,8 warunek ten jest spełniony do posuwu ok. 0,14 mm/obr. Przy większym posuwie śladu dotyka też krawędź pomocnicza, nachylona o 5° do powierzchni. Nierówności są wtedy niższe: przy 0,3 mm/obr ok. 11,4 µm zamiast 14,1 µm ze wzoru." },
    { t: "note", kind: "info", x: "Są to wartości teoretyczne dla ostrej, nieuszkodzonej płytki. Zmierzona chropowatość jest zwykle równa im albo większa. Wpływają na nią zużycie, drgania, narost i materiał. Wzór pomaga dobrać posuw, a wymaganie z rysunku potwierdza pomiar." },
    { t: "table", head: ["Obróbka", "Posuw", "Promień naroża", "Program wałka"], rows: [
      ["zgrubna", "0,25–0,4 mm/obr", "0,8–1,2 mm", "T0101, R0,8, F0.3"],
      ["wykańczająca", "0,08–0,15 mm/obr", "0,4–0,8 mm", "T0202, R0,4, F0.1"],
    ], caption: "Wartości orientacyjne dla stali. Zakres posuwu dla konkretnej płytki podaje katalog." },
    { t: "note", kind: "info", x: "Łamacz wióra działa tylko w swoim zakresie posuwu i głębokości skrawania. Przy zbyt małym posuwie powstaje długi wiór, który owija się wokół przedmiotu i może porysować powierzchnię." },

    { t: "h", x: "Planowanie czoła", id: "planowanie" },
    { t: "p", x: "Obróbkę wałka zaczyna planowanie czoła. Nóż przesuwa się w osi X od średnicy większej niż pręt w stronę osi obrotu, na współrzędnej Z0." },
    { t: "p", x: "Program określa położenie teoretycznego wierzchołka ostrza P, a płytka ma zaokrąglone naroże. Gdy P znajduje się na X0, naroże nie obrabia jeszcze środka czoła i zostaje tam niewielki czop. Dlatego ruch kończysz za osią, w położeniu \\(X = -2 \\cdot r_{\\varepsilon}\\)." },
    { t: "diagram", id: "t23-face" },
    { t: "note", kind: "info", x: "Ta wartość dotyczy noża zewnętrznego z kierunkiem ostrza 3 (lekcja T4.2) i wyłączonej korekcji promienia. Przy innym ustawieniu ostrza albo z korekcją G41 lub G42 koniec ruchu oblicza się inaczej." },
    { t: "p", x: "Chłodziwo włączasz kodem `M08` przed skrawaniem, a wyłączasz kodem `M09` po jego zakończeniu." },
  ],

  worked: {
    title: "Splanuj czoło wałka",
    intro: "Program wałka zaczyna się od planowania. Zapisz dojazd, przejście i odjazd noża. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "pręt ⌀40 mm, na czole ok. 0,5 mm naddatku, Z0 na czole gotowym"],
      ["Narzędzie", "T0101, płytka CNMG, naroże R0,8, kierunek ostrza 3"],
      ["Korekcja promienia", "wyłączona, kod G40"],
      ["Wrzeciono", "G50 S3000, G96 S200 M03"],
    ],
    fig: "t23-pass",
    steps: [
      { x: "Dojedź ruchem szybkim na Z0, na średnicę większą od pręta. Nóż znajduje się 2 mm od jego powierzchni.", code: "G00 X44. Z0.", line: 8 },
      { x: "Splanuj czoło z posuwem 0,15 mm/obr. Koniec ruchu leży za osią: \\(X = -2 \\cdot 0,8 = -1,6\\).", code: "G01 X-1.6 F0.15", line: 9 },
      { x: "Odsuń nóż od czoła w osi Z, zanim przesuniesz go w osi X.", code: "G00 Z2.", line: 10 },
    ],
    result: "Od ⌀21,2 do osi wrzeciono utrzymuje 3000 obr/min. Posuw minutowy nie rośnie tam już dalej i wynosi \\(v_f = 0,15 \\cdot 3000 = 450\\) mm/min.",
    story: { program: story, from: 7, bar: { d: 40, z: [-70, 0.5] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz planowanie czoła w miejscu komentarza. Jest to pierwsze skrawanie w programie wałka.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\n${face}`, tolerance: 0.05 },
        { t: "require", codes: ["G01"] },
      ],
      hints: ["Dojazd to `G00 X44. Z0.`, a przejście `G01 X-1.6 F0.15`.", "Na końcu odsuń nóż od czoła blokiem `G00 Z2.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz chropowatość teoretyczną, posuw minutowy i koniec planowania.",
      questions: [
        { kind: "gap", q: "Posuw wynosi 0,1 mm/obr, a naroże ma promień 0,8 mm. Oblicz ze wzoru Rt z dokładnością do 0,1 µm.", template: "{0} µm", answers: [["1.6", "1,6"]], why: "\\(R_t = \\frac{0,1^2}{8 \\cdot 0,8} \\cdot 1000 \\approx 1,6\\) µm." },
        { kind: "choice", q: "W przykładzie koniec planowania zmieniono z `X-1.6` na `X0.`. Co zostanie na środku czoła?", options: ["czop o średnicy ok. 1,6 mm u podstawy", "wgłębienie o średnicy ok. 1,6 mm", "czop o średnicy ok. 0,4 mm u podstawy", "płaska powierzchnia bez śladu"], answer: 0, why: "Gdy P znajduje się na osi, naroże styka się z czołem dopiero 0,8 mm od niej. Nieobrobiony pozostaje środek o średnicy ok. 1,6 mm." },
        { kind: "gap", q: "Posuw wynosi 0,25 mm/obr, a wrzeciono ma 1200 obr/min. Oblicz posuw minutowy.", template: "{0} mm/min", answers: [["300"]], why: "\\(v_f = 0,25 \\cdot 1200 = 300\\) mm/min." },
        { kind: "gap", q: "Nóż z narożem R1,2 planuje czoło do osi, bez korekcji promienia, z kierunkiem ostrza 3. Podaj współrzędną X końca ruchu.", template: "X{0}", answers: [["-2.4", "-2,4"]], why: "\\(X = -2 \\cdot 1,2 = -2,4\\)." },
      ],
    },
  ],

  pitfalls: [
    { title: "Posuw na obrót przy aktywnym G98", x: "Słowo `F0.2` oznacza wtedy 0,2 mm/min i nóż prawie się nie przesuwa. Kod G99 w bloku startowym zapobiega tej pomyłce." },
    { title: "Planowanie zakończone na X0", x: "Naroże R0,8 zostawia na środku czoła czop o średnicy ok. 1,6 mm. Przeszkadza on przy wykonywaniu nakiełka i przy pomiarze długości." },
    { title: "Zbyt mały posuw wykańczający", x: "Posuw zmniejszono do 0,03 mm/obr, aby uzyskać gładszą powierzchnię. Łamacz wióra przestaje działać, a krawędź częściowo trze zamiast skrawać. Powierzchnia może być gorsza niż przy 0,1 mm/obr." },
  ],

  controllers: {
    rows: [
      ["Posuw na obrót", "`G99` (system A), `G95` (B i C)", "`G95`"],
      ["Posuw minutowy", "`G98` (system A), `G94` (B i C)", "`G94`"],
      ["Chłodziwo", "`M08` / `M09`", "`M8` / `M9`"],
    ],
    note: "Ta sama wartość F ma inne znaczenie przy posuwie na obrót i przy posuwie minutowym. Dlatego tryb wybierasz w bloku startowym.",
  },

  quiz: [
    { kind: "choice", review: "T2.2", q: "Po co przed G96 zapisujesz `G50 S3000`?", options: ["aby ograniczyć obroty na małych średnicach", "aby zwiększyć posuw na małych średnicach", "aby wybrać korekcję dla noża", "aby włączyć posuw na obrót"], answer: 0, why: "Bez ograniczenia obliczona prędkość obrotowa rosłaby bez końca, gdy nóż zbliża się do osi." },
    { kind: "choice", q: "Na tokarce działa kod G99. Co oznacza `F0.2`?", options: ["0,2 mm/min", "0,2 mm/obr", "0,2 m/min", "0,2 obr/min"], answer: 1, why: "Kod G99 w systemie A wybiera posuw na obrót." },
    { kind: "choice", q: "Posuw zwiększono dwa razy, a powierzchnię nadal kształtuje samo naroże. Jak zmieni się teoretyczna wartość Rt?", options: ["wzrośnie dwa razy", "wzrośnie cztery razy", "zmaleje dwa razy", "pozostanie taka sama"], answer: 1, why: "Wysokość nierówności zależy od kwadratu posuwu." },
    { kind: "gap", q: "Posuw wynosi 0,1 mm/obr, a naroże ma promień 0,4 mm. Oblicz ze wzoru Rt z dokładnością do 0,1 µm.", template: "{0} µm", answers: [["3.1", "3,1"]], why: "\\(R_t = \\frac{0,1^2}{8 \\cdot 0,4} \\cdot 1000 \\approx 3,1\\) µm." },
    { kind: "choice", q: "Dlaczego planowanie czoła kończysz za osią obrotu?", options: ["aby naroże obrobiło środek czoła", "aby wrzeciono zmniejszyło obroty", "aby nóż szybciej wrócił przed czoło", "aby włączyć korekcję promienia"], answer: 0, why: "Program określa położenie punktu P, a zaokrąglone naroże styka się z czołem w odległości rε od niego." },
    { kind: "token", q: "Wskaż kod posuwu **na obrót** na sterowaniu SINUMERIK.", block: "G94 | G95 | G96", answer: 1, why: "Jest to kod G95." },
  ],

  summary: [
    "Posuw na obrót wybiera kod G99 w systemie A, a w systemach B i C oraz na sterowaniu SINUMERIK kod G95.",
    "Teoretyczna wysokość nierówności rośnie z kwadratem posuwu i maleje ze wzrostem promienia naroża.",
    "Wzór na Rt dotyczy powierzchni kształtowanej przez samo naroże. Rzeczywistą chropowatość potwierdza pomiar.",
    "W kursie przyjmujemy 0,3 mm/obr zgrubnie i 0,1–0,15 mm/obr na gotowo.",
    "Planowanie do osi kończysz w położeniu \\(X = -2 \\cdot r_{\\varepsilon}\\).",
  ],

  sources: [
    { id: "sandvik", where: "posuw przy toczeniu, chropowatość teoretyczna, zakresy łamaczy wióra" },
    { id: "mmc-wzory-toczenie", where: "teoretyczna chropowatość h = f² / (8 · RE) · 1000 [µm]" },
    { id: "childs-chropowatosc", where: "zmierzona wysokość nierówności zwykle równa wartości f² / (8 · rε) albo większa" },
    { id: "jemielniak", where: "chropowatość powierzchni po toczeniu" },
    { id: "fanuc", where: "G98 i G99 na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 78; rozdz. 4, s. 92" },
    { id: "sinumerik", where: "G94 i G95" },
  ],
};
