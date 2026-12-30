import type { LessonDoc } from "@/lib/lesson";
import { T3_FIN_HEAD, T3_TAIL } from "./t3-common";

const contour = `G01 X20. Z-1. F0.1
Z-20.
X28.
X30. Z-21.
Z-40.
X36.
Z-55.
X42.`;

const starter = `${T3_FIN_HEAD}
G00 X14. Z2.
(DOPISZ KONTUR WYKANCZAJACY, F0.1)
(FAZA DO X20 Z-1, CZOP FI20, FAZA NA FI30)
(FI30 DO Z-40, FI36 DO Z-55, WYJSCIE NA X42)

G00 Z2.
${T3_TAIL}`;

const solution = starter.replace("(DOPISZ KONTUR WYKANCZAJACY, F0.1)\n(FAZA DO X20 Z-1, CZOP FI20, FAZA NA FI30)\n(FI30 DO Z-40, FI36 DO Z-55, WYJSCIE NA X42)\n", `${contour}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t3_2: LessonDoc = {
  id: "T3.2",
  seoOpis: "G01 na tokarce: podział naddatku na przejścia zgrubne, naddatek na wykończenie, kontur wałka z fazami 45° i wejście po przedłużeniu fazy.",
  slug: "t3-2-g01-fazy-promienie",
  title: "G01: przejścia zgrubne i kontur z fazami",
  minutes: 16,
  goal: "Podzielisz naddatek na przejścia zgrubne. Zaprogramujesz kontur wykańczający z fazami i właściwym punktem wejścia.",

  theory: [
    { t: "h", x: "Ruch roboczy po prostej", id: "g01" },
    { t: "p", x: "Kod [[G01]] przesuwa nóż po odcinku prostym z posuwem. Ruch tylko w osi Z to toczenie wzdłużne, a tylko w osi X toczenie poprzeczne, na przykład czoła stopnia. Ruch w obu osiach naraz daje stożek albo fazę." },

    { t: "h", x: "Przejścia zgrubne", id: "zgrubne" },
    { t: "p", x: "Naddatek usuwa się warstwami. [[ap — głębokość skrawania|Głębokość skrawania]] w jednym przejściu zależy od płytki, mocy maszyny i sztywności przedmiotu. Dla wałka przyjmujemy najwyżej 2,6 mm na stronę. Zakres dla konkretnej płytki podaje katalog." },
    { t: "diagram", id: "t32-rough" },
    { t: "table", head: ["Przejście", "Średnica", "Głębokość na stronę", "Koniec w osi Z"], rows: [
      ["1", "⌀36,4", "1,8 mm", "Z−54,8"],
      ["2", "⌀32", "2,2 mm", "Z−39,8"],
      ["3", "⌀30,4", "0,8 mm", "Z−39,8"],
      ["4", "⌀25,5", "2,45 mm", "Z−19,8"],
      ["5", "⌀20,4", "2,55 mm", "Z−19,8"],
    ], caption: "Na wykończenie zostaje 0,4 mm na średnicy, czyli 0,2 mm na stronę, i 0,2 mm przy każdym czole stopnia." },
    { t: "p", x: "Te same przejścia może obliczyć cykl G71, który omawia moduł T5. Ręczny zapis pokazuje, co taki cykl wykonuje." },

    { t: "h", x: "Kontur wykańczający", id: "wykanczanie" },
    { t: "p", x: "Nóż wykańczający przechodzi cały kontur jeden raz, od czoła w stronę uchwytu. Współrzędne to wymiary z rysunku: średnice 20, 30 i 36 mm, długości 20, 40 i 55 mm od czoła oraz fazy 1 × 45°. Wymiary z przejść zgrubnych są większe o naddatek." },
    { t: "p", x: "Punkt początkowy leży na przedłużeniu fazy. Z położenia X14 Z2 prosta pod kątem 45° trafia dokładnie w początek fazy na czole, więc nóż wchodzi w materiał wzdłuż konturu." },

    { t: "h", x: "Fazy i stożki", id: "fazy" },
    { t: "p", x: "Przy fazie 45° średnica zmienia się dwa razy bardziej niż współrzędna Z (lekcja T0.2). Faza 1 × 45° na stopniu ⌀30 zaczyna się więc na X28, a kończy na X30, 1 mm dalej." },
    { t: "p", x: "Stożek o zbieżności 1:10 zmienia średnicę o 1 mm na każde 10 mm długości. Na odcinku 20 mm różnica średnic wynosi 2 mm." },
    { t: "note", kind: "info", x: "Program określa położenie teoretycznego wierzchołka ostrza, a naroże płytki jest zaokrąglone. Na średnicach i czołach nie ma to znaczenia. Faza 45° wykonana nożem R0,4 jest jednak przesunięta o ok. 0,17 mm. Usuwa to korekcja promienia z modułu T4." },
  ],

  worked: {
    title: "Zapisz kontur wykańczający wałka",
    intro: "Przejścia zgrubne zostawiły naddatek 0,2 mm na stronę. Zapisz kontur gotowy z fazami, od czoła do średnicy 36 mm. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Narzędzie", "T0202, płytka VBMT, naroże R0,4"],
      ["Położenie początkowe", "X14 Z2, na przedłużeniu pierwszej fazy"],
      ["Kontur", "⌀20 do Z−20, ⌀30 do Z−40, ⌀36 do Z−55, fazy 1 × 45° na ⌀20 i ⌀30"],
      ["Posuw", "0,1 mm/obr, Rt ze wzoru ok. 3,1 µm"],
    ],
    fig: "t32-contour",
    steps: [
      { x: "Wykonaj fazę na czopie. Nóż dochodzi do pełnej średnicy 1 mm od czoła.", code: "G01 X20. Z-1. F0.1", line: 9 },
      { x: "Tocz czop do Z−20, a potem czoło stopnia do początku następnej fazy: 30 − 2 = 28.", code: "Z-20. → X28.", line: 10, lineTo: 11 },
      { x: "Wykonaj fazę na stopniu: 1 mm w osi Z i 2 mm na średnicy.", code: "X30. Z-21.", line: 12 },
      { x: "Tocz ⌀30, czoło stopnia i ⌀36, a na końcu wyjdź ponad pręt.", code: "Z-40. → X36. → Z-55. → X42.", line: 13, lineTo: 16 },
    ],
    result: "Każda współrzędna pochodzi wprost z rysunku, dlatego kontur zapisujesz absolutnie. Posuw i kod G01 wystarczy podać w pierwszym bloku.",
    story: { program: story, from: 8, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz kontur wykańczający w miejscu komentarza. Sprawdzany jest tor, więc podział na bloki możesz wybrać inaczej niż w przykładzie.",
      starter,
      checks: [
        { t: "cut", reference: `${T3_FIN_HEAD}\nG00 X14. Z2.\n${contour}\nG00 Z2.`, tolerance: 0.05 },
      ],
      hints: ["Pierwszy blok to `G01 X20. Z-1. F0.1`.", "Następne współrzędne to `Z-20.`, `X28.`, `X30. Z-21.`, `Z-40.`, `X36.`, `Z-55.` i `X42.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz średnice przejść i punkty faz. X jest średnicą, a Z0 leży na czole wałka.",
      questions: [
        { kind: "choice", q: "Faza na ⌀30 zaczyna się w X28 Z−20. Zamiast `X30. Z-21.` zapisano `X30. Z-22.`. Co powstanie na krawędzi stopnia?", options: ["stożek o półkącie ok. 26,6°", "faza 1 × 45° przesunięta o 1 mm", "faza 2 × 45°", "stożek o półkącie ok. 63,4°"], answer: 0, why: "Promień zmienia się o 1 mm na długości 2 mm. Tangens półkąta wynosi 0,5, czyli kąt ma ok. 26,6°." },
        { kind: "gap", q: "Stopień ma mieć ⌀24 mm, a naddatek na wykończenie wynosi 0,4 mm na średnicy. Podaj średnicę ostatniego przejścia zgrubnego.", template: "⌀{0}", answers: [["24.4", "24,4"]], why: "Naddatek dodajesz do średnicy gotowej: 24 + 0,4 = 24,4." },
        { kind: "gap", q: "Faza 1,5 × 45° na średnicy 40 mm zaczyna się na czole stopnia, na Z−30. Podaj punkt jej końca.", template: "X{0} Z{1}", answers: [["40"], ["-31.5", "-31,5"]], why: "Faza kończy się na pełnej średnicy, 1,5 mm dalej w stronę uchwytu." },
        { kind: "gap", q: "Faza 1 × 45° kończy się w X20 Z−1. Nóż ma zacząć ruch na jej przedłużeniu, na Z2. Podaj średnicę punktu początkowego.", template: "X{0}", answers: [["14"]], why: "Punkt Z2 leży 3 mm przed końcem fazy: \\(X = 20 - 2 \\cdot 3 = 14\\)." },
      ],
    },
  ],

  pitfalls: [
    { title: "Cały naddatek w jednym przejściu", danger: true, x: "Średnicę zmniejszono od razu z 40 na 30 mm, czyli o 5 mm na stronę. Przy F0.3 i 200 m/min siła skrawania wynosi ok. 3,5 kN, a moc ok. 11,5 kW. Sprawdź zakres głębokości w katalogu płytki, moc wrzeciona i zamocowanie, zanim wybierzesz takie przejście." },
    { title: "Brak naddatku na wykończenie", x: "Przejście zgrubne wykonano na wymiar gotowy. Nóż wykańczający trze o powierzchnię zamiast skrawać, a ślady obróbki zgrubnej pozostają." },
    { title: "Dojazd ruchem szybkim do początku fazy", danger: true, x: "Zapisano `G00 X18. Z0.`, a dopiero potem fazę. Nóż dojeżdża ruchem szybkim do samego czoła. Punkt początkowy umieść przed czołem, na przedłużeniu fazy." },
  ],

  controllers: {
    rows: [
      ["Ruch po prostej", "`G01`", "`G1`"],
      ["Faza zapisana w bloku", "`,C1.`, opcja sterowania", "`CHR=1`"],
      ["Zaokrąglenie zapisane w bloku", "`,R1.`, opcja sterowania", "`RND=1`"],
    ],
    note: "Fazę i zaokrąglenie w jednym bloku stosuje się dla wygody. Zwykłe ruchy G01, G02 i G03 dają ten sam kontur na każdym sterowaniu.",
  },

  quiz: [
    { kind: "choice", review: "T3.1", q: "Dlaczego wyjście z materiału na stopniu programujesz z posuwem?", options: ["ostrze skrawa jeszcze na czole stopnia", "kod G00 nie działa w osi X", "ruch szybki zmienia średnicę wałka", "posuw wyłącza stałą prędkość skrawania"], answer: 0, why: "Podczas ruchu w osi X krawędź obrabia czoło stopnia." },
    { kind: "choice", q: "Jak nazywa się obróbka, w której nóż przesuwa się z posuwem tylko w osi X?", options: ["toczenie wzdłużne", "toczenie poprzeczne", "toczenie stożka", "toczenie gwintu"], answer: 1, why: "W ten sposób obrabia się czoło wałka i czoło stopnia." },
    { kind: "gap", q: "Nóż zmniejsza średnicę z 36 na 31 mm jednym przejściem. Oblicz głębokość skrawania ap.", template: "{0} mm", answers: [["2.5", "2,5"]], why: "Różnica średnic to 36 − 31 = 5 mm, a połowa to 2,5 mm." },
    { kind: "choice", q: "Po co po obróbce zgrubnej zostawiasz naddatek?", options: ["aby nóż wykańczający usunął cienką, równą warstwę", "aby skrócić program obróbki wykańczającej", "aby zwiększyć prędkość skrawania przy G96", "aby korekcja promienia nie była potrzebna"], answer: 0, why: "Małe i równe obciążenie noża ułatwia uzyskanie wymiaru i chropowatości." },
    { kind: "gap", q: "Czop ⌀30 mm ma na czole fazę 2 × 45°. Na jakiej średnicy zaczyna się faza?", template: "X{0}", answers: [["26"]], why: "\\(30 - 2 \\cdot 2 = 26\\)." },
    { kind: "choice", q: "Gdzie umieszczasz punkt początkowy konturu, który zaczyna się fazą?", options: ["na przedłużeniu fazy, przed czołem", "na początku fazy, na samym czole", "na końcu fazy, na średnicy czopa", "na osi obrotu, przed czołem"], answer: 0, why: "Nóż wchodzi wtedy w materiał z posuwem, wzdłuż linii fazy." },
  ],

  summary: [
    "Ruch G01 w osi Z to toczenie wzdłużne, w osi X poprzeczne, a w obu osiach naraz stożek albo faza.",
    "Naddatek dzielisz na przejścia. Głębokość dobierasz do płytki, mocy maszyny i sztywności przedmiotu.",
    "Na wykończenie zostawiasz w kursie 0,4 mm na średnicy i 0,2 mm przy czołach stopni.",
    "Kontur wykańczający zapisujesz absolutnie i zaczynasz na przedłużeniu pierwszego elementu.",
  ],

  sources: [
    { id: "sandvik", where: "toczenie zgrubne i wykańczające, głębokość skrawania" },
    { id: "sandvik-wzory-toczenie", where: "siła i moc skrawania przy toczeniu" },
    { id: "fanuc", where: "G01, fazowanie i zaokrąglanie naroży", loc: "rozdz. 3.2, tab. 3.2, s. 75; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "G1, CHR, CHF, RND" },
  ],
};
