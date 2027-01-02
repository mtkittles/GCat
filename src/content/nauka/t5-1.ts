import { bloki, KONTURY, program } from "@/lib/kontur-g71";
import type { LessonDoc } from "@/lib/lesson";

const head = `O2001 (WALEK)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.8)
G50 S3000
G96 S200 M03
M08
G00 X44. Z0.
G01 X-1.6 F0.15
G00 Z2.
G00 X42.`;

const profile = `N10 G00 X14.
G01 X20. Z-1. F0.1
Z-20.
X28.
X30. Z-21.
Z-39.
G02 X32. Z-40. R1.
G01 X35.
G03 X36. Z-40.5 R0.5
G01 Z-55.
N20 X42.`;

const finish = `G28 U0.
G28 W0.
T0202 (NOZ WYKANCZAJACY VBMT R0.4)
G96 S250 M03
G42 G00 X42. Z2.`;

const tail = `G40 G00 X44. Z5.
M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `${head}
(DOPISZ DWA BLOKI G71: GLEBOKOSC 2, WYCOFANIE 0.5)
(KONTUR N10-N20, NADDATEK 0.4 NA SREDNICY I 0.1 W Z, F0.3)

${profile}
${finish}
(DOPISZ G70 DLA KONTURU N10-N20)

${tail}`;

const solution = starter
        .replace("(DOPISZ DWA BLOKI G71: GLEBOKOSC 2, WYCOFANIE 0.5)\n(KONTUR N10-N20, NADDATEK 0.4 NA SREDNICY I 0.1 W Z, F0.3)\n", "G71 U2. R0.5\nG71 P10 Q20 U0.4 W0.1 F0.3\n")
        .replace("(DOPISZ G70 DLA KONTURU N10-N20)\n", "G70 P10 Q20\n");

/** Drugie ćwiczenie: cykle są gotowe, a kontur trzeba zapisać z rysunku (ten sam wałek co w grafice i na karcie G71). */
const WALEK2 = program(KONTURY.stopnie), KONTUR2 = bloki(KONTURY.stopnie).join("\n");
const starter2 = WALEK2.replace(KONTUR2, "(DOPISZ KONTUR OD N100 DO N200)");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t5_1: LessonDoc = {
  id: "T5.1",
  seoOpis: "Cykl zgrubny G71 i wykańczający G70 na tokarce Fanuc: adresy U, R, P, Q, W, wymagania dla konturu i punkt początkowy cyklu.",
  slug: "t5-1-g71-g70",
  title: "G71, G70: cykl zgrubny i wykańczający",
  minutes: 24,
  goal: "Zastąpisz ręczne przejścia zgrubne cyklem G71, a kontur wykończysz cyklem G70. Kontur zapiszesz tylko raz.",

  theory: [
    { t: "h", x: "Po co cykl", id: "po-co" },
    { t: "p", x: "W lekcji T3.2 pięć przejść zgrubnych zajęło 20 bloków, a każdą średnicę trzeba było obliczyć. Cykl [[G71]] oblicza te przejścia sam. Potrzebuje konturu gotowego przedmiotu, głębokości skrawania i naddatków." },

    { t: "h", x: "Zapis w dwóch blokach", id: "zapis" },
    { t: "code", x: "G71 U2. R0.5\nG71 P10 Q20 U0.4 W0.1 F0.3" },
    { t: "table", head: ["Adres", "Blok", "Znaczenie"], rows: [
      ["**U**", "pierwszy", "głębokość skrawania na stronę"],
      ["**R**", "pierwszy", "wycofanie po każdym przejściu"],
      ["**P**, **Q**", "drugi", "numery N pierwszego i ostatniego bloku konturu"],
      ["**U**", "drugi", "naddatek na wykończenie w osi X, w średnicy"],
      ["**W**", "drugi", "naddatek na wykończenie w osi Z"],
      ["**F**", "drugi", "posuw obróbki zgrubnej"],
    ], caption: "Adres U ma w każdym bloku inne znaczenie: głębokość na stronę albo naddatek w średnicy." },
    { t: "note", kind: "info", x: "Kurs używa zapisu dwublokowego dla sterowania Fanuc w systemie A. Starsze sterowania mogą wymagać jednego bloku z głębokością w adresie D. Zapisu z kursu nie przenosi się na nie wprost." },

    { t: "h", x: "P i Q to numery bloków", id: "p-q" },
    { t: "p", x: "Adresy P i Q nie są wymiarami. `P10` oznacza, że kontur zaczyna się w bloku `N10`, a `Q20`, że kończy się w bloku `N20`. Cykl G70 z tymi samymi adresami wraca do tych samych bloków. Numery wybierasz sam, ale w jednym programie nie mogą się powtórzyć." },
    { t: "p", x: "Dotknij adresu w programie i sprawdź, co oznacza. Grafika używa numerów N100 i N200." },
    { t: "diagram", id: "g71-adresy" },

    { t: "h", x: "Punkt początkowy cyklu", id: "start" },
    { t: "p", x: "Przed cyklem nóż zajmuje punkt początkowy A przed czołem i nad prętem, w kursie X42 Z2. Od niego cykl odlicza kolejne warstwy i do niego wraca. Średnicy pręta cykl nie zna." },
    { t: "p", x: "Zmień punkt początkowy i głębokość U. Sprawdź, ile materiału usuwa pierwsza warstwa." },
    { t: "diagram", id: "t51-warstwy" },

    { t: "h", x: "Jak zbudować kontur", id: "budowa" },
    { t: "p", x: "Kontur to droga noża po gotowym kształcie, zapisana punkt po punkcie od czoła w stronę uchwytu." },
    { t: "ul", items: [
      "**Punkty:** zaznacz na rysunku miejsca, w których kończy się walec, czoło, faza albo łuk. Wypisz ich średnice X i odległości Z od czoła.",
      "**Pierwszy blok** ma numer z adresu P i sam X pierwszej średnicy. Nóż jest wtedy jeszcze przed czołem.",
      "**Następne bloki** prowadzą do kolejnych punktów. Zapisujesz tylko współrzędną, która się zmienia. Faza i stożek mają obie.",
      "**Ostatni blok** ma numer z adresu Q i odsuwa nóż na średnicę punktu początkowego.",
    ] },
    { t: "p", x: "Wybierz przykład i przejdź kontur blok po bloku. Porównaj wymiary na rysunku z zapisem." },
    { t: "diagram", id: "g71-kontur" },

    { t: "h", x: "Wymagania dla konturu", id: "kontur" },
    { t: "ul", items: [
      "**Typ I:** pierwszy blok konturu zawiera ruch tylko w osi X. Średnica nie może maleć, a współrzędna Z nie może wracać w stronę czoła.",
      "**Typ II:** pierwszy blok zawiera obie osie, a kontur może mieć zagłębienia w osi X. Na części sterowań to opcja.",
      "**Funkcje F i S w konturze** działają dopiero w cyklu G70. Cykl G71 używa posuwu ze swojego bloku.",
      "**Korekcję promienia** włączasz przed cyklem G70, a wyłączasz po nim, poza blokami P i Q.",
    ] },
    { t: "p", x: "Kontur wałka z kursu należy do typu I. Wymagania i dostępność typu II sprawdź w instrukcji swojego sterowania." },

    { t: "h", x: "Cykl wykańczający G70", id: "g70" },
    { t: "diagram", id: "t51-layout" },
    { t: "p", x: "Kod [[G70]] z adresami P i Q wykonuje bloki konturu jeden raz, z posuwem zapisanym w konturze. Potem nóż wraca do punktu początkowego. Najczęściej poprzedza go zmiana noża na wykańczający." },
    { t: "note", kind: "info", x: "Naddatek U0.4 zostawia 0,2 mm na stronę. Sandvik Coromant zaleca głębokość co najmniej 2/3 promienia naroża, czyli dla R0,4 ok. 0,27 mm. Przy drganiach albo długim wiórze sprawdź większy naddatek." },
  ],

  worked: {
    title: "Wykonaj wałek cyklami G71 i G70",
    intro: "Zastąp pięć ręcznych przejść z lekcji T3.2 jednym cyklem. Naddatek w osi X pozostaje taki sam, 0,4 mm w średnicy. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "pręt ⌀40 mm, Z0 na czole gotowym"],
      ["Nóż zgrubny", "T0101, CNMG, naroże R0,8, F0.3"],
      ["Nóż wykańczający", "T0202, VBMT, naroże R0,4, F0.1"],
      ["Naddatki", "0,4 mm w średnicy i 0,1 mm w osi Z"],
    ],
    fig: "t51-g71",
    steps: [
      { x: "Ustaw nóż w punkcie początkowym, 1 mm nad prętem i 2 mm przed czołem.", code: "G00 X42.", line: 11 },
      { x: "Podaj głębokość 2 mm na stronę i wycofanie 0,5 mm. Pierwsze przejście ma średnicę \\(42 - 2 \\cdot 2 = 38\\).", code: "G71 U2. R0.5", line: 12 },
      { x: "Wskaż kontur N10–N20, naddatki i posuw. Na końcu cykl przechodzi raz po konturze z naddatkiem.", code: "G71 P10 Q20 U0.4 W0.1 F0.3", line: 13 },
      { x: "Po zmianie noża włącz korekcję na dojeździe i wykonaj kontur na wymiar z rysunku.", code: "G70 P10 Q20", line: 31 },
    ],
    result: "Dwadzieścia bloków z lekcji T3.2 zastąpiły trzy bloki cykli. Zmiana głębokości albo naddatku wymaga teraz poprawienia jednej liczby.",
    story: { program: story, from: 10, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Kontur N10–N20 jest gotowy. Dopisz oba bloki G71 i blok G70. Sprawdzany jest tor całego programu oraz nóż użyty do wykończenia.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\nG71 U2. R0.5\nG71 P10 Q20 U0.4 W0.1 F0.3\n${profile}\n${finish}\nG70 P10 Q20\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["G71", "G70"] },
        { t: "state", nRange: [10, 20], tool: 202, label: "Wykańczanie G70 nożem T0202" },
      ],
      hints: ["Cykl zgrubny to `G71 U2. R0.5`, a pod nim `G71 P10 Q20 U0.4 W0.1 F0.3`.", "Cykl wykańczający to `G70 P10 Q20`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Sprawdź znaczenie adresów i wymagania dla konturu typu I.",
      questions: [
        { kind: "bughunt", q: "Kontur jest przeznaczony dla cyklu G71 typu I. Wskaż blok, który spowoduje alarm.", program: "N10 G00 X14.\nG01 X20. Z-1. F0.1\nZ-20.\nX28.\nX26. Z-25.\nZ-40.\nN20 X42.", answer: 4, why: "W typie I średnica nie może maleć, a X26 następuje po X28. Takie zagłębienie wykonuje się osobnym nożem albo cyklem typu II." },
        { kind: "choice", q: "W drugim bloku G71 zapisano `U4.` zamiast `U0.4`. Co się stanie?", options: ["na wykończenie zostanie 2 mm na stronę", "na wykończenie zostanie 0,2 mm na stronę", "cykl zdejmie warstwy po 4 mm na stronę", "średnice będą o 4 mm za małe"], answer: 0, why: "Adres U w drugim bloku to naddatek w średnicy, więc 4 mm to 2 mm na stronę. Cykl G70 zdejmie go jednym przejściem i przeciąży nóż wykańczający." },
        { kind: "token", q: "Wskaż słowo, które podaje **naddatek w osi X**.", block: "G71 P10 Q20 U0.4 W0.1 F0.3", answer: 3, why: "U0.4 oznacza 0,4 mm w średnicy." },
        { kind: "gap", q: "Cykl startuje z X42, a pręt ma ⌀40. W pierwszym bloku zapisano `U2.`. Ile materiału na stronę usunie pierwsza warstwa?", template: "{0} mm", answers: [["1", "1.0", "1,0"]], why: "Pierwsze przejście ma średnicę \\(42 - 2 \\cdot 2 = 38\\). Pręt ma 40 mm, więc warstwa ma \\((40 - 38) / 2 = 1\\) mm." },
        { kind: "choice", q: "Sterowanie Fanuc 0i-F ma cykl G71 z typem I i II. Pierwszy blok konturu to `N10 G01 X14. Z0.`. Jak odczyta go sterowanie?", options: ["jako kontur typu II", "jako kontur typu I", "jako blok bez ruchu", "jako naddatek w osi Z"], answer: 0, why: "Blok zawiera obie osie, a po tym sterowanie rozpoznaje typ II. W typie I pierwszy blok ma ruch tylko w osi X." },
      ],
    },
    {
      kind: "task",
      mode: "lathe",
      intro: "Teraz cykle są gotowe, a kontur zapisujesz z wymiarów. Sprawdzany jest tor, więc możesz powtórzyć G01 w każdym bloku.",
      brief: [
        "Stopień ⌀30 o długości 20 mm od czoła.",
        "Stopień ⌀48, koniec 40 mm od czoła.",
        "Pręt ⌀60, punkt początkowy X62 Z2, posuw wykańczający 0,15 mm/obr.",
      ],
      starter: starter2,
      checks: [
        { t: "cut", reference: WALEK2, tolerance: 0.05 },
        { t: "require", codes: ["G71", "G70"] },
      ],
      hints: ["Pierwszy blok to `N100 G00 X30.`, bez współrzędnej Z.", "Dalej `G01 Z-20. F0.15`, `X48.` i `Z-40.`.", "Ostatni blok odsuwa nóż nad pręt: `N200 X62.`."],
      solution: WALEK2,
    },
  ],

  pitfalls: [
    { title: "Punkt początkowy poniżej średnicy pręta", danger: true, x: "Cykl wywołano z X38 przy pręcie ⌀40. Pierwsze przejście ma średnicę 34 mm i usuwa 3 mm na stronę zamiast 2 mm. Ostrze jest przeciążone. Zacznij nad prętem, na przykład z X42." },
    { title: "Pomylone znaczenia adresu U", x: "W pierwszym bloku zapisano `G71 U0.4 R0.5`. Adres U oznacza tam głębokość, więc cykl wykonuje pięć razy więcej przejść." },
    { title: "Zagłębienie w konturze typu I", x: "Podcięcie pod gwint wpisano między N10 i N20. Średnica maleje, dlatego sterowanie zgłasza alarm. Rowek wykonuje się osobnym nożem, co pokazuje moduł T6." },
    { title: "Brak bloku N20", x: "Cykl ma adres Q20, ale w programie nie ma bloku N20. Sterowanie nie znajdzie końca konturu i zgłosi alarm." },
  ],

  controllers: {
    rows: [
      ["Obróbka zgrubna wzdłużna", "`G71`, dwa bloki", "`CYCLE95` albo `CYCLE952`"],
      ["Wykończenie konturu", "`G70 P… Q…`", "ten sam cykl z innym rodzajem obróbki"],
      ["Zapis konturu", "bloki N w programie", "podprogram albo bloki między etykietami"],
    ],
    note: "Cykle SINUMERIK mają inne parametry. Opisuje je lekcja T5.3.",
  },

  quiz: [
    { kind: "choice", review: "T4.2", q: "Nóż zewnętrzny toczy w stronę uchwytu. Oś Z jest skierowana w prawo, a oś X w górę. Jaki ma kierunek ostrza?", options: ["3", "2", "8", "0"], answer: 0, why: "Punkt P leży niżej i bliżej uchwytu niż środek naroża." },
    { kind: "choice", q: "Co oznacza adres U w **pierwszym** bloku G71?", options: ["głębokość skrawania na stronę", "naddatek na wykończenie w średnicy", "przyrost współrzędnej X w średnicy", "posuw obróbki zgrubnej na obrót"], answer: 0, why: "Naddatek podaje adres U w drugim bloku." },
    { kind: "choice", q: "Co robi cykl G71 z blokami konturu N10–N20?", options: ["oblicza z nich przejścia zgrubne", "wykonuje je po każdym przejściu", "pomija je aż do końca programu", "zapisuje je jako podprogram"], answer: 0, why: "Kontur na gotowo wykonuje dopiero cykl G70." },
    { kind: "gap", q: "Na wykończenie ma zostać 0,2 mm na stronę. Co zapiszesz w drugim bloku G71?", template: "U{0}", answers: [["0.4", "0,4", ".4"]], why: "Naddatek w adresie U podaje się w średnicy: \\(2 \\cdot 0,2 = 0,4\\) mm." },
    { kind: "choice", q: "Gdzie znajduje się nóż po zakończeniu cyklu G70?", options: ["w punkcie początkowym cyklu", "w ostatnim punkcie konturu", "w punkcie zerowym przedmiotu", "w punkcie referencyjnym"], answer: 0, why: "Cykl wraca do punktu, z którego go wywołano." },
    { kind: "order", q: "Ułóż bloki w kolejności programu.", items: ["G70 P10 Q20", "G71 P10 Q20 U0.4 W0.1 F0.3", "N10 G00 X14.", "G71 U2. R0.5", "N20 X42."], answer: [3, 1, 2, 4, 0], why: "Najpierw dwa bloki G71, potem kontur N10–N20, a na końcu G70." },
  ],

  summary: [
    "Pierwszy blok G71 podaje głębokość U na stronę i wycofanie R. Drugi podaje numery bloków konturu P i Q, naddatki U i W oraz posuw F.",
    "Kontur zapisujesz punkt po punkcie od czoła w stronę uchwytu. W bloku podajesz tylko współrzędną, która się zmienia.",
    "Cykl odlicza warstwy od punktu początkowego. Punkt ten powinien leżeć nad prętem i przed czołem.",
    "W konturze typu I pierwszy blok ma ruch tylko w osi X, średnica nie maleje, a Z nie wraca w stronę czoła.",
    "Cykl G70 wykonuje ten sam kontur jeden raz, z posuwem zapisanym w konturze.",
  ],

  sources: [
    { id: "fanuc", where: "cykle wielokrotne G71 i G70 na tokarce, typy I i II konturu", loc: "rozdz. 3.2, tab. 3.2, s. 77; rozdz. 4, s. 90; typy I i II: parametry 5105#1/#2, rozdz. 7.2.22, s. 236" },
    { id: "fanuc-0if-tokarka", where: "wybór typu po pierwszym bloku konturu, wymagania dla konturu, F i S w G70, korekcja promienia poza blokami P–Q", loc: "rozdz. 4.2.1, s. 53–63; rozdz. 4.2.4, s. 74" },
    { id: "sandvik-toczenie-poradnik", where: "głębokość skrawania co najmniej 2/3 promienia naroża", loc: "s. 6" },
    { id: "sinumerik", where: "CYCLE95, CYCLE952: porównanie" },
  ],
};
