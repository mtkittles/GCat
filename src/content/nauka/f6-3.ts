import type { LessonDoc } from "@/lib/lesson";

const helix = `G03 I-4. Z-1.
G03 I-4. Z-2.
G03 I-4. Z-3.
G03 I-4. Z-4.
G03 I-4. F400`;

const starter = `O1008 (KIESZEN FI20)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10)
G00 G43 H1 Z50.
S2500 M03
M08
G00 X64. Y25.
G00 Z5.
G01 Z0. F200
(DOPISZ SPIRALE: 4 ZWOJE PO 1 MM WOKOL X60 Y25 I PELNY OKRAG NA DNIE)

G41 D1 G01 X63. Y18.
G03 X70. Y25. R7.
(DOPISZ PELNY OKRAG WYKANCZAJACY PO SCIANIE FI20)

G03 X63. Y32. R7.
G40 G01 Y25.
G00 Z5.
M09
M05
M30`;

const solution = starter
        .replace("(DOPISZ SPIRALE: 4 ZWOJE PO 1 MM WOKOL X60 Y25 I PELNY OKRAG NA DNIE)\n", `${helix}\n`)
        .replace("(DOPISZ PELNY OKRAG WYKANCZAJACY PO SCIANIE FI20)\n", "G03 I-10.\n");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f6_3: LessonDoc = {
  id: "F6.3",
  seoOpis: "Kieszeń okrągła: wejście po linii śrubowej G03 z ruchem w osi Z, kąt wejścia, promień toru, posuw na krawędzi freza i ściana z korekcją G41.",
  slug: "f6-3-kieszen-okragla",
  title: "Kieszeń okrągła",
  minutes: 18,
  goal: "Zaprogramujesz kieszeń okrągłą z wejściem po linii śrubowej i wykończysz jej ścianę pełnym okręgiem z korekcją promienia.",

  theory: [
    { t: "h", x: "Wejście po linii śrubowej", id: "spirala" },
    { t: "p", x: "[[Interpolacja śrubowa]] łączy ruch po okręgu z równoczesnym ruchem w osi Z. Środek freza porusza się wtedy po **linii śrubowej**. W warsztacie i w komentarzach programów taki ruch nazywa się spiralą. W zapisie to blok pełnego okręgu z lekcji F3.4 uzupełniony o adres Z." },
    { t: "code", x: "G03 I-4. Z-1.   (PELNY OKRAG WOKOL SRODKA, 1 MM W GLAB)", caption: "Jeden blok wykonuje jeden zwój. Adres I podaje położenie środka okręgu względem punktu początkowego." },
    { t: "p", x: "Takie wejście obciąża frez równomierniej niż rampa, bo ruch nie zmienia zwrotu na końcu odcinka. Potrzebuje jednak miejsca na okrąg, dlatego stosuje się ją głównie w kieszeniach okrągłych i szerokich." },

    { t: "h", x: "Kąt wejścia i promień toru", id: "kat" },
    { t: "p", x: "Kąt wejścia obliczasz jak kąt rampy. Długością odcinka jest teraz obwód okręgu, po którym porusza się środek freza." },
    { t: "wzor", f: "\\alpha = \\arctan\\frac{P}{2\\pi r}", legend: "\\alpha — kąt wejścia; P — zejście w osi Z na jeden zwój [mm]; r — promień toru środka freza [mm]", caption: "Kąt wejścia po linii śrubowej" },
    { t: "wzor", f: "2\\pi \\cdot 4 \\approx 25,1\\ \\text{mm} \\\\ \\alpha = \\arctan\\frac{1}{25,1} \\approx 2,3^{\\circ}", caption: "Obwód toru; Kąt wejścia w płytce", kind: "obliczenie" },
    { t: "p", x: "Przy wejściu w pełny materiał promień toru musi spełnić dwa warunki. Jest mniejszy niż promień freza, bo inaczej na środku kieszeni zostaje nieobrobiony rdzeń. Suma promienia toru i promienia freza jest mniejsza niż promień kieszeni o naddatek na wykończenie." },
    { t: "p", x: "W płytce promień toru to 4 mm, a promień freza 5 mm. Frez usuwa materiał do promienia 9 mm. Kieszeń ma promień 10 mm, więc na ścianie zostaje 1 mm." },
    { t: "diagram", id: "f63-kat" },
    { t: "note", kind: "warn", x: "Dopuszczalny kąt wejścia i najmniejszą średnicę otworu podaje katalog freza. Zależą od tego, czy ostrza na czole sięgają do osi narzędzia." },

    { t: "h", x: "Posuw przy wejściu", id: "posuw" },
    { t: "p", x: "Bez korekcji promienia posuw F dotyczy środka freza. Krawędź freza przy ścianie zatacza większy okrąg w tym samym czasie, więc porusza się szybciej:" },
    { t: "wzor", f: "v_{fm} = v_f \\cdot \\frac{r + R}{r}", legend: "v_{fm} — posuw krawędzi freza przy ścianie [mm/min]; v_f — posuw środka freza, czyli wartość F [mm/min]; r — promień toru środka freza [mm]; R — promień freza [mm]", caption: "Posuw na krawędzi" },
    { t: "wzor", f: "v_{fm} = 200 \\cdot \\frac{4 + 5}{4} = 450\\ \\text{mm/min}", caption: "Wejście w płytce", kind: "obliczenie" },
    { t: "p", x: "Dlatego dla zwojów wpisuje się mniejszą wartość F niż dla toru prostego. W programie płytki to F200 zamiast F400." },

    { t: "h", x: "Wykończenie ściany", id: "wykonczenie" },
    { t: "ol", items: [
      "Włącz korekcję G41 na odcinku prostym, w wybranej już części kieszeni.",
      "Dojdź do ściany łukiem stycznym R7. Jego promień jest większy niż promień freza (5 mm) i mniejszy niż promień kieszeni (10 mm).",
      "Wykonaj pełny okrąg `G03 I-10.`. Obieg jest przeciwny do ruchu wskazówek zegara, czyli współbieżny.",
      "Odsuń frez łukiem R7 i wyłącz korekcję na odcinku prostym.",
    ] },

    { t: "h", x: "Średnica w tolerancji", id: "wymiar" },
    { t: "p", x: "Średnicę kieszeni zmieniasz wartością w rejestrze D. Większa wartość odsuwa frez od ściany, więc kieszeń jest mniejsza. Na konturze zewnętrznym z lekcji F4.2 było odwrotnie." },
    { t: "p", x: "Zmiana D o 0,02 mm zmienia średnicę o 0,04 mm, bo frez odsuwa się od ściany po obu stronach. Jeżeli kieszeń ma średnicę 20,04 mm zamiast 20,00 mm, zwiększ D o 0,02 mm." },
  ],

  worked: {
    title: "Kieszeń ⌀20 w płytce",
    intro: "W płytce nie ma otworu wstępnego. Frez schodzi więc po linii śrubowej, a potem obrabia ścianę pełnym okręgiem z korekcją. Rysunek pokazuje kieszeń z góry i kolejne odcinki toru.",
    data: [
      ["Kieszeń", "⌀20 mm, środek X60 Y25, głębokość 4 mm, Z0 na górnej powierzchni płytki"],
      ["Narzędzie", "frez ⌀10 mm, w rejestrze D1 promień 5,0 mm"],
      ["Naddatek po wejściu", "1 mm na stronę"],
    ],
    fig: "f63-circle",
    steps: [
      { x: "Ustaw frez 4 mm od środka kieszeni, w kierunku X+.", code: "G00 X64. Y25.", line: 9 },
      { x: "Wykonaj cztery zwoje po 1 mm i pełny okrąg na dnie. Środek okręgu leży 4 mm w kierunku X−: I = 60 − 64 = −4.", code: "G03 I-4. Z-1.", line: 12, lineTo: 16 },
      { x: "Włącz korekcję na odcinku prostym i dojdź do ściany łukiem R7.", code: "G41 D1 G01 X63. Y18.", line: 18, lineTo: 19 },
      { x: "Wykonaj pełny okrąg po ścianie. Środek leży 10 mm w kierunku X− od punktu X70.", code: "G03 I-10.", line: 20 },
      { x: "Odsuń frez łukiem R7 i wyłącz korekcję.", code: "G03 X63. Y32. R7.", line: 22, lineTo: 23 },
    ],
    result: "Cztery zwoje różnią się tylko wartością Z. W lekcji F7.1 zastąpisz je podprogramem wywołanym cztery razy.",
    story: { program: story, from: 8, part: { cx: 60, cy: 25, d: 20 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Najazd i odjazd są już zapisane. Dopisz zwoje linii śrubowej i pełny okrąg wykańczający.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\nG00 X64. Y25.\nG00 Z5.\nG01 Z0. F200\n${helix}\nG41 D1 G01 X63. Y18.\nG03 X70. Y25. R7.\nG03 I-10.\nG03 X63. Y32. R7.\nG40 G01 Y25.\nG00 Z5.`, tolerance: 0.05 },
        { t: "require", codes: ["G03", "G41"] },
      ],
      hints: ["Pierwszy zwój to `G03 I-4. Z-1.`. W następnych zmienia się tylko Z, aż do `Z-4.`. Dno wyrównuje `G03 I-4. F400`.", "Okrąg po ścianie zapisz jako `G03 I-10.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz kąt wejścia i dobierz łuk najazdu.",
      questions: [
        { kind: "gap", q: "Środek freza porusza się po okręgu o promieniu 5 mm i schodzi o 1,5 mm na jeden zwój. Oblicz kąt wejścia z dokładnością do 0,1°.", template: "{0}°", answers: [["2.7", "2,7"]], why: "Obwód to \\(2\\pi \\cdot 5 \\approx 31,4\\) mm, więc \\(\\alpha = \\arctan\\frac{1,5}{31,4} \\approx 2,7^{\\circ}\\)." },
        { kind: "choice", q: "W przykładzie użyto freza ⌀16 mm zamiast ⌀10 mm, a zwoje `G03 I-4.` pozostawiono. Jaką średnicę wybierze frez w kieszeni ⌀20 mm?", options: ["24 mm", "20 mm", "18 mm", "16 mm"], answer: 0, why: "Frez sięga do promienia 4 + 8 = 12 mm, czyli średnicy 24 mm. Wcina się w ścianę o 2 mm na stronę." },
        { kind: "choice", q: "Kieszeń ma średnicę 30 mm, a frez 12 mm. Który promień łuku najazdu z korekcją jest poprawny?", options: ["10 mm", "5 mm", "6 mm", "16 mm"], answer: 0, why: "Promień łuku musi być większy niż promień freza (6 mm) i mniejszy niż promień kieszeni (15 mm)." },
        { kind: "gap", q: "Kieszeń ma mieć średnicę 25,00 mm, a pomiar wykazał 25,06 mm. O ile milimetrów zwiększysz wartość w rejestrze D?", template: "{0} mm", answers: [["0.03", "0,03", "+0.03", "+0,03"]], why: "Średnica jest za duża o 0,06 mm. Zmiana D działa po obu stronach, więc wystarcza połowa." },
        { kind: "gap", q: "Promień toru środka freza wynosi 4 mm, promień freza 6 mm, a w programie jest F150. Oblicz posuw krawędzi freza przy ścianie w mm/min.", template: "{0}", answers: [["375"]], why: "\\(v_{fm} = 150 \\cdot \\frac{4 + 6}{4} = 375\\) mm/min." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zbyt duże zejście na zwój", danger: true, x: "Zejście 3 mm przy promieniu toru 4 mm daje kąt ok. 7°. Czoło freza przejmuje wtedy dużą część skrawania i narzędzie może się wykruszyć." },
    { title: "Promień toru większy niż promień freza", x: "Na środku kieszeni zostaje rdzeń. Program nie zgłasza błędu, a frez może uderzyć w rdzeń w następnym przejściu." },
    { title: "Łuk najazdu mniejszy niż promień freza", x: "Łuk R4 przy frezie o promieniu 5 mm nie ma toru dla środka narzędzia. Sterowanie zgłasza alarm korekcji." },
    { title: "Zła zmiana wartości D", x: "Kieszeń jest za duża, a operator zmniejsza D tak jak przy konturze zewnętrznym. Frez zbliża się do ściany i średnica jeszcze rośnie." },
    { title: "Okrąg wykańczający z kodem G02", danger: true, x: "Obieg zgodny z ruchem wskazówek zegara z aktywnym kodem G41 ustawia frez po zewnętrznej stronie ściany. Narzędzie wcina się w przedmiot." },
  ],

  controllers: {
    rows: [
      ["Ruch po linii śrubowej", "`G02` albo `G03` z adresem Z, każdy zwój w osobnym bloku", "`G2` albo `G3` z adresem Z, kilka zwojów w jednym bloku z `TURN=`"],
      ["Kieszeń okrągła", "ruchy zapisane ręcznie, Manual Guide i albo CAM", "cykl `POCKET4(…)`"],
      ["Pełny okrąg", "`G03 I…` bez X i Y", "`G3 I…` bez X i Y"],
    ],
    note: "Na sterowaniu SINUMERIK adres `TURN=3` dodaje do łuku trzy pełne zwoje. Na sterowaniu Fanuc zapisujesz każdy zwój osobno albo używasz podprogramu.",
  },

  quiz: [
    { kind: "choice", review: "F6.2", q: "Jaki naddatek zostanie na ścianie, gdy środek freza ⌀10 mm porusza się 6 mm od niej?", options: ["1 mm", "4 mm", "6 mm", "0 mm"], answer: 0, why: "Krawędź freza znajduje się 5 mm od jego środka, więc do ściany zostaje 6 − 5 = 1 mm." },
    { kind: "choice", q: "Czym blok jednego zwoju linii śrubowej różni się od bloku pełnego okręgu?", options: ["ma dodatkowo adres Z", "ma adres R zamiast I", "zaczyna się od kodu G01", "nie podaje środka okręgu"], answer: 0, why: "Ruch w osi Z zamienia okrąg w zwój linii śrubowej." },
    { kind: "gap", q: "Zwój zaczyna się w punkcie X65 Y30, a środek kieszeni to X60 Y30. Jaką wartość ma adres I?", template: "I{0}", answers: [["-5", "−5"]], why: "I to różnica współrzędnych X środka i punktu początkowego: 60 − 65 = −5." },
    { kind: "gap", q: "Środek freza ⌀10 mm porusza się po linii śrubowej o promieniu 3 mm w kieszeni ⌀20 mm. Ile milimetrów naddatku na stronę zostaje na ścianie?", template: "{0} mm", answers: [["2"]], why: "Frez sięga do promienia 3 + 5 = 8 mm, a ściana leży na promieniu 10 mm." },
    { kind: "choice", q: "Dlaczego dla zwojów bez korekcji promienia wpisuje się mniejszy posuw F niż dla toru prostego?", options: ["krawędź freza przy ścianie porusza się szybciej niż jego środek", "środek freza porusza się szybciej niż jego krawędź", "wrzeciono obraca się wolniej podczas ruchu po okręgu", "sterowanie podwaja posuw w każdym bloku z adresem Z"], answer: 0, why: "Krawędź pokonuje dłuższą drogę w tym samym czasie, więc posuw na ostrze rośnie." },
    { kind: "token", q: "Wskaż blok, który **wykańcza ścianę** kieszeni.", block: "G03 I-4. Z-4. | G03 X70. Y25. R7. | G03 I-10.", answer: 2, why: "Punkt początkowy leży na ścianie, 10 mm od środka kieszeni. Blok wykonuje więc pełny okrąg po ścianie ⌀20 mm." },
  ],

  summary: [
    "Linia śrubowa to ruch po okręgu G02 albo G03 połączony z ruchem w osi Z.",
    "Kąt wejścia obliczasz z zejścia na zwój i obwodu toru środka freza.",
    "Przy wejściu w pełny materiał promień toru jest mniejszy niż promień freza, a na ścianie zostaje naddatek.",
    "Bez korekcji krawędź freza przy ścianie porusza się szybciej niż jego środek, więc F jest mniejsze.",
    "Większa wartość D zmniejsza średnicę kieszeni.",
  ],

  sources: [
    { id: "sandvik-rampa", where: "wejście po linii śrubowej zamiast po rampie, posuw środka freza i posuw na obwodzie" },
    { id: "tungaloy-helisa", where: "kąt wejścia z obwodu toru, przeliczenie posuwu środka freza" },
    { id: "sandvik-rampowanie", where: "największa średnica otworu przy wejściu po linii śrubowej, rdzeń na środku" },
    { id: "fanuc", where: "interpolacja śrubowa G02 i G03 z osią Z", loc: "rozdz. 3.1, tab. 3.1, s. 71" },
    { id: "sinumerik", where: "G2 i G3 z adresem TURN" },
    { id: "sinumerik-cycles", where: "POCKET4" },
  ],
};
