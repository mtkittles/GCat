import type { LessonDoc } from "@/lib/lesson";

const starter = `O1002 (NAWIERCENIE)
G21 G90 G94 G17
G40 G49 G80
G54
T2 M06 (NAWIERTAK 90ST)
G00 G43 H2 Z50.
S600 M03
M08
G00 X20. Y25.
G00 Z5.
(DOPISZ: G01 Z-2. F36, POSTOJ 3 OBROTY, ODJAZD G00 Z5.)

M09
M05
M30`;

export const f3_5: LessonDoc = {
  id: "F3.5",
  seoOpis: "Postój G04 na frezarce: zapis X w sekundach i P w milisekundach, obliczenie czasu z liczby obrotów i sytuacje, w których postój szkodzi.",
  slug: "f3-5-g04-postoj",
  title: "G04: postój",
  minutes: 8,
  goal: "Zatrzymasz ruch osi na obliczony czas. Rozpoznasz, kiedy postój pomaga, a kiedy szkodzi.",

  theory: [
    { t: "h", x: "Zatrzymanie ruchu osi", id: "postoj" },
    { t: "p", x: "Kod [[G04]] zatrzymuje ruch osi na podany czas. Wrzeciono nadal się obraca, a ciecz nadal płynie. Kod działa tylko w swoim bloku (lekcja F1.2)." },
    { t: "code", x: "G04 X0.5    (0,5 s, X z kropką oznacza sekundy)\nG04 P500    (500 ms, P zapisujesz bez kropki)", caption: "Na sterowaniu Fanuc czas podajesz adresem X albo P. Znaczenie X bez kropki zależy od parametru, tak jak przy wymiarach (lekcja F1.1)." },
    { t: "more", title: "Porównanie: postój na dnie rowka na tokarce", blocks: [{ t: "diagram", id: "g04" }] },

    { t: "h", x: "Do czego służy postój", id: "zastosowania" },
    { t: "ul", items: [
      "**Wyrównanie dna** nawiercenia, pogłębienia albo wytoczenia. Narzędzie wykonuje kilka obrotów bez posuwu.",
      "**Łamanie wióra** podczas wiercenia bez cyklu. Krótkie zatrzymanie posuwu może przerwać ciągły wiór, a skuteczność zależy od materiału.",
      "**Oczekiwanie na maszynę**, na przykład na osiągnięcie prędkości obrotowej po M03 albo na dopływ cieczy po M08. Dotyczy to głównie starszych obrabiarek.",
    ] },
    { t: "demo", mode: "mill", title: "Nawiercenie z postojem na dnie", src: "G21 G90 G94 G17 G54\nS600 M03\nG00 Z50.\nG00 X20. Y25.\nG00 Z5.\nG01 Z-2. F36\nG04 X0.3\nG00 Z5.\nM30", caption: "Symulator zaznacza postój pierścieniem i odlicza jego czas." },

    { t: "h", x: "Obliczenie czasu postoju", id: "ile" },
    { t: "p", x: "Czas postoju obliczasz z liczby obrotów, które narzędzie ma wykonać na dnie:" },
    { t: "wzor", f: "t = \\frac{60 \\cdot i}{n}", legend: "t — czas postoju [s]; i — liczba obrotów na dnie; n — prędkość obrotowa [obr/min]", caption: "Czas postoju" },
    { t: "p", x: "W kursie przyjmujemy trzy obroty. Przy S600 jeden obrót trwa 0,1 s, więc postój wynosi 0,3 s. Gdy wynik nie jest okrągły, zaokrąglasz go w górę." },
    { t: "p", x: "Zbyt długi postój szkodzi. Ostrze trze wtedy o dno, zamiast skrawać, i nagrzewa materiał. W stali nierdzewnej austenitycznej, z której jest płytka z kursu, tarcie może dodatkowo utwardzić powierzchnię." },
    { t: "note", kind: "warn", x: "Nie programuj postoju, gdy frez dotyka ściany konturu. W tym miejscu może powstać widoczny ślad." },
  ],

  worked: {
    title: "Postój na trzy obroty",
    intro: "Narzędzie ma po nawierceniu wykonać na dnie trzy pełne obroty bez posuwu. Oblicz czas postoju i zapisz go w programie. Rysunek pokazuje położenie Z w kolejnych chwilach.",
    data: [
      ["Narzędzie", "nawiertak NC 90° (T2), S600 M03"],
      ["Otwór", "X20 Y25, dno na Z−2, posuw F36"],
      ["Wymaganie", "trzy obroty na dnie"],
      ["Sterowanie", "typu Fanuc, aktywny kod G94"],
    ],
    fig: "f35-dwell",
    steps: [
      { x: "Oblicz czas jednego obrotu: 60 / 600.", code: "0,1 s" },
      { x: "Oblicz czas trzech obrotów: 3 · 0,1.", code: "0,3 s" },
      { x: "Zapisz postój w sekundach, z kropką dziesiętną.", code: "G04 X0.3" },
      { x: "Ten sam czas możesz zapisać w milisekundach, bez kropki.", code: "G04 P300" },
    ],
    result: "Postój `G04 X0.3` zapisujesz po bloku `G01 Z-2. F36`, a przed odjazdem `G00 Z5.`. W cyklu wiercenia G82 ten sam czas podajesz adresem P (lekcja F5.1).",
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz nawiercenie na Z−2, postój na trzy obroty i odjazd. Program sprawdza tor, czas postoju na dnie i położenie końcowe. Prędkość obrotowa wynosi 600 obr/min.",
      starter,
      checks: [
        { t: "cut", reference: "G90\nG00 X20. Y25.\nG00 Z5.\nG01 Z-2. F36\nG00 Z5.", tolerance: 0.05 },
        { t: "dwell", x: 20, y: 25, z: -2, min: 0.3, label: "Postój co najmniej 0,3 s na dnie, w położeniu X20 Y25 Z−2" },
        { t: "end", x: 20, y: 25, z: 5, label: "Narzędzie kończy ruch nad otworem, na wysokości Z5" },
      ],
      hints: ["Potrzebujesz trzech bloków: ruchu roboczego na dno, postoju i odjazdu.", "Kolejne bloki to `G01 Z-2. F36`, `G04 X0.3` i `G00 Z5.`."],
      solution: starter.replace("(DOPISZ: G01 Z-2. F36, POSTOJ 3 OBROTY, ODJAZD G00 Z5.)\n", "G01 Z-2. F36\nG04 X0.3\nG00 Z5."),
    },
    {
      kind: "drill",
      intro: "Przelicz czas postoju na liczbę obrotów.",
      questions: [
        { kind: "gap", q: "Program z postojem `G04 X0.3` uruchomiono przy S1200 zamiast S600. Ile obrotów wykona narzędzie na dnie?", template: "{0}", answers: [["6"]], why: "Jeden obrót trwa 60 / 1200, czyli 0,05 s. W ciągu 0,3 s narzędzie wykona 6 obrotów. Czas postoju w sekundach nie zmienia się razem z prędkością obrotową." },
        { kind: "gap", q: "Narzędzie ma wykonać na dnie 3 obroty przy S1500. Jaką wartość P zapiszesz w bloku G04?", template: "P{0}", answers: [["120"]], why: "Jeden obrót trwa 60 / 1500, czyli 0,04 s. Trzy obroty to 0,12 s, a w milisekundach 120." },
      ],
    },
  ],

  pitfalls: [
    { title: "Adres P z kropką albo X bez kropki", x: "Zapis `G04 X5` oznacza 5 s albo 0,005 s, zależnie od parametru sterowania. Adres P na wielu sterowaniach nie przyjmuje kropki. Zapisuj więc X z kropką, a P bez niej." },
    { title: "Postój na ścianie konturu", x: "Postój zapisano w narożu, aby poprawić dokładność przejścia między odcinkiem a łukiem. Frez dotyka wtedy ściany bez posuwu i może zostawić na niej ślad." },
    { title: "Zbyt długi postój na dnie", x: "Podczas długiego postoju ostrze trze o dno. W stali nierdzewnej austenitycznej może powstać utwardzona warstwa, w którą wejdzie następne narzędzie." },
  ],

  controllers: {
    rows: [
      ["Postój w sekundach", "`G04 X0.5`", "`G4 F0.5`"],
      ["Postój w milisekundach", "`G04 P500`", "niedostępny"],
      ["Postój w obrotach wrzeciona", "możliwy przy G95, gdy pozwala na to parametr 3405#1 (DWL)", "`G4 S3`"],
    ],
    note: "W bloku `G4` sterowania SINUMERIK adres F oznacza czas postoju, a nie posuw. Zapisana wcześniej wartość posuwu pozostaje bez zmian.",
  },

  quiz: [
    { kind: "gap", review: "F3.4", q: "Łuk zaczyna się w położeniu X50 Y25, a jego środek to X40 Y25. Oblicz I.", template: "I{0}", answers: [["-10"]], why: "I to 40 − 50, czyli −10." },
    { kind: "choice", q: "Co wykona sterowanie Fanuc po odczytaniu bloku `G04 X1.`?", options: ["postój trwający 1 s", "ruch do położenia X1", "postój przez 1 obrót", "ruch o 1 mm w osi X"], answer: 0, why: "W bloku G04 adres X z kropką podaje czas w sekundach." },
    { kind: "choice", q: "Jak długo działa kod `G04`?", options: ["tylko w bloku, w którym go zapisano", "do następnego kodu ruchu G00 albo G01", "do końca programu albo kodu M30", "do zmiany prędkości obrotowej"], answer: 0, why: "Kod G04 nie jest modalny. Następny postój wymaga osobnego bloku." },
    { kind: "gap", q: "Prędkość obrotowa wynosi 2000 obr/min. Ile sekund trwają 4 obroty?", template: "{0} s", answers: [["0.12", "0,12"]], why: "Jeden obrót trwa 60 / 2000, czyli 0,03 s. Cztery obroty trwają 0,12 s." },
    { kind: "choice", q: "W którym miejscu postój może zostawić ślad na przedmiocie?", options: ["na ścianie frezowanego konturu", "na wysokości bezpiecznej Z50", "nad otworem, na wysokości Z5", "w pozycji wymiany narzędzia"], answer: 0, why: "Frez dotyka wtedy ściany bez posuwu. W pozostałych położeniach narzędzie nie ma kontaktu z materiałem." },
    { kind: "token", q: "Wskaż blok, który zatrzyma osie na **500 ms**.", block: "G04 X5. | G04 P500 | G04 P5", answer: 1, why: "Adres P podaje czas w milisekundach. Zapis X5. oznacza 5 s, a P5 oznacza 5 ms." },
  ],

  summary: [
    "Kod G04 zatrzymuje osie, a wrzeciono nadal się obraca. Działa tylko w swoim bloku.",
    "Na sterowaniu Fanuc X z kropką podaje sekundy, a P bez kropki milisekundy.",
    "Czas postoju obliczasz z liczby obrotów i prędkości obrotowej. W kursie przyjmujemy trzy obroty.",
    "Zbyt długi postój nagrzewa materiał, a w stali nierdzewnej może utwardzić powierzchnię.",
  ],

  sources: [
    { id: "fanuc", where: "G04, adresy X i P", loc: "rozdz. 3.1, tab. 3.1, s. 71; rozdz. 4, s. 79; parametr 3405#1 DWL — rozdz. 7.2.16, s. 201" },
    { id: "sinumerik", where: "G4 z F i S", loc: "rozdz. 15.7, s. 363" },
    { id: "mmc-grupy-materialow", where: "umacnianie stali nierdzewnej austenitycznej podczas obróbki" },
  ],
};
