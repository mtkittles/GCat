import type { LessonDoc } from "@/lib/lesson";

const solution = "O1010 (TRZY OTWORY I DOCISK)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT2 M06 (WIERTLO FI6)\nG00 G43 H2 Z30.\nS1500 M03\nM08\nG00 X15. Y20.\nG99 G81 X15. Y20. Z-7. R2. F120\nG98 X45.\nG99 X75.\nG80\nG00 Z50.\nM09\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f5_4: LessonDoc = {
  id: "F5.4",
  seoOpis: "Kody G98 i G99 w cyklach wiercenia: powrót na poziom początkowy albo do płaszczyzny R, ominięcie docisku i zakończenie cyklu kodem G80.",
  slug: "f5-4-g98-g99-g80",
  title: "G98, G99, G80: powrót i koniec cyklu",
  minutes: 12,
  goal: "Wybierzesz wysokość powrotu między otworami, ominiesz elementy mocowania i bezpiecznie zakończysz cykl.",

  theory: [
    { t: "h", x: "Dwie wysokości powrotu", id: "powrot" },
    { t: "p", x: "Po wykonaniu otworu cykl podnosi narzędzie. Kod [[G98]] wybiera powrót na **poziom początkowy**, czyli na współrzędną Z sprzed cyklu. Kod [[G99]] wybiera powrót tylko do **płaszczyzny R**. Wybrany kod obowiązuje do zmiany i możesz go zmieniać między otworami." },
    { t: "diagram", id: "f54-levels" },
    { t: "p", x: "Bezpieczny tor wierzchołka wiertła nie wystarcza. Na rysunku wiertło ma wysięg 40 mm. Gdy dochodzi do dna otworu X45, oprawka ⌀32 mm kończy się na Z33, czyli 8 mm nad dociskiem. Przy wysięgu 20 mm znalazłaby się na Z13 i zderzyłaby się z dociskiem." },

    { t: "h", x: "Wybór kodu", id: "wybor" },
    { t: "ul", items: [
      "**G99** wybierasz między otworami na płaskiej powierzchni, gdy na trasie nie ma przeszkód. Droga i czas są wtedy krótsze.",
      "**G98** wybierasz przed przejazdem nad dociskiem, szczęką albo wyższą częścią przedmiotu.",
      "Poziom początkowy ustawiasz ostatnim ruchem w osi Z przed cyklem. Zbyt wysoki wydłuża każdy powrót z kodem G98.",
    ] },
    { t: "code", x: "G00 Z30.                        (POZIOM POCZATKOWY NAD DOCISKIEM)\nG99 G81 X15. Y20. Z-7. R2. F120 (POWROT DO R2)\nG98 X45.                        (PO TYM OTWORZE NA Z30)\nG99 X75.\nG80", caption: "Otwór przed dociskiem ma kod G98, więc przejazd nad dociskiem odbywa się na wysokości Z30." },

    { t: "h", x: "Czas wykonania", id: "czas" },
    { t: "p", x: "W programie płytki poziom początkowy to Z50. Przy nawiercaniu i wierceniu płaszczyzna R leży na Z2. Kod G98 dodaje między otworami ruch o 48 mm w górę i o 48 mm w dół, czyli 96 mm. Cztery otwory to trzy przejazdy, więc droga rośnie o 288 mm." },
    { t: "p", x: "Podczas gwintowania płaszczyzna R leży na Z5, a różnica wynosi 270 mm. Trzy operacje razem to 846 mm dodatkowych ruchów na każdej płytce. Między otworami nic nie wystaje, dlatego wszystkie trzy cykle otrzymują kod G99." },

    { t: "h", x: "Kod G80 na końcu cyklu", id: "g80" },
    { t: "p", x: "Kod [[G80]] wyłącza cykl. Na sterowaniu Fanuc robią to także kody ruchu od G00 do G03. Mimo to po ostatnim otworze zapisuj `G80`, bo program jest wtedy czytelny i nie wykona dodatkowego otworu. Blok startowy z lekcji F1.5 zawiera ten kod na wypadek cyklu pozostawionego przez inny program." },
  ],

  worked: {
    title: "Trzy otwory i docisk",
    intro: "Trzy otwory leżą w jednej linii, a między drugim i trzecim znajduje się docisk. Wybierz wysokość powrotu po każdym otworze. Numery kroków odpowiadają numerom na rysunku.",
    data: [
      ["Otwory", "X15, X45 i X75, wszystkie na Y20, dno na Z−7"],
      ["Płaszczyzna R", "Z2"],
      ["Docisk", "między X45 a X75, wysokość 25 mm nad powierzchnią Z0"],
      ["Narzędzie", "wiertło ⌀6 mm, wysięg 40 mm, oprawka ⌀32 mm"],
    ],
    fig: "f54-run",
    steps: [
      { x: "Krok 1: przed cyklem ustaw narzędzie na Z30, czyli 5 mm nad dociskiem. Ta wysokość będzie poziomem początkowym.", code: "G00 G43 H2 Z30.", line: 6, lineTo: 9 },
      { x: "Krok 2: pierwszy otwór wykonaj z kodem G99. Na drodze do następnego nie ma przeszkody, więc wystarczy powrót do R2.", code: "G99 G81 X15. Y20. Z-7. R2. F120", line: 10 },
      { x: "Krok 3: drugi otwór wykonaj z kodem G98. Narzędzie wraca na Z30 i na tej wysokości przejeżdża nad dociskiem.", code: "G98 X45.", line: 11 },
      { x: "Krok 4: trzeci otwór wykonaj z kodem G99. Bez tego kodu nadal obowiązywałby G98.", code: "G99 X75.", line: 12 },
      { x: "Krok 5: wyłącz cykl.", code: "G80", line: 13 },
    ],
    result: "Narzędzie wraca na Z30 tylko raz, przed przejazdem nad dociskiem. O wysokości powrotu decyduje kod aktywny w bloku danego otworu.",
    story: { program: story, from: 5, tool: 6 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Zaprogramuj trzy otwory z przykładu: X15, X45 i X75 na Y20, z płaszczyzną R2 i dnem na Z−7. Między X45 a X75 znajduje się docisk o wysokości 25 mm.",
      brief: ["Cykl G81 dla trzech otworów, F120.", "Po otworze X15 powrót do płaszczyzny R.", "Po otworze X45 powrót na poziom początkowy, bo dalej znajduje się docisk.", "Po otworze X75 powrót do płaszczyzny R i wyłączenie cyklu."],
      starter: "O1010 (TRZY OTWORY I DOCISK)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT2 M06 (WIERTLO FI6)\nG00 G43 H2 Z30.\nS1500 M03\nM08\nG00 X15. Y20.\n(TU CYKL G81)\nG00 Z50.\nM09\nM05\nM30",
      checks: [{"t":"require","codes":["G81","G98","G99","G80"]},{"t":"rapidAbove","x0":45,"x1":75,"z":25,"label":"Przejazd nad dociskiem (między X45 a X75) wyżej niż Z25"},{"t":"cut","reference":"G90\nG00 X15. Y20. Z30.\nG99 G81 X15. Y20. Z-7. R2. F120\nG98 X45.\nG99 X75.\nG80\nG00 Z50.","tolerance":0.05}],
      hints: ["Pierwszy otwór to `G99 G81 X15. Y20. Z-7. R2. F120`. Na drodze do następnego nie ma przeszkody.", "Drugi otwór zapisz jako `G98 X45.`, a trzeci jako `G99 X75.`. Na końcu dopisz `G80`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Wybierz wysokość powrotu i sprawdź, czy przejazd jest bezpieczny.",
      questions: [
        { kind: "bughunt", q: "Między drugim a trzecim otworem znajduje się docisk o wysokości 25 mm nad Z0. Który blok prowadzi do kolizji?", program: "G00 X15. Y20. Z30.\nG99 G81 X15. Y20. Z-7. R2. F120\nG99 X45.\nX75.\nG80", answer: 2, why: "Po drugim otworze narzędzie wraca tylko do R2 i na tej wysokości rusza w stronę docisku. Potrzebny jest tu kod G98, czyli powrót na Z30." },
        { kind: "choice", q: "W przykładzie zmieniono wysokość przed cyklem na Z20, a resztę programu pozostawiono bez zmian. Docisk ma 25 mm. Co się stanie podczas przejazdu z X45 do X75?", options: ["narzędzie zderzy się z dociskiem", "kod G98 podniesie narzędzie na Z30", "sterowanie samo ominie docisk", "narzędzie przejedzie 5 mm nad dociskiem"], answer: 0, why: "Kod G98 podnosi narzędzie na poziom początkowy, czyli tym razem na Z20. Sterowanie nie zna położenia docisku." },
        { kind: "choice", q: "Cztery otwory leżą na płaskiej powierzchni, a między nimi nic nie wystaje. Który kod daje najkrótszą drogę narzędzia?", options: ["G99", "G98", "G80", "G43"], answer: 0, why: "Powrót do płaszczyzny R jest krótszy niż powrót na poziom początkowy." },
        { kind: "gap", q: "Poziom początkowy to Z40, a płaszczyzna R leży na Z3. Narzędzie wykonuje 6 otworów, zaczyna na Z40 i kończy na Z40. O ile milimetrów dłuższa jest droga w osi Z z kodem G98 niż z G99?", template: "{0} mm", answers: [["370"]], why: "Między otworami jest 5 przejazdów. Każdy powrót na Z40 i zjazd do R to 2 · 37, czyli 74 mm. Razem 5 · 74, czyli 370 mm. Początek i koniec są w obu przypadkach takie same." },
        { kind: "order", q: "Ułóż program, w którym narzędzie omija docisk stojący za drugim otworem.", items: ["G80", "G98 X45.", "G00 Z30.", "G99 G81 X15. Y20. Z-7. R2. F120", "G99 X75."], answer: [2, 3, 1, 4, 0], why: "Najpierw poziom początkowy, potem otwór z powrotem do R. Po drugim otworze narzędzie wraca na Z30, a po trzecim do R. Na końcu wyłączasz cykl." },
      ],
    },
  ],

  pitfalls: [
    { title: "Kod G99 przed przeszkodą", danger: true, x: "Narzędzie przejeżdża na wysokości R2 do otworu za dociskiem i zderza się z nim ruchem szybkim. Otwór przed przeszkodą wymaga kodu G98 i poziomu początkowego położonego nad nią." },
    { title: "Poziom początkowy za nisko", danger: true, x: "Cykl uruchomiono na wysokości Z5, więc kod G98 podnosi narzędzie tylko na Z5. Przed pierwszym otworem ustaw wysokość świadomie, osobnym ruchem w osi Z." },
    { title: "Poziom początkowy za wysoko", x: "Cykl uruchomiono na Z200 z kodem G98. Każdy otwór wymaga wtedy prawie 400 mm dodatkowej drogi w osi Z. Program jest poprawny, ale trwa niepotrzebnie długo." },
    { title: "Brak kodu G80 przed następnym ruchem", danger: true, x: "Po ostatnim otworze zapisano nowe położenie bez wyłączenia cyklu. Sterowanie może wykonać w nim dodatkowy otwór." },
  ],

  controllers: {
    rows: [
      ["Powrót na poziom początkowy", "`G98`", "płaszczyzna powrotu RTP w cyklu"],
      ["Powrót do płaszczyzny R", "`G99`", "RTP ustawione na sumę RFP i SDIS"],
      ["Wyłączenie cyklu", "`G80` albo kod ruchu od G00 do G03", "`MCALL` bez nazwy cyklu"],
    ],
    note: "W natywnym języku SINUMERIK nie ma kodów G98 i G99. Wysokość powrotu podaje parametr RTP. Przeszkodę omijasz ruchem zapisanym między wywołaniami cyklu. Tryb ISO przyjmuje cykle G81–G89 z kodami G98 i G99, zależnie od wersji i opcji.",
  },

  quiz: [
    { kind: "gap", review: "F5.1", q: "Nawiertak 90° ma wykonać fazkę ⌀6 mm. Z0 leży na powierzchni przedmiotu. Oblicz współrzędną Z w bloku G82.", template: "Z{0}", answers: [["-3", "-3."]], why: "Przy kącie 90° głębokość jest równa promieniowi fazki: 6 / 2 = 3 mm." },
    { kind: "choice", q: "Na jaką wysokość wraca narzędzie po otworze wykonanym z kodem G98?", options: ["na poziom początkowy", "do płaszczyzny R", "na powierzchnię Z0", "do punktu referencyjnego"], answer: 0, why: "Kod G98 wybiera wysokość, na której narzędzie znajdowało się przed cyklem." },
    { kind: "choice", q: "Co wyznacza poziom początkowy cyklu?", options: ["ostatnia współrzędna Z przed cyklem", "wartość R w bloku cyklu", "wartość Z w rejestrze G54", "parametr sterowania"], answer: 0, why: "Jest to wysokość, na której narzędzie znajdowało się w chwili wywołania cyklu." },
    { kind: "choice", q: "Czy podczas aktywnego cyklu możesz zmienić wysokość powrotu?", options: ["tak, kodem G98 albo G99 w bloku z otworem", "tak, ale tylko po wyłączeniu cyklu kodem G80", "nie, wysokość ustala się raz na początku programu", "nie, wysokość zależy tylko od parametru sterowania"], answer: 0, why: "Wystarczy dopisać kod G98 albo G99 do bloku ze współrzędnymi otworu." },
    { kind: "choice", q: "Które kody na sterowaniu Fanuc także wyłączają cykl wiercenia?", options: ["od G00 do G03", "G98 i G99", "M08 i M09", "od G54 do G59"], answer: 0, why: "Kody ruchu zastępują cykl, ale zapis `G80` jest czytelniejszy." },
    { kind: "token", q: "Wskaż blok, po którym narzędzie wraca na **poziom początkowy**.", block: "G99 G81 X15. Y20. Z-7. R2. F120 | G98 X45. | G99 X75.", answer: 1, why: "Kod G98 w bloku z otworem X45 wybiera powrót na poziom początkowy." },
  ],

  summary: [
    "Kod G98 wybiera powrót na poziom początkowy, a G99 do płaszczyzny R.",
    "Kod G99 stosujesz między otworami bez przeszkód, a G98 przed przejazdem nad przeszkodą.",
    "Poziom początkowy to współrzędna Z sprzed cyklu. Ustaw go osobnym ruchem.",
    "Sprawdzaj nie tylko tor narzędzia, ale także położenie oprawki.",
    "Po ostatnim otworze wyłącz cykl kodem G80.",
  ],

  sources: [
    { id: "fanuc", where: "G98 i G99, poziom początkowy, wyłączanie cyklu", loc: "rozdz. 3.1, tab. 3.1, s. 74; rozdz. 4, s. 93" },
    { id: "sinumerik", where: "parametry RTP, RFP, SDIS, MCALL" },
  ],
};
