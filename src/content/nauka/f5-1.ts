import type { LessonDoc } from "@/lib/lesson";

const starter = `O1003 (NAWIERCENIE PLYTKI)
G21 G90 G94 G17
G40 G49 G80
G54
T2 M06 (NAWIERTAK FI10 90ST)
G00 G43 H2 Z50.
S600 M03
M08
(DOPISZ: G82 DLA CZTERECH OTWOROW Z RYSUNKU)
(Z-3. R2. P300 F36, NA KONIEC G80)

M09
M05
M30`;

const cycle = `G82 X10. Y10. Z-3. R2. P300 F36
X70.
Y40.
X10.
G80`;

const solution = starter.replace("(DOPISZ: G82 DLA CZTERECH OTWOROW Z RYSUNKU)\n(Z-3. R2. P300 F36, NA KONIEC G80)\n", cycle);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f5_1: LessonDoc = {
  id: "F5.1",
  seoOpis: "Cykle wiercenia G81 i G82: przebieg cyklu, płaszczyzna R, poziom początkowy, postój P oraz głębokość nawiercenia obliczona ze średnicy fazki.",
  slug: "f5-1-g81-g82",
  title: "G81, G82: wiercenie i nawiercanie",
  minutes: 15,
  goal: "Zaprogramujesz cyklem nawiercenie i wiercenie płytkich otworów. Obliczysz głębokość nawiercenia ze średnicy fazki.",

  theory: [
    { t: "h", x: "Jeden otwór to cztery ruchy", id: "po-co" },
    { t: "p", x: "Proste wiercenie otworu składa się z czterech powtarzalnych ruchów. Narzędzie dojeżdża nad otwór, zbliża się do materiału, wierci z posuwem i wraca do góry. Zapisane osobno, cztery otwory wymagają więc szesnastu bloków." },
    { t: "p", x: "[[cykl stały|Cykl wiercenia]] zapisuje całą sekwencję w jednym bloku. Dla każdego następnego otworu podajesz tylko współrzędne, które się zmieniają." },
    { t: "code", x: "G00 X10. Y10.\nG00 Z2.\nG01 Z-10. F120\nG00 Z50.", caption: "Jeden otwór bez cyklu." },
    { t: "code", x: "G81 X10. Y10. Z-10. R2. F120\nX70.\nY40.\nX10.\nG80", caption: "Cztery otwory z cyklem [[G81]]." },

    { t: "h", x: "Przebieg cyklu", id: "przebieg" },
    { t: "diagram", id: "f51-cycle" },
    { t: "table", head: ["Adres", "Znaczenie", "Uwagi"], rows: [
      ["**X Y**", "położenie otworu", "ruch szybki na poziomie początkowym"],
      ["**R**", "wysokość, od której zaczyna się posuw", "zwykle 2–5 mm nad materiałem"],
      ["**Z**", "położenie końcowe narzędzia", "przy G90 współrzędna względem punktu W"],
      ["**F**", "posuw wiercenia", "mm/min przy G94"],
      ["**P**", "postój na dnie w cyklu G82", "milisekundy, bez kropki"],
    ] },
    { t: "p", x: "**Poziom początkowy** to współrzędna Z, na której narzędzie znajdowało się przed cyklem. W programie płytki jest to Z50 z bloku `G00 G43 H2 Z50.`. Na tej wysokości narzędzie przejeżdża między otworami, dopóki nie wybierzesz innej (lekcja F5.4)." },

    { t: "h", x: "Cykl działa do odwołania", id: "modalny" },
    { t: "p", x: "Po bloku z kodem G81 każdy następny blok ze współrzędną X albo Y wykonuje kolejny otwór. Wartości Z, R i F nadal obowiązują. Cykl wyłącza kod [[G80]]. Zapisuj go zaraz po ostatnim otworze, aby następny ruch nie wykonał dodatkowego otworu." },

    { t: "h", x: "G82: cykl z postojem na dnie", id: "g82" },
    { t: "p", x: "Cykl [[G82]] działa tak jak G81, ale na dnie zatrzymuje posuw na czas P. Narzędzie wykonuje w tym czasie kilka obrotów i wyrównuje powierzchnię. Cyklu używa się do nawiercania, pogłębiania i fazowania otworów. Czas postoju obliczasz jak w lekcji F3.5." },

    { t: "h", x: "Nawiercanie przed wierceniem", id: "nawiercanie" },
    { t: "p", x: "Nawiertak NC, nazywany też wiertłem do punktowania, wykonuje krótki stożek. Wiertło trafia potem w to zagłębienie i nie zbacza na początku otworu. Jeżeli stożek jest szerszy od wiertła, jego górna część pozostaje jako fazka." },
    { t: "p", x: "W otworze pod gwint fazka ułatwia wprowadzenie gwintownika. W programie płytki ma średnicę 6 mm, równą średnicy gwintu M6." },
    { t: "diagram", id: "f51-spot" },
    { t: "note", kind: "warn", x: "Kąt nawiertaka dobiera się do wiertła. ISCAR zaleca kąt nieco większy od kąta wiertła. Gdy jest mniejszy, wiertło dotyka stożka najpierw narożami, a ostrza z węglika mogą się wtedy wykruszyć. W programie płytki nawiertak 90° wykonuje od razu fazkę, dlatego otwory wierci mniej kruche wiertło HSS-Co. Przed wiertłem z węglika 140° wybierz inny nawiertak albo wykonaj fazkę po wierceniu." },
  ],

  worked: {
    title: "Nawiercenie czterech otworów płytki",
    intro: "Płytka ma cztery otwory pod gwint M6, w środkach naroży R10. Nawiertak ma wyznaczyć ich położenie i wykonać fazkę ⌀6 mm. Numery na rysunku pokazują kolejność otworów.",
    data: [
      ["Otwory", "X10 Y10, X70 Y10, X70 Y40, X10 Y40"],
      ["Punkt zerowy", "Z0 na górnej powierzchni płytki"],
      ["Narzędzie", "nawiertak NC ⌀10 mm, kąt 90°, stal szybkotnąca HSS-E"],
      ["Prędkość obrotowa", "S600, czyli vc ok. 11 m/min na średnicy 6 mm"],
      ["Posuw", "0,06 mm/obr · 600 obr/min = 36 mm/min"],
      ["Postój", "trzy obroty, czyli 0,3 s (lekcja F3.5)"],
    ],
    fig: "f51-holes",
    steps: [
      { x: "Oblicz głębokość. Przy kącie 90° jest ona równa połowie średnicy fazki: 6 / 2 = 3 mm.", code: "Z-3.", line: 9 },
      { x: "Dopisz płaszczyznę R 2 mm nad materiałem, postój 300 ms i posuw 36 mm/min.", code: "R2. P300 F36", line: 9 },
      { x: "Pierwszy otwór powstaje w bloku z cyklem. Dla następnych podaj współrzędną, która się zmienia.", code: "X70. → Y40. → X10.", line: 10, lineTo: 12 },
      { x: "Wyłącz cykl.", code: "G80", line: 13 },
    ],
    result: "Cztery nawiercenia zajmują pięć krótkich bloków zamiast szesnastu. Prędkość skrawania obliczasz dla średnicy fazki, a nie dla średnicy nawiertaka, bo tylko ta część ostrza pracuje.",
    story: { program: story, from: 8, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz cykl nawiercania czterech otworów. Program sprawdza tor roboczy, czyli cztery wejścia od R2 do Z−3, oraz użycie kodów G82 i G80.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\n${cycle}`, tolerance: 0.05 },
        { t: "require", codes: ["G82", "G80"] },
      ],
      hints: ["Pierwszy blok zawiera wszystkie dane cyklu: `G82 X10. Y10. Z-3. R2. P300 F36`.", "Następne bloki to `X70.`, `Y40.`, `X10.` i `G80`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Sprawdź adresy cyklu i głębokość nawiercenia.",
      questions: [
        { kind: "bughunt", q: "Program ma wykonać trzy otwory o głębokości 7 mm. Z0 leży na górnej powierzchni przedmiotu. Który blok zawiera błąd?", program: "G00 X15. Y20. Z30.\nG99 G81 X15. Y20. Z7. R2. F120\nX45.\nX75.\nG80", answer: 1, why: "Współrzędna Z7 leży nad powierzchnią przedmiotu. Dno otworu ma wartość ujemną: `Z-7.`." },
        { kind: "token", q: "Wskaż słowo, które podaje położenie **płaszczyzny R**.", block: "G81 X20. Y15. Z-8. R3. F100", answer: 4, why: "Słowo R3. oznacza, że posuw zaczyna się 3 mm nad Z0." },
        { kind: "gap", q: "Nawiertak ma kąt 90°, a fazka ma mieć średnicę 8 mm. Z0 leży na powierzchni przedmiotu. Oblicz współrzędną Z wierzchołka nawiertaka.", template: "Z{0}", answers: [["-4"]], why: "Przy kącie 90° głębokość jest równa promieniowi fazki: 8 / 2 = 4 mm." },
        { kind: "choice", q: "W bloku z przykładu zapisano `Z-4.` zamiast `Z-3.`. Nawiertak ma kąt 90°. Jaką średnicę będzie miała fazka?", options: ["4 mm", "6 mm", "8 mm", "10 mm"], answer: 2, why: "Przy kącie 90° średnica fazki jest dwa razy większa od głębokości: 2 · 4 = 8 mm." },
        { kind: "choice", q: "Czym cykl G82 różni się od G81?", options: ["postojem na dnie przez czas P", "wycofaniem narzędzia co Q", "zmianą kierunku obrotów na dnie", "powrotem z posuwem roboczym"], answer: 0, why: "Pozostałe ruchy obu cykli są takie same." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak kodu G80 po cyklu", danger: true, x: "Po ostatnim otworze zapisano kolejne położenie, na przykład `X-20. Y10.`, bez wyłączenia cyklu. Sterowanie wykonuje w tym miejscu następny otwór, choć może tam być stół albo szczęka." },
    { title: "Dodatnia wartość Z", x: "Zapisano `Z3.` zamiast `Z-3.`. Dno otworu leży wtedy nad powierzchnią przedmiotu. Zależnie od sterowania i położenia R program wywołuje alarm albo narzędzie nie dotyka materiału." },
    { title: "Płaszczyzna R poniżej powierzchni", danger: true, x: "Zapisano `R-2.` albo powierzchnia odlewu leży wyżej, niż zakłada program. Ruch szybki kończy się wtedy w materiale. Płaszczyzna R musi leżeć nad najwyższym miejscem powierzchni." },
    { title: "Adres P z kropką", x: "Zapisano `P0.3` zamiast `P300`. Na wielu sterowaniach Fanuc adres P nie przyjmuje kropki. Pojawia się alarm albo postój trwa inaczej, niż planujesz." },
  ],

  controllers: {
    rows: [
      ["Wiercenie", "`G81 X Y Z R F`", "`CYCLE81(RTP, RFP, SDIS, DP)`"],
      ["Wiercenie z postojem", "`G82 X Y Z R P F`", "`CYCLE82(…, DTB)`, postój w sekundach"],
      ["Następne otwory", "współrzędne X i Y po bloku cyklu", "`MCALL CYCLE81(…)`, a potem położenia otworów"],
      ["Wyłączenie cyklu", "`G80`", "`MCALL` bez nazwy cyklu"],
    ],
    note: "SINUMERIK opisuje otwór innymi parametrami: płaszczyzną odniesienia RFP, odstępem bezpieczeństwa SDIS i płaszczyzną powrotu RTP. Kolejność ruchów jest taka sama.",
  },

  quiz: [
    { kind: "choice", review: "F4.1", q: "Po bloku `T2 M06` program zawiera `G00 G43 H2 Z50.`. Co robi ten blok?", options: ["włącza korekcję długości z rejestru 2 i przemieszcza narzędzie na Z50", "włącza korekcję promienia z rejestru 2 i przemieszcza narzędzie na Z50", "wybiera drugi układ współrzędnych i ustawia w nim Z50", "wyłącza cykl wiercenia i przemieszcza narzędzie na Z50"], answer: 0, why: "Dzięki korekcji wartości Z50, R2 i Z−3 odnoszą się do wierzchołka narzędzia." },
    { kind: "choice", q: "Na jakiej wysokości cykl G81 przechodzi z ruchu szybkiego na posuw?", options: ["na płaszczyźnie R", "na poziomie początkowym", "na powierzchni Z0", "na dnie otworu"], answer: 0, why: "Do płaszczyzny R narzędzie przemieszcza się ruchem szybkim, a dalej z posuwem." },
    { kind: "order", q: "Ułóż ruchy cyklu G81 od pierwszego do ostatniego.", items: ["posuw do położenia Z", "ruch szybki nad otwór", "ruch szybki do góry", "ruch szybki do płaszczyzny R"], answer: [1, 3, 0, 2], why: "Cykl G81 wykonuje kolejno: dojazd w X i Y, zbliżenie do R, wiercenie i powrót." },
    { kind: "choice", q: "Po bloku `G81 X10. Y10. Z-10. R2. F120` zapisano blok `X40.`. Co zrobi sterowanie?", options: ["wykona otwór w położeniu X40 Y10", "przemieści narzędzie na X40 bez wiercenia", "zgłosi alarm z powodu braku współrzędnej Z", "przefrezuje rowek od X10 do X40"], answer: 0, why: "Cykl nadal jest aktywny, więc każda nowa współrzędna X albo Y wykonuje następny otwór." },
    { kind: "gap", q: "Nawiertak ma kąt 90°, a fazka ma mieć średnicę 10 mm. Z0 leży na powierzchni przedmiotu. Oblicz współrzędną Z wierzchołka nawiertaka.", template: "Z{0}", answers: [["-5"]], why: "Przy kącie 90° głębokość jest równa promieniowi fazki: 10 / 2 = 5 mm." },
    { kind: "token", q: "Wskaż słowo, które podaje **postój na dnie**.", block: "G82 X10. Y10. Z-3. R2. P300 F36", answer: 5, why: "Słowo P300 oznacza postój trwający 300 ms, czyli 0,3 s." },
    { kind: "choice", q: "Po co wykonuje się nawiercenie przed wierceniem?", options: ["aby wiertło zaczęło pracę we właściwym miejscu", "aby zwiększyć głębokość otworu pod gwint", "aby można było użyć cyklu G81 zamiast G83", "aby zmniejszyć średnicę otworu na dnie"], answer: 0, why: "Stożek prowadzi wiertło na początku otworu, więc nie zbacza ono na boki." },
  ],

  summary: [
    "Cykl wiercenia zapisuje w jednym bloku dojazd nad otwór, zbliżenie do R, wiercenie i powrót.",
    "Adres R podaje początek posuwu, Z położenie końcowe, F posuw, a P postój w cyklu G82.",
    "Cykl działa dla każdej następnej współrzędnej X albo Y. Wyłącza go kod G80.",
    "Przy nawiertaku 90° głębokość jest równa połowie średnicy fazki.",
    "Kąt nawiertaka dobierasz do wiertła. Kąt 90° przed wiertłem z węglika 140° grozi wykruszeniem naroży.",
  ],

  sources: [
    { id: "iscar-nawiercanie", where: "kąt nawiertaka nieco większy od kąta wiertła, skutki zbyt małego kąta" },
    { id: "cte-nawiercanie", where: "różnica między wiertłem z węglika a wiertłem HSS lub kobaltowym, fazka przed gwintowaniem" },
    { id: "fanuc", where: "cykle stałe G81 i G82, płaszczyzna R, poziom początkowy, G80", loc: "rozdz. 3.1, tab. 3.1, s. 73; rozdz. 4, s. 89 (wspólny schemat cykli)" },
    { id: "sinumerik", where: "CYCLE81, CYCLE82, MCALL" },
    { id: "hoffmann-nawiertak-10", where: "nawiertak NC ⌀10 z HSS-E-PM: wymiary, posuw 0,06 mm/obr dla stali do 900 N/mm², prędkość liczona dla rzeczywistej średnicy" },
    { id: "mitsubishi-va-pdm-sus", where: "rząd prędkości skrawania wierteł ze stali szybkotnącej w stali nierdzewnej austenitycznej" },
  ],
};
