import type { LessonDoc } from "@/lib/lesson";

export const t4_2: LessonDoc = {
  id: "T4.2",
  seoOpis: "Kierunek ostrza T w tabeli korekcji tokarki: numery 1–9, nóż zewnętrzny i wytaczak, promień R z oznaczenia płytki i skutki złego wpisu.",
  slug: "t4-2-kierunek-ostrza",
  title: "Kierunek ostrza: R i T w tabeli korekcji",
  minutes: 11,
  goal: "Wpiszesz do tabeli korekcji promień naroża i kierunek ostrza. Rozpoznasz skutki błędnych wartości na przedmiocie.",

  theory: [
    { t: "h", x: "Po co sterowaniu kierunek ostrza", id: "po-co" },
    { t: "p", x: "Do korekcji promienia sterowanie potrzebuje położenia środka naroża. Zna jednak tylko punkt P, do którego zmierzono nóż. Kierunek ostrza T określa, po której stronie środka naroża leży punkt P." },
    { t: "p", x: "Z wartości R i T sterowanie wyznacza środek naroża. Następnie utrzymuje go w odległości rε od konturu z programu." },
    { t: "diagram", id: "t42-tips" },
    { t: "table", head: ["Nóż", "Punkt P względem środka naroża", "T"], rows: [
      ["zewnętrzny, toczenie w stronę uchwytu", "niżej i bliżej uchwytu", "3"],
      ["wytaczak, toczenie w stronę uchwytu", "wyżej i bliżej uchwytu", "2"],
      ["zewnętrzny lewy, toczenie w stronę konika", "niżej i dalej od uchwytu", "4"],
      ["zmierzony do środka naroża", "w środku", "0 albo 9"],
    ], caption: "Numery według instrukcji Fanuc, w układzie z kursu: Z w prawo, X w górę." },
    { t: "p", x: "Numeru nie musisz pamiętać. Narysuj naroże w układzie Z w prawo i X w górę. Poprowadź styczne w kierunkach X i Z przy części naroża, która skrawa. Ich przecięcie to punkt P, a jego strona względem środka daje numer." },
    { t: "note", kind: "info", x: "Przed pierwszym wpisem porównaj rysunek kierunków z instrukcją swojej obrabiarki. Zwróć uwagę na zwrot osi X, gdy głowica znajduje się przed osią obrotu." },

    { t: "h", x: "Tabela korekcji noża", id: "tabela" },
    { t: "p", x: "Jeden wiersz tabeli zawiera geometrię i zużycie w osiach X i Z, promień naroża R oraz kierunek ostrza T. Numer wiersza podają dwie ostatnie cyfry słowa T w programie. Dla `T0202` jest to wiersz 2." },
    { t: "code", x: "wiersz  X geom.    Z geom.    R     T\n  01    −162.450   −48.210   0.8   3\n  02    −158.930   −51.775   0.4   3", caption: "Przykładowe wartości. X jest podany w średnicy, a R jest promieniem." },
    { t: "p", x: "Promień R odczytasz z oznaczenia płytki. W oznaczeniu CNMG 120408 dwie ostatnie cyfry 08 to rε = 0,8 mm. Płytka VBMT 160404 ma rε = 0,4 mm." },

    { t: "h", x: "Skutki błędnych wartości", id: "skutki" },
    { t: "table", head: ["Błąd w tabeli", "Średnice i czoła", "Faza 45°"], rows: [
      ["T = 2 zamiast 3, R0,4", "średnice większe o 1,6 mm", "przesunięta razem z konturem"],
      ["R0,8 zamiast R0,4", "poprawne", "wcięta o ok. 0,17 mm"],
      ["R0,4 zamiast R0,8", "poprawne", "zostaje ok. 0,17 mm materiału"],
    ], caption: "Nóż zewnętrzny, korekcja G42. Odchyłka fazy mierzona prostopadle do niej." },
    { t: "p", x: "Zły kierunek ostrza przesuwa cały kontur, dlatego błąd widać przy pierwszym pomiarze średnicy. Zły promień trudniej zauważyć, bo średnice się zgadzają, a błędne są fazy i łuki." },
  ],

  worked: {
    title: "Wypełnij wiersz tabeli dla noża wykańczającego",
    intro: "Nóż wykańczający ma toczyć kontur wałka z korekcją G42 z lekcji T4.1. Ustal wartości, które trzeba wpisać do tabeli korekcji. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Narzędzie", "T0202, płytka VBMT 160404"],
      ["Obróbka", "powierzchnia zewnętrzna, ruch w stronę uchwytu"],
      ["Widok", "Z w prawo, X w górę"],
    ],
    fig: "t42-nose",
    steps: [
      { x: "Odczytaj promień naroża z oznaczenia płytki. Dwie ostatnie cyfry to 04.", code: "R 0.4" },
      { x: "Ustal położenie punktu P. Skrawa dolna część naroża od strony uchwytu, więc P leży niżej i na lewo od środka.", code: "T 3" },
      { x: "Wybierz wiersz tabeli. Wskazują go dwie ostatnie cyfry słowa `T0202`.", code: "wiersz 02" },
      { x: "Uruchom blok z korekcją. Sterowanie ma już dane potrzebne do wyznaczenia środka naroża.", code: "G42 G00 X14. Z2." },
    ],
    result: "W programie wałka znajduje się komentarz `(T0202: R0.4, KIERUNEK OSTRZA 3)`. Przypomina on, jakie wartości powinny być w tabeli, ale ich nie wpisuje.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Dobierz kierunek ostrza, odczytaj promień i przewidź skutek błędu. Oś Z jest skierowana w prawo, a oś X w górę.",
      questions: [
        { kind: "choice", q: "Wytaczak toczy otwór w stronę uchwytu. Jaki kierunek ostrza wpiszesz do tabeli korekcji?", options: ["2", "3", "4", "8"], answer: 0, why: "Skrawa górna część naroża od strony uchwytu. Punkt P leży więc wyżej i na lewo od środka." },
        { kind: "gap", q: "W wierszu 02 wpisano kierunek 2 zamiast 3, a promień 0,4 mm jest poprawny. Program z kodem G42 ma odcinek ⌀36. Jaka średnica powstanie?", template: "⌀{0}", answers: [["37,6", "37.6"]], why: "Sterowanie przyjmuje, że P leży nad środkiem naroża, a w rzeczywistości leży pod nim. Naroże znajduje się \\(2 \\cdot 0,4 = 0,8\\) mm za wysoko, więc średnica jest większa o 1,6 mm." },
        { kind: "gap", q: "Odczytaj promień naroża płytki DNMG 150612.", template: "R{0}", answers: [["1.2", "1,2"]], why: "Dwie ostatnie cyfry to 12, czyli 1,2 mm." },
        { kind: "choice", q: "Płytkę R0,8 wymieniono na R0,4, ale w tabeli zostało 0,8. Kierunek ostrza jest poprawny. Co zmieni się na wałku toczonym z G42?", options: ["fazy będą wcięte za głęboko", "średnice będą za duże", "średnice będą za małe", "czoła będą przesunięte"], answer: 0, why: "Na średnicach i czołach różnica promieni się znosi. Na fazie 45° nóż wchodzi za głęboko o \\(0,414 \\cdot 0,4 \\approx 0,17\\) mm." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zły kierunek ostrza", danger: true, x: "Nóż zewnętrzny ma w tabeli T = 2 zamiast 3. Cały kontur przesuwa się o 2 · rε na stronę, a średnice rosną o 4 · rε. Przy innej pomyłce nóż może wejść w materiał za głęboko." },
    { title: "Stary promień po wymianie płytki", x: "Zamiast R0,8 zamontowano płytkę R0,4, a wartości w tabeli nie zmieniono. Pomiar średnicy niczego nie pokaże. Fazy będą wcięte o ok. 0,17 mm." },
    { title: "Średnica wpisana zamiast promienia", x: "Oznaczenie 08 odczytano jako 1,6 mm. Średnice wałka pozostają poprawne, ale faza 45° jest wcięta o ok. 0,33 mm. W polu R wpisuje się promień." },
  ],

  controllers: {
    rows: [
      ["Kierunek ostrza", "T w tabeli korekcji, 0–9", "położenie ostrza w danych narzędzia"],
      ["Promień naroża", "R w tabeli korekcji", "promień ostrza w danych narzędzia"],
      ["Wybór danych", "dwie ostatnie cyfry słowa T", "numer ostrza D"],
    ],
    note: "Nazwy pól w tabelach są różne. Rysunek położeń ostrza sprawdź w instrukcji swojego sterowania.",
  },

  quiz: [
    { kind: "choice", review: "T4.1", q: "Toczysz powierzchnię zewnętrzną w stronę uchwytu. Którym kodem włączysz korekcję?", options: ["`G42`", "`G41`", "`G40`", "`G49`"], answer: 0, why: "Nóż znajduje się po prawej stronie kierunku ruchu." },
    { kind: "choice", q: "Co określa kierunek ostrza T w tabeli korekcji?", options: ["po której stronie środka naroża leży punkt P", "w którą stronę obraca się wrzeciono z uchwytem", "na której pozycji głowicy zamocowano nóż", "w którą stronę przesuwa się nóż w osi Z"], answer: 0, why: "Z wartości R i T sterowanie wyznacza środek naroża." },
    { kind: "choice", q: "Nóż zewnętrzny toczy w stronę uchwytu. Oś Z jest skierowana w prawo, a oś X w górę. Jaki ma kierunek ostrza?", options: ["2", "3", "4", "8"], answer: 1, why: "Punkt P leży niżej i bliżej uchwytu niż środek naroża." },
    { kind: "gap", q: "Odczytaj promień naroża płytki CNMG 120404.", template: "R{0}", answers: [["0.4", "0,4"]], why: "Dwie ostatnie cyfry to 04, czyli 0,4 mm." },
    { kind: "choice", q: "Z którego wiersza tabeli korekcji korzysta słowo `T0305`?", options: ["z wiersza 5", "z wiersza 3", "z wiersza 30", "z wiersza 35"], answer: 0, why: "Dwie pierwsze cyfry wybierają pozycję głowicy, a dwie ostatnie wiersz tabeli." },
  ],

  summary: [
    "Do korekcji sterowanie potrzebuje promienia naroża R i kierunku ostrza T.",
    "T określa położenie punktu P względem środka naroża. W kursie nóż zewnętrzny ma 3, a wytaczak 2.",
    "Promień odczytujesz z dwóch ostatnich cyfr oznaczenia płytki. Zapis 08 oznacza 0,8 mm.",
    "Zły kierunek zmienia średnice, a zły promień tylko fazy, stożki i łuki. Po wymianie płytki sprawdź oba pola.",
  ],

  sources: [
    { id: "fanuc", where: "kierunek ostrza teoretycznego, tabela korekcji", loc: "ekran korekcji: rozdz. 1.6.1, s. 31; zmienne korekcji: rozdz. 5.2, s. 97–99" },
    { id: "fanuc-0if-tokarka", where: "kierunki ostrza 1–8 oraz 0 i 9 dla punktu w środku naroża", loc: "rozdz. 5.2.2, s. 155–156" },
    { id: "sinumerik", where: "położenie ostrza w danych narzędzia tokarskiego" },
    { id: "sandvik", where: "oznaczenia ISO płytek tokarskich" },
  ],
};
