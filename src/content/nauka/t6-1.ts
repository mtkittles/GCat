import type { LessonDoc } from "@/lib/lesson";

const head = `O2006 (PODCIECIE)
G18 G21 G40 G80 G99
G54
T0303 (NOZ DO ROWKOW 3MM, POMIAR NA LEWYM NAROZU)
G50 S3000
G96 S120 M03
M08
G00 X22. Z-19.`;

const cyc = `G75 R0.5
G75 X17. Z-20. P1500 Q1000 F0.05`;

const tail = `G00 X44.
M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `${head}
(DOPISZ CYKL G75: WYCOFANIE 0.5, DNO FI17, DRUGIE WCIECIE W Z-20)
(WCIECIA PO 1.5 MM NA STRONE, PRZESUNIECIE 1 MM, POSUW 0.05)

${tail}`;

const solution = starter.replace("(DOPISZ CYKL G75: WYCOFANIE 0.5, DNO FI17, DRUGIE WCIECIE W Z-20)\n(WCIECIA PO 1.5 MM NA STRONE, PRZESUNIECIE 1 MM, POSUW 0.05)\n", `${cyc}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t6_1: LessonDoc = {
  id: "T6.1",
  seoOpis: "Cykl G75 na tokarce Fanuc: rowek szerszy niż nóż, adresy P i Q bez kropki, wycofanie R oraz naroże, na którym zmierzono nóż do rowków.",
  slug: "t6-1-g75-rowki",
  title: "G75: toczenie rowków",
  minutes: 14,
  goal: "Zaprogramujesz rowek szerszy niż nóż cyklem G75. Wybierzesz naroże odniesienia noża i obliczysz położenie wcięć.",

  theory: [
    { t: "h", x: "Rowek i nóż do rowków", id: "rowek" },
    { t: "p", x: "Nóż do rowków skrawa ostrzem czołowym o znanej szerokości. Ma dwa naroża, a mierzy się go na jednym z nich. W kursie jest to lewe naroże, od strony uchwytu. Współrzędna Z w programie oznacza wtedy położenie lewej krawędzi noża." },
    { t: "p", x: "Wałek dostaje podcięcie 4 × ⌀17 mm przy stopniu ⌀30. Jest to rowek wybiegowy dla noża do gwintów z modułu T7. Nóż ma 3 mm szerokości, więc potrzebne są dwa wcięcia." },
    { t: "p", x: "Zmień naroże pomiaru i położenie pierwszego wcięcia. Sprawdź, gdzie powstanie rowek i jak poprawić program." },
    { t: "diagram", id: "t61-naroze" },

    { t: "h", x: "Cykl G75", id: "g75" },
    { t: "code", x: "G75 R0.5\nG75 X17. Z-20. P1500 Q1000 F0.05" },
    { t: "table", head: ["Adres", "Blok", "Znaczenie"], rows: [
      ["**R**", "pierwszy", "wycofanie po każdym wejściu"],
      ["**X**", "drugi", "średnica dna rowka"],
      ["**Z**", "drugi", "położenie ostatniego wcięcia"],
      ["**P**", "drugi", "głębokość jednego wejścia na stronę, bez kropki"],
      ["**Q**", "drugi", "przesunięcie w osi Z między wcięciami, bez kropki"],
      ["**F**", "drugi", "posuw wcinania"],
    ], caption: "P i Q podaje się w najmniejszych przyrostach. Przy systemie 0,001 mm wartość 1500 to 1,5 mm." },
    { t: "p", x: "Punkt początkowy cyklu wyznacza pierwsze wcięcie. Współrzędna X leży nad materiałem, a Z podaje pierwsze położenie noża." },
    { t: "diagram", id: "t61-peck" },
    { t: "note", kind: "info", x: "Kolejne wcięcie powinno zachodzić na poprzednie. Naroża płytki są zaokrąglone, więc przesunięcie równe szerokości noża zostawia na dnie wąski grzbiet." },

    { t: "h", x: "Warunki skrawania", id: "parametry" },
    { t: "p", x: "Ostrze skrawa całą szerokością, a wiór ma w rowku mało miejsca. Dlatego posuw wynosi zwykle setne części milimetra na obrót, a prędkość skrawania jest niższa niż przy toczeniu wzdłużnym. Dobiera się je według karty płytki. Wartości S120 i F0.05 są założeniem przykładu." },
    { t: "p", x: "Wycofanie R przerywa skrawanie i ma ułatwić łamanie wióra. Czy to wystarcza, zależy od materiału, płytki i dopływu chłodziwa." },
    { t: "note", kind: "warn", x: "Z rowka wycofuj nóż najpierw w osi X. Ruch w osi Z, gdy ostrze jest w rowku, obciąża je z boku i może złamać płytkę." },
  ],

  worked: {
    title: "Wykonaj podcięcie przy stopniu wałka",
    intro: "Przed toczeniem gwintu wałek potrzebuje rowka wybiegowego. Oblicz położenie obu wcięć i zapisz cykl. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Rowek", "od Z−20 do Z−16, dno ⌀17, przy stopniu ⌀30"],
      ["Nóż", "T0303, szerokość 3 mm, zmierzony na lewym narożu"],
      ["Czop", "⌀20 mm, Z0 na czole wałka"],
      ["Wrzeciono", "G50 S3000, G96 S120 M03"],
    ],
    fig: "t61-groove",
    steps: [
      { x: "Ustaw nóż nad pierwszym wcięciem. Lewe naroże na Z−19 oznacza prawe na Z−16.", code: "G00 X22. Z-19.", line: 8 },
      { x: "Oblicz głębokość na stronę: \\((22 - 17) / 2 = 2,5\\) mm. Cykl wykona wejścia 1,5 mm i 1 mm.", code: "P1500", line: 10 },
      { x: "Drugie wcięcie leży 1 mm bliżej uchwytu, przy czole stopnia.", code: "Z-20. Q1000", line: 10 },
      { x: "Zapisz cykl, a po nim wycofanie w osi X.", code: "G75 R0.5 → G75 X17. Z-20. P1500 Q1000 F0.05 → G00 X44.", line: 9, lineTo: 12 },
    ],
    result: "Oba wcięcia nakładają się na 2 mm, więc na dnie nie zostaje grzbiet. Po cyklu nóż wraca do punktu początkowego nad czopem.",
    story: { program: story, from: 7 },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz oba bloki G75 dla podcięcia. Sprawdzany jest tor noża.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\n${cyc}\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["G75"] },
      ],
      hints: ["Pierwszy blok to `G75 R0.5`.", "Drugi blok to `G75 X17. Z-20. P1500 Q1000 F0.05`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz położenie noża i wartości adresów. Z0 leży na czole, a system wejściowy ma 0,001 mm.",
      questions: [
        { kind: "choice", q: "W przykładzie nóż zmierzono na prawym narożu, a program pozostał bez zmian. Gdzie powstanie rowek?", options: ["3 mm bliżej uchwytu, w stopniu ⌀30", "3 mm bliżej czoła, na czopie ⌀20", "w tym samym miejscu co na rysunku", "1 mm bliżej uchwytu, w stopniu ⌀30"], answer: 0, why: "Z oznacza teraz prawą krawędź noża. Wcięcia zajmują obszar od Z−23 do Z−19, a stopień zaczyna się na Z−20." },
        { kind: "gap", q: "Nóż o szerokości 4 mm zmierzono na lewym narożu. Rowek leży od Z−30 do Z−26. Podaj współrzędną Z jednego wcięcia.", template: "Z{0}", answers: [["-30"]], why: "Lewa krawędź noża ma znaleźć się na Z−30, a prawa wypada wtedy na Z−26." },
        { kind: "gap", q: "Jedno wejście ma mieć 2 mm na stronę. Podaj wartość adresu P w cyklu G75.", template: "P{0}", answers: [["2000"]], why: "2 mm to 2000 przyrostów po 0,001 mm. Kropki nie zapisujesz." },
        { kind: "choice", q: "Nóż znajduje się na dnie rowka. Jaki ruch wykonasz najpierw?", options: ["wycofanie w osi X", "odjazd w osi Z", "ruch w obu osiach", "powrót kodem G28 W0."], answer: 0, why: "Ruch w osi Z obciążyłby ostrze z boku, o ściankę rowka." },
      ],
    },
  ],

  pitfalls: [
    { title: "Inne naroże w pomiarze i w programie", danger: true, x: "Nóż zmierzono na prawym narożu, a program obliczono dla lewego. Rowek przesuwa się o szerokość noża w stronę uchwytu. Przy stopniu nóż wcina się w jego czoło." },
    { title: "Kropka w adresie P", x: "Zapisano `P1.5` zamiast `P1500`. Zależnie od sterowania i parametru pojawi się alarm albo wejście 0,0015 mm. Cykl wykonałby wtedy ponad tysiąc wejść." },
    { title: "Posuw jak przy toczeniu wzdłużnym", danger: true, x: "Przy F0.2 ostrze o szerokości 3 mm zdejmuje cztery razy grubszą warstwę niż przy F0.05. Rośnie siła i trudniej usunąć wiór, dlatego płytka może pęknąć." },
  ],

  controllers: {
    rows: [
      ["Rowek promieniowy", "`G75`, dwa bloki", "`CYCLE93` albo `CYCLE930`"],
      ["Wejście i przesunięcie", "P i Q bez kropki", "parametry cyklu w milimetrach"],
      ["Podcięcie pod gwint", "`G75` albo ruchy `G01`", "`CYCLE96`"],
    ],
    note: "SINUMERIK ma osobny cykl dla znormalizowanych podcięć pod gwint.",
  },

  quiz: [
    { kind: "choice", review: "T5.3", q: "Skąd wiesz, czy FALX w cyklu CYCLE95 podaje się w promieniu, czy w średnicy?", options: ["z instrukcji cykli tego sterowania", "z adresu U w drugim bloku G71", "z promienia naroża płytki", "z numeru konturu w NPP"], answer: 0, why: "Sposób podawania wartości zależy od wersji i ustawień cyklu." },
    { kind: "choice", q: "Co oznacza adres X w drugim bloku G75?", options: ["średnicę dna rowka", "średnicę punktu początkowego", "szerokość rowka w osi Z", "wycofanie po wejściu"], answer: 0, why: "Jest to współrzędna, do której nóż wcina się w osi X." },
    { kind: "choice", q: "Po co w cyklu G75 podajesz wycofanie R?", options: ["aby ułatwić łamanie wióra", "aby zwiększyć szerokość rowka", "aby przesunąć nóż w osi Z", "aby włączyć korekcję promienia"], answer: 0, why: "Wycofanie przerywa skrawanie po każdym wejściu." },
    { kind: "gap", q: "Cykl startuje z ⌀30, dno rowka ma ⌀24, a wejście `P1000`. Ile wejść wykona nóż w jednym wcięciu?", template: "{0}", answers: [["3"]], why: "Głębokość na stronę to \\((30 - 24) / 2 = 3\\) mm, czyli trzy wejścia po 1 mm." },
    { kind: "choice", q: "Rowek ma 5 mm szerokości, a nóż 3 mm. Które przesunięcie Q da dwa wcięcia zachodzące na siebie?", options: ["`Q2000`", "`Q3000`", "`Q5000`", "`Q8000`"], answer: 0, why: "Drugie wcięcie leży 2 mm dalej, więc nakłada się na pierwsze na 1 mm: 3 + 2 = 5 mm." },
    { kind: "token", q: "Wskaż słowo, które podaje **przesunięcie między wcięciami**.", block: "G75 X17. Z-20. P1500 Q1000 F0.05", answer: 4, why: "Q1000 oznacza 1 mm w osi Z." },
  ],

  summary: [
    "Z w programie oznacza położenie naroża, na którym zmierzono nóż do rowków.",
    "Pierwszy blok G75 podaje wycofanie R. Drugi podaje dno X, ostatnie wcięcie Z, wejście P, przesunięcie Q i posuw F.",
    "P i Q zapisujesz bez kropki, w najmniejszych przyrostach sterowania.",
    "Kolejne wcięcia powinny na siebie zachodzić. Z rowka wycofujesz nóż najpierw w osi X.",
  ],

  sources: [
    { id: "fanuc", where: "cykl G75 na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 77; rozdz. 4, s. 90; parametr 5139: rozdz. 7.2.22, s. 238" },
    { id: "fanuc-0if-tokarka", where: "G75: adresy P i Q bez kropki dziesiętnej, wycofanie R", loc: "rozdz. 4.2.6, s. 78–81" },
    { id: "sandvik-rowki-zewnetrzne", where: "rowek szerszy niż płytka: wcięcia na zakładkę, z uwzględnieniem promieni naroży" },
    { id: "sinumerik", where: "CYCLE93, CYCLE930, CYCLE96" },
    { id: "hoffmann-rowki-3", where: "wymiary noża do rowków na rysunku: płytka 3 mm, listwa 2,4 mm, trzonek 25 mm" },
  ],
};
