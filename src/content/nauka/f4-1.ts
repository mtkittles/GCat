import type { LessonDoc } from "@/lib/lesson";

export const f4_1: LessonDoc = {
  id: "F4.1",
  seoOpis: "Korekcja długości narzędzia G43 z adresem H: pomiar długości, położenie czoła wrzeciona, wartość Z w rejestrze G54 i skutki złego rejestru.",
  slug: "f4-1-g43-korekcja-dlugosci",
  title: "G43: korekcja długości",
  minutes: 13,
  goal: "Włączysz korekcję długości narzędzia. Obliczysz położenie wrzeciona z długości narzędzia i przesunięcia G54.",

  theory: [
    { t: "h", x: "Narzędzia mają różne długości", id: "dlugosc" },
    { t: "p", x: "Program określa położenie **punktu programowanego** narzędzia. W przypadku freza jest to punkt na jego osi, w płaszczyźnie czoła, a w przypadku wiertła jego wierzchołek (lekcja P.2). Zapis `Z5.` oznacza więc, że ten punkt ma się znaleźć 5 mm nad Z0." },
    { t: "p", x: "Maszyna przemieszcza jednak wrzeciono. W kursie długość narzędzia mierzymy od czoła wrzeciona, oznaczonego literą **N**, do punktu programowanego. Dla freza wynosi ona 85,2 mm, a dla wiertła 102,7 mm. Przy tym samym położeniu wrzeciona końce tych narzędzi są na różnych wysokościach." },
    { t: "p", x: "Długości są zapisane w tabeli korekcji. Kod [[G43]] włącza korekcję, a adres **H** wskazuje rejestr z długością. Sterowanie dodaje tę wartość do współrzędnej Z i ustawia wrzeciono odpowiednio wyżej." },
    { t: "diagram", id: "f41-length" },
    { t: "code", x: "T1 M06\nG00 G43 H1 Z50.   (KOREKCJA DLUGOSCI T1, RUCH NA Z50)", caption: "Kod G43 zapisujesz w pierwszym ruchu osi Z po wymianie narzędzia, na wysokości bezpiecznej." },
    { t: "p", x: "Korekcja długości jest [[funkcja modalna|modalna]]. Sama wymiana narzędzia nie musi jej zmienić, więc nadal może działać rejestr poprzedniego narzędzia. Dlatego po każdej wymianie zapisujesz nowy blok `G43 H`." },
    { t: "note", kind: "info", x: "Na frezarkach Haas NGC od wersji 100.21.000.1100 korekcja po wymianie sama przechodzi na nowe narzędzie. Wyłącza ją dopiero `G49` albo `H00`. Na innych maszynach na to nie licz. Blok `G43 H` w programie jest poprawny w obu przypadkach." },

    { t: "h", x: "Pomiar długości narzędzia", id: "pomiar" },
    { t: "ul", items: [
      "**Na przyrządzie do ustawiania narzędzi**, poza maszyną. Wynik wpisujesz do tabeli ręcznie albo przesyłasz z przyrządu do sterowania.",
      "**Sondą narzędziową albo laserem** na maszynie. Sterowanie samo zapisuje długość w rejestrze.",
      "**Przez kontakt z powierzchnią odniesienia**, na przykład przez płytkę wzorcową. Operator zapisuje położenie osi Z, a dokładność zależy od sposobu wykrycia kontaktu.",
    ] },

    { t: "h", x: "Wartość Z w rejestrze G54", id: "z-g54" },
    { t: "p", x: "Gdy długości mierzysz od czoła wrzeciona, w kolumnie Z rejestru G54 zapisujesz współrzędną maszynową powierzchni Z0. Jest to położenie, które miałoby czoło wrzeciona, gdyby samo dotykało tej powierzchni. Położenie czoła wrzeciona podczas pracy oblicza się wtedy tak:" },
    { t: "code", x: "N      = Z z G54 + Z z programu + H\n−309,8 = −400,0  +     5,0      + 85,2" },
    { t: "note", kind: "info", x: "Część zakładów stosuje inną metodę. W rejestrze H zapisuje się położenie osi Z, w którym narzędzie dotyka powierzchni Z0, a wartość Z w G54 pozostaje zerem. Kod G43 działa tak samo, zmienia się tylko miejsce zapisania liczby. Nie łącz obu metod w jednej tabeli." },
  ],

  worked: {
    title: "Położenie wrzeciona dla dwóch narzędzi",
    intro: "Na jednej płytce pracują frez T1 i wiertło T2. Każde z nich ma się znaleźć 5 mm nad powierzchnią przedmiotu, na Z5. Oblicz położenie czoła wrzeciona w układzie maszynowym. Rysunek pokazuje oba narzędzia obok siebie.",
    data: [
      ["Rejestr G54", "Z = −400,0 mm"],
      ["T1", "frez, H1 = 85,2 mm"],
      ["T2", "wiertło, H2 = 102,7 mm"],
      ["Pomiar długości", "od czoła wrzeciona N do punktu programowanego"],
    ],
    fig: "f41-two",
    steps: [
      { x: "Dla freza sterowanie dodaje wartość z rejestru H1: −400 + 5 + 85,2.", code: "G43 H1 Z5.   (N −309,8)" },
      { x: "Dla wiertła współrzędna Z5 jest taka sama, ale rejestr inny: −400 + 5 + 102,7.", code: "G43 H2 Z5.   (N −292,3)" },
      { x: "Oba narzędzia kończą się na wysokości Z5, a czoło wrzeciona zajmuje dwa różne położenia. Różnica jest równa różnicy długości: 102,7 − 85,2.", code: "17,5 mm" },
      { x: "Sprawdź skutek pomyłki. We wrzecionie jest wiertło T2, a w programie zapisano H1. Czoło wrzeciona zatrzymuje się na −309,8, a wierzchołek wiertła 102,7 mm niżej, na −412,5.", code: "G43 H1 Z5. z T2 → Z−12,5" },
    ],
    result: "W programie zmienia się tylko numer rejestru, a obliczenia wykonuje sterowanie. Rejestr innego narzędzia przesuwa punkt programowany o różnicę długości. Tutaj wierzchołek wiertła znalazłby się 12,5 mm pod powierzchnią przedmiotu.",
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Po wymianie narzędzia brakuje korekcji długości. Dopisz blok, który włączy korekcję i ustawi frez 50 mm nad punktem zerowym przedmiotu.",
      brief: ["Korekcja długości z rejestru 1.", "W tym samym bloku ruch szybki na Z50."],
      view: "g43",
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\n(TU KOREKCJA DLUGOSCI)\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.\nM09\nM05\nM30",
      checks: [{"t":"require","codes":["G43","H1"]},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.","tolerance":0.05}],
      hints: ["Korekcję włączasz razem z ruchem w osi Z. Sterowanie uwzględnia wtedy długość narzędzia już w tym ruchu.", "W kursie numer H jest równy numerowi narzędzia. Dla T1 zapisujesz `G00 G43 H1 Z50.`."],
      solution: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.\nM09\nM05\nM30",
    },
    {
      kind: "drill",
      intro: "Oblicz położenie wrzeciona i sprawdź numer rejestru.",
      questions: [
        { kind: "gap", q: "Rejestr G54 zawiera Z = −380, a H3 = 92,5. Oblicz współrzędną maszynową Z czoła wrzeciona po bloku `G43 H3 Z10.`.", template: "Z{0}", answers: [["-277.5", "-277,5"]], why: "Do −380 dodajesz 10 i 92,5. Wynik to −277,5." },
        { kind: "token", q: "Wskaż słowo, które podaje numer **rejestru długości**.", block: "G43 H1 Z50.", answer: 1, why: "Słowo H1 wskazuje rejestr korekcji nr 1." },
        { kind: "choice", q: "We wrzecionie jest narzędzie T2, a program zawiera `G43 H1`. Co zrobi sterowanie w podstawowej konfiguracji?", options: ["zastosuje długość z rejestru 1", "zastosuje długość z rejestru 2", "zmierzy długość przed ruchem", "pominie korekcję długości"], answer: 0, why: "Sterowanie nie porównuje numeru H z numerem narzędzia. Taka kontrola bywa dodatkową funkcją maszyny." },
        { kind: "choice", q: "We wrzecionie jest frez o długości 85,2 mm. Program zawiera `G43 H2 Z5.`, a H2 = 102,7 mm. Gdzie znajdzie się czoło freza?", options: ["na Z22,5, czyli za wysoko", "na Z−12,5, czyli w materiale", "na Z5, zgodnie z programem", "na Z17,5, czyli za wysoko"], answer: 0, why: "Rejestr podaje długość większą o 17,5 mm, więc sterowanie ustawia wrzeciono o tyle wyżej. Czoło freza jest na wysokości 5 + 17,5 = 22,5 mm. Rejestr ze zbyt małą długością działa odwrotnie i prowadzi do kolizji." },
        { kind: "choice", q: "Frez T1 pracował z `G43 H1`. Program wykonuje `T2 M06`, a potem `G00 Z5.`, bez kodów G43 i G49. Na tej maszynie wymiana nie zmienia korekcji. Którą długość zastosuje sterowanie?", options: ["z rejestru 1", "z rejestru 2", "żadną, do czasu G43", "zmierzoną podczas wymiany"], answer: 0, why: "Korekcja długości jest modalna. Do nowego bloku G43 albo G49 działa rejestr H1, choć we wrzecionie jest już wiertło T2." },
        { kind: "order", q: "Ułóż bloki, które rozpoczynają pracę narzędzia w programie płytki.", items: ["S2500 M03", "G00 G43 H1 Z50.", "T1 M06", "G00 X-20. Y10."], answer: [2, 1, 0, 3], why: "Najpierw wymiana, potem korekcja długości z ruchem na wysokość bezpieczną, prędkość obrotowa i najazd." },
      ],
    },
  ],

  pitfalls: [
    { title: "Rejestr H innego narzędzia", danger: true, x: "Po bloku `T2 M06` zapisano `G43 H1`. Wiertło jest o 17,5 mm dłuższe od freza, więc zejdzie o tyle niżej, niż zakłada program. Równe numery T i H to umowa przyjęta w kursie, a nie wymaganie sterowania. Sprawdzaj je po każdej wymianie." },
    { title: "Brak kodu G43 po wymianie", danger: true, x: "Sterowanie może nadal stosować rejestr poprzedniego narzędzia. Po frezie T1 dłuższe wiertło T2 zejdzie wtedy o 17,5 mm niżej, niż zakłada program. Jeżeli wcześniej zadziałał kod `G49`, żadna korekcja nie jest aktywna. Współrzędna Z odnosi się wtedy do czoła wrzeciona, a narzędzie zderza się z przedmiotem." },
    { title: "Kod G49 w trakcie obróbki", danger: true, x: "Kod `G49` wyłącza korekcję długości. Następna współrzędna Z w trybie G90 odnosi się do czoła wrzeciona. Frez T1 zejdzie więc o 85,2 mm niżej, niż zakłada program, i może dojść do kolizji." },
    { title: "Długość nieaktualna po zmianie narzędzia", x: "Wymiana płytki skrawającej albo ponowne zamocowanie narzędzia w oprawce zmienia jego długość. Dawna wartość w rejestrze H powoduje błąd głębokości równy różnicy długości." },
  ],

  controllers: {
    rows: [
      ["Włączenie korekcji długości", "`G43 H1`", "razem z narzędziem i ostrzem, na przykład `T1 D1`"],
      ["Wyłączenie", "`G49`", "`D0`"],
      ["Miejsce zapisania długości", "rejestr H w tabeli korekcji", "dane narzędzia, ostrze D"],
    ],
    note: "W natywnym języku SINUMERIK nie ma kodu G43. Długość działa, gdy jest aktywne narzędzie z numerem ostrza D. Kod G43 przyjmuje tryb ISO, zależnie od wersji i opcji sterowania.",
  },

  quiz: [
    { kind: "choice", review: "F3.5", q: "Co wykona sterowanie Fanuc po odczytaniu bloku `G04 X0.3`?", options: ["postój trwający 0,3 s", "ruch do położenia X0,3", "postój przez 3 obroty", "ruch o 0,3 mm w osi X"], answer: 0, why: "W bloku G04 adres X z kropką podaje czas w sekundach." },
    { kind: "choice", q: "Co włącza zapis `G43 H1`?", options: ["korekcję długości z rejestru 1", "korekcję promienia z rejestru 1", "układ współrzędnych nr 1", "wymianę na narzędzie nr 1"], answer: 0, why: "Kod G43 włącza korekcję długości, a adres H podaje numer rejestru." },
    { kind: "choice", q: "Od którego miejsca mierzysz w kursie długość wiertła?", options: ["od czoła wrzeciona do wierzchołka wiertła", "od czoła oprawki do wierzchołka wiertła", "od punktu zerowego W do wierzchołka wiertła", "od stołu maszyny do czoła wrzeciona"], answer: 0, why: "Długość narzędzia to odległość od płaszczyzny odniesienia N do punktu programowanego." },
    { kind: "gap", q: "Rejestr G54 zawiera Z = −420, a H5 = 110. Oblicz współrzędną maszynową Z czoła wrzeciona po bloku `G43 H5 Z2.`.", template: "Z{0}", answers: [["-308"]], why: "Do −420 dodajesz 2 i 110. Wynik to −308." },
    { kind: "choice", q: "W którym miejscu programu włączasz korekcję długości?", options: ["w pierwszym ruchu osi Z po wymianie narzędzia", "w ostatnim ruchu osi Z przed wymianą narzędzia", "w bloku startowym razem z G21 i G90", "w pierwszym ruchu roboczym w materiale"], answer: 0, why: "Korekcja musi być aktywna, zanim narzędzie zacznie się zbliżać do przedmiotu." },
    { kind: "choice", q: "Wymieniono płytki skrawające w głowicy frezowej. Co trzeba zrobić przed obróbką?", options: ["zmierzyć długość i sprawdzić rejestr H", "zmienić wartość Z w rejestrze G54", "zmienić współrzędne Z w programie", "wyłączyć korekcję kodem G49"], answer: 0, why: "Nowa płytka może zmienić długość narzędzia. Położenie przedmiotu i program pozostają bez zmian." },
    { kind: "token", q: "Wskaż kod, który **wyłącza** korekcję długości.", block: "G43 G49 G41 G40", answer: 1, why: "Kod G49 wyłącza korekcję długości, a G40 korekcję promienia." },
  ],

  summary: [
    "Program określa położenie punktu programowanego, a sterowanie dolicza długość narzędzia z rejestru H.",
    "Kod G43 z adresem H zapisujesz w pierwszym ruchu osi Z po każdej wymianie. Bez niego może działać długość poprzedniego narzędzia.",
    "Położenie czoła wrzeciona to suma wartości Z z G54, Z z programu i długości H.",
    "Niewłaściwy rejestr przesuwa narzędzie o różnicę długości i może doprowadzić do kolizji.",
    "W kursie numer H jest równy numerowi narzędzia. Sterowanie tego nie wymaga ani nie sprawdza.",
  ],

  sources: [
    { id: "fanuc", where: "korekcja długości narzędzia G43/G44/G49, tabela korekcji", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 85" },
    { id: "sinumerik", where: "korekcja narzędzia, ostrza D, D0" },
    { id: "haas-g43", where: "zmiana działania korekcji długości od wersji NGC 100.21.000.1100" },
    { id: "haimer-sk40-weldon-10", where: "wymiary oprawek na rysunkach" },
  ],
};
