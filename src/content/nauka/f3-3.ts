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
G01 Z-5. F150
G01 X-5. F400
(DOPISZ KONTUR Z NAROZAMI R10 NA DETALU)

G00 Z5.
M09
M05
M30`;

const contour = `G01 Y40.
G02 X10. Y55. R15.
G01 X70.
G02 X85. Y40. R15.
G01 Y10.
G02 X70. Y-5. R15.
G01 X10.
G02 X-5. Y10. R15.`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = starter.replace("(DOPISZ KONTUR Z NAROZAMI R10 NA DETALU)\n", contour);

export const f3_3: LessonDoc = {
  id: "F3.3",
  seoOpis: "Łuk z promieniem R na frezarce: kierunek G02 i G03, punkt końcowy, znak R dla łuku ponad 180° i promień toru freza na narożu przedmiotu.",
  slug: "f3-3-g02-g03-promien-r",
  title: "G02, G03: łuk z promieniem R",
  minutes: 15,
  goal: "Zaprogramujesz łuk przez punkt końcowy i promień. Wybierzesz jego kierunek i znak R, a potem zaokrąglisz naroża konturu.",

  theory: [
    { t: "h", x: "Kierunek łuku", id: "kierunek" },
    { t: "p", x: "Kod [[G02]] prowadzi narzędzie po łuku zgodnie z ruchem wskazówek zegara, a [[G03]] przeciwnie. W płaszczyźnie G17 kierunek oceniasz, patrząc z góry, od strony Z+ (lekcja F1.4). Łuk zaczyna się w bieżącym położeniu narzędzia, a kończy w punkcie podanym w bloku." },
    { t: "code", x: "G02 X10. Y55. R15.\n│   │         └─ promień łuku\n│   └─ punkt końcowy\n└─ kierunek: zgodnie z ruchem wskazówek zegara", caption: "Punktem początkowym jest bieżące położenie narzędzia." },
    { t: "diagram", id: "g02" },

    { t: "h", x: "Znak promienia R", id: "znak-r" },
    { t: "p", x: "Dwa punkty można zwykle połączyć dwoma łukami o tym samym promieniu i kierunku: krótkim i długim. Na sterowaniu Fanuc dodatnia wartość R wybiera łuk do 180°, a ujemna łuk większy niż 180°." },
    { t: "p", x: "Gdy odległość między punktami jest równa średnicy, oba rozwiązania się pokrywają i zostaje jeden łuk, czyli półokrąg." },
    { t: "diagram", id: "f33-rsign" },
    { t: "p", x: "Jeżeli odległość między punktami jest większa niż średnica, taki łuk nie istnieje. Sterowanie zgłasza alarm, gdy różnica przekracza dopuszczalną wartość. Promieniem R nie zapiszesz też pełnego okręgu, bo punkt początkowy i końcowy są wtedy tym samym punktem. Do tego służą adresy I oraz J (lekcja F3.4)." },

    { t: "h", x: "Naroża płytki", id: "naroza" },
    { t: "p", x: "Płytka ma naroża o promieniu 10 mm. Środek freza ⌀10 mm porusza się o 5 mm dalej od konturu, więc na narożu wypukłym promień jego toru wynosi 10 + 5 = 15 mm. Oba łuki mają wspólny środek." },
    { t: "p", x: "Przy obiegu zgodnym z ruchem wskazówek zegara wszystkie cztery naroża zewnętrzne programujesz kodem `G02`. Odcinek prosty kończy się w miejscu, w którym zaczyna się łuk. Na lewej krawędzi jest to Y40, a nie Y55." },
    { t: "widget", id: "arc" },
  ],

  worked: {
    title: "Pierwsze naroże konturu",
    intro: "Frez porusza się wzdłuż lewej krawędzi płytki w kierunku Y+. Środek freza ma obejść naroże łukiem i przejść w ruch wzdłuż tylnej krawędzi. Rysunek pokazuje przedmiot, tor środka freza i oba punkty styczności.",
    data: [
      ["Kontur gotowy", "płytka 80 × 50 mm, naroża R10, środek lewego tylnego naroża w położeniu X10 Y40"],
      ["Półfabrykat", "84 × 54 mm, po 2 mm naddatku na każdy bok"],
      ["Narzędzie", "frez ⌀10 mm, tor środka na lewej krawędzi w położeniu X−5"],
      ["Obieg", "zgodny z ruchem wskazówek zegara, frezowanie współbieżne przy M03"],
    ],
    fig: "f33-corner",
    steps: [
      { x: "Odcinek prosty kończy się na wysokości środka naroża. Tu zaczyna się łuk.", code: "G01 Y40.", line: 14 },
      { x: "Łuk przebiega zgodnie z ruchem wskazówek zegara, gdy patrzysz z góry.", code: "G02", line: 15 },
      { x: "Punkt końcowy leży 15 mm od środka naroża w kierunku Y+.", code: "X10. Y55.", line: 15 },
      { x: "Promień toru to 10 + 5. Łuk ma 90°, więc wartość R jest dodatnia.", code: "R15.", line: 15 },
    ],
    result: "Naroże zapisujesz blokiem `G02 X10. Y55. R15.`. Pozostałe trzy naroża mają ten sam promień i kierunek, a różnią się punktem końcowym.",
    story: { program: story, from: 13, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 10 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz kontur z zaokrąglonymi narożami w miejscu komentarza. Program sprawdza tor roboczy i to, czy każdy łuk ma adres R.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\n${contour}\nG00 Z5.`, tolerance: 0.05 },
        { t: "arcFormat", fmt: "R", label: "Każdy łuk zapisany z promieniem R" },
      ],
      hints: ["Lewa krawędź kończy się na Y40, a następny blok to `G02 X10. Y55. R15.`.", "Pozostałe łuki kończą się w położeniach X85 Y40, X70 Y−5 i X−5 Y10. Każdy ma promień R15."],
      solution: story, // ten sam program co w przykładzie przewijanym
    },
    {
      kind: "drill",
      intro: "Wybierz kierunek łuku i znak promienia.",
      questions: [
        { kind: "choice", q: "Kontur zewnętrzny jest obiegany zgodnie z ruchem wskazówek zegara. Którym kodem programujesz naroża wypukłe?", options: ["G02", "G03", "G01", "G04"], answer: 0, why: "Przy takim obiegu łuki na narożach wypukłych także przebiegają zgodnie z ruchem wskazówek zegara." },
        { kind: "gap", q: "Naroże przedmiotu ma promień 6 mm, a frez ⌀8 mm obrabia je z zewnątrz. Oblicz promień łuku, po którym porusza się środek freza.", template: "R{0}", answers: [["10"]], why: "Promień naroża i promień freza się dodają: 6 + 4 = 10." },
        { kind: "choice", q: "Frez znajduje się w położeniu X−5 Y40. Zamiast bloku `G02 X10. Y55. R15.` zapisano `G03 X10. Y55. R15.`. Co zrobi frez?", options: ["wetnie się w naroże płytki", "obejdzie naroże tak jak przy G02", "zatrzyma się z alarmem promienia", "przejedzie po odcinku prostym"], answer: 0, why: "Punkty i promień są takie same, ale łuk jest wygięty w drugą stronę. Jego środek wypada w położeniu X−5 Y55, a tor przebiega przez obszar naroża." },
        { kind: "choice", q: "Narzędzie znajduje się w położeniu X0 Y0. Ile łuków o kierunku G02 i promieniu 10 mm łączy ten punkt z punktem X20 Y0?", options: ["żaden", "jeden", "dwa", "nieskończenie wiele"], answer: 1, why: "Odległość między punktami wynosi 20 mm i jest równa średnicy. Środek może leżeć tylko w połowie odcinka, więc istnieje jeden łuk: półokrąg." },
        { kind: "choice", q: "Łuk ma 270°. Jaki znak ma wartość R na sterowaniu Fanuc?", options: ["dodatni", "ujemny", "dowolny", "R podaje się bez znaku i dodaje kod G91"], answer: 1, why: "Ujemna wartość R wybiera łuk większy niż 180°." },
      ],
    },
  ],

  pitfalls: [
    { title: "Pomylony kierunek G02 i G03", danger: true, x: "Łuk jest wtedy wygięty w przeciwną stronę, a frez wcina się w naroże przedmiotu. Kierunek zawsze oceniaj, patrząc z góry na płaszczyznę G17." },
    { title: "Promień naroża zamiast promienia toru", x: "Zapisano `R10.` zamiast `R15.`. Odległość od X−5 Y40 do X10 Y55 wynosi ok. 21,2 mm i jest większa niż średnica 20 mm. Taki łuk nie istnieje, więc sterowanie zgłasza alarm." },
    { title: "Odcinek prosty poprowadzony do rogu", x: "Zapisano `G01 Y55.` zamiast `G01 Y40.`. Frez dojechał do rogu toru, więc następny łuk zaczyna się w niewłaściwym punkcie." },
    { title: "Pełny okrąg zapisany z R", x: "Blok `G02 X50. Y25. R10.` wywołano w położeniu X50 Y25. Punkt początkowy i końcowy są takie same, więc sterowanie nie wykona okręgu. Zapisz go z adresami I oraz J." },
  ],

  controllers: {
    rows: [
      ["Łuk zgodny z ruchem wskazówek zegara", "`G02`", "`G2`"],
      ["Łuk przeciwny", "`G03`", "`G3`"],
      ["Promień", "`R15.`, ujemny dla łuku powyżej 180°", "`CR=15`, ujemny dla łuku powyżej 180°"],
    ],
    note: "W natywnym języku SINUMERIK promień łuku podaje adres `CR=`. W trybie ISO sterowanie przyjmuje także adres `R`.",
  },

  quiz: [
    { kind: "gap", review: "F3.2", q: "Frez ⌀10 mm obrabia z zewnątrz lewą krawędź przedmiotu na X0. Oblicz współrzędną X środka freza.", template: "X{0}", answers: [["-5"]], why: "Środek leży o promień na zewnątrz: 0 − 5, czyli X−5." },
    { kind: "choice", q: "Co oznacza kod `G03` w płaszczyźnie G17, gdy patrzysz z góry?", options: ["łuk zgodny z ruchem wskazówek zegara", "łuk przeciwny do ruchu wskazówek zegara", "ruch szybki do podanego punktu", "postój przez podany czas"], answer: 1, why: "Kod G02 to łuk zgodny z ruchem wskazówek zegara, a G03 przeciwny." },
    { kind: "choice", q: "Gdzie zaczyna się łuk zapisany blokiem `G02 X10. Y55. R15.`?", options: ["w położeniu X10 Y55", "w bieżącym położeniu narzędzia", "w punkcie zerowym W", "w środku łuku"], answer: 1, why: "Blok podaje punkt końcowy i promień. Punktem początkowym jest miejsce, w którym narzędzie zakończyło poprzedni ruch." },
    { kind: "gap", q: "Naroże przedmiotu ma promień 8 mm, a frez ⌀12 mm obrabia je z zewnątrz. Oblicz promień łuku, po którym porusza się środek freza.", template: "R{0}", answers: [["14"]], why: "Promień naroża i promień freza się dodają: 8 + 6 = 14." },
    { kind: "choice", q: "Odległość między punktem początkowym a końcowym łuku wynosi 40 mm, a w bloku zapisano R15. Co się stanie?", options: ["sterowanie zgłosi alarm", "powstanie łuk o promieniu 20 mm", "narzędzie przejedzie po prostej", "powstanie pełny okrąg"], answer: 0, why: "Łuk o promieniu 15 mm łączy punkty odległe najwyżej o 30 mm, czyli o swoją średnicę." },
    { kind: "choice", q: "Jak zapisujesz pełny okrąg w jednym bloku?", options: ["z promieniem R i takim samym punktem końcowym", "z adresami I oraz J", "z ujemną wartością R", "z kodem G01 i promieniem R"], answer: 1, why: "Gdy punkt początkowy i końcowy są takie same, promień nie wyznacza położenia środka. Podają je adresy I oraz J." },
    { kind: "token", q: "Wskaż słowo, które podaje **promień** łuku.", block: "G02 X85. Y40. R15.", answer: 3, why: "Słowo R15. podaje promień łuku." },
  ],

  summary: [
    "Kod G02 to łuk zgodny z ruchem wskazówek zegara, a G03 przeciwny. W płaszczyźnie G17 patrzysz z góry.",
    "Blok podaje punkt końcowy i promień. Łuk zaczyna się w bieżącym położeniu narzędzia.",
    "Dodatnie R wybiera łuk do 180°, a ujemne większy niż 180°. Pełny okrąg zapisujesz z I oraz J.",
    "Na narożu wypukłym obrabianym z zewnątrz promień toru to promień naroża i promień freza razem.",
  ],

  sources: [
    { id: "fanuc", where: "interpolacja kołowa G02/G03, programowanie promieniem R", loc: "rozdz. 3.1, tab. 3.1, s. 71; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "G2/G3, CR=" },
  ],
};
