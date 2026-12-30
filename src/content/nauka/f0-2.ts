import type { LessonDoc } from "@/lib/lesson";

export const f0_2: LessonDoc = {
  id: "F0.2",
  seoOpis: "Punkt zerowy maszyny M, punkt referencyjny R i punkt zerowy przedmiotu W na frezarce CNC. Bazowanie osi i przeliczanie współrzędnych maszynowych.",
  slug: "f0-2-punkty-zerowe",
  title: "Punkty charakterystyczne: M, R i W",
  minutes: 12,
  goal: "Rozróżnisz punkt zerowy maszyny, punkt referencyjny i punkt zerowy przedmiotu. Przeliczysz położenie w układzie maszynowym na współrzędną z programu.",

  theory: [
    { t: "h", x: "Dwa układy współrzędnych", id: "punkty" },
    { t: "p", x: "Na obrabiarce korzystasz z dwóch układów współrzędnych. **Układ maszynowy** jest związany z konstrukcją obrabiarki i ma stały początek. **Układ współrzędnych przedmiotu** wyznaczasz dla danego zamocowania i w nim piszesz program. Oba układy opisują punkty charakterystyczne:" },
    { t: "table", head: ["Punkt", "Znaczenie", "Kto go określa"], rows: [
      ["**M**", "punkt zerowy maszyny, początek układu maszynowego", "producent obrabiarki"],
      ["**R**", "punkt referencyjny, do którego osie dojeżdżają podczas bazowania", "producent obrabiarki"],
      ["**W**", "[[zero detalu|punkt zerowy przedmiotu]], początek układu używanego w programie", "programista wybiera miejsce, a operator wyznacza je po zamocowaniu"],
      ["**N**", "punkt odniesienia długości narzędzia, w kursie na czole wrzeciona", "wynika ze złącza narzędziowego i sposobu pomiaru narzędzi"],
    ] },
    { t: "diagram", id: "f02-points" },

    { t: "h", x: "Bazowanie osi", id: "bazowanie" },
    { t: "p", x: "Przyrostowy układ pomiarowy nie zna położenia osi po włączeniu maszyny. Operator wykonuje wtedy **bazowanie**: każda oś dojeżdża do punktu referencyjnego R, a sterowanie przypisuje mu znane współrzędne. Dopiero potem odczyt w układzie maszynowym jest prawidłowy." },
    { t: "p", x: "Absolutny układ pomiarowy zachowuje odniesienie po wyłączeniu maszyny. Dopóki jest ono ważne, bazowanie po włączeniu nie jest potrzebne. Sposób i warunki bazowania podaje instrukcja obrabiarki. Punkt R nie musi leżeć na końcu zakresu ruchu osi." },
    { t: "note", kind: "warn", x: "Jeżeli maszyna wymaga bazowania, nie uruchamiaj przed nim programu. Sterowanie nie zna jeszcze położenia osi, a programowe wyłączniki krańcowe zaczynają działać dopiero po bazowaniu." },

    { t: "h", x: "Dlaczego współrzędne maszynowe bywają ujemne", id: "ujemne" },
    { t: "p", x: "Na wielu pionowych centrach obróbkowych punkt M odpowiada skrajnemu położeniu osi. Wrzeciono znajduje się wtedy najwyżej, a stół jest maksymalnie odsunięty w jedną stronę. Cała przestrzeń robocza leży po ujemnej stronie punktu M, więc współrzędne maszynowe są ujemne. Na innych obrabiarkach punkt M może leżeć w innym miejscu, które podaje ich dokumentacja." },

    { t: "h", x: "Przeliczanie współrzędnych", id: "lancuch" },
    { t: "p", x: "W uproszczonym modelu dla osi X i Y położenie w układzie maszynowym jest sumą przesunięcia punktu zerowego i współrzędnej z programu. Model pomija dodatkowe przesunięcia oraz obrót układu. W osi Z dochodzi jeszcze korekcja długości narzędzia, którą omawia lekcja F4.1." },
    { t: "code", x: "maszynowe = przesunięcie + program\n  −260    =     −320     +   60", caption: "Obliczenie dla osi X. Przesunięcie to wektor od punktu M do punktu W. W kursie zapisujesz je w rejestrze G54, który omawia lekcja F0.3." },
    { t: "p", x: "Współrzędne w programie liczysz od punktu W. Dlatego ten sam program możesz zastosować do przedmiotu zamocowanego w innym miejscu stołu. Zmieniasz wtedy przesunięcie i ponownie sprawdzasz drogi przejazdów." },
    { t: "p", x: "Niektóre ruchy mają cel niezależny od punktu W. W bloku z kodem `G53` podajesz współrzędne maszynowe. Przejazd `G28` kończy się w punkcie referencyjnym R, ale prowadzi przez **punkt pośredni** podany w bloku. W trybie G90 położenie punktu pośredniego liczysz od punktu W, więc ta część drogi zależy od przesunięcia. Oba kody poznasz w dalszych lekcjach." },

    { t: "h", x: "Wybór miejsca punktu W", id: "gdzie-w" },
    { t: "p", x: "Zwykle najwygodniej umieścić punkt W na przecięciu baz, od których zwymiarowano rysunek. Wymiary trafiają wtedy do programu bez przeliczania. Dobór baz obróbkowych i łańcuch wymiarowy wymagają osobnej analizy." },
    { t: "diagram", id: "f02-datum" },
  ],

  worked: {
    title: "Przelicz położenie maszynowe na współrzędne z programu",
    intro: "Po bazowaniu narzędzie znajduje się nad płytką. Znasz jego położenie w układzie maszynowym i wartości z rejestru G54. Jakie współrzędne ma w układzie przedmiotu? Rysunek pokazuje obliczenie dla osi X.",
    data: [
      ["Położenie maszynowe", "X−260 Y−240, odczytane z ekranu układu maszynowego"],
      ["Rejestr G54", "X−320 Y−260, czyli wektor od M do W"],
      ["Model", "tylko osie X i Y, bez dodatkowych przesunięć, obrotu układu i korekcji"],
    ],
    fig: "f02-chain",
    steps: [
      { x: "Szukasz współrzędnej z programu, więc od położenia maszynowego odejmujesz przesunięcie." },
      { x: "Oś X: przesunięcie od M do W wynosi −320, a położenie narzędzia T −260. Od W do T jest więc −260 − (−320) = 60.", code: "X60" },
      { x: "Oś Y liczysz tak samo: −240 − (−260) = 20.", code: "Y20" },
      { x: "Porównaj wynik z rysunkiem płytki. Są to współrzędne punktu H z lekcji F0.1." },
    ],
    result: "Narzędzie znajduje się nad punktem H, czyli w położeniu `X60 Y20`. Sterowanie wykonuje to samo odejmowanie i pokazuje wynik na ekranie ABSOLUTE (Fanuc) albo WCS (SINUMERIK).",
  },

  practice: [
    {
      kind: "offset",
      intro: "Patrzysz na stół z góry. Punkt M leży w prawym tylnym rogu przestrzeni roboczej, a położenie punktu W jest zapisane w G54. Przesuwaj narzędzie i porównuj oba odczyty. Skok 100 mm przyspiesza przejazd.",
      parts: [{ reg: "G54", x: -320, y: -260, label: "przedmiot" }],
      goals: [
        { kind: "move", frame: "M", x: -200, y: -100, label: "położenie maszynowe X−200 Y−100" },
        { kind: "move", frame: "G54", x: 0, y: 0, label: "położenie nad punktem W (porównaj odczyt maszynowy z wartością w G54)" },
        { kind: "move", frame: "G54", x: 60, y: 20, label: "punkt H z lekcji F0.1" },
        { kind: "move", frame: "G54", x: 80, y: 50, label: "prawy tylny narożnik płytki" },
      ],
    },
    {
      kind: "drill",
      intro: "Przewidź wynik przed sprawdzeniem.",
      questions: [
        { kind: "choice", q: "Imadło przestawiono o 15 mm w kierunku X− i ponownie wyznaczono punkt zerowy. W rejestrze G54 jest teraz X−335 zamiast X−320. Program bez zmian wykonuje blok `G00 X60. Y20.`. Jaką współrzędną maszynową X osiągnie narzędzie?", options: ["X−275", "X−260", "X60", "X−245"], answer: 0, why: "Położenie maszynowe to suma przesunięcia i współrzędnej z programu: −335 + 60 = −275. Punkt W przesunął się razem z płytką, więc narzędzie znów znajduje się nad punktem H." },
      ],
    },
  ],

  pitfalls: [
    { title: "Uruchomienie programu przed bazowaniem", danger: true, x: "Po wyłączeniu maszyny z przyrostowym układem pomiarowym sterowanie nie zna położenia osi. Program uruchomiony w takim stanie zaczyna pracę od przypadkowego położenia, a programowe wyłączniki krańcowe nie chronią osi." },
    { title: "Współrzędna maszynowa wpisana do programu", x: "Operator odczytuje z ekranu układu maszynowego `X-260` i wpisuje tę wartość do programu. Współrzędne w programie liczy się jednak od punktu W, więc właściwa wartość to `X60`. Współrzędne maszynowe podaje się w programie tylko z kodem `G53`." },
    { title: "Punkt W poza bazami rysunku", x: "Punkt W leży na środku płytki, a rysunek zwymiarowano od krawędzi A i B. Każdy wymiar trzeba wtedy przeliczyć, co zwiększa ryzyko pomyłki podczas pisania i sprawdzania programu." },
    { title: "Punkt R utożsamiany z punktem M", x: "Do punktu R osie dojeżdżają podczas bazowania, a punkt M jest początkiem układu maszynowego. Często leżą w tym samym miejscu, ale nie muszą. Punkt R ma wtedy w układzie maszynowym współrzędne zapisane w parametrach maszyny." },
  ],

  controllers: {
    rows: [
      ["Bazowanie", "tryb REF (ZRN)", "tryb REF POINT"],
      ["Przejazd do punktu R z programu", "`G28` przez punkt pośredni", "`G74`"],
      ["Ruch w układzie maszynowym", "`G53`", "`G53`, `G153` albo `SUPA`, każdy pomija inny zakres przesunięć"],
      ["Ekran położenia", "MACHINE i ABSOLUTE", "MCS i WCS"],
    ],
    note: "SINUMERIK w trybie ISO przyjmuje kod `G28`. W języku natywnym przejazd do punktu referencyjnego zapisujesz kodem `G74`.",
  },

  quiz: [
    { kind: "choice", review: "F0.1", q: "Z0 znajduje się na górnej powierzchni przedmiotu. Którą współrzędną zapiszesz, aby narzędzie znalazło się **10 mm nad** nim?",
      options: ["`Z-10.`", "`Z10.`", "`Z0.`", "`Z100.`"], answer: 1, why: "Położenia nad powierzchnią Z0 mają dodatnią współrzędną Z." },
    { kind: "choice", q: "Który punkt wyznacza się osobno dla każdego zamocowania przedmiotu?",
      options: ["M", "R", "W", "N"], answer: 2, why: "W to punkt zerowy przedmiotu. Punkty M i R określa producent obrabiarki, a N wynika ze złącza narzędziowego i sposobu pomiaru narzędzi." },
    { kind: "choice", q: "Maszyna z przyrostowym układem pomiarowym została właśnie włączona. Co wykonasz najpierw?",
      options: ["uruchomienie programu", "bazowanie osi", "wyznaczenie G54", "wymianę narzędzia"], answer: 1,
      why: "Przed bazowaniem sterowanie nie zna położenia osi. Pomiar punktu zerowego i uruchomienie programu nie mają wtedy sensu." },
    { kind: "gap", q: "W rejestrze G54 zapisano X−320 Y−260. Narzędzie znajduje się w położeniu X30 Y10 w układzie przedmiotu. Jakie są jego współrzędne **maszynowe**?",
      template: "X{0} Y{1}", answers: [["-290"], ["-250"]], why: "Dodajesz przesunięcie i współrzędną z programu: −320 + 30 = −290 oraz −260 + 10 = −250." },
    { kind: "gap", q: "W rejestrze G54 zapisano X−320 Y−260. Położenie maszynowe narzędzia to X−240 Y−215. Jakie są jego współrzędne **w układzie przedmiotu**?",
      template: "X{0} Y{1}", answers: [["80"], ["45"]], why: "Od położenia maszynowego odejmujesz przesunięcie: −240 − (−320) = 80 oraz −215 − (−260) = 45." },
    { kind: "gap", q: "Na innej maszynie punkt M leży po lewej stronie przestrzeni roboczej, więc współrzędne maszynowe X są dodatnie. W rejestrze G54 zapisano X150, a położenie maszynowe to X210. Jaka jest współrzędna X w układzie przedmiotu?",
      template: "X{0}", answers: [["60"]], why: "Obowiązuje ta sama zależność: 210 − 150 = 60. Znak współrzędnej maszynowej zależy od miejsca, w którym producent umieścił punkt M." },
    { kind: "choice", q: "Dlaczego na wielu frezarkach współrzędne maszynowe w przestrzeni roboczej są ujemne?",
      options: ["sterowanie zmienia znak po wywołaniu rejestru G54", "punkt M odpowiada skrajnemu, dodatniemu położeniu osi", "program opisuje ruch stołu, a nie narzędzia", "bazowanie wykonano w niewłaściwym kierunku"],
      answer: 1, why: "Punkt M leży na końcu zakresu ruchu, a cała przestrzeń robocza znajduje się po jego ujemnej stronie." },
    { kind: "choice", q: "Rysunek zwymiarowano od przedniej krawędzi A i lewej krawędzi B. Gdzie najwygodniej umieścić punkt W?",
      options: ["na środku przedmiotu", "na przecięciu A i B", "w punkcie M", "w prawym tylnym narożniku"], answer: 1,
      why: "Wymiary z rysunku trafiają wtedy do programu bez przeliczania." },
  ],

  summary: [
    "M to stały punkt zerowy maszyny, R to punkt referencyjny, a W to punkt zerowy przedmiotu, który wyznaczasz dla każdego zamocowania.",
    "Bez ważnego odniesienia położenie maszynowe nie jest wiarygodne, więc nie uruchamiasz programu. Warunki bazowania podaje instrukcja obrabiarki.",
    "W uproszczonym modelu dla osi X i Y położenie maszynowe to suma przesunięcia punktu zerowego i współrzędnej z programu. W osi Z dochodzi korekcja długości narzędzia.",
    "Punkt W umieszczasz zwykle na przecięciu baz rysunku. Wymiary trafiają wtedy do programu bez przeliczania.",
  ],

  sources: [
    { id: "sinumerik", where: "punkty M, R, W i baza narzędzia, bazowanie, G74, zakres działania G53, G153 i SUPA", loc: "G53, G153, SUPA: rozdz. 13.10, s. 334" },
    { id: "fanuc", where: "powrót do punktu referencyjnego, G28, G53, ekran położenia", loc: "G28: rozdz. 3.1, tab. 3.1, s. 71, rozdz. 4, s. 83; G53: rozdz. 4, s. 87; ekran położenia: rozdz. 1.3, s. 16–20" },
  ],
};
