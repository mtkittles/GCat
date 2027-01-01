import type { LessonDoc } from "@/lib/lesson";

/*
  Zadanie końcowe ścieżki frezowania: ten sam typ operacji co w płytce 80 × 50,
  ale inny wymiar, punkt zerowy na środku przedmiotu i inny promień narzędzia.
  Uczeń pisze cały program, a nie uzupełnia gotowy szablon.
*/

const solution = `O3000 (PLYTKA 60X40 - ZADANIE KONCOWE)
(ZERO W: SRODEK PLYTKI, Z0 NA GORZE)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI12)
G00 G43 H1 Z50.
S2000 M03
M08
G00 X-46. Y-8.
G00 Z5.
G01 Z-4. F150
G41 D1 G01 X-38. F400
G03 X-30. Y0. R8.
G01 Y14.
G02 X-24. Y20. R6.
G01 X24.
G02 X30. Y14. R6.
G01 Y-14.
G02 X24. Y-20. R6.
G01 X-24.
G02 X-30. Y-14. R6.
G01 Y0.
G03 X-38. Y8. R8.
G40 G01 X-46.
G00 Z50.
M09
M05
G91 G28 Z0.
G90
M30`;

const starter = `O3000 (PLYTKA 60X40 - ZADANIE KONCOWE)
(ZERO W: SRODEK PLYTKI, Z0 NA GORZE)
(FREZ FI12: T1, H1, D1)
(NAPISZ CALY PROGRAM: BLOK STARTOWY, NARZEDZIE, OBROTY)
(ZEJSCIE, NAJAZD, KONTUR, ODJAZD, KONIEC)
M30`;

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f8_1: LessonDoc = {
  programArchive: true,
  id: "F8.1",
  seoOpis: "Zadanie końcowe z frezowania CNC: samodzielny program konturu płytki 60 × 40 mm z punktem zerowym na środku, frezem ⌀12 i korekcją promienia G41.",
  slug: "f8-1-zadanie-koncowe-plytka",
  title: "Zadanie końcowe: nowa płytka",
  minutes: 25,
  goal: "Napiszesz samodzielnie program konturu nowego przedmiotu. Ma on inne wymiary, inne położenie punktu zerowego i jest obrabiany innym frezem niż płytka z kursu.",

  theory: [
    { t: "h", x: "Nowe dane", id: "zmiany" },
    { t: "p", x: "Program płytki 80 × 50 mm powstawał fragment po fragmencie. Teraz otrzymujesz nowy rysunek i piszesz cały program od początku. Operacja jest znana: kontur zewnętrzny z korekcją promienia. Zmieniają się wymiary, punkt zerowy i narzędzie." },
    { t: "table", head: ["", "Płytka z kursu", "Nowa płytka"], rows: [
      ["Wymiary", "80 × 50 mm, naroża R10", "60 × 40 mm, naroża R6"],
      ["Punkt zerowy W", "lewy przedni narożnik", "środek górnej powierzchni"],
      ["Narzędzie", "frez ⌀10 mm, promień 5 mm", "frez ⌀12 mm, promień 6 mm"],
      ["Głębokość konturu", "5 mm", "4 mm"],
    ] },
    { t: "diagram", id: "f81-part" },

    { t: "h", x: "Współrzędne od środka", id: "srodek" },
    { t: "p", x: "Gdy punkt zerowy leży na środku, krawędzie są rozłożone symetrycznie: X−30 i X30 oraz Y−20 i Y20. Łuk naroża R6 zaczyna się 6 mm przed narożnikiem. Odcinki proste kończą się więc na X−24 i X24 oraz na Y−14 i Y14." },
    { t: "p", x: "Taki punkt zerowy wyznaczasz przez pomiar dwóch przeciwległych krawędzi. Środek leży w połowie odległości między nimi. Sposób pomiaru zależy od sondy i sterowania (lekcja F0.3)." },
    { t: "note", kind: "info", x: "Naroże R6 można obrobić frezem o promieniu 6 mm, bo jest **wypukłe** i frez obchodzi je z zewnątrz. Ograniczenie z lekcji F6.2 dotyczy naroży wklęsłych, takich jak w kieszeni." },

    { t: "h", x: "Plan programu", id: "plan" },
    { t: "ol", items: [
      "Blok startowy i punkt zerowy przedmiotu G54 (lekcja F1.5).",
      "Wymiana narzędzia i korekcja długości: `T1 M06`, `G43 H1` (lekcje F2.1 i F4.1).",
      "Prędkość obrotowa i chłodziwo: `S2000 M03`, `M08` (lekcje F2.2 i F2.4).",
      "Ruch szybki obok przedmiotu i zejście na głębokość z posuwem roboczym (lekcja F3.2).",
      "Najazd z kodem G41 po łuku stycznym, kontur, odjazd i G40 (lekcja F4.3).",
      "Odjazd w osi Z, wyłączenie chłodziwa i wrzeciona, koniec programu (lekcja F1.5).",
    ] },
    { t: "h", x: "Najazd na kontur", id: "najazd" },
    { t: "p", x: "Przy kodzie G41 środek freza porusza się po wewnętrznej stronie łuku najazdu, dlatego promień łuku musi być większy niż wartość w rejestrze D. Dla freza o promieniu 6 mm wybierz łuk R8. Odcinek przed łukiem, na którym włączasz korekcję, ma 8 mm. Jest dłuższy niż promień freza, więc środek narzędzia ma miejsce na przesunięcie w bok." },
  ],

  worked: {
    title: "Najazd i pierwsze naroże",
    intro: "Frez schodzi obok płytki, dochodzi po łuku do środka lewej krawędzi i obchodzi kontur zgodnie z ruchem wskazówek zegara. Oblicz punkty najazdu i pierwszego naroża. Numery na rysunku odpowiadają krokom.",
    data: [
      ["Płytka", "60 × 40 mm, naroża R6, W na środku górnej powierzchni"],
      ["Narzędzie", "frez ⌀12 mm, w rejestrze D1 promień 6,0 mm"],
      ["Łuki najazdu i odjazdu", "promień 8 mm, wspólny środek X−38 Y0"],
    ],
    fig: "f81-path",
    steps: [
      { x: "Zejdź na głębokość obok płytki. Punkt X−46 leży 16 mm od lewej krawędzi, a frez ma promień 6 mm. Zostaje 10 mm odstępu.", code: "G01 Z-4. F150", line: 10, lineTo: 12 },
      { x: "Włącz korekcję na odcinku prostym do X−38 Y−8. Środek łuku leży 8 mm przed krawędzią, na X−38 Y0. Łuk zaczyna się 8 mm od niego w kierunku Y−.", code: "G41 D1 G01 X-38. F400", line: 13 },
      { x: "Dojdź do lewej krawędzi łukiem stycznym. Na jego końcu frez porusza się w kierunku Y+.", code: "G03 X-30. Y0. R8.", line: 14 },
      { x: "Obrób lewą krawędź do początku naroża i lewe tylne naroże R6.", code: "G02 X-24. Y20. R6.", line: 15, lineTo: 16 },
      { x: "Po obejściu konturu wróć do Y0. Odsuń frez łukiem R8 i wyłącz korekcję poza materiałem.", code: "G03 X-38. Y8. R8.", line: 23, lineTo: 25 },
    ],
    result: "Pozostałe naroża obliczasz tak samo. Odcinek prosty kończy się 6 mm przed narożnikiem, a łuk G02 R6 prowadzi do następnej krawędzi. Każda współrzędna wynika z wymiarów na rysunku.",
    story: { program: story, from: 9, part: { x: [-30, 30], y: [-20, 20], r: 6 }, tool: 12 },
  },

  practice: [
    {
      kind: "drill",
      intro: "Zanim napiszesz program, sprawdź, czy przewidzisz skutki typowych błędów.",
      questions: [
        { kind: "choice", q: "Współrzędne w programie są liczone od środka płytki. Operator ustawił G54 w lewym przednim narożniku. Gdzie przebiegnie tor?", options: ["przesunięty o 30 mm w kierunku X− i 20 mm w kierunku Y−", "przesunięty o 60 mm w kierunku X+ i 40 mm w kierunku Y+", "wzdłuż krawędzi płytki, tak jak na rysunku", "wzdłuż krawędzi płytki, ale 4 mm nad powierzchnią"], answer: 0, why: "Narożnik leży 30 mm i 20 mm od środka. Prawa i tylna strona konturu przebiegają wtedy przez materiał płytki." },
        { kind: "gap", q: "Frez obrabia tylną krawędź w kierunku X+. Na jakim X kończy się odcinek prosty przed prawym tylnym narożem R6?", template: "X{0}", answers: [["24"]], why: "Prawa krawędź leży na X30, a łuk zaczyna się 6 mm wcześniej: 30 − 6 = 24." },
        { kind: "choice", q: "Promień łuku najazdu zmieniono na 5 mm, a frez ⌀12 mm pozostał. Jakiej reakcji sterowania należy się spodziewać?", options: ["alarmu korekcji promienia", "wykonania łuku bez zmian", "najazdu prostopadłego do ściany", "samoczynnej zmiany promienia na 8 mm"], answer: 0, why: "Środek freza porusza się po łuku mniejszym o promień narzędzia. Dla R8 jest to 8 − 6 = 2 mm, a dla R5 taki łuk nie istnieje." },
      ],
    },
    {
      kind: "task",
      intro: "Napisz cały program konturu płytki z rysunku. Program sprawdza tor roboczy, dojazd, posuwy i chłodziwo.",
      brief: [
        "Narzędzie: frez ⌀12 mm jako T1, korekcje H1 i D1, S2000 M03, chłodziwo.",
        "Zejście: w punkcie X−46 Y−8, z Z5 na Z−4, z posuwem F150.",
        "Najazd: G41 na odcinku w kierunku X+, potem łuk R8 styczny do środka lewej krawędzi.",
        "Kontur: zgodnie z ruchem wskazówek zegara, z posuwem F400.",
        "Odjazd: łuk R8 i odcinek z G40 do X−46.",
      ],
      starter,
      mode: "mill",
      checks: [
        { t: "cut", reference: solution, tolerance: 0.05 },
        { t: "approach", x: -46, y: -8, z: 5, label: "Ruch szybki nad X−46 Y−8, potem zjazd na Z5" },
        { t: "feed", on: "plunge", f: 150, label: "Zejście w osi Z z posuwem F150" },
        { t: "feed", on: "xy", f: 400, label: "Kontur z posuwem F400" },
        { t: "coolant", label: "Chłodziwo włączone podczas skrawania", offBeforeStop: true },
        { t: "require", codes: ["G43", "G41", "G40", "M03"] },
      ],
      hints: [
        "Krawędzie leżą na X−30 i X30 oraz Y−20 i Y20. Odcinki proste kończą się 6 mm przed narożnikiem, czyli na X−24 i X24 albo Y−14 i Y14.",
        "Najazd: `G41 D1 G01 X-38. F400` i `G03 X-30. Y0. R8.`.",
        "Początek konturu: `G01 Y14.`, `G02 X-24. Y20. R6.`, `G01 X24.`, `G02 X30. Y14. R6.`. Pozostałe krawędzie zapisz tak samo, aż do `G01 Y0.`.",
        "Odjazd: `G03 X-38. Y8. R8.` i `G40 G01 X-46.`, a potem `G00 Z50.`.",
      ],
      solution,
    },
  ],

  pitfalls: [
    { title: "Punkt zerowy z poprzedniego przedmiotu", danger: true, x: "Program jest liczony od środka, a G54 nadal wskazuje narożnik. Tor przesuwa się o połowę wymiarów płytki i przecina materiał. Przed uruchomieniem porównaj komentarz w programie z ustawieniem G54." },
    { title: "Współrzędne ze starego programu", x: "W programie przerobionym z płytki 80 × 50 mm zostało `X80.` albo `R10.`. Kontur ma wtedy uskok. Sprawdź każdą współrzędną z nowym rysunkiem i obejrzyj tor w symulatorze." },
    { title: "Łuk najazdu dobrany do poprzedniego freza", danger: true, x: "Łuk R6 jest poprawny dla freza ⌀10 mm. Dla freza ⌀12 mm ma promień równy promieniowi narzędzia i środek freza nie ma po czym się poruszać. Po zmianie freza sprawdź promień łuku." },
  ],

  controllers: {
    rows: [
      ["Punkt zerowy na środku", "`G54` po pomiarze dwóch par krawędzi", "`G54`, pomiar w trybie JOG"],
      ["Korekcja promienia", "`G41 D1`", "`G41` z aktywnym `D1` narzędzia T1"],
      ["Łuk z promieniem", "`G03 X-30. Y0. R8.`", "`G3 X-30 Y0 CR=8`"],
      ["Koniec programu", "`M30`", "`M30`"],
    ],
    note: "Plan programu jest taki sam na obu sterowaniach. Różni się zapis łuku i sposób pomiaru punktu zerowego.",
  },

  quiz: [
    { kind: "choice", review: "F0.3", q: "Gdzie operator ustawia punkt zerowy G54 dla programu z tej lekcji?", options: ["na środku górnej powierzchni płytki", "w lewym przednim narożniku płytki", "na środku stołu maszyny", "w punkcie wymiany narzędzia"], answer: 0, why: "Punkt zerowy ustawiony na maszynie musi leżeć w tym samym miejscu co punkt, od którego liczysz współrzędne." },
    { kind: "choice", review: "F4.2", q: "Zamiast freza ⌀12 mm użyjesz freza ⌀10 mm. Łuki najazdu mają promień 8 mm. Co trzeba zmienić, żeby kontur zachował wymiary?", options: ["wartość w rejestrze D1", "współrzędne konturu", "kod G41 na G42", "punkt zerowy G54"], answer: 0, why: "Współrzędne opisują kontur z rysunku, a promień freza jest zapisany w rejestrze D1. Łuk R8 jest nadal większy niż promień freza." },
    { kind: "gap", q: "Frez obrabia prawą krawędź w kierunku Y−. Na jakim Y kończy się odcinek prosty przed prawym przednim narożem R6?", template: "Y{0}", answers: [["-14", "−14"]], why: "Przednia krawędź leży na Y−20, a łuk zaczyna się 6 mm wcześniej: −20 + 6 = −14." },
    { kind: "choice", q: "Dlaczego frez ⌀12 mm schodzi na głębokość na X−46, a nie na X−36?", options: ["na X−36 obwód freza dotyka już płytki", "na X−36 korekcja G41 nie działa", "na X−36 posuw F150 jest za duży", "na X−36 kończy się zakres osi X"], answer: 0, why: "Promień freza to 6 mm, więc jego krawędź sięga do X−30. Zejście musi odbywać się poza materiałem, z zapasem." },
    { kind: "choice", q: "Wrzeciono obraca się w prawo (M03). W którym kierunku obejdziesz kontur zewnętrzny, żeby frezować współbieżnie?", options: ["zgodnie z ruchem wskazówek zegara", "przeciwnie do ruchu wskazówek zegara", "najpierw w jedną, potem w drugą stronę", "dowolnie, bo kierunek nie ma znaczenia"], answer: 0, why: "Na konturze zewnętrznym obieg zgodny z ruchem wskazówek zegara daje frezowanie współbieżne. W kieszeni jest odwrotnie." },
  ],

  summary: [
    "Każda współrzędna wynika z nowego rysunku, a punkt zerowy w programie zgadza się z G54.",
    "Przy punkcie zerowym na środku krawędzie leżą symetrycznie względem osi X i Y.",
    "Promień freza zapisujesz w rejestrze D. Promień łuku najazdu dobierasz do freza.",
    "Plan programu się nie zmienia: blok startowy, narzędzie, zejście, najazd, kontur, odjazd i koniec.",
  ],

  sources: [
    { id: "fanuc", where: "korekcja promienia G41 i G40, interpolacja kołowa z adresem R", loc: "rozdz. 3.1, tab. 3.1, s. 71–72; rozdz. 4, s. 79 i 84" },
    { id: "sinumerik", where: "G41 z rejestrem D narzędzia, łuk z promieniem CR=" },
  ],
};
