import type { LessonDoc } from "@/lib/lesson";

export const f0_3: LessonDoc = {
  id: "F0.3",
  seoOpis: "Rejestry G54–G59 na frezarce CNC: pomiar krawędzi czujnikiem, kiedy dodać, a kiedy odjąć promień i jak obrobić dwa przedmioty jednym programem.",
  slug: "f0-3-przesuniecia-g54-g59",
  title: "G54–G59: przesunięcie punktu zerowego",
  minutes: 14,
  goal: "Obliczysz przesunięcie punktu zerowego z pomiaru krawędzi i zapiszesz je w rejestrze G54. Obrobisz dwa przedmioty jednym programem z G54 i G55.",

  theory: [
    { t: "h", x: "Rejestr przesunięcia", id: "rejestr" },
    { t: "p", x: "Sterowanie musi znać położenie [[zero detalu|punktu zerowego przedmiotu]] W w układzie maszynowym. Zapisujesz je w tablicy przesunięć. Każdy z rejestrów od `G54` do `G59` przechowuje współrzędne maszynowe jednego punktu W. Po wywołaniu kodu `G54` sterowanie liczy współrzędne od punktu zapisanego w tym rejestrze." },
    { t: "table", head: ["Rejestr", "X", "Y"], rows: [
      ["`G54`", "−320.000", "−260.000"],
      ["`G55`", "−150.000", "−260.000"],
      ["`G56`–`G59`", "0.000", "0.000"],
    ], caption: "Tablica przesunięć z przykładu. Na maszynie ma ona też kolumnę Z, którą omawia lekcja F4.1." },
    { t: "p", x: "Kod `G54` jest [[funkcja modalna|modalny]]: działa do chwili wywołania innego rejestru z tej grupy." },
    { t: "note", kind: "info", x: "Sterowanie Fanuc dodaje do każdego rejestru przesunięcie wspólne EXT z wiersza 00 tablicy. W kursie wszystkie jego wartości są równe 0. Na maszynie sprawdź je przed pomiarem." },

    { t: "h", x: "Wyznaczanie punktu zerowego w osiach X i Y", id: "pomiar" },
    { t: "p", x: "Przy pomiarze ręcznym operator dosuwa do krawędzi przedmiotu przyrząd o znanej średnicy, na przykład czujnik krawędziowy albo trzpień. W chwili styku odczytuje położenie w układzie maszynowym. Odczyt dotyczy osi przyrządu, a ta znajduje się w odległości promienia r od krawędzi. Dlatego promień trzeba uwzględnić w obliczeniu:" },
    { t: "code", x: "od lewej:   krawędź = odczyt + r\nod prawej:  krawędź = odczyt − r", caption: "Obliczenie dla osi X. Przy dotyku od lewej przyrząd znajduje się po stronie X−. W osi Y przy dotyku od przodu promień dodajesz, a przy dotyku od tyłu odejmujesz." },
    { t: "p", x: "Sterowania mają do tego funkcję pomiaru. Po dotknięciu krawędzi wpisujesz współrzędną osi przyrządu w układzie przedmiotu, a sterowanie oblicza przesunięcie i zapisuje je w rejestrze. Dla przyrządu ⌀10 po lewej stronie krawędzi X0 jest to `X-5.`." },
    { t: "note", kind: "warn", x: "Sonda pomiarowa z cyklem pomiarowym działa inaczej. Cykl sam uwzględnia skalibrowany promień końcówki i zapisuje gotowy wynik. Ponowne uwzględnienie promienia przesunęłoby punkt zerowy o jego wartość. Przykłady w tej lekcji dotyczą pomiaru ręcznego przyrządem walcowym." },
    { t: "note", kind: "info", x: "Wartość Z w rejestrze zależy od sposobu pomiaru długości narzędzi. Omawia ją lekcja F4.1. Do tego czasu przyjmujemy, że Z0 znajduje się na górnej powierzchni przedmiotu." },

    { t: "h", x: "Dwa przedmioty, jeden program", id: "dwa-detale" },
    { t: "p", x: "Dwa imadła na stole to dwa punkty zerowe: W1 zapisany w G54 i W2 zapisany w G55. Tor opisany względem punktu W jest taki sam, a zmienia się tylko wywołany rejestr." },
    { t: "p", x: "Przeszkody wokół obu przedmiotów mogą być jednak inne. Przejazd między nimi zaplanuj na wysokości, na której cały zespół narzędziowy minie oba zamocowania." },
    { t: "diagram", id: "f03-two" },
    { t: "code", x: "G54\n(OBROBKA PRZEDMIOTU 1)\nG55\n(TA SAMA OBROBKA PRZEDMIOTU 2)" },
  ],

  worked: {
    title: "Wyznacz G54 czujnikiem krawędziowym",
    intro: "Płytka jest zamocowana w imadle, a punkt zerowy W ma leżeć w jej lewym przednim narożniku. Jakie wartości wpiszesz do rejestru G54? Na rysunku możesz dosunąć czujnik do każdej z czterech krawędzi.",
    data: [
      ["Przyrząd", "walcowy czujnik krawędziowy ⌀10, r = 5 mm, pomiar ręczny"],
      ["Lewa krawędź", "dotyk od lewej przy odczycie maszynowym X−325"],
      ["Przednia krawędź", "dotyk od przodu przy odczycie maszynowym Y−265"],
      ["Oś Z", "poza zakresem przykładu, omawia ją lekcja F4.1"],
    ],
    fig: "f03-edge",
    steps: [
      { x: "W chwili styku oś czujnika znajduje się 5 mm od krawędzi. Przy dotyku od lewej i od przodu jest po ujemnej stronie osi, więc promień dodajesz." },
      { x: "Lewa krawędź: −325 + 5 = −320.", code: "X−320" },
      { x: "Przednia krawędź: −265 + 5 = −260.", code: "Y−260" },
      { x: "Wpisz obie wartości do wiersza G54 w tablicy przesunięć i sprawdź, czy zmienił się właściwy wiersz." },
    ],
    result: "Po wywołaniu `G54` położenie `X0 Y0` oznacza lewy przedni narożnik płytki, czyli punkt W z lekcji F0.1.",
  },

  practice: [
    {
      kind: "offset",
      set: true,
      intro: "Rejestry są puste. Ustaw oś narzędzia dokładnie nad narożnikiem przedmiotu, jak przy użyciu wskaźnika centrującego, i zapisz położenie. W tym ćwiczeniu nie uwzględniasz promienia. Potem zrób to samo dla drugiego przedmiotu w G55.",
      parts: [
        { reg: "G54", x: -320, y: -260, label: "przedmiot 1" },
        { reg: "G55", x: -150, y: -260, label: "przedmiot 2" },
      ],
      goals: [
        { kind: "move", frame: "M", x: -320, y: -260, label: "położenie nad lewym przednim narożnikiem przedmiotu 1" },
        { kind: "set", reg: "G54", x: -320, y: -260, label: "położenie zapisane w G54" },
        { kind: "move", frame: "G54", x: 80, y: 50, label: "sprawdzenie: prawy tylny narożnik przedmiotu 1" },
        { kind: "set", reg: "G55", x: -150, y: -260, label: "narożnik przedmiotu 2 zapisany w G55" },
        { kind: "move", frame: "G55", x: 40, y: 25, label: "środek przedmiotu 2 w układzie G55" },
      ],
    },
    {
      kind: "drill",
      intro: "Przewidź skutek pomyłki przy pomiarze.",
      questions: [
        { kind: "choice", q: "Operator dotknął lewej krawędzi czujnikiem ⌀10 i wpisał do G54 sam odczyt X−325, bez promienia. Program wykonuje blok `G00 X0. Y0.`. Gdzie znajdzie się oś narzędzia?", options: ["5 mm na lewo od krawędzi", "dokładnie nad krawędzią", "5 mm na prawo od krawędzi", "10 mm na lewo od krawędzi"], answer: 0, why: "X0 odpowiada teraz położeniu maszynowemu −325, a krawędź leży na −320. Cały tor jest więc przesunięty o promień czujnika, czyli o 5 mm w kierunku X−." },
      ],
    },
  ],

  pitfalls: [
    { title: "Program bez wywołania rejestru", danger: true, x: "Na sterowaniu Fanuc po włączeniu aktywny jest zwykle `G54`, ale poprzedni program mógł zostawić `G55`. Na sterowaniu SINUMERIK często aktywne jest `G500`, które wyłącza przesunięcie nastawne. Nie zgaduj stanu sterowania. Każdy program powinien sam wywołać swój rejestr." },
    { title: "Promień przyrządu z niewłaściwym znakiem", x: "Przy dotyku od lewej promień dodajesz, a przy dotyku od prawej odejmujesz. Pomyłka przesuwa punkt zerowy o całą średnicę przyrządu, a z nim cały tor." },
    { title: "Pomiar zapisany w niewłaściwym wierszu", danger: true, x: "Wynik pomiaru przedmiotu 2 zapisany do G54 zastępuje punkt zerowy przedmiotu 1. Po każdym pomiarze sprawdź, który wiersz tablicy się zmienił." },
    { title: "Stare przesunięcie po zmianie zamocowania", danger: true, x: "Po wymianie imadła albo przełożeniu przedmiotu punkt zerowy trzeba wyznaczyć od nowa. Wartości w G54 dotyczą tylko zamocowania, dla którego je zmierzono." },
  ],

  controllers: {
    rows: [
      ["Rejestry przesunięć", "`G54`–`G59`, dodatkowe `G54.1 P1` i dalsze", "`G54`–`G57`, dodatkowe `G505`–`G599`"],
      ["Po włączeniu", "zwykle `G54`", "często `G500`, bez przesunięcia nastawnego (ustala producent maszyny)"],
      ["Przesunięcie wspólne", "EXT (wiersz 00)", "frame bazowy"],
      ["Pomiar krawędzi", "MEASURE w tablicy przesunięć", "tryb JOG, pomiar przedmiotu"],
    ],
    note: "Kod `G54` działa tak samo na obu sterowaniach. Różni się stan, w którym sterowanie pracuje, gdy program nie wywoła żadnego rejestru. Na sterowaniu SINUMERIK mogą też pozostać aktywne inne przesunięcia, na przykład frame bazowy.",
  },

  quiz: [
    { kind: "gap", review: "F0.2", q: "W rejestrze G54 zapisano X−320 Y−260. Położenie maszynowe narzędzia to X−300 Y−230. Jakie są jego współrzędne w układzie przedmiotu?",
      template: "X{0} Y{1}", answers: [["20"], ["30"]], why: "Od położenia maszynowego odejmujesz przesunięcie: −300 − (−320) = 20 oraz −230 − (−260) = 30." },
    { kind: "choice", q: "Co przechowuje rejestr `G54`?",
      options: ["współrzędne maszynowe punktu W", "wymiary przedmiotu z rysunku", "długości narzędzi z magazynu", "współrzędne punktu referencyjnego R"], answer: 0, why: "Rejestr przechowuje położenie punktu zerowego przedmiotu w układzie maszynowym. Rejestrów od G54 do G59 jest sześć." },
    { kind: "gap", q: "Czujnik **⌀6** dotyka lewej krawędzi od lewej strony przy odczycie maszynowym X−412. Punkt W ma leżeć na tej krawędzi. Jaką wartość X wpiszesz do G54?",
      template: "X{0}", answers: [["-409"]], why: "Promień wynosi 3 mm, a czujnik jest po stronie X−, więc promień dodajesz: −412 + 3 = −409." },
    { kind: "gap", q: "Czujnik ⌀10 dotyka **prawej** krawędzi od prawej strony przy odczycie maszynowym X−235. Przedmiot ma długość 80 mm, a punkt W ma leżeć na lewej krawędzi. Jaką wartość X wpiszesz do G54?",
      template: "X{0}", answers: [["-320"]], why: "Prawa krawędź leży na −235 − 5 = −240. Lewa jest o 80 mm dalej w kierunku X−: −240 − 80 = −320." },
    { kind: "choice", q: "Sterowanie SINUMERIK ma po włączeniu aktywne `G500`, a frame bazowy i pozostałe przesunięcia są zerowe. Program nie wywołuje `G54`. Od którego punktu liczy współrzędne?",
      options: ["od punktu zapisanego w G54", "od punktu zerowego maszyny", "od punktu z ostatniego programu", "od punktu referencyjnego R"], answer: 1,
      why: "G500 wyłącza przesunięcie nastawne, a innych przesunięć w tym przykładzie nie ma. Gdyby frame bazowy miał niezerowe wartości, współrzędne byłyby liczone od przesuniętego punktu." },
    { kind: "choice", q: "Punkty zerowe dwóch jednakowych przedmiotów są zapisane w G54 i G55. Co zmienisz w programie, aby obrobić drugi przedmiot?",
      options: ["wszystkie współrzędne X", "kod `G54` na `G55`", "wartości w rejestrze G54", "długość narzędzia"], answer: 1,
      why: "Współrzędne w programie liczysz od punktu W, a o wyborze tego punktu decyduje wywołany rejestr." },
    { kind: "choice", q: "Czujnik dotyka krawędzi **od przodu**, czyli od strony Y−. Jak uwzględnisz jego promień, obliczając Y dla rejestru G54?",
      options: ["dodasz go do odczytu", "odejmiesz go od odczytu", "pominiesz go", "dodasz całą średnicę"], answer: 0,
      why: "Krawędź leży względem osi czujnika w kierunku Y+, więc jej współrzędna to odczyt powiększony o promień." },
  ],

  summary: [
    "Rejestry G54–G59 przechowują współrzędne maszynowe punktów zerowych przedmiotu.",
    "Przy pomiarze ręcznym współrzędna krawędzi to odczyt maszynowy powiększony albo pomniejszony o promień przyrządu. Znak zależy od strony, z której dotykasz krawędzi.",
    "Dwa przedmioty na stole wymagają dwóch rejestrów, ale mogą mieć wspólny tor.",
    "Program powinien sam wywołać swój rejestr, bo stan sterowania po włączeniu i po poprzednim programie może być różny.",
  ],

  sources: [
    { id: "fanuc", where: "tablica przesunięć, G54–G59, G54.1, pomiar MEASURE", loc: "ekran przesunięć: rozdz. 1.6.3–1.6.4, s. 36–37; G54–G59: rozdz. 3.1, tab. 3.1, s. 72, rozdz. 4, s. 87; G54.1: rozdz. 3.1, tab. 3.1, s. 72, rozdz. 5.2, s. 107" },
    { id: "sinumerik", where: "przesunięcia nastawne G54–G57 i G505–G599, G500, wyłączanie przesunięć G53, G153, SUPA", loc: "rozdz. 9.1, s. 135; rozdz. 13.10, s. 334" },
  ],
};
