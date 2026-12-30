import type { LessonDoc } from "@/lib/lesson";
import { T1_TOOL } from "./t1-common";

const motion = `${T1_TOOL}
G01 X36. F0.2
Z-55.
X42.
G00 Z2.
M09
M05`;

const starter = `O2003 (BLOK STARTOWY)
(DOPISZ BLOK STARTOWY I PUNKT ZEROWY)

${motion}
(DOPISZ ODJAZD W X, ODJAZD W Z I KONIEC)
`;

const solution = starter
        .replace("(DOPISZ BLOK STARTOWY I PUNKT ZEROWY)\n\n", "G18 G21 G40 G80 G99\nG54\n")
        .replace("(DOPISZ ODJAZD W X, ODJAZD W Z I KONIEC)\n", "G28 U0.\nG28 W0.\nM30\n");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t1_3: LessonDoc = {
  id: "T1.3",
  seoOpis: "Blok startowy tokarki Fanuc G18 G21 G40 G80 G99, odjazd G28 najpierw w osi X, potem w osi Z, oraz bezpieczne zakończenie programu.",
  slug: "t1-3-blok-startowy-tokarki",
  title: "Blok startowy tokarki i koniec programu",
  minutes: 12,
  goal: "Napiszesz początek i koniec programu tokarskiego. Wyjaśnisz, dlaczego po toczeniu zewnętrznym nóż odjeżdża najpierw w osi X.",

  theory: [
    { t: "h", x: "Zadanie bloku startowego", id: "start" },
    { t: "p", x: "Funkcje modalne mogą pozostać aktywne po poprzednim programie. [[Blok bezpiecznego startu]] ustawia tryby, z których korzysta program, i wyłącza korekcję promienia oraz cykl wiercenia." },
    { t: "table", head: ["Kod", "Działanie", "Skutek pominięcia"], rows: [
      ["`G18`", "płaszczyzna ZX", "łuki są wykonywane w innej płaszczyźnie albo wywołują alarm"],
      ["`G21`", "wymiary w milimetrach", "po programie w calach `X36.` oznacza 36 cali"],
      ["`G40`", "wyłączenie korekcji promienia ostrza", "tor jest przesunięty o promień naroża płytki"],
      ["`G80`", "wyłączenie cyklu wiercenia", "przejazd bez kodu ruchu może uruchomić cykl"],
      ["`G99`", "posuw w mm/obr", "po G98 `F0.2` oznacza 0,2 mm/min"],
    ] },
    { t: "p", x: "Po bloku startowym wywołujesz `G54`, czyli punkt zerowy przedmiotu z lekcji T0.3. Stan sterowania po włączeniu maszyny zależy od parametrów, dlatego program sam ustawia potrzebne tryby." },
    { t: "p", x: "Kod G40 wyłącza tylko korekcję promienia ostrza (lekcja T4.1). Wymiary noża w osiach X i Z włącza słowo `T0101`, które omawia lekcja T2.1." },
    { t: "diagram", id: "t13-skeleton" },
    { t: "note", kind: "info", x: "Kurs dotyczy tokarki dwuosiowej ze sterowaniem Fanuc w systemie kodów A i programów w milimetrach. Producent obrabiarki może wymagać innych kodów albo innej kolejności. Sprawdź to w instrukcji." },

    { t: "h", x: "Odjazd: najpierw X, potem Z", id: "odjazd" },
    { t: "p", x: "Po toczeniu zewnętrznym ostrze może dotykać powierzchni przedmiotu. Ruch w osi Z przeciągnąłby je po obrobionej średnicy. W rowku doprowadziłby do zderzenia z jego ścianką." },
    { t: "p", x: "Dlatego najpierw odsuwasz nóż w osi X, ponad największą średnicę na jego drodze. Dopiero potem przesuwasz go w osi Z." },
    { t: "code", x: "G28 U0.   (NAJPIERW OS X)\nG28 W0.   (POTEM OS Z)\nM30", caption: "Kod G28 prowadzi przez punkt pośredni. Przyrosty U0. i W0. umieszczają go w bieżącym położeniu, więc oś przesuwa się wprost do punktu referencyjnego." },
    { t: "note", kind: "warn", x: "Z otworu narzędzie wychodzi w osi Z. Wiertło pracuje w osi przedmiotu, więc wycofujesz je od razu. Wytaczak, czyli nóż do toczenia wewnętrznego, dotyka ścianki. Najpierw odsuwasz go o niewielką wartość w stronę osi, na przykład o 0,5 mm, a potem wycofujesz w osi Z. Sprawdź, czy trzonek nie dotknie wtedy przeciwległej ścianki. Do pozycji wymiany narzędzie rusza w osi X dopiero przed czołem przedmiotu." },
    { t: "note", kind: "info", x: "Zamiast punktu referencyjnego program może korzystać ze stałego punktu wymiany, na przykład `G00 X200.` i `G00 Z150.`. Kolejność osi pozostaje taka sama. Uwzględnij też konik, jeżeli podpiera przedmiot." },

    { t: "h", x: "Koniec programu", id: "koniec" },
    { t: "p", x: "Po obróbce wyłączasz chłodziwo kodem `M09` i zatrzymujesz wrzeciono kodem `M05`. Kod `M30` kończy program i zwykle wraca na jego początek." },
    { t: "p", x: "Kod `M00` zatrzymuje program zawsze, a `M01` tylko przy włączonej funkcji [[Optional Stop]]. Po obu operator wznawia pracę przyciskiem CYCLE START." },
  ],

  worked: {
    title: "Dopisz początek i koniec programu wałka",
    intro: "Program zawiera wywołanie noża, jedno przejście na ⌀36 i zatrzymanie wrzeciona. Brakuje bloku startowego, punktu zerowego i zakończenia. Na rysunku są kroki 3 i 4, bo dwa pierwsze nie wykonują ruchu.",
    data: [
      ["Maszyna", "tokarka dwuosiowa, sterowanie Fanuc, system kodów A"],
      ["Przedmiot", "pręt ⌀40 mm, W na osi obrotu i na czole"],
      ["Położenie noża", "po przejściu X42 Z2, czyli przed czołem i ponad prętem"],
      ["Stan początkowy", "nieznany, zależny od poprzedniego programu"],
    ],
    fig: "t13-exit",
    steps: [
      { x: "Ustaw płaszczyznę, milimetry i posuw na obrót. Wyłącz korekcję promienia i cykl wiercenia.", code: "G18 G21 G40 G80 G99", line: 2 },
      { x: "Wywołaj punkt zerowy przedmiotu.", code: "G54", line: 3 },
      { x: "Na końcu odsuń nóż do punktu referencyjnego: najpierw w osi X, potem w osi Z.", code: "G28 U0. → G28 W0.", line: 15, lineTo: 16 },
      { x: "Zakończ program. Kody M09 i M05 są już zapisane przed odjazdem.", code: "M30", line: 17 },
    ],
    result: "Program sam ustawia tryby z tabeli, więc pod tym względem nie zależy od poprzedniego programu. Po zakończeniu nóż znajduje się daleko od uchwytu, a operator może wyjąć przedmiot.",
    story: { program: story, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz blok startowy z punktem zerowym oraz zakończenie programu. Sprawdzane są kody na początku i kolejność odjazdu. Tor obróbki ma pozostać bez zmian.",
      starter,
      checks: [
        { t: "cut", reference: `G18 G21 G40 G80 G99\nG54\n${motion}`, tolerance: 0.05 },
        { t: "require", codes: ["G18", "G21", "G40", "G80", "G99", "G54"], before: "move" },
        { t: "require", codes: ["G28", "M30"] },
        { t: "order", first: "G28 U", then: "G28 W", label: "Odjazd najpierw w X (G28 U), potem w Z (G28 W)" },
      ],
      hints: ["Początek to `G18 G21 G40 G80 G99`, a w następnej linii `G54`.", "Koniec to `G28 U0.`, `G28 W0.` i `M30`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Sprawdź kolejność ruchów i znaczenie kodów startowych.",
      questions: [
        { kind: "order", q: "Ułóż zakończenie programu po ostatnim przejściu zewnętrznym.", items: ["`M30`", "`G28 W0.`", "wyjście noża z materiału w osi X", "`G28 U0.`"], answer: [2, 3, 1, 0], why: "Nóż najpierw wychodzi z materiału, potem odjeżdża w osi X i w osi Z. Na końcu zapisujesz M30." },
        { kind: "choice", q: "Nóż skończył toczyć ⌀30 przy stopniu ⌀36, który leży od strony uchwytu. Odjazd zaczyna się od `G28 W0.`. Co się stanie?", options: ["ostrze przesunie się po obrobionej średnicy", "ostrze uderzy w stopień ⌀36", "nóż przesunie się w stronę szczęk", "nóż pozostanie w miejscu"], answer: 0, why: "Punkt referencyjny leży po stronie konika, więc nóż oddala się od stopnia. Ostrze cały czas dotyka jednak powierzchni ⌀30 i może ją porysować." },
        { kind: "gap", q: "Po poprzednim programie działa `G98`, a w bloku startowym brakuje `G99`. Wrzeciono ma 1500 obr/min. Ile razy wolniej, niż zaplanowano, nóż wykona ruch z `F0.2`?", template: "{0} razy", answers: [["1500"]], why: "Zaplanowany posuw to \\(0,2 \\cdot 1500 = 300\\) mm/min. Przy G98 sterowanie odczyta 0,2 mm/min." },
        { kind: "choice", q: "Co ustawia kod `G99` na tokarce Fanuc w systemie A?", options: ["posuw w mm/obr", "posuw w mm/min", "płaszczyznę ZX", "prędkość skrawania"], answer: 0, why: "Przy G99 zapis F0.2 oznacza 0,2 mm na jeden obrót wrzeciona." },
      ],
    },
  ],

  pitfalls: [
    { title: "Odjazd zaczęty od osi Z", danger: true, x: "Nóż po toczeniu ⌀30 wykonuje blok `G28 W0.`. Ostrze przesuwa się po obrobionej powierzchni i może ją porysować. W rowku ten sam blok kończy się zderzeniem ze ścianką." },
    { title: "Brak kodu G99", x: "Po poprzednim programie działa G98, czyli posuw w mm/min. Słowo `F0.2` oznacza wtedy 0,2 mm/min. Nóż prawie się nie przesuwa i trze o materiał." },
    { title: "Kod G17 z programu frezarskiego", x: "Blok startowy przepisano z frezarki razem z `G17`. Łuki i korekcja promienia dotyczą wtedy niewłaściwej płaszczyzny. Na tokarce zapisz `G18`." },
  ],

  controllers: {
    rows: [
      ["Płaszczyzna", "`G18`", "`G18`"],
      ["Posuw na obrót", "`G99` (system A), `G95` (B i C)", "`G95`"],
      ["Przejazd do punktu referencyjnego", "`G28 U0.`, potem `G28 W0.`", "`G74 X1=0`, potem `G74 Z1=0`"],
      ["Koniec programu", "`M30`", "`M30`"],
    ],
    note: "Kod G99 ma to znaczenie tylko w systemie A. W systemach B i C oraz na sterowaniu SINUMERIK posuw na obrót wybiera kod G95.",
  },

  quiz: [
    { kind: "gap", review: "T1.2", q: "Nóż znajduje się na średnicy 40 mm i ma przejść na 34 mm. Podaj przyrost.", template: "U{0}", answers: [["-6", "-6."]], why: "Średnica maleje o 40 − 34 = 6 mm." },
    { kind: "choice", q: "Którą płaszczyznę wybiera blok startowy tokarki?", options: ["G17, czyli XY", "G18, czyli ZX", "G19, czyli YZ", "żadną z nich"], answer: 1, why: "Toczenie odbywa się w płaszczyźnie ZX." },
    { kind: "choice", q: "Dlaczego po toczeniu zewnętrznym nóż odjeżdża najpierw w osi X?", options: ["odsuwa się od powierzchni przed ruchem wzdłuż osi", "oś X porusza się szybciej niż oś Z", "kod G28 działa tylko w osi X", "korekcja noża działa tylko w osi X"], answer: 0, why: "Ruch w osi Z przy powierzchni przedmiotu grozi porysowaniem średnicy, a w rowku zderzeniem ze ścianką." },
    { kind: "choice", q: "Wiertło znajduje się w otworze w osi wałka. Jak je wycofujesz?", options: ["najpierw w osi Z, potem w osi X", "najpierw w osi X, potem w osi Z", "w obu osiach jednocześnie", "tylko w osi X"], answer: 0, why: "Ruch w osi X z wiertłem w otworze prowadziłby je w ściankę." },
    { kind: "choice", q: "Wytaczak skończył przejście w otworze ⌀26 i dotyka ścianki. W którym kierunku wykonujesz pierwszy ruch odjazdu?", options: ["X−, w stronę osi otworu", "X+, od osi otworu", "Z+, wzdłuż ścianki", "Z−, w stronę dna"], answer: 0, why: "Mały ruch w kierunku X− odsuwa ostrze od ścianki. Dopiero potem wycofujesz nóż w osi Z, więc nie rysuje on gotowej powierzchni." },
    { kind: "choice", q: "Na tokarce Fanuc w systemie A działa `G98`. Co oznacza `F0.2`?", options: ["0,2 mm/min", "0,2 mm/obr", "0,2 m/min", "20 mm/min"], answer: 0, why: "Kod G98 wybiera posuw minutowy." },
    { kind: "token", q: "Wskaż kod, który **wyłącza korekcję promienia ostrza**.", block: "G18 G21 G40 G80 G99", answer: 2, why: "Robi to kod G40." },
    { kind: "choice", q: "Co wykonuje blok `G28 U0.`?", options: ["przejazd osi X do punktu referencyjnego", "przejazd osi X do współrzędnej X0", "zapis bieżącej średnicy jako zero", "postój przed odjazdem w osi Z"], answer: 0, why: "Przyrost U0. umieszcza punkt pośredni w bieżącym położeniu, więc oś X przesuwa się wprost do punktu referencyjnego." },
  ],

  summary: [
    "Blok startowy tokarki to `G18 G21 G40 G80 G99`, a po nim `G54`.",
    "Kod G99 wybiera posuw na obrót. Bez niego F0.2 może oznaczać 0,2 mm/min.",
    "Po toczeniu zewnętrznym odjeżdżasz najpierw w osi X, potem w osi Z. Z otworu narzędzie wychodzi w osi Z, a wytaczak wcześniej odsuwa się od ścianki w stronę osi.",
    "Na końcu wyłączasz chłodziwo, zatrzymujesz wrzeciono, odsuwasz nóż i zapisujesz M30.",
  ],

  sources: [
    { id: "fanuc", where: "stan modalny, G98/G99 na tokarce, G28", loc: "rozdz. 3.2, tab. 3.2, s. 75–78; G98/G99 — rozdz. 4, s. 92; G28 — rozdz. 4, s. 83" },
    { id: "sinumerik", where: "G95, G74, koniec programu" },
  ],
};
