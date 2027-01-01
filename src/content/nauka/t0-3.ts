import type { LessonDoc } from "@/lib/lesson";

export const t0_3: LessonDoc = {
  id: "T0.3",
  seoOpis: "Punkt zerowy przedmiotu na tokarce: pomiar Z0 na splanowanym czole, korekcja X noża i kierunek osi X przy głowicy przedniej i tylnej.",
  slug: "t0-3-zero-przedmiotu-glowica",
  title: "Punkt zerowy przedmiotu i położenie głowicy",
  minutes: 13,
  goal: "Wyznaczysz punkt zerowy przedmiotu w osi Z i zmierzysz nóż w osi X. Rozpoznasz kierunek X+ przy głowicy przedniej i tylnej.",

  theory: [
    { t: "h", x: "Punkt zerowy maszyny i przedmiotu", id: "punkty" },
    { t: "p", x: "Na schematach punkt zerowy maszyny M rysuje się zwykle na osi wrzeciona, na powierzchni, do której mocuje się uchwyt. Punkt zerowy przedmiotu W leży na tej samej osi, na czole wałka. Oba punkty różnią się więc tylko położeniem w osi Z." },
    { t: "note", kind: "info", x: "Początek współrzędnych maszynowych ustala producent. Na wielu tokarkach liczy się je od punktu referencyjnego R na końcu zakresu ruchu, więc ekran pokazuje wartości ujemne, na przykład Z−312,4. Punkt R służy do bazowania osi i nie musi leżeć w punkcie M. Sposób pomiaru pozostaje taki sam." },
    { t: "diagram", id: "t03-zero" },
    { t: "p", x: "Położenie X0 wyznacza oś obrotu, dlatego punkt zerowy przedmiotu ustalasz tylko w osi Z. Położenie czoła zależy od wysięgu pręta z uchwytu, więc po każdej zmianie zamocowania trzeba je zmierzyć ponownie." },
    { t: "p", x: "Osobno mierzysz każdy nóż. Jego wymiary w osiach X i Z trafiają do tabeli korekcji (lekcja T2.1)." },

    { t: "h", x: "Pomiar Z0 na czole", id: "pomiar" },
    { t: "ul", items: [
      "Nóż planuje czoło i usuwa cienką warstwę. Powstaje powierzchnia płaska i prostopadła do osi obrotu.",
      "Nóż odsuwa się od przedmiotu tylko w osi X. Współrzędna Z musi pozostać bez zmian.",
      "Operator zapisuje to położenie jako Z0: w przesunięciu G54 albo w korekcji noża, zależnie od metody przyjętej dla maszyny.",
      "Następne noże dotykają tego samego czoła i otrzymują własne korekcje Z.",
    ] },

    { t: "h", x: "Pomiar noża w osi X", id: "pomiar-x" },
    { t: "ul", items: [
      "Nóż przetacza krótki odcinek pręta.",
      "Nóż odsuwa się od przedmiotu tylko w osi Z. Współrzędna X musi pozostać bez zmian.",
      "Operator zatrzymuje wrzeciono i dopiero wtedy mierzy średnicę mikrometrem.",
      "Zmierzoną średnicę wpisuje w funkcji pomiaru narzędzia, a sterowanie oblicza korekcję X.",
    ] },
    { t: "note", kind: "warn", x: "Nie mierz i nie dotykaj obracającego się przedmiotu. Przed pomiarem zatrzymaj wrzeciono i odsuń nóż tak, aby mikrometr i ręka miały miejsce." },

    { t: "h", x: "Głowica przednia i tylna", id: "glowica" },
    { t: "p", x: "Kierunek X+ prowadzi od osi obrotu na tę stronę, po której pracuje nóż. Tokarki ze skośnym łożem mają zwykle głowicę za osią obrotu, więc X+ jest skierowany od operatora. Gdy głowica znajduje się przed osią, X+ jest skierowany do operatora." },
    { t: "diagram", id: "t03-turret" },
    { t: "p", x: "Kierunki osi ustala producent w konfiguracji maszyny. Współrzędne X i Z oraz kody G02 i G03 są więc zwykle takie same dla obu położeń głowicy. Zmienia się tylko widok z miejsca operatora, co ma znaczenie przy ocenie łuków (lekcja T3.3)." },
    { t: "p", x: "Osobno sprawdzasz kierunek obrotów. Wybór `M03` albo `M04` zależy od tego, czy nóż jest prawy, czy lewy, i jak jest zamocowany (lekcja T2.2)." },
  ],

  worked: {
    title: "Zapisz Z0 na czole wałka",
    intro: "Pręt jest zamocowany w uchwycie, a jego czoło powstało po cięciu piłą. Przed uruchomieniem programu wyznacz Z0. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "pręt ⌀40 mm, wysięg 70 mm ze szczęk, czoło nierówne"],
      ["Nóż", "wzorcowy, czyli taki, którego korekcja geometrii Z wynosi 0"],
      ["Metoda", "położenie czoła zapisywane w przesunięciu G54"],
      ["Odczyt", "przykładowe położenie maszynowe Z−312,4"],
    ],
    fig: "t03-touch",
    steps: [
      { x: "Splanuj czoło. Nóż usuwa ok. 0,5 mm nierównej powierzchni.", code: "planowanie" },
      { x: "Pozostaw współrzędną Z bez zmian i odczytaj położenie maszynowe.", code: "Z masz. −312,4" },
      { x: "Zapisz tę wartość w G54. Korekcja Z noża wzorcowego wynosi 0, więc niczego nie dodajesz.", code: "G54 Z = −312,4" },
      { x: "Sprawdź odczyt w układzie przedmiotu. Na czole ekran pokazuje Z0, a w stronę uchwytu wartości ujemne.", code: "Z0 = czoło" },
    ],
    result: "Program liczy teraz współrzędne Z od splanowanego czoła. Pozostałe noże mają korekcje Z zmierzone względem noża wzorcowego. Na innej maszynie położenie czoła może być zapisywane w korekcji każdego noża, a G54 Z ma wtedy wartość 0. Tych dwóch metod nie łączy się, bo przesunięcie zostałoby uwzględnione dwa razy.",
  },

  practice: [
    {
      kind: "lathejog",
      setZ: true,
      intro: "Punkt Z0 nie jest jeszcze zapisany, więc odczyt pokazuje położenie maszynowe. Dosuń ostrze do splanowanego czoła i zapisz Z0. Potem przejedź do punktów podanych w układzie przedmiotu.",
      goals: [
        { kind: "setz", label: "dosuń ostrze do czoła i zapisz Z0" },
        { kind: "move", x: 44, z: 2, label: "2 mm przed czołem, na średnicy 44 mm" },
        { kind: "move", x: 0, z: 1, label: "na osi obrotu, 1 mm przed czołem" },
      ],
    },
    {
      kind: "drill",
      intro: "Sprawdź kolejność pomiaru i skutki błędnego Z0.",
      questions: [
        { kind: "order", q: "Ułóż czynności pomiaru Z0 z przykładu.", items: ["zapis położenia jako Z0", "planowanie czoła", "zamocowanie pręta w uchwycie", "pomiar następnych noży na czole"], answer: [2, 1, 0, 3], why: "Położenie zapisujesz dopiero na splanowanym czole. Następne noże mierzysz względem tej samej powierzchni." },
        { kind: "choice", q: "Nóż przetoczył krótki odcinek, a Ty chcesz zmierzyć średnicę i zapisać korekcję X. Jak odsuwasz nóż przed pomiarem?", options: ["tylko w osi Z", "tylko w osi X", "w obu osiach naraz", "do punktu referencyjnego"], answer: 0, why: "Sterowanie łączy zmierzoną średnicę z bieżącym położeniem w osi X. Ruch w tej osi przed zapisem dałby błędną korekcję." },
        { kind: "choice", q: "Po pomiarze Z0 pręt ⌀40 wysunięto z uchwytu o 10 mm, a G54 pozostało bez zmian. Program zaczyna się od `G00 X44. Z2.` i `G00 X38.`. Co się stanie?", options: ["nóż wejdzie w pręt ruchem szybkim", "nóż zatrzyma się 2 mm przed czołem", "nóż zatrzyma się 12 mm przed czołem", "sterowanie zgłosi zmianę położenia czoła"], answer: 0, why: "Czoło znajduje się teraz na Z10, a nóż zatrzymuje się na Z2, czyli 10 − 2 = 8 mm za czołem. Na X44 jest jeszcze ponad prętem, ale blok `G00 X38.` prowadzi go w materiał." },
        { kind: "choice", q: "Tokarka ma skośne łoże i głowicę za osią obrotu. Dokąd prowadzi kierunek X+?", options: ["od operatora", "do operatora", "w stronę uchwytu", "w stronę konika"], answer: 0, why: "Kierunek X+ prowadzi od osi obrotu w stronę noża, a nóż znajduje się za osią." },
      ],
    },
  ],

  pitfalls: [
    { title: "Pomiar Z0 na nierównym czole", x: "Czoła po cięciu piłą nie splanowano. Jego położenie zależy wtedy od miejsca, którego dotknął nóż. O tę różnicę przesuną się wszystkie wymiary w osi Z." },
    { title: "Stare Z0 po wysunięciu pręta", danger: true, x: "Pręt wysunięto o 10 mm, a przesunięcie pozostało bez zmian. Punkt, który miał leżeć 2 mm przed czołem, wypada 8 mm w głębi pręta. Pierwszy ruch szybki w osi X kończy się kolizją." },
    { title: "Ruch w osi X przed zapisem średnicy", danger: true, x: "Po przetoczeniu nóż odsunięto w osi X i dopiero wtedy wpisano zmierzoną średnicę. Korekcja X ma błąd równy temu ruchowi, więc wszystkie średnice obrobione tym nożem są błędne." },
    { title: "Kierunek łuku oceniany z miejsca operatora", x: "Przy głowicy przedniej łuk wygląda z miejsca operatora na odwrotny. Kierunek G02 i G03 oceniaj według rysunku z osią Z w prawo i osią X w górę." },
  ],

  controllers: {
    rows: [
      ["Zapis Z0", "przesunięcie G54, WORK SHIFT albo korekcja geometrii noża", "przesunięcie G54 albo korekcja narzędzia"],
      ["Pomiar", "funkcja MEASURE na ekranie korekcji", "pomiar przedmiotu i narzędzia w trybie JOG"],
      ["Kierunki osi", "parametry maszyny", "dane maszynowe"],
    ],
    note: "Miejsce zapisu Z0 zależy od metody przyjętej dla maszyny. W kursie Z0 zawsze leży na czole wałka, a X0 na osi obrotu.",
  },

  quiz: [
    { kind: "gap", review: "T0.2", q: "Nóż zmniejsza średnicę z 40 na 34 mm jednym przejściem. Oblicz głębokość skrawania ap.", template: "{0} mm", answers: [["3"]], why: "Różnica średnic to 40 − 34 = 6 mm, a połowa to 3 mm." },
    { kind: "choice", q: "Dlaczego punkt zerowy przedmiotu na tokarce ustalasz zwykle tylko w osi Z?", options: ["X0 wyznacza oś obrotu", "rejestr G54 nie zawiera osi X", "oś X nie ma współrzędnej zero", "średnica pręta jest zawsze znana"], answer: 0, why: "Oś obrotu nie zmienia położenia po zamocowaniu przedmiotu. Każdy nóż i tak mierzysz w osi X, aby poznać jego korekcję." },
    { kind: "choice", q: "Co robisz przed zapisaniem Z0 na pręcie po cięciu piłą?", options: ["planujesz czoło", "przetaczasz średnicę", "wykonujesz nakiełek", "dosuwasz konik"], answer: 0, why: "Pomiar na nierównym czole przeniósłby jego błąd na wszystkie wymiary w osi Z." },
    { kind: "choice", q: "Ten sam pręt zamocowano ponownie, z większym wysięgiem. Co trzeba zrobić?", options: ["zmierzyć ponownie Z0", "zmienić współrzędne X w programie", "zmierzyć ponownie X0", "zmienić płaszczyznę na G17"], answer: 0, why: "Czoło znajduje się w innym miejscu względem maszyny." },
    { kind: "choice", q: "Tokarka z głowicą przednią ma wykonać ten sam kontur co tokarka z głowicą tylną. Co zwykle robisz ze współrzędnymi i kodami G02 i G03?", options: ["zostawiasz je bez zmian", "zmieniasz znak współrzędnych X", "zmieniasz znak współrzędnych Z", "zamieniasz kod G02 na G03"], answer: 0, why: "Kierunki osi ustala konfiguracja maszyny. Osobno sprawdzasz kierunek obrotów i sposób zamocowania noża." },
    { kind: "choice", q: "Kiedy operator mierzy średnicę mikrometrem?", options: ["po zatrzymaniu wrzeciona", "przy małych obrotach wrzeciona", "podczas odjazdu noża w osi Z", "po zapisaniu korekcji X"], answer: 0, why: "Obracającego się przedmiotu nie wolno mierzyć ręcznie. Średnica jest potrzebna, zanim zapiszesz korekcję." },
  ],

  summary: [
    "Punkt zerowy przedmiotu ustalasz w osi Z na splanowanym czole. Położenie X0 wyznacza oś obrotu.",
    "Przy pomiarze Z0 nie zmieniasz współrzędnej Z, a przy pomiarze średnicy nie zmieniasz współrzędnej X.",
    "Średnicę mierzysz po zatrzymaniu wrzeciona.",
    "Po zmianie wysięgu pręta Z0 trzeba zmierzyć ponownie.",
    "Kierunek X+ prowadzi od osi obrotu w stronę noża. Zapis konturu jest zwykle taki sam dla głowicy przedniej i tylnej.",
  ],

  sources: [
    { id: "fanuc", where: "przesunięcie przedmiotu na tokarce, pomiar korekcji", loc: "ekran przesunięć — rozdz. 1.6.3–1.6.4, s. 36–37; ekran korekcji — rozdz. 1.6.1, s. 31" },
    { id: "haas-pomiar-srednicy", where: "pomiar noża w osi X: odjazd tylko w Z, zatrzymanie wrzeciona, pomiar i wpisanie średnicy" },
    { id: "sinumerik", where: "punkty M i W tokarki, pomiar detalu i narzędzia" },
    { id: "dmg-obroty-tokarka", where: "kierunek obrotów zależy od noża prawego albo lewego i jego zamocowania" },
  ],
};
