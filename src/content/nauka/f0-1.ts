import type { LessonDoc } from "@/lib/lesson";

export const f0_1: LessonDoc = {
  id: "F0.1",
  seoOpis: "Osie X, Y i Z frezarki pionowej, reguła prawej dłoni według ISO 841, znak współrzędnej Z i odczytywanie współrzędnych punktu z rysunku.",
  slug: "f0-1-uklad-wspolrzednych",
  title: "Układ współrzędnych frezarki",
  minutes: 12,
  goal: "Wskażesz kierunki osi X, Y i Z na frezarce pionowej. Odczytasz z rysunku współrzędne dowolnego punktu przedmiotu.",

  theory: [
    { t: "h", x: "Trzy osie liniowe", id: "osie" },
    { t: "p", x: "Typowa frezarka pionowa ma trzy osie liniowe. Ich kierunki podajemy tak, jak widzi je operator stojący przed maszyną:" },
    { t: "ul", items: [
      "**X** przebiega poziomo, a kierunek X+ jest skierowany w prawo,",
      "**Y** przebiega w głąb maszyny, a kierunek Y+ jest skierowany od operatora,",
      "**Z** jest równoległa do osi wrzeciona, a kierunek Z+ jest skierowany w górę.",
    ] },
    { t: "p", x: "Opisują one ruch narzędzia względem przedmiotu. Na innej obrabiarce sprawdź zwroty osi w jej dokumentacji." },
    { t: "diagram", id: "f01-axes" },
    { t: "p", x: "Zwroty dodatnie wyznacza [[reguła prawej dłoni]]: kciuk wskazuje X+, palec wskazujący Y+, a środkowy Z+. Tak ustawione osie tworzą [[układ współrzędnych|układ prawoskrętny]] opisany w normie ISO 841. Stosują go zarówno Fanuc, jak i SINUMERIK." },
    { t: "more", title: "Reguła prawej dłoni na rysunku", blocks: [{ t: "diagram", id: "f01-hand" }] },

    { t: "h", x: "Kierunek Z+ odsuwa narzędzie od przedmiotu", id: "plus-z" },
    { t: "p", x: "Według ISO 841 **ruch w kierunku Z+ zwiększa odległość narzędzia od przedmiotu**. Na frezarce pionowej jest to ruch w górę." },
    { t: "p", x: "W przykładach kursu Z0 znajduje się na górnej powierzchni płytki. Z5 oznacza wtedy położenie 5 mm nad tą powierzchnią, a Z−5 położenie 5 mm poniżej niej." },
    { t: "p", x: "Sama współrzędna Z nie mówi, czy frez skrawa. Nad płytką położenie Z−5 oznacza zagłębienie w materiale. W położeniu X−20 frez znajduje się obok płytki, więc może zejść poniżej Z0 bez kontaktu z nią. Znaczenie ma też to, co zostało już usunięte, na przykład w wyfrezowanej kieszeni." },
    { t: "diagram", id: "f01-side" },

    { t: "h", x: "Ruch stołu a ruch zapisany w programie", id: "ruch-narzedzia" },
    { t: "p", x: "Na wielu frezarkach w osiach X i Y przesuwa się stół, a wrzeciono w tych osiach pozostaje nieruchome. Program opisuje jednak ruch narzędzia względem przedmiotu, zgodnie z ISO 841. Gdy stół przesuwa się w lewo, narzędzie przemieszcza się względem przedmiotu w kierunku X+." },
    { t: "p", x: "Dzięki temu ten sam tor ma takie same współrzędne na maszynie z ruchomym stołem i na maszynie z ruchomym stojakiem." },
    { t: "diagram", id: "f01-relative" },

    { t: "h", x: "Współrzędne punktu", id: "wspolrzedne" },
    { t: "p", x: "Położenie punktu określają trzy liczby ze znakiem: współrzędne X, Y i Z. Liczysz je od [[zero detalu|punktu zerowego przedmiotu]], oznaczanego literą W. Odległość nie ma znaku. Znak współrzędnej mówi, po której stronie punktu zerowego leży dany punkt." },
    { t: "p", x: "Przy punkcie zerowym w lewym przednim narożniku płytki zapis `X60 Y20 Z5` oznacza położenie 60 mm w prawo, 20 mm w głąb i 5 mm nad górną powierzchnią. Na rysunku w widoku z góry lewy przedni narożnik jest lewym dolnym." },
    { t: "diagram", id: "f01-zero" },
    { t: "p", x: "Miejsce punktu zerowego wybiera programista. Gdy leży w narożniku, żaden punkt płytki nie ma ujemnej współrzędnej X ani Y. Ułatwia to czytanie programu. Punkt zerowy na środku jest wygodny przy przedmiotach symetrycznych i okrągłych, ale część współrzędnych jest wtedy ujemna. Wyznaczanie punktu zerowego na maszynie omawia lekcja F0.3." },
    { t: "note", kind: "info", x: "Obroty wokół osi X, Y i Z to osie obrotowe **A**, **B** i **C**. Mają je na przykład frezarki 4- i 5-osiowe. Ten kurs obejmuje trzy osie liniowe." },
  ],

  worked: {
    title: "Odczytaj współrzędne położenia nad punktem H",
    intro: "Czoło freza ma się znaleźć 5 mm nad punktem H. Jakie współrzędne ma to położenie?",
    data: [
      ["Przedmiot", "płytka 80 × 50 × 20 mm"],
      ["Punkt zerowy W", "lewy przedni narożnik górnej powierzchni, na rysunku lewy dolny"],
      ["Punkt H", "60 mm od lewej krawędzi i 20 mm od przedniej"],
    ],
    fig: "f01-top",
    steps: [
      { x: "Znajdź punkt zerowy **W**. Od niego liczysz wszystkie trzy współrzędne." },
      { x: "Odczytaj odległość punktu H od W wzdłuż osi X: 60 mm w prawo.", code: "X60" },
      { x: "Odczytaj odległość wzdłuż osi Y: 20 mm w głąb, na rysunku w górę.", code: "Y20" },
      { x: "Dodaj wysokość: 5 mm nad powierzchnią, na której znajduje się Z0.", code: "Z5" },
      { x: "Sprawdź wynik na rysunku. Punkt H leży na płytce, więc Z5 oznacza położenie 5 mm nad materiałem. Położenie Z−5 oznaczałoby w tym miejscu zagłębienie w materiale.", code: "X60 Y20 Z5" },
    ],
    result: "Położenie nad punktem H ma współrzędne `X60 Y20 Z5`. W ten sam sposób odczytasz naroża płytki: P2 `X80 Y0`, P3 `X80 Y50` i P4 `X0 Y50`.",
  },

  practice: [
    {
      kind: "jog",
      intro: "Przyciski działają podobnie do ręcznego przesuwu osi na maszynie. Ustaw narzędzie w kolejnych położeniach. To ćwiczenie współrzędnych, a nie symulacja skrawania.",
      goals: [
        { x: 80, y: 0, z: 10, label: "10 mm nad prawym przednim narożnikiem" },
        { x: 0, y: 50, z: 0, label: "lewy tylny narożnik, na wysokości Z0" },
        { x: 40, y: 20, z: -5, label: "punkt programowany w położeniu X40 Y20 Z−5" },
      ],
    },
    {
      kind: "points",
      intro: "Zaznacz punkty na widoku z góry. Pierwszy ma linie pomocnicze, kolejne już nie.",
      tasks: [
        { target: [30, 40], prompt: "Zaznacz X30 Y40.", guides: true },
        { target: [80, 20], prompt: "Zaznacz X80 Y20." },
        { target: [-10, 10], prompt: "Zaznacz X−10 Y10. Zwróć uwagę na znak." },
      ],
    },
  ],

  pitfalls: [
    {
      title: "Zgubiony minus przy Z",
      danger: true,
      x: "Przy zapisie `Z2` zamiast `Z-2` frez przechodzi nad płytką i niczego nie skrawa. Zapis `Z-20` zamiast `Z-2` oznacza zagłębienie na całą grubość płytki. Przy każdej współrzędnej Z sprawdź położenie freza w osiach X i Y i ustal, czy znajduje się on w materiale.",
      fig: "f01-zsign",
    },
    {
      title: "Ruch stołu wzięty za ruch narzędzia",
      x: "Stół przesuwa się w lewo, a odczyt X na ekranie rośnie. To prawidłowe działanie. Sterowanie pokazuje położenie narzędzia względem przedmiotu, które zmienia się w kierunku X+.",
      fig: "f01-table",
    },
    {
      title: "Wymiar podany od innej bazy niż punkt zerowy",
      x: "Rysunek może być zwymiarowany od prawej krawędzi albo od osi otworu, a punkt zerowy programu leży w lewym narożniku. Wymiar trzeba wtedy przeliczyć. Otwór położony 20 mm od prawej krawędzi płytki o długości 80 mm ma współrzędną `X60`, bo 80 − 20 = 60.",
    },
    {
      title: "Pominięty minus przy punkcie zerowym na środku",
      x: "Przy punkcie zerowym na środku płytki 80 × 50 mm jej lewy przedni narożnik ma współrzędne `X-40 Y-25`. Pominięty minus przenosi punkt na przeciwną stronę przedmiotu.",
    },
  ],

  controllers: {
    rows: [
      ["Kierunki osi", "według ISO 841, układ prawoskrętny", "według ISO 841, układ prawoskrętny"],
      ["Ekran położenia", "ABSOLUTE, RELATIVE, MACHINE", "WCS i MCS (w wersji niemieckiej WKS i MKS)"],
      ["Komentarz w programie", "`(TEKST)`", "`; TEKST`"],
    ],
    note: "Kierunki osi i odczytywanie współrzędnych są wspólne dla obu sterowań. Różnice w zapisie programu opisuje moduł F1.",
  },

  quiz: [
    { kind: "choice", q: "Co opisują współrzędne w programie?", options: ["położenie stołu względem łoża", "położenie narzędzia względem przedmiotu", "kąt obrotu wrzeciona", "położenie imadła na stole"], answer: 1, why: "Program opisuje położenie narzędzia względem przedmiotu. Nie zależy to od tego, który zespół obrabiarki się przemieszcza.", review: "FP.1" },
    { kind: "choice", q: "Jak przemieszcza się narzędzie frezarki pionowej podczas ruchu w kierunku **Z+**?",
      options: ["w dół, w stronę przedmiotu", "w górę, od przedmiotu", "w prawo, wzdłuż stołu", "w głąb, od operatora"],
      answer: 1, why: "Według ISO 841 ruch w kierunku Z+ zwiększa odległość między narzędziem a przedmiotem. Na frezarce pionowej jest to ruch w górę." },
    { kind: "choice", q: "Z0 znajduje się na górnej powierzchni płytki. Frez ma zagłębić się w materiał na **3 mm**. Którą współrzędną zapiszesz?",
      options: ["`Z3.`", "`Z-3.`", "`Z0.3`", "`Z-0.3`"],
      answer: 1, why: "Materiał leży poniżej Z0, więc współrzędna ma znak minus: `Z-3.`. Zapis `Z3.` oznacza położenie 3 mm nad powierzchnią." },
    { kind: "choice", q: "Płytka zajmuje obszar od X0 do X80, a Z0 znajduje się na jej górnej powierzchni. Frez ⌀10 jest w położeniu **X−20 Y10 Z−5**. Gdzie się znajduje?",
      options: ["obok płytki, 5 mm poniżej Z0", "w płytce, 5 mm poniżej Z0", "nad płytką, 5 mm powyżej Z0", "pod płytką, w stole maszyny"],
      answer: 0, why: "Krawędzie freza leżą na X−25 i X−15, a płytka zaczyna się od X0. Frez jest więc obok płytki, mimo że jego czoło znajduje się poniżej Z0." },
    { kind: "gap", q: "Płytka ma wymiary 80 × 50 mm, a punkt zerowy leży w jej lewym przednim narożniku. Podaj współrzędne prawego tylnego narożnika.",
      template: "X{0} Y{1}", answers: [["80"], ["50"]],
      why: "Prawy tylny narożnik leży w odległości całej długości płytki w osi X i całej szerokości w osi Y." },
    { kind: "point", q: "Zaznacz punkt **X50 Y10**.", target: [50, 10],
      why: "Od punktu W odmierzasz 50 mm w prawo, a potem 10 mm w górę rysunku." },
    { kind: "choice", q: "Punkt zerowy leży na środku płytki 80 × 50 mm. Jakie współrzędne ma jej **lewy przedni** narożnik?",
      options: ["`X40 Y25`", "`X0 Y0`", "`X-40 Y-25`", "`X-80 Y-50`"],
      answer: 2, why: "Od środka do lewej krawędzi jest połowa długości, czyli 40 mm, a do przedniej połowa szerokości, czyli 25 mm. W obu osiach jest to kierunek ujemny." },
    { kind: "choice", q: "Oś X+ frezarki jest skierowana w prawo, gdy patrzysz od przodu maszyny. Stół przesuwa się w lewo. W którą stronę przemieszcza się narzędzie **względem przedmiotu**?",
      options: ["w lewo, w kierunku X−", "w prawo, w kierunku X+", "nie zmienia położenia", "zależy to od sterowania"],
      answer: 1, why: "Przedmiot przesuwa się razem ze stołem w lewo, więc narzędzie przemieszcza się względem niego w prawo, czyli w kierunku X+." },
    { kind: "gap", q: "Otwór leży **20 mm od prawej** krawędzi płytki o długości 80 mm i 15 mm od przedniej. Punkt zerowy jest w lewym przednim narożniku. Podaj współrzędne otworu.",
      template: "X{0} Y{1}", answers: [["60"], ["15"]],
      why: "Wymiar od prawej krawędzi przeliczasz na odległość od punktu zerowego: 80 − 20 = 60. Wymiar 15 mm jest już podany od krawędzi, na której leży punkt zerowy." },
  ],

  summary: [
    "Na typowej frezarce pionowej kierunek X+ jest skierowany w prawo, Y+ od operatora, a Z+ w górę. Zwroty dodatnie wyznacza reguła prawej dłoni (ISO 841).",
    "Ruch w kierunku Z+ odsuwa narzędzie od przedmiotu. Przy Z0 na górnej powierzchni ujemna współrzędna Z oznacza położenie poniżej niej, ale nie zawsze kontakt z materiałem.",
    "Program opisuje ruch narzędzia względem przedmiotu, nawet jeżeli na maszynie przesuwa się stół.",
    "Współrzędne liczysz od punktu zerowego przedmiotu, a nie od krawędzi, od której zwymiarowano rysunek.",
  ],

  sources: [
    { id: "iso841", where: "nazewnictwo osi, układ prawoskrętny, zwrot osi Z" },
    { id: "fanuc", where: "ekran położenia: układ absolutny, względny i maszynowy", loc: "ekrany POS, rozdz. 1.3.1–1.3.3, s. 16–20" },
    { id: "sinumerik", where: "układy MCS i WCS, komentarze w programie" },
  ],
};
