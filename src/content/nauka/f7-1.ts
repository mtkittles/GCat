import type { LessonDoc } from "@/lib/lesson";

const tail = `G03 I-4. F400
G41 D1 G01 X63. Y18.
G03 X70. Y25. R7.
G03 I-10.
G03 X63. Y32. R7.
G40 G01 Y25.
G00 Z5.
M09
M05
M30`;

const starter = `O1009 (KIESZEN FI20 Z PODPROGRAMEM)
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI10)
G00 G43 H1 Z50.
S2500 M03
M08
G00 X64. Y25.
G00 Z5.
G01 Z0. F200
(DOPISZ WYWOLANIE: 4 ZWOJE SPIRALI Z PODPROGRAMU O2000)

${tail}
(DOPISZ PODPROGRAM O2000: JEDEN ZWOJ PRZYROSTOWO I M99)
`;

const sub = `O2000 (ZWOJ SPIRALI)
G91 G03 I-4. Z-1.
G90
M99`;

export const f7_1: LessonDoc = {
  id: "F7.1",
  seoOpis: "Podprogramy M98 i M99 na sterowaniu Fanuc: wywołanie z liczbą powtórzeń, ruchy przyrostowe G91, powrót do G90 i zagnieżdżanie podprogramów.",
  slug: "f7-1-m98-m99",
  title: "M98, M99: podprogram",
  minutes: 15,
  goal: "Zapiszesz powtarzalny fragment jako podprogram, wywołasz go z liczbą powtórzeń i wrócisz do programu głównego z właściwymi kodami modalnymi.",

  theory: [
    { t: "h", x: "Do czego służy podprogram", id: "po-co" },
    { t: "p", x: "[[Podprogram]] to osobny program, który wywołujesz z programu głównego. Zapisujesz w nim fragment, który powtarza się w obróbce. W lekcji F6.3 cztery zwoje linii śrubowej różniły się tylko wartością Z. Zamiast nich wystarczy jeden podprogram wywołany cztery razy." },
    { t: "p", x: "Podprogram przydaje się w trzech sytuacjach:" },
    { t: "ul", items: [
      "Ten sam ruch powtarza się na kolejnych głębokościach, na przykład zwoje linii śrubowej.",
      "Ten sam kształt występuje w kilku miejscach przedmiotu, na przykład rowki co 15 mm.",
      "Dwa takie same przedmioty są zamocowane obok siebie i mają punkty zerowe G54 i G55.",
    ] },
    { t: "p", x: "Zmianę wprowadzasz tylko raz, w podprogramie. Działa ona we wszystkich miejscach, z których go wywołujesz." },

    { t: "h", x: "Wywołanie i powrót", id: "budowa" },
    { t: "p", x: "Kod `M98` wywołuje podprogram, a adres P podaje jego numer. Kod `M99` kończy podprogram. Sterowanie wraca wtedy do bloku zapisanego po wywołaniu." },
    { t: "table", head: ["Zapis", "Znaczenie"], rows: [
      ["`M98 P2000`", "jedno wykonanie podprogramu O2000"],
      ["`M98 P42000`", "cztery wykonania: cyfry przed czterocyfrowym numerem to liczba powtórzeń"],
      ["`M98 P2000 L4`", "cztery wykonania: liczbę powtórzeń podaje adres L"],
      ["`M99`", "koniec podprogramu i powrót do bloku po M98"],
    ], caption: "Zapis liczby powtórzeń zależy od sterowania. Sprawdź go w instrukcji swojej maszyny." },
    { t: "p", x: "W pamięci sterowania podprogram ma własny numer O. W symulatorze GCat zapisujesz go w tym samym pliku, pod blokiem M30 programu głównego." },
    { t: "diagram", id: "f71-flow" },

    { t: "h", x: "Ruchy przyrostowe w podprogramie", id: "g91" },
    { t: "p", x: "Każde wykonanie podprogramu ma zacząć się tam, gdzie skończyło się poprzednie. Dlatego ruchy zapisujesz w wymiarach przyrostowych, z kodem [[G91]]. Zwój `G91 G03 I-4. Z-1.` wykonany cztery razy przesuwa frez z Z0 na Z−4." },
    { t: "note", kind: "warn", x: "Kody modalne nie wracają same do poprzedniego stanu po zakończeniu podprogramu. Jeżeli program główny pracuje w G90, a podprogram włącza G91, przed M99 zapisz G90. W przeciwnym razie sterowanie odczyta następne współrzędne w programie głównym jako przyrosty." },

    { t: "h", x: "Ten sam kontur na dwóch przedmiotach", id: "dwa" },
    { t: "p", x: "Podprogram z wymiarami absolutnymi też jest użyteczny. Przed każdym wywołaniem zmieniasz wtedy punkt zerowy przedmiotu, a współrzędne w podprogramie pozostają takie same." },
    { t: "code", x: "G54\nM98 P3000     (KONTUR NA PRZEDMIOCIE 1)\nG55\nM98 P3000     (TEN SAM KONTUR NA PRZEDMIOCIE 2)\nM30\nO3000 (KONTUR)\n…\nM99", caption: "Jeden podprogram i dwa punkty zerowe z lekcji F0.3." },

    { t: "h", x: "Zagnieżdżanie", id: "zagniezdzanie" },
    { t: "p", x: "Podprogram może wywołać następny podprogram. Nazywa się to zagnieżdżaniem. Liczba poziomów jest ograniczona. Fanuc 0i-F dopuszcza 15 poziomów razem z wywołaniami makr, a starsze sterowania mogą mieć ich mniej. Symulator GCat przyjmuje cztery poziomy." },
  ],

  worked: {
    title: "Zwoje z lekcji F6.3 jako podprogram",
    intro: "W programie kieszeni okrągłej cztery bloki ze zwojami mają zostać zastąpione jednym wywołaniem. Podprogram ma wykonać jeden zwój i przygotować sterowanie do następnego.",
    data: [
      ["Położenie freza przed wywołaniem", "X64 Y25 Z0, środek kieszeni X60 Y25"],
      ["Jeden zwój", "promień 4 mm, zejście 1 mm"],
      ["Głębokość kieszeni", "4 mm, czyli cztery zwoje"],
    ],
    steps: [
      { x: "Nadaj podprogramowi numer. W komentarzu zapisz, co wykonuje.", code: "O2000 (ZWOJ SPIRALI)" },
      { x: "Zapisz jeden zwój w wymiarach przyrostowych. Frez wykonuje pełny okrąg i schodzi o 1 mm.", code: "G91 G03 I-4. Z-1." },
      { x: "Przywróć wymiary absolutne.", code: "G90" },
      { x: "Zakończ podprogram.", code: "M99" },
      { x: "W programie głównym wywołaj podprogram cztery razy.", code: "M98 P2000 L4" },
    ],
    result: "Jedno wywołanie zastępuje cztery bloki, a tor freza się nie zmienia. Dla kieszeni o głębokości 6 mm wystarczy zmienić L4 na L6.",
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz wywołanie i podprogram O2000 pod blokiem M30. Tor ma być taki sam jak w lekcji F6.3, a program musi zawierać kody M98, M99 i G91.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\nG00 X64. Y25.\nG00 Z5.\nG01 Z0. F200\nG03 I-4. Z-1.\nG03 I-4. Z-2.\nG03 I-4. Z-3.\nG03 I-4. Z-4.\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["M98", "M99", "G91"] },
      ],
      hints: ["Wywołanie to `M98 P2000 L4`.", "Podprogram ma cztery bloki: `O2000`, `G91 G03 I-4. Z-1.`, `G90` i `M99`."],
      solution: starter
        .replace("(DOPISZ WYWOLANIE: 4 ZWOJE SPIRALI Z PODPROGRAMU O2000)\n", "M98 P2000 L4\n")
        .replace("(DOPISZ PODPROGRAM O2000: JEDEN ZWOJ PRZYROSTOWO I M99)\n", `${sub}\n`),
    },
    {
      kind: "drill",
      intro: "Odczytaj wywołania i sprawdź budowę podprogramu.",
      questions: [
        { kind: "gap", q: "W bloku `M98 P31500` numer podprogramu ma cztery cyfry. Ile razy wykona się podprogram i jaki ma numer?", template: "{0} × O{1}", answers: [["3"], ["1500"]], why: "Ostatnie cztery cyfry to numer podprogramu, a cyfry przed nimi to liczba powtórzeń." },
        { kind: "choice", q: "Z podprogramu z przykładu usunięto `G90` przed `M99`. Jak sterowanie odczyta następne współrzędne w programie głównym?", options: ["jako przyrosty od bieżącego położenia", "jako współrzędne absolutne od W", "jako współrzędne od punktu referencyjnego", "jako wartości dla następnego wywołania"], answer: 0, why: "Kod G91 jest modalny i działa dalej po powrocie z podprogramu." },
        { kind: "order", q: "Ułóż podprogram, który wykonuje jeden zwój linii śrubowej.", items: ["M99", "O2000", "G90", "G91 G03 I-4. Z-1."], answer: [1, 3, 2, 0], why: "Numer podprogramu, ruch przyrostowy, powrót do wymiarów absolutnych i koniec." },
        { kind: "choice", q: "Frez znajduje się na Z0. Podprogram zawiera blok `G90 G03 I-4. Z-1.` i zostaje wywołany cztery razy. Na jakiej głębokości kończy się obróbka?", options: ["Z−1", "Z−4", "Z−3", "Z0"], answer: 0, why: "Z kodem G90 zapis Z−1 oznacza położenie, a nie zejście. Każde wykonanie kończy się na tej samej głębokości." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak G90 przed M99", danger: true, x: "Podprogram kończy się z aktywnym kodem G91. Następny blok `G41 D1 G01 X63. Y18.` przesuwa frez o 63 mm w osi X i o 18 mm w osi Y, zamiast do punktu X63 Y18." },
    { title: "Wymiary absolutne w powtarzanym ruchu", x: "Blok `Z-1.` z kodem G90 wykonany cztery razy daje cztery przejścia na tej samej głębokości. Kieszeń ma 1 mm zamiast 4 mm." },
    { title: "M99 na końcu programu głównego", danger: true, x: "Na sterowaniu Fanuc kod M99 w programie głównym powoduje skok na jego początek. Program wykonuje się w pętli, aż operator go zatrzyma. Program główny kończ kodem M30." },
    { title: "Zapis powtórzeń z innego sterowania", x: "Sterowanie, które nie zna adresu L, może go zignorować albo zgłosić alarm. Pierwsze uruchomienie sprawdź w trybie blok po bloku i porównaj głębokość z programem." },
  ],

  controllers: {
    rows: [
      ["Wywołanie", "`M98 P2000`", "nazwa podprogramu, np. `SPIRALA` albo `L2000`"],
      ["Powtórzenia", "`P42000` albo `L4`", "`SPIRALA P4`"],
      ["Koniec podprogramu", "`M99`", "`RET` albo `M17`"],
      ["Parametry", "makro `G65 P… A… B…`", "`PROC SPIRALA(REAL …)`"],
    ],
    note: "SINUMERIK wywołuje podprogram nazwą, a nie numerem. Opisuje to lekcja F7.2.",
  },

  quiz: [
    { kind: "choice", review: "F6.3", q: "Środek freza porusza się po linii śrubowej o promieniu 4 mm, a frez ma promień 5 mm. Do jakiego promienia od środka kieszeni frez usunie materiał?", options: ["9 mm", "4 mm", "5 mm", "1 mm"], answer: 0, why: "Środek freza porusza się po promieniu 4 mm, a krawędź sięga 5 mm dalej." },
    { kind: "choice", q: "Co robi kod `M99` na końcu podprogramu?", options: ["wraca do bloku po wywołaniu", "kończy cały program", "wraca na początek podprogramu", "zatrzymuje wrzeciono"], answer: 0, why: "Program główny jest wykonywany dalej od bloku zapisanego po M98." },
    { kind: "gap", q: "Zapisz pięć wykonań podprogramu O1002. Liczbę powtórzeń podaj w adresie L.", template: "M98 P{0} L{1}", answers: [["1002"], ["5"]], why: "Adres P podaje numer podprogramu, a adres L liczbę powtórzeń." },
    { kind: "choice", q: "Dlaczego ruch powtarzany w podprogramie zapisujesz z kodem G91?", options: ["każde wykonanie zaczyna się w miejscu, gdzie skończyło się poprzednie", "kod M98 działa tylko z wymiarami przyrostowymi", "sterowanie szybciej odczytuje wymiary przyrostowe", "kod M99 przywraca wtedy wymiary absolutne"], answer: 0, why: "Przyrost jest liczony od bieżącego położenia, więc kolejne zwoje leżą jeden pod drugim." },
    { kind: "choice", q: "Program główny pracuje w G90, a podprogram włącza G91. Który kod zapiszesz przed M99?", options: ["G90", "G80", "G40", "M30"], answer: 0, why: "G90 przywraca wymiary absolutne, których używa program główny." },
    { kind: "choice", q: "Program główny na sterowaniu Fanuc kończy się kodem M99 zamiast M30. Co się stanie po ostatnim bloku?", options: ["program zacznie się od początku", "program zatrzyma się na końcu", "sterowanie wyłączy wrzeciono", "sterowanie wybierze podprogram O99"], answer: 0, why: "M99 w programie głównym powoduje skok na jego początek." },
    { kind: "token", q: "Wskaż słowo, które podaje **numer podprogramu**.", block: "M98 P2000 L4", answer: 1, why: "P2000 oznacza podprogram O2000." },
  ],

  summary: [
    "Kod M98 wywołuje podprogram, a M99 wraca do bloku po wywołaniu.",
    "Liczbę powtórzeń zapisujesz przed numerem (P42000) albo w adresie L, zależnie od sterowania.",
    "Powtarzany ruch zapisujesz z kodem G91, a przed M99 przywracasz tryb programu głównego, w kursie G90.",
    "Program główny kończysz kodem M30. Kod M99 uruchomiłby go od początku.",
  ],

  sources: [
    { id: "emco-fanuc-21mb", where: "M98: numer podprogramu i powtórzenia w adresie P, M99 w podprogramie i w programie głównym", loc: "s. D30" },
    { id: "fanuc-0if-opis", where: "liczba powtórzeń w adresie L", loc: "rozdz. 5.30" },
    { id: "fanuc", where: "zagnieżdżanie: 15 poziomów razem z makrami", loc: "rozdz. 5.6, s. 114" },
    { id: "sinumerik-pga", where: "podprogramy w porównaniu ze sterowaniem Fanuc", loc: "rozdz. 1.24" },
  ],
};
