import type { LessonDoc } from "@/lib/lesson";

export const t0_1: LessonDoc = {
  id: "T0.1",
  seoOpis: "Osie X i Z na tokarce: zwroty, punkt zerowy na osi obrotu i na czole oraz odczyt współrzędnych punktów wałka z rysunku.",
  slug: "t0-1-uklad-wspolrzednych-tokarki",
  title: "Układ współrzędnych tokarki",
  minutes: 12,
  goal: "Wskażesz kierunki osi X i Z na tokarce. Odczytasz z rysunku współrzędne punktów konturu wałka.",

  theory: [
    { t: "h", x: "Dwie osie sterowane", id: "osie" },
    { t: "p", x: "Podstawowa tokarka CNC ma dwie osie sterowane. Oś **Z** przebiega wzdłuż osi wrzeciona, a kierunek Z+ prowadzi od uchwytu w stronę konika. Oś **X** jest prostopadła do osi obrotu, a kierunek X+ prowadzi od osi obrotu na zewnątrz." },
    { t: "p", x: "Przy toczeniu zewnętrznym ruch w kierunku X+ albo Z+ oddala nóż od przedmiotu. W otworze jest inaczej: ruch noża wewnętrznego w kierunku X+ zbliża ostrze do ścianki." },
    { t: "diagram", id: "t01-axes" },
    { t: "p", x: "Rysunki w kursie pokazują tokarkę z boku. Oś Z jest skierowana w prawo, oś X w górę, a głowica narzędziowa znajduje się za osią obrotu. Na rysunku z innej strony osie wyglądałyby inaczej, ale na maszynie kierunki X+ i Z+ pozostają takie same." },
    { t: "p", x: "Do toczenia nie jest potrzebna oś Y. Przedmiot się obraca, więc ostrze obrabia kolejno cały jego obwód. Tokarki z narzędziami napędzanymi mają dodatkowo oś C, czyli sterowany obrót wrzeciona, a czasem także oś Y." },

    { t: "h", x: "Punkt zerowy przedmiotu", id: "zero" },
    { t: "p", x: "W kursie przyjmujemy, że [[zero detalu|punkt zerowy przedmiotu]] W leży na osi obrotu i na czole gotowego wałka. Z0 to płaszczyzna czoła, więc punkty w stronę uchwytu mają ujemną współrzędną Z. X0 to oś obrotu." },
    { t: "p", x: "Przy zwykłym toczeniu zewnętrznym współrzędna X jest dodatnia. Wyjątkiem jest planowanie czoła, podczas którego nóż przechodzi nieco za oś obrotu (lekcja T2.3)." },
    { t: "diagram", id: "t01-part" },
    { t: "p", x: "Położenie punktu na konturze opisują dwie współrzędne. Zapis `X30. Z-21.` oznacza średnicę 30 mm i odległość 21 mm od czoła w stronę uchwytu. Dlaczego X jest średnicą, wyjaśnia lekcja T0.2." },
    { t: "note", kind: "info", x: "Pełny wałek rysuje się w widoku, bez kreskowania. Przekrój stosuje się tam, gdzie przedmiot ma otwór. Program opisuje tylko jedną stronę konturu, a cały kształt powstaje dzięki obrotowi przedmiotu." },
  ],

  worked: {
    title: "Odczytaj punkty konturu wałka",
    intro: "Z rysunku trzeba odczytać współrzędne punktów, które trafią do programu. Zaczynasz od czoła i idziesz w stronę uchwytu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "wałek stopniowany z pręta ⌀40 mm, stal 42CrMo4 ulepszona"],
      ["Czop", "⌀20 mm, długość 20 mm, faza 1 × 45° na czole"],
      ["Stopień", "⌀30 mm, faza 1 × 45° na krawędzi"],
      ["Punkt zerowy W", "oś obrotu i czoło wałka, Z+ w stronę konika"],
    ],
    fig: "t01-pts",
    steps: [
      { x: "Punkt zerowy W leży na osi obrotu i na czole.", code: "X0 Z0" },
      { x: "Faza zaczyna się na czole, na średnicy mniejszej o 2 mm, a kończy na średnicy czopa 1 mm od czoła.", code: "X18 Z0 → X20 Z-1" },
      { x: "Czop ⌀20 kończy się 20 mm od czoła. W tym miejscu zaczyna się czoło stopnia.", code: "X20 Z-20" },
      { x: "Czoło stopnia dochodzi do ⌀28, a faza kończy się na ⌀30, 1 mm dalej w stronę uchwytu.", code: "X28 Z-20 → X30 Z-21" },
    ],
    result: "Kontur to ciąg punktów od czoła w stronę uchwytu. X jest średnicą z rysunku, a Z ma wartość zero albo ujemną.",
  },

  practice: [
    {
      kind: "lathejog",
      intro: "Przyciski przesuwają nóż o wybrany skok, a odczyt X pokazuje średnicę. Do pierwszego punktu przyda się skok 1 mm.",
      goals: [
        { kind: "move", x: 44, z: 2, label: "2 mm przed czołem, na średnicy 44 mm" },
        { kind: "move", x: 0, z: 1, label: "na osi obrotu, 1 mm przed czołem" },
        { kind: "move", x: 40, z: -30, label: "na powierzchni pręta, 30 mm od czoła" },
      ],
    },
    {
      kind: "drill",
      intro: "Określ kierunek ruchu i współrzędne. We wszystkich pytaniach Z0 leży na czole wałka.",
      questions: [
        { kind: "choice", q: "Dokąd prowadzi kierunek Z+ na tokarce?", options: ["od uchwytu w stronę konika", "od konika w stronę uchwytu", "od osi obrotu na zewnątrz", "od noża w stronę osi obrotu"], answer: 0, why: "Oś Z przebiega wzdłuż osi wrzeciona, a jej wartości rosną od uchwytu w stronę konika." },
        { kind: "choice", q: "Nóż znajduje się na końcu fazy, w położeniu X20 Z−1. Zamiast `G01 X20. Z-20.` zapisano `G01 X20. Z20.`. Gdzie zakończy się ruch?", options: ["20 mm przed czołem, poza materiałem", "20 mm za czołem, na końcu czopa", "w szczękach, na końcu wysięgu pręta", "w położeniu X20 Z−1, bo wystąpi alarm"], answer: 0, why: "Współrzędna Z20 leży przed czołem. Nóż przesunie się o 21 mm w stronę konika i nie obrobi czopa." },
        { kind: "gap", q: "Stopień ⌀36 mm zaczyna się 40 mm od czoła. Podaj współrzędne punktu na jego krawędzi.", template: "X{0} Z{1}", answers: [["36"], ["-40"]], why: "X jest średnicą, czyli 36. Punkt leży 40 mm od czoła w stronę uchwytu, więc Z ma znak minus." },
      ],
    },
  ],

  pitfalls: [
    { title: "Pominięty minus przy współrzędnej Z", danger: true, x: "Zapisano `Z20.` zamiast `Z-20.`. Nóż przesuwa się przed czoło i nie skrawa. Odwrotna pomyłka podczas odjazdu, `Z-20.` zamiast `Z20.`, prowadzi nóż w przedmiot albo w stronę uchwytu." },
    { title: "Wymiar podany od drugiego końca", x: "Rysunek określa położenie stopnia od drugiego końca wałka, a Z0 leży na czole. Przed zapisaniem programu przelicz każdą długość na odległość od czoła." },
    { title: "Koniec konturu blisko szczęk", danger: true, x: "Pręt wystaje 70 mm ze szczęk, a kontur kończy się na Z−55. Do szczęk pozostaje 70 − 55 = 15 mm. Każdy ruch w stronę uchwytu porównuj z wysięgiem pręta." },
  ],

  controllers: {
    rows: [
      ["Osie", "X i Z według ISO 841", "X i Z według ISO 841"],
      ["Płaszczyzna pracy", "`G18`, czyli ZX", "`G18`, czyli ZX"],
      ["X jako średnica", "ustala parametr, zwykle włączone", "`DIAMON` w programie albo ustawienie maszyny"],
      ["Osie C i Y", "opcja, zależna od maszyny", "opcja, zależna od maszyny"],
    ],
    note: "Na obu sterowaniach toczenie odbywa się w płaszczyźnie ZX. Sposób podawania współrzędnej X sprawdź w dokumentacji maszyny.",
  },

  quiz: [
    { kind: "choice", q: "Co opisują współrzędne w programie?", options: ["położenie suportu względem łoża", "położenie narzędzia względem przedmiotu", "położenie uchwytu względem maszyny", "położenie kątowe wrzeciona"], answer: 1, why: "Program opisuje położenie narzędzia względem przedmiotu, bez względu na to, który zespół maszyny wykonuje ruch.", review: "TP.1" },
    { kind: "choice", q: "Jak przebiega oś Z na tokarce?", options: ["wzdłuż osi wrzeciona", "prostopadle do osi wrzeciona", "pionowo, od łoża w górę", "poziomo, w stronę operatora"], answer: 0, why: "Oś Z pokrywa się z osią obrotu przedmiotu." },
    { kind: "choice", q: "Gdzie w kursie leży punkt zerowy przedmiotu na tokarce?", options: ["na osi obrotu i na czole wałka", "na osi obrotu i na czole szczęk", "na powierzchni pręta i na czole", "na końcu pręta w uchwycie"], answer: 0, why: "X0 wyznacza oś obrotu, a Z0 czoło gotowego wałka." },
    { kind: "choice", q: "Nóż toczy wałek z zewnątrz. W którym kierunku odsuwasz go promieniowo od przedmiotu?", options: ["X+", "X−", "Z+", "Z−"], answer: 0, why: "Kierunek X+ prowadzi od osi obrotu na zewnątrz." },
    { kind: "gap", q: "Czop ⌀20 mm kończy się 20 mm od czoła, na którym leży Z0. Podaj współrzędne końca czopa.", template: "X{0} Z{1}", answers: [["20"], ["-20"]], why: "X to średnica czopa, a Z jest ujemne w stronę uchwytu." },
    { kind: "choice", q: "Dlaczego podstawowa tokarka nie potrzebuje osi Y?", options: ["przedmiot się obraca, więc ostrze obrabia cały obwód", "oś Z wykonuje także ruch w kierunku pionowym", "głowica obraca się wokół przedmiotu", "płaszczyzna G18 wyłącza ruch w osi Y"], answer: 0, why: "Obrót przedmiotu doprowadza do ostrza kolejne punkty obwodu." },
    { kind: "choice", q: "Kiedy podczas toczenia zewnętrznego współrzędna X noża jest ujemna?", options: ["na końcu planowania czoła", "podczas toczenia czopa wzdłuż osi", "podczas powrotu przed czoło", "przy wyjściu z materiału na stopniu"], answer: 0, why: "Nóż przechodzi wtedy nieco za oś obrotu, aby na środku czoła nie został materiał (lekcja T2.3)." },
  ],

  summary: [
    "Oś Z przebiega wzdłuż osi wrzeciona, a Z+ prowadzi od uchwytu. Oś X jest promieniowa, a X+ prowadzi od osi obrotu.",
    "Punkt zerowy przedmiotu leży w kursie na osi obrotu i na czole wałka. Punkty w stronę uchwytu mają ujemne Z.",
    "Punkt konturu opisujesz średnicą X i odległością Z.",
    "Koniec konturu porównuj z wysięgiem pręta ze szczęk.",
  ],

  sources: [
    { id: "iso841", where: "osie tokarki, zwroty X i Z" },
    { id: "fanuc", where: "układ współrzędnych tokarki, płaszczyzna G18", loc: "rozdz. 3.2, tab. 3.2, s. 75 (G18); układy współrzędnych — rozdz. 1.7.3, s. 44" },
    { id: "sinumerik", where: "osie i układy współrzędnych tokarki" },
    { id: "iso128-44", where: "wałków zasadniczo nie przecina się w przekroju wzdłużnym", loc: "p. 4" },
    { id: "hoffmann-pclnr", where: "wymiary oprawki noża na rysunkach: trzonek 25 mm, ostrze 32 mm od tylnej ściany trzonka, głowica 33 mm" },
    { id: "mmc-cnmg120408", where: "wymiary płytki noża na rysunkach: okrąg wpisany 12,7 mm, promień naroża 0,8 mm" },
  ],
};
