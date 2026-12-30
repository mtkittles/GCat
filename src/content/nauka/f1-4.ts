import type { LessonDoc } from "@/lib/lesson";

export const f1_4: LessonDoc = {
  id: "F1.4",
  seoOpis: "G21 i G20: milimetry i cale w programie CNC, przeliczanie wymiarów i posuwu. G17, G18, G19: na co wpływa wybór płaszczyzny na frezarce.",
  slug: "f1-4-jednostki-plaszczyzny",
  title: "G21, G17: jednostki i płaszczyzna pracy",
  minutes: 11,
  goal: "Wybierzesz jednostki i płaszczyznę pracy w programie. Wyjaśnisz, na co wpływa każde z tych ustawień.",

  theory: [
    { t: "h", x: "Milimetry i cale", id: "jednostki" },
    { t: "p", x: "Kod [[G21]] oznacza wymiary w milimetrach, a [[G20]] w calach. Od tego ustawienia zależy, jak sterowanie odczyta wymiary X, Y, Z, I, J, K i R oraz posuw F. Przy posuwie na minutę ([[G94]]) wartość F oznacza mm/min albo cale na minutę." },
    { t: "diagram", id: "f14-units" },
    { t: "code", x: "1 cal = 25,4 mm\nG20 X2.        →  2 × 25,4 = 50,8 mm\nG20 G94 F10.   →  10 × 25,4 = 254 mm/min" },
    { t: "p", x: "Programy w kursie zaczynają się od `G21`, bo ich rysunki są zwymiarowane w milimetrach. Wymiary w calach spotkasz na przykład na rysunkach amerykańskich, częstych w lotnictwie." },
    { t: "note", kind: "warn", x: "Jednostki wybierz raz, na początku programu, przed pierwszą współrzędną. Zmiana w środku programu dotyczy wszystkich dalszych wartości. To, co dzieje się wtedy z przesunięciami i korekcjami, zależy od sterowania i jego parametrów. Na maszynach Haas jednostki w ustawieniu Setting 9 mają być zgodne z kodem G20 albo G21 w programie." },

    { t: "h", x: "Płaszczyzna pracy", id: "plaszczyzny" },
    { t: "p", x: "Płaszczyznę pracy wybiera jeden z trzech kodów: `G17` płaszczyznę XY, `G18` ZX, a `G19` YZ. Wybór nie wpływa na ruchy po linii prostej G00 i G01. Decyduje natomiast o tym:" },
    { t: "ul", items: [
      "w której płaszczyźnie leżą łuki `G02` i `G03`,",
      "w której płaszczyźnie działa korekcja promienia `G41` i `G42`,",
      "wzdłuż której osi pracują cykle wiercenia, prostopadłej do wybranej płaszczyzny.",
    ] },
    { t: "diagram", id: "g17-g19" },
    { t: "p", x: "Na frezarce pionowej najczęściej pracujesz w płaszczyźnie `G17`. Łuki leżą wtedy w widoku z góry, a wiercenie odbywa się wzdłuż osi Z. Płaszczyzna `G18` jest typowa dla tokarki. Na frezarce używa się jej rzadziej, do łuków w płaszczyźnie pionowej." },
    { t: "p", x: "Płaszczyzna aktywna po włączeniu albo resecie zależy od parametru sterowania. Dlatego programy w kursie wywołują `G17` w bloku startowym." },
    { t: "note", kind: "info", x: "Kierunek łuku G02 i G03 oceniasz, patrząc na płaszczyznę od dodatniej strony osi, która jest do niej prostopadła. W płaszczyźnie G17 patrzysz z góry, od strony Z+." },
  ],

  worked: {
    title: "Program do rysunku zwymiarowanego w calach",
    intro: "Rysunek przedmiotu jest zwymiarowany w calach. Możesz programować w calach albo przeliczyć wymiary na milimetry. Rysunek pokazuje oba zapisy tego samego otworu.",
    data: [
      ["Położenie otworu", "1,5″ od lewej krawędzi i 0,75″ od przedniej"],
      ["Punkt zerowy W", "lewy przedni narożnik, na rysunku lewy dolny"],
      ["Przelicznik", "1″ = 25,4 mm, dla wymiarów i dla posuwu"],
    ],
    fig: "f14-hole",
    steps: [
      { x: "Program w calach zaczyna się od G20, a wartości przepisujesz z rysunku.", code: "G20 … X1.5 Y0.75" },
      { x: "W programie metrycznym przeliczasz współrzędną X: 1,5 × 25,4 = 38,1 mm.", code: "X38.1" },
      { x: "Tak samo przeliczasz współrzędną Y: 0,75 × 25,4 = 19,05 mm.", code: "Y19.05" },
      { x: "Program metryczny zaczyna się od G21.", code: "G21 … X38.1 Y19.05" },
    ],
    result: "Oba programy określają to samo położenie otworu. Wybierz jeden system jednostek dla całego programu i przelicz także posuw: 6 cali na minutę to 6 × 25,4 = 152,4 mm/min. Pomyłka w jednostkach daje wymiary 25,4 razy za małe albo za duże.",
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Przekształć program zapisany w calach na program w milimetrach. Narzędzie ma wykonać ten sam ruch.",
      brief: ["Zamień kod G20 na G21.", "Pomnóż każdy wymiar przez 25,4. Dotyczy to współrzędnych X, Y i wszystkich położeń Z.", "Przelicz też posuw F6., czyli 6 cali na minutę. Dopuszczalne jest zaokrąglenie wyniku w dół do F150."],
      starter: "O1000 (OTWOR Z RYSUNKU CALOWEGO)\n(PRZEPISZ NA MM)\nG20 G90 G94 G17\nG40 G49 G80\nG54\nT2 M06 (NAWIERTAK)\nG00 G43 H2 Z2.\nS1800 M03\nG00 X1.5 Y0.75\nG00 Z0.1\nG01 Z-0.1 F6.\nG00 Z2.\nM05\nM30",
      checks: [{"t":"require","codes":["G21"]},{"t":"forbid","codes":["G20"]},{"t":"feed","on":"plunge","f":151.2,"tol":1.25,"label":"Posuw przeliczony na mm/min: F152.4 (albo zaokrąglony do F150)"},{"t":"cut","reference":"G21 G90\nG00 X38.1 Y19.05\nG00 Z2.54\nG01 Z-2.54 F152.4\nG00 Z50.8","tolerance":0.05},{"t":"end","x":38.1,"y":19.05,"z":50.8,"label":"Koniec w X38,1 Y19,05 Z50,8"}],
      hints: ["Zamień `G20` na `G21`. Współrzędne otworu to 1,5 × 25,4 = 38,1 oraz 0,75 × 25,4 = 19,05.", "Położenia w osi Z: Z0.1 to Z2.54, Z-0.1 to Z-2.54, a Z2. to Z50.8. Posuw: 6 × 25,4 = 152,4, czyli `F152.4` albo po zaokrągleniu `F150`."],
      solution: "O1000 (OTWOR Z RYSUNKU CALOWEGO)\n(PRZEPISANE NA MILIMETRY)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT2 M06 (NAWIERTAK)\nG00 G43 H2 Z50.8\nS1800 M03\nG00 X38.1 Y19.05\nG00 Z2.54\nG01 Z-2.54 F152.4\nG00 Z50.8\nM05\nM30",
    },
    {
      kind: "drill",
      intro: "Przelicz jednostki i wybierz płaszczyznę.",
      questions: [
        { kind: "token", q: "Wskaż słowo, które wybiera **jednostki**.", block: "G90 G21 G17 G54", answer: 1, why: "Kod G21 oznacza wymiary w milimetrach." },
        { kind: "gap", q: "W programie aktywny jest kod G20. Ilu milimetrom odpowiada `X3.`?", template: "{0} mm", answers: [["76.2", "76,2"]], why: "Przeliczenie: 3 × 25,4 = 76,2 mm." },
        { kind: "gap", q: "Wymiar na rysunku wynosi 2,0″. Zapisz go w programie z kodem G21.", template: "X{0}", answers: [["50.8", "50,8"]], why: "Przeliczenie: 2 × 25,4 = 50,8 mm." },
        { kind: "gap", q: "Program w calach ma posuw `F8.`, czyli 8 cali na minutę. Jaką wartość wpiszesz po zmianie na G21?", template: "F{0}", answers: [["203.2", "203,2"]], why: "Posuw przeliczasz tak samo jak wymiary: 8 × 25,4 = 203,2 mm/min." },
        { kind: "choice", q: "Program ma w bloku startowym `G21`, ale wymiary przepisano wprost z rysunku w calach: `X1.5 Y0.75`. Gdzie powstanie otwór?", options: ["1,5 mm i 0,75 mm od punktu W", "38,1 mm i 19,05 mm od punktu W", "15 mm i 7,5 mm od punktu W", "nigdzie, sterowanie zgłosi alarm"], answer: 0, why: "Sterowanie nie zna jednostek rysunku. Po wywołaniu G21 słowo `X1.5` oznacza 1,5 mm, więc otwór powstanie przy samym narożniku." },
        { kind: "choice", q: "Na frezarce pionowej wykonujesz kontur z łukami widoczny w widoku z góry. Którą płaszczyznę wybierzesz?", options: ["G17", "G18", "G19", "dowolną"], answer: 0, why: "Widok z góry odpowiada płaszczyźnie XY, którą wybiera kod G17." },
      ],
    },
  ],

  pitfalls: [
    { title: "Wymiary w calach bez kodu G20", danger: true, x: "Wymiary przepisano z rysunku w calach, a w programie jest `G21`. Zapis `X2.` oznacza wtedy 2 mm zamiast 50,8 mm i przedmiot powstaje 25,4 razy mniejszy. Odwrotna pomyłka wydłuża ruchy 25,4 razy." },
    { title: "Aktywna płaszczyzna G18 z poprzedniego programu", danger: true, x: "Po programie z łukami w płaszczyźnie pionowej aktywny pozostał kod `G18`. Łuk `G02 X… Y…` w nowym programie wywoła alarm albo ruch po innym torze. Dlatego blok startowy w kursie zawiera `G17`." },
    { title: "Posuw z tabeli metrycznej w programie calowym", danger: true, x: "Po wywołaniu G20 zapis `F10.` oznacza 10 cali na minutę, czyli 254 mm/min. Posuw przepisany z tabeli metrycznej do programu w calach będzie więc 25,4 razy za duży." },
  ],

  controllers: {
    rows: [
      ["Milimetry", "`G21`", "`G71` albo `G710`"],
      ["Cale", "`G20`", "`G70` albo `G700`"],
      ["Posuw przy wymiarach w calach", "także w calach", "`G70` nie zmienia jednostki posuwu, `G700` ją zmienia"],
      ["Płaszczyzny", "`G17` `G18` `G19`", "`G17` `G18` `G19`"],
    ],
    note: "SINUMERIK w trybie ISO przyjmuje kody `G20` i `G21`. W języku natywnym jednostki wybierają kody `G70` i `G71` albo `G700` i `G710`.",
  },

  quiz: [
    { kind: "gap", review: "F1.3", q: "Frez znajduje się w położeniu X40 Y10 i ma dojechać do X15 Y30. Zapisz ruch w trybie G91.", template: "X{0} Y{1}", answers: [["-25"], ["20"]], why: "Przyrosty wynoszą 15 − 40 = −25 oraz 30 − 10 = 20." },
    { kind: "choice", q: "Co wybiera kod `G21`?", options: ["płaszczyznę XY", "wymiary w milimetrach", "wymiary absolutne", "punkt zerowy przedmiotu"], answer: 1, why: "Kod G21 oznacza wymiary w milimetrach, a G20 w calach." },
    { kind: "gap", q: "W programie aktywny jest kod G20. Ilu milimetrom odpowiada `Y0.5`?", template: "{0} mm", answers: [["12.7", "12,7"]], why: "Przeliczenie: 0,5 × 25,4 = 12,7 mm." },
    { kind: "choice", q: "Na co **nie** wpływa wybór płaszczyzny G17, G18 albo G19?", options: ["na łuki G02 i G03", "na korekcję promienia", "na ruch po linii prostej G01", "na oś cyklu wiercenia"], answer: 2, why: "Ruch po linii prostej przebiega tak samo bez względu na wybraną płaszczyznę." },
    { kind: "choice", q: "Wzdłuż której osi pracuje cykl wiercenia przy aktywnym kodzie G17?", options: ["wzdłuż X", "wzdłuż Y", "wzdłuż Z", "wzdłuż osi podanej w bloku jako pierwsza"], answer: 2, why: "Oś wiercenia jest prostopadła do płaszczyzny XY, a więc jest to oś Z." },
    { kind: "choice", q: "Program z wymiarami w calach uruchomiono z kodem G21, bez przeliczenia wartości. Jakie wymiary będzie miał przedmiot?", options: ["25,4 razy za duże", "25,4 razy za małe", "zgodne z rysunkiem", "2,54 raza za małe"], answer: 1, why: "Sterowanie odczyta wartości w calach jako milimetry, a cal jest 25,4 razy dłuższy od milimetra." },
    { kind: "choice", q: "Z której strony patrzysz na płaszczyznę XY, gdy oceniasz kierunek łuku G02?", options: ["od strony Z+", "od strony Z−", "od strony X+", "od strony Y−"], answer: 0, why: "Patrzysz od dodatniej strony osi prostopadłej do płaszczyzny. Na frezarce pionowej jest to widok z góry." },
  ],

  summary: [
    "Kod G21 oznacza milimetry, a G20 cale. Wybierasz go raz, na początku programu.",
    "1 cal to 25,4 mm. Jednostki dotyczą także posuwu F.",
    "Płaszczyzna G17 (XY), G18 (ZX) albo G19 (YZ) decyduje o łukach, korekcji promienia i osi cykli wiercenia.",
    "Na frezarce pionowej pracujesz zwykle w płaszczyźnie G17. Stan po włączeniu zależy od parametru, dlatego program wywołuje ten kod sam.",
  ],

  sources: [
    { id: "fanuc", where: "G20 i G21, wybór płaszczyzny G17–G19, stan po włączeniu zależny od parametrów", loc: "rozdz. 3, s. 69; tab. 3.1, s. 71" },
    { id: "haas-workbook", where: "Setting 9: jednostki maszyny a G20 i G21 w programie", loc: "s. 44" },
    { id: "sinumerik", where: "G70, G71, G700, G710, płaszczyzny robocze" },
  ],
};
