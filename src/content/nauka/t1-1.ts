import type { LessonDoc } from "@/lib/lesson";
import { T1_TAIL, T1_TOOL } from "./t1-common";

const starter = `O2001 (WALEK)
G18 G21 G40 G80 G99
G54
${T1_TOOL}
(TU PRZEJSCIE)
G00 Z2.
${T1_TAIL}`;

const solution = starter.replace("(TU PRZEJSCIE)", "G01 X36. F0.2\nZ-55.\nX42.");

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t1_1: LessonDoc = {
  id: "T1.1",
  seoOpis: "Budowa programu tokarskiego: blok, słowo i adres, znaczenie adresów X, Z, U, W, F, S i T oraz funkcje modalne na przykładzie wałka.",
  slug: "t1-1-blok-adres-modalnosc",
  title: "Blok, adres i modalność",
  minutes: 13,
  goal: "Przeczytasz blok programu tokarskiego słowo po słowie. Rozpoznasz słowa, które działają także w następnych blokach.",

  theory: [
    { t: "h", x: "Blok, słowo i adres", id: "blok" },
    { t: "p", x: "Program CNC to tekst. Sterowanie wykonuje go po kolei, od góry. Każda linia jest zwykle jednym [[blok|blokiem]], a blok składa się ze słów. Słowo tworzy litera, czyli [[adres]], i liczba, czyli wartość. W słowie `X30.` adresem jest X, a wartością 30." },
    { t: "diagram", id: "t11-block" },
    { t: "table", head: ["Adres", "Znaczenie na tokarce", "Przykład"], rows: [
      ["**O**, **N**", "numer programu, numer bloku", "`O2001`, `N30`"],
      ["**G**", "funkcja przygotowawcza: rodzaj ruchu albo tryb pracy", "`G01`"],
      ["**X**", "współrzędna docelowa, podana jako średnica", "`X30.`"],
      ["**Z**", "współrzędna docelowa wzdłuż osi wrzeciona", "`Z-20.`"],
      ["**U**, **W**", "przyrost średnicy i przyrost w osi Z (lekcja T1.2)", "`U-2.`, `W-10.`"],
      ["**R**, **I**, **K**", "promień łuku albo położenie jego środka", "`R5.`"],
      ["**F**", "posuw, w kursie w mm/obr", "`F0.2`"],
      ["**S**", "prędkość obrotowa albo prędkość skrawania (lekcja T2.2)", "`S200`"],
      ["**T**", "pozycja noża w głowicy i numer korekcji (lekcja T2.1)", "`T0101`"],
      ["**M**", "funkcja pomocnicza: wrzeciono, chłodziwo, koniec programu", "`M08`"],
    ], caption: "Programy w tym module zawierają już słowa T, G50, G96 i M08. Omawia je moduł T2." },

    { t: "h", x: "Komentarze i kropka dziesiętna", id: "kropka" },
    { t: "p", x: "Komentarz jest przeznaczony dla człowieka, a sterowanie go pomija. Na sterowaniu Fanuc zapisujesz go w nawiasach, a na sterowaniu SINUMERIK po średniku." },
    { t: "p", x: "W programach dla sterowania Fanuc wymiary zapisuje się z kropką: `X30.`, `Z-20.`. Bez kropki wartość może zostać odczytana w najmniejszych przyrostach, co zależy od parametru 3401#0 (DPI). Przy przyroście 0,001 mm słowo `X30` oznacza 0,030 mm. Na sterowaniu SINUMERIK `X30` to 30 mm." },

    { t: "h", x: "Funkcje modalne", id: "modalnosc" },
    { t: "p", x: "Większość kodów G oraz wartości F i S to [[funkcja modalna|funkcje modalne]]. Działają w kolejnych blokach, dopóki nie zastąpi ich inne słowo z tej samej grupy. W grupie ruchu aktywny jest jeden kod, więc `G00` wyłącza `G01`, a `G01` wyłącza `G00`." },
    { t: "code", x: "G01 X30. F0.2   (RUCH ROBOCZY, 0.2 MM/OBR)\nZ-20.           (DALEJ G01 I F0.2)\nX36.            (DALEJ G01 I F0.2)\nG00 X44.        (G00 ZASTEPUJE G01)\nZ2.             (DALEJ G00)", caption: "Kod ruchu podają tylko linie 1 i 4. W pozostałych działa kod wywołany wcześniej." },
    { t: "p", x: "Niektóre kody działają tylko w bloku, w którym są zapisane. Są to na przykład `G04` (postój) i `G28` (przejazd do punktu referencyjnego). W następnym bloku obowiązują tryby aktywne wcześniej." },
  ],

  worked: {
    title: "Odczytaj pięć linii programu wałka",
    intro: "Nóż toczy pręt na średnicę 36 mm i wraca przed czoło. Określ rodzaj ruchu i posuw w każdej linii: (1) `G00 X44. Z2.`, (2) `G01 X36. F0.2`, (3) `Z-55.`, (4) `X42.`, (5) `G00 Z2.`. Numery na rysunku to numery linii.",
    data: [
      ["Przedmiot", "pręt ⌀40 mm, stal 42CrMo4 ulepszona, Z0 na czole"],
      ["Narzędzie", "nóż zewnętrzny T0101, płytka CNMG z narożem R0,8"],
      ["Posuw", "w mm/obr, wybrany kodem G99 w bloku startowym"],
    ],
    fig: "t11-run",
    steps: [
      { x: "Linia 1: ruch szybki do punktu 2 mm przed czołem. Średnica 44 mm oznacza 2 mm odstępu od powierzchni pręta.", code: "G00 X44. Z2.", line: 8 },
      { x: "Linia 2: kod G01 zastępuje G00, a F0.2 ustawia posuw 0,2 mm/obr. Nóż przesuwa się na średnicę 36 mm.", code: "G01 X36. F0.2", line: 9 },
      { x: "Linia 3: nie ma kodu ruchu ani posuwu, więc nadal działają G01 i F0.2. Nóż toczy wałek do Z−55.", code: "Z-55.", line: 10 },
      { x: "Linia 4: nadal ruch roboczy. Nóż wychodzi z materiału na średnicę 42 mm.", code: "X42.", line: 11 },
      { x: "Linia 5: kod G00 zastępuje G01. Nóż wraca przed czoło ruchem szybkim.", code: "G00 Z2.", line: 12 },
    ],
    result: "W pięciu liniach kod ruchu występuje trzy razy. Linie 3 i 4 korzystają z kodu G01 i posuwu zapisanych w linii 2.",
    story: { program: story, from: 7, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task", mode: "lathe",
      intro: "Dopisz przejście z przykładu w miejscu komentarza. Kod ruchu i posuw wystarczy zapisać raz.",
      brief: ["Ruch roboczy na ⌀36 mm z posuwem 0,2 mm/obr.", "Toczenie wzdłuż osi do Z−55.", "Wyjście z materiału na ⌀42 mm."],
      starter,
      checks: [{ t: "cut", reference: "G18 G99\nG00 X44. Z2.\nG01 X36. F0.2\nZ-55.\nX42.\nG00 Z2.", tolerance: 0.05 }, { t: "require", codes: ["G01"] }, { t: "end", x: 42, z: 2, label: "Nóż kończy przejście w położeniu X42 Z2" }],
      hints: ["Pierwszy blok to `G01 X36. F0.2`.", "W następnych wystarczą współrzędne: `Z-55.` i `X42.`. Kod G01 i posuw nadal obowiązują."],
      solution,
    },
    {
      kind: "drill",
      intro: "Rozpoznaj słowa i sprawdź, które z nich nadal działają.",
      questions: [
        { kind: "token", q: "Wskaż słowo, które podaje **średnicę**.", block: "N40 G01 X36. Z-55. F0.2", answer: 2, why: "Współrzędna X na tokarce jest średnicą." },
        { kind: "token", q: "Wskaż słowo, które ustawia **posuw**.", block: "G01 Z-20. F0.15", answer: 2, why: "Słowo F0.15 oznacza przy G99 posuw 0,15 mm/obr." },
        { kind: "choice", q: "W linii 5 przykładu zapisano samo `Z2.`, bez kodu `G00`. Co się zmieni?", options: ["nóż wróci z posuwem roboczym", "nóż wróci ruchem szybkim", "sterowanie zgłosi brak kodu G", "nóż przesunie się także w osi X"], answer: 0, why: "Nadal działają G01 i F0.2. Na ⌀42 przy G96 S200 wrzeciono ma ok. 1516 obr/min, więc 57 mm drogi zajmie ok. 11 s. Ruch szybki trwa ułamek sekundy." },
        { kind: "choice", q: "Po bloku `G01 X30. F0.2` zapisano `Z-20.`. Jaki ruch wykona nóż?", options: ["ruch roboczy z posuwem 0,2 mm/obr", "ruch szybki do Z−20", "ruch roboczy bez posuwu", "żaden, bo brakuje kodu G"], answer: 0, why: "Kod G01 i posuw F0.2 są modalne." },
        { kind: "gap", q: "Zapisz blok dla sterowania Fanuc: ruch roboczy na średnicę 30 mm z posuwem 0,2 mm/obr.", template: "G{0} X{1} F{2}", answers: [["01", "1"], ["30.", "30"], ["0.2", ".2"]], why: "Pełny blok to `G01 X30. F0.2`. Wymiar X zapisujesz z kropką." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak kropki dziesiętnej", x: "Zapisano `Z-20` zamiast `Z-20.`. Przy odczycie w przyrostach 0,001 mm to tylko 0,020 mm, więc nóż kończy ruch tuż za czołem. Brak kropki nie wywołuje alarmu." },
    { title: "Pominięty kod G00", x: "Po toczeniu zapisano `Z2.` bez kodu ruchu. Nadal działa G01, więc nóż wraca z posuwem roboczym i czas obróbki się wydłuża." },
    { title: "Posuw poprzedniego noża", x: "Wartość F pozostaje aktywna po zmianie noża. Nóż wykańczający pracujący z posuwem noża zgrubnego zostawi większe nierówności. Posuw zapisuj w pierwszym ruchu roboczym każdego narzędzia." },
  ],

  controllers: {
    rows: [
      ["Komentarz", "`(TEKST)`", "`; TEKST`"],
      ["Nazwa programu", "numer `O2001`", "nazwa pliku, na przykład `WALEK.MPF`"],
      ["`X30` bez kropki", "30 mm albo 0,030 mm, zależnie od parametru", "30 mm"],
      ["Nóż i korekcja", "`T0101`", "`T1 D1`"],
    ],
    note: "Budowa bloku i zasada modalności są na obu sterowaniach takie same.",
  },

  quiz: [
    { kind: "choice", review: "T0.3", q: "Dlaczego punkt zerowy przedmiotu na tokarce ustalasz zwykle tylko w osi Z?", options: ["X0 wyznacza oś obrotu", "rejestr G54 nie zawiera osi X", "oś X nie ma współrzędnej zero", "średnica pręta jest zawsze znana"], answer: 0, why: "Oś obrotu wyznacza X0. Wymiary noża w osi X zapisujesz osobno, w korekcji geometrii." },
    { kind: "choice", q: "Co podaje adres X w bloku tokarskim z tego kursu?", options: ["średnicę", "promień", "długość", "posuw"], answer: 0, why: "W kursie współrzędna X jest średnicą (lekcja T0.2)." },
    { kind: "choice", q: "Które słowo działa tylko w swoim bloku?", options: ["`G04`", "`G01`", "`F0.2`", "`S200`"], answer: 0, why: "Postój G04 dotyczy jednego bloku. Pozostałe słowa są modalne." },
    { kind: "token", q: "Wskaż słowo, które wybiera **nóż**.", block: "N10 T0101 M08", answer: 1, why: "Słowo T0101 wybiera nóż z pozycji 1 i korekcję nr 1." },
    { kind: "choice", q: "Sterowanie wykonało kolejno `G01 X36. F0.2`, `Z-55.`, `G00 X44.` i `Z2.`. Jakim ruchem wykonało ostatni blok?", options: ["ruchem szybkim", "ruchem roboczym z F0.2", "ruchem po łuku", "ruchem roboczym bez posuwu"], answer: 0, why: "Kod G00 z poprzedniego bloku nadal obowiązuje." },
    { kind: "choice", q: "Sterowanie Fanuc odczytuje wartości bez kropki w przyrostach 0,001 mm. Co oznacza `Z-20`?", options: ["20 mm od czoła", "2 mm od czoła", "0,2 mm od czoła", "0,020 mm od czoła"], answer: 3, why: "Dwadzieścia przyrostów po 0,001 mm to 0,020 mm." },
  ],

  summary: [
    "Blok składa się ze słów, a słowo z adresu i wartości.",
    "Na tokarce X jest średnicą, F zwykle podaje posuw na obrót, a T wybiera nóż razem z korekcją.",
    "Funkcja modalna działa, dopóki nie zastąpi jej inna z tej samej grupy.",
    "Wymiary w programach dla sterowania Fanuc zapisujesz z kropką.",
  ],

  sources: [
    { id: "fanuc", where: "format bloku na tokarce, adresy, kody modalne" },
    { id: "sinumerik", where: "struktura programu tokarskiego" },
  ],
};
