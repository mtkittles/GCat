import type { LessonDoc } from "@/lib/lesson";
import { T3_FIN_HEAD, T3_TAIL } from "./t3-common";

const arcs = `Z-39.
G02 X32. Z-40. R1.
G01 X35.
G03 X36. Z-40.5 R0.5`;

const starter = `${T3_FIN_HEAD}
G00 X14. Z2.
G01 X20. Z-1. F0.1
Z-20.
X28.
X30. Z-21.
(DOPISZ STOPIEN Z PROMIENIAMI R1 I R0.5)
(FI30 DO LUKU, LUK R1, CZOLO, LUK R0.5)

G01 Z-55.
X42.
G00 Z2.
${T3_TAIL}`;

const solution = starter.replace("(DOPISZ STOPIEN Z PROMIENIAMI R1 I R0.5)\n(FI30 DO LUKU, LUK R1, CZOLO, LUK R0.5)\n", `${arcs}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t3_3: LessonDoc = {
  id: "T3.3",
  seoOpis: "G02 i G03 na tokarce: kierunek łuku w płaszczyźnie G18, promień wklęsły i wypukły na stopniu wałka oraz głowica przednia i tylna.",
  slug: "t3-3-g02-g03-glowica",
  title: "G02, G03: łuki na tokarce",
  minutes: 15,
  goal: "Zaprogramujesz promień wklęsły i wypukły na stopniu wałka. Wybierzesz kierunek łuku bez względu na położenie głowicy.",

  theory: [
    { t: "h", x: "Łuk w płaszczyźnie ZX", id: "g18" },
    { t: "p", x: "Toczenie odbywa się w płaszczyźnie [[G18]], więc kody [[G02]] i [[G03]] opisują łuki w osiach Z i X. Blok podaje punkt końcowy oraz promień R. Łuk zaczyna się w bieżącym położeniu noża." },
    { t: "p", x: "Współrzędna X punktu końcowego jest średnicą, a R promieniem. Łuk 90° o promieniu 1 mm zmienia więc średnicę o 2 mm, a współrzędną Z o 1 mm. Zamiast R możesz podać położenie środka łuku adresami I w osi X oraz K w osi Z." },

    { t: "h", x: "Kierunek łuku", id: "kierunek" },
    { t: "p", x: "Kod G02 oznacza łuk zgodny z ruchem wskazówek zegara, a G03 przeciwny. Kierunek oceniasz, patrząc od strony Y+ na płaszczyznę ZX. Tak właśnie narysowano rysunki w kursie: oś Z w prawo, oś X w górę." },
    { t: "table", head: ["Miejsce na wałku", "Ruch w stronę uchwytu", "Ruch w stronę konika"], rows: [
      ["promień wklęsły w narożu stopnia", "`G02`", "`G03`"],
      ["zaokrąglenie krawędzi stopnia", "`G03`", "`G02`"],
    ], caption: "Dotyczy powierzchni zewnętrznej i stopnia, którego średnica rośnie w stronę uchwytu." },
    { t: "p", x: "Wybierz na rysunku naroże, kierunek ruchu i kod. Punkty końcowe i promień pozostają takie same, a zmienia się strona, w którą łuk jest wygięty." },
    { t: "diagram", id: "t33-kier" },

    { t: "h", x: "Głowica przednia i tylna", id: "glowica" },
    { t: "p", x: "Na tokarce z głowicą przednią oś X jest skierowana do operatora. Z jego miejsca łuk G02 wygląda więc na przeciwny do ruchu wskazówek zegara. Kod w programie się nie zmienia, bo kierunek oceniasz w układzie osi, a nie z miejsca operatora." },
    { t: "note", kind: "warn", x: "Kody G02 i G03 są modalne. Po łuku zapisz `G01` przed następnym odcinkiem prostym. Sam blok `Z-55.` sterowanie potraktuje jak łuk bez promienia i może zgłosić alarm." },

    { t: "h", x: "Promień na wałku bez korekcji ostrza", id: "bez-korekcji" },
    { t: "p", x: "Program określa położenie teoretycznego wierzchołka ostrza, a płytka ma zaokrąglone naroże. Bez korekcji promienia zmienia to wielkość łuku na przedmiocie. Promień wklęsły jest większy o promień naroża, a wypukły o tyle samo mniejszy." },
    { t: "table", head: ["Łuk w programie", "Nóż R0,4 bez korekcji", "Z korekcją G42"], rows: [
      ["wklęsły R1", "R1 + 0,4 = R1,4", "R1"],
      ["wypukły R0,5", "R0,5 − 0,4 = R0,1", "R0,5"],
    ], caption: "Promienie na przedmiocie. Korekcję włączysz w lekcji T4.1, a program konturu pozostanie bez zmian." },
  ],

  worked: {
    title: "Zapisz promienie na stopniu ⌀30 i ⌀36",
    intro: "Na rysunku wałka stopień ma teraz promień w narożu i zaokrągloną krawędź. Zapisz ten fragment konturu, gdy nóż przesuwa się od czoła w stronę uchwytu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Stopień", "czoło na Z−40, między ⌀30 a ⌀36"],
      ["Naroże wklęsłe", "R1, między ⌀30 a czołem stopnia"],
      ["Krawędź", "R0,5, między czołem stopnia a ⌀36"],
      ["Widok", "Z w prawo, X w górę, głowica za osią obrotu"],
    ],
    fig: "t33-arcs",
    steps: [
      { x: "Zakończ toczenie ⌀30 1 mm przed czołem stopnia. Tam zaczyna się łuk.", code: "Z-39.", line: 13 },
      { x: "Wykonaj łuk wklęsły zgodny z ruchem wskazówek zegara. Średnica końcowa: 30 + 2 = 32.", code: "G02 X32. Z-40. R1.", line: 14 },
      { x: "Tocz czoło stopnia do początku zaokrąglenia: 36 − 1 = 35.", code: "G01 X35.", line: 15 },
      { x: "Zaokrąglij krawędź łukiem przeciwnym. Kończy się na pełnej średnicy, 0,5 mm dalej w osi Z.", code: "G03 X36. Z-40.5 R0.5", line: 16 },
    ],
    result: "Po łuku program wraca do ruchu prostego blokiem `G01 Z-55.`. Jest to docelowy kontur wykańczający wałka. Właściwe promienie da on dopiero z korekcją ostrza.",
    story: { program: story, from: 12, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz fragment stopnia z promieniem R1 w narożu i R0,5 na krawędzi. Sprawdzany jest tor oraz użycie kodów G02 i G03.",
      starter,
      checks: [
        { t: "cut", reference: `${T3_FIN_HEAD}\nG00 X14. Z2.\nG01 X20. Z-1. F0.1\nZ-20.\nX28.\nX30. Z-21.\n${arcs}\nG01 Z-55.\nX42.\nG00 Z2.`, tolerance: 0.05 },
        { t: "require", codes: ["G02", "G03"] },
      ],
      hints: ["Pierwszy łuk poprzedza blok `Z-39.`, a sam łuk to `G02 X32. Z-40. R1.`.", "Dalej zapisz `G01 X35.` i `G03 X36. Z-40.5 R0.5`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Wybierz kierunek łuku i oblicz punkt końcowy. X jest średnicą, Z0 leży na czole, a średnica rośnie w stronę uchwytu.",
      questions: [
        { kind: "choice", q: "Nóż przesuwa się od czoła w stronę uchwytu. Którym kodem zapiszesz promień wklęsły między ⌀24 a czołem stopnia ⌀30?", options: ["`G02`", "`G03`", "`G01`", "`G04`"], answer: 0, why: "Przy osi Z w prawo i osi X w górę łuk wklęsły przebiega wtedy zgodnie z ruchem wskazówek zegara." },
        { kind: "choice", q: "W przykładzie zamiast `G02 X32. Z-40. R1.` zapisano `G03 X32. Z-40. R1.`. Co powstanie w narożu?", options: ["wypukły nadmiar materiału", "zbyt głębokie wcięcie w czoło", "ten sam promień wklęsły", "ostre naroże bez promienia"], answer: 0, why: "Punkty i promień są takie same, ale środek łuku wypada w rogu stopnia. Tor omija naroże z zewnątrz i zostawia w nim materiał." },
        { kind: "gap", q: "Czop ⌀24 mm łączy się z czołem stopnia na Z−30 łukiem wklęsłym R2. Podaj punkt końcowy łuku przy ruchu w stronę uchwytu.", template: "X{0} Z{1}", answers: [["28"], ["-30"]], why: "\\(24 + 2 \\cdot 2 = 28\\). Łuk kończy się na czole stopnia." },
        { kind: "choice", q: "Program wałka przenosisz na tokarkę z głowicą przednią. Jej osie X i Z są skonfigurowane tak samo. Co robisz z kodami łuków?", options: ["pozostawiasz je bez zmian", "zamieniasz G02 na G03 i odwrotnie", "zmieniasz znak promienia R", "zmieniasz płaszczyznę na G19"], answer: 0, why: "Kierunek łuku wynika z układu osi. Zmienia się tylko widok z miejsca operatora." },
        { kind: "gap", q: "Zaokrąglenie wypukłe w programie ma R2. Nóż ma naroże R0,8, a korekcja promienia jest wyłączona. Jaki promień powstanie na przedmiocie?", template: "R{0}", answers: [["1.2", "1,2"]], why: "Promień wypukły zmniejsza się o promień naroża: 2 − 0,8 = 1,2." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zamiana kodu po ocenie z miejsca operatora", danger: true, x: "Operator widzi łuk przy głowicy przedniej jako odwrotny i zmienia G02 na G03. W narożu wklęsłym zostaje nadmiar materiału. Przy zaokrągleniu krawędzi ta sama pomyłka powoduje wcięcie w przedmiot." },
    { title: "Średnica w adresie R", x: "Promień 1 mm zapisano jako `R2.`. Łuk o promieniu 2 mm też łączy te punkty, więc sterowanie wykona go bez alarmu. Na wałku powstanie jednak inny kształt." },
    { title: "Brak G01 po łuku", x: "Po zaokrągleniu zapisano samo `Z-55.`. Nadal działa G03, a blok nie zawiera promienia. Sterowanie może zgłosić alarm. Przed odcinkiem prostym zapisz `G01`." },
    { title: "Adres J zamiast K", x: "Środek łuku zapisano adresami I oraz J, jak na frezarce. W płaszczyźnie G18 jego położenie podają I oraz K." },
  ],

  controllers: {
    rows: [
      ["Łuk przez punkt końcowy i promień", "`G02` `G03` z adresem `R`", "`G2` `G3` z adresem `CR=`"],
      ["Łuk przez położenie środka", "adresy `I` oraz `K`", "adresy `I` oraz `K`"],
      ["Wartość I", "promieniowo", "promieniowo, a z `I=AC(…)` zależnie od trybu średnicowego"],
    ],
    note: "Na obu sterowaniach kierunek łuku nie zależy od położenia głowicy, jeżeli osie są skonfigurowane tak samo. W trybie ISO sterowanie SINUMERIK przyjmuje także adres R.",
  },

  quiz: [
    { kind: "gap", review: "T3.2", q: "Nóż zmniejsza średnicę z 40 na 35 mm jednym przejściem. Oblicz głębokość skrawania ap.", template: "{0} mm", answers: [["2.5", "2,5"]], why: "Różnica średnic to 40 − 35 = 5 mm, a połowa to 2,5 mm." },
    { kind: "choice", q: "W której płaszczyźnie sterowanie wykonuje łuki podczas toczenia?", options: ["G17, czyli XY", "G18, czyli ZX", "G19, czyli YZ", "w każdej z tych trzech"], answer: 1, why: "Nóż porusza się w osiach Z i X." },
    { kind: "choice", q: "Średnica rośnie w stronę uchwytu, a nóż przesuwa się w tę samą stronę. Którym kodem zaokrąglisz krawędź stopnia?", options: ["`G02`", "`G03`", "`G01`", "`G00`"], answer: 1, why: "Przy osi Z w prawo i osi X w górę zaokrąglenie krawędzi przebiega przeciwnie do ruchu wskazówek zegara." },
    { kind: "gap", q: "Zaokrąglenie R0,5 kończy się na ⌀36. Na jakiej średnicy czoła stopnia się zaczyna?", template: "X{0}", answers: [["35"]], why: "\\(36 - 2 \\cdot 0,5 = 35\\)." },
    { kind: "choice", q: "Którymi adresami podajesz na tokarce położenie środka łuku?", options: ["I oraz J", "I oraz K", "J oraz K", "U oraz W"], answer: 1, why: "W płaszczyźnie G18 adres I dotyczy osi X, a K osi Z." },
    { kind: "choice", q: "Po bloku `G03 X36. Z-40.5 R0.5` nóż ma toczyć ⌀36 do Z−55. Jak zapiszesz następny blok?", options: ["`Z-55.`", "`G01 Z-55.`", "`G03 Z-55.`", "`G00 Z-55.`"], answer: 1, why: "Kod G03 jest modalny, więc ruch prosty trzeba włączyć kodem G01." },
  ],

  summary: [
    "Na tokarce łuki leżą w płaszczyźnie G18. X jest średnicą, a R promieniem.",
    "Kierunek oceniasz przy osi Z w prawo i osi X w górę. Położenie głowicy go nie zmienia.",
    "Przy ruchu w stronę uchwytu naroże wklęsłe stopnia to G02, a zaokrąglenie krawędzi G03.",
    "Bez korekcji ostrza promień wklęsły jest większy, a wypukły mniejszy o promień naroża.",
    "Po łuku zapisujesz G01 przed następnym odcinkiem prostym.",
  ],

  sources: [
    { id: "fanuc", where: "interpolacja kołowa na tokarce, G18, I i K", loc: "rozdz. 3.2, tab. 3.2, s. 75; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "G2/G3 na tokarce, CR=" },
    { id: "sinumerik-840d-nc", where: "przykład toczenia: I przyrostowo jako promień, I=AC(…) w trybie średnicowym jako średnica", loc: "rozdz. 2.9.6" },
  ],
};
