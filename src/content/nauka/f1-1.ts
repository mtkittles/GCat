import type { LessonDoc } from "@/lib/lesson";

export const f1_1: LessonDoc = {
  id: "F1.1",
  seoOpis: "Budowa programu CNC: blok, słowo i adres. Znaczenie liter N, G, X, Y, Z, F, S, T i M, komentarze oraz kropka dziesiętna na sterowaniu Fanuc.",
  slug: "f1-1-blok-slowo-adres",
  title: "Blok, słowo i adres",
  minutes: 12,
  goal: "Rozłożysz blok programu na słowa i rozpoznasz znaczenie adresów. Przeczytasz prosty program linijka po linijce.",

  theory: [
    { t: "h", x: "Program składa się z bloków", id: "bloki" },
    { t: "p", x: "Program CNC to zwykły tekst. Każda linia jest zazwyczaj jednym [[blok|blokiem]], czyli podstawową jednostką programu. Sterowanie wykonuje bloki po kolei, od góry." },
    { t: "p", x: "Jeden blok może zawierać kilka poleceń, na przykład ruch, posuw i włączenie chłodziwa. Kolejność ich działania wewnątrz bloku ustala sterowanie i producent maszyny. Nie musi ona odpowiadać kolejności zapisu." },
    { t: "demo", mode: "mill", title: "Sterowanie wykonuje blok po bloku",
      src: "N10 G21 G90 G94 G17 G54\nN20 G00 X-20. Y10.\nN30 Z5.\nN40 G01 Z-5. F150\nN50 X-5. F400\nN60 Y40.\nN70 G00 Z5.\nN80 M30",
      caption: "Podświetlona linia to blok, który sterowanie właśnie wykonuje." },

    { t: "h", x: "Słowo to adres i wartość", id: "slowo" },
    { t: "p", x: "Blok składa się ze **słów**. Słowo tworzy litera, nazywana [[adres|adresem]], i liczba, czyli wartość. Adres mówi, czego dotyczy liczba. W słowie `X60.` adresem jest X, a wartością 60. W słowie `G01` adresem jest G, a wartością 1." },
    { t: "diagram", id: "f11-block" },

    { t: "h", x: "Najważniejsze adresy", id: "adresy" },
    { t: "table", head: ["Adres", "Znaczenie", "Przykład"], rows: [
      ["**O**", "numer programu (Fanuc)", "`O1000`"],
      ["**N**", "numer bloku", "`N40`"],
      ["**G**", "funkcja przygotowawcza: rodzaj ruchu albo tryb pracy", "`G01`"],
      ["**X Y Z**", "współrzędne punktu docelowego", "`X60. Y20.`"],
      ["**I J K**, **R**", "parametry łuku", "`R15.`"],
      ["**F**", "posuw, w kursie w mm/min", "`F300`"],
      ["**S**", "prędkość obrotowa wrzeciona, w kursie w obr/min", "`S2500`"],
      ["**T**", "numer narzędzia", "`T1`"],
      ["**M**", "funkcja pomocnicza: wrzeciono, chłodziwo, koniec programu", "`M08`"],
      ["**H**, **D**", "numer rejestru korekcji narzędzia", "`H1`"],
    ], caption: "Każdy kod G i M ma własną kartę w dziale Kody." },
    { t: "p", x: "W jednym bloku może być kilka kodów G, jeżeli należą do różnych grup, na przykład `G90 G54 G17`. Grupy omawia lekcja F1.2. Dopuszczalna liczba kodów M w bloku zależy od sterowania, dlatego w kursie zapisujemy najwyżej jeden." },

    { t: "h", x: "Komentarze, numery i pomijanie bloków", id: "komentarze" },
    { t: "ul", items: [
      "**Komentarz** jest przeznaczony dla człowieka, a sterowanie go pomija. Fanuc wymaga nawiasów, `(FREZ FI10)`, a SINUMERIK średnika, `; FREZ FI10`.",
      "**Numer bloku** z adresem N jest opcjonalny. Ułatwia odszukanie miejsca w programie i wznowienie pracy po przerwaniu.",
      "**Ukośnik** `/` na początku oznacza blok, który można pominąć. Sterowanie pomija go, gdy operator włączy funkcję BLOCK SKIP.",
    ] },

    { t: "h", x: "Liczby i kropka dziesiętna", id: "kropka" },
    { t: "p", x: "W języku natywnym SINUMERIK zapis `X60` oznacza 60 mm. Na sterowaniu Fanuc zależy to od parametru 3401#0 (DPI). Bez kropki wartość może zostać odczytana w najmniejszych przyrostach wejściowych. Przy przyroście 0,001 mm zapis `X60` oznacza wtedy 0,060 mm." },
    { t: "p", x: "Dlatego w programach dla sterowania Fanuc wymiary zapisuje się z kropką: `X60.`. Dotyczy to adresów X, Y, Z, I, J, K i R." },
    { t: "note", kind: "warn", x: "Brak kropki nie wywołuje alarmu. Przy przyroście 0,001 mm zapis `Z5` oznacza 0,005 mm zamiast 5 mm nad przedmiotem. Ruch szybki na takiej wysokości grozi kolizją z przedmiotem albo mocowaniem." },
  ],

  worked: {
    title: "Odczytaj blok słowo po słowie",
    intro: "Następny blok programu to `N90 G01 X-5. F400`. Odczytaj kolejne słowa i określ, gdzie znajdzie się frez po jego wykonaniu. Numery kroków odpowiadają numerom na rysunku.",
    data: [
      ["Półfabrykat", "84 × 54 mm, czyli 2 mm naddatku na każdy bok płytki 80 × 50 mm"],
      ["Punkt zerowy W", "lewy przedni narożnik konturu gotowego"],
      ["Narzędzie", "frez ⌀10 mm"],
      ["Stan przed blokiem", "frez obok półfabrykatu, X−20 Y10 Z−5, aktywne G90"],
    ],
    fig: "f11-read",
    steps: [
      { x: "Krok 1: numer bloku. Jest etykietą i nie wpływa na ruch.", code: "N90" },
      { x: "Krok 2: ruch po linii prostej z zadanym posuwem, czyli ruch roboczy (lekcja F3.2).", code: "G01" },
      { x: "Krok 3: współrzędna docelowa w osi X, 5 mm na lewo od punktu W. Blok nie zawiera Y ani Z, więc pozostają Y10 i Z−5.", code: "X-5." },
      { x: "Krok 4: posuw, czyli prędkość ruchu na tym odcinku.", code: "F400" },
    ],
    result: "Frez przemieszcza się po linii prostej z X−20 do X−5 z posuwem 400 mm/min. Na ostatnich 2 mm jego krawędź przechodzi przez naddatek i kończy ruch na konturze gotowym X0. Dlaczego Y i Z się nie zmieniają, wyjaśnia lekcja F1.2.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Wskaż właściwe słowo, uzupełnij blok albo przewidź jego działanie.",
      questions: [
        { kind: "token", q: "Wskaż słowo, które ustawia **posuw**.", block: "N20 G01 X40. Y10. F250", answer: 4, why: "Posuw zapisuje się pod adresem F." },
        { kind: "token", q: "Wskaż **funkcję pomocniczą**.", block: "N30 S2000 M03", answer: 2, why: "Funkcje pomocnicze mają adres M. Kod M03 włącza obroty wrzeciona w prawo." },
        { kind: "token", q: "Wskaż słowo, które podaje położenie docelowe w osi **Z**.", block: "N40 G00 Z5. M08", answer: 2, why: "Słowo Z5. oznacza położenie 5 mm powyżej Z0." },
        { kind: "gap", q: "Uzupełnij blok: ruch roboczy po linii prostej do X80 Y0 z posuwem 300 mm/min.", template: "G{0} X{1}. Y0. F{2}", answers: [["01", "1"], ["80"], ["300"]], why: "G01 oznacza ruch roboczy po linii prostej, X80. współrzędną docelową, a F300 posuw." },
        { kind: "choice", q: "W bloku z przykładu zabrakło kropki: `N90 G01 X-5 F400`. Sterowanie Fanuc odczytuje wartości bez kropki w przyrostach 0,001 mm. Frez ⌀10 znajduje się w położeniu X−20 Y10 Z−5. Co się stanie?", options: ["frez zagłębi się w płytkę prawie o 5 mm", "sterowanie zgłosi alarm i zatrzyma program", "frez zatrzyma się na konturze gotowym X0", "frez pozostanie w położeniu X−20"], answer: 0, why: "Zapis X-5 oznacza wtedy −0,005 mm, więc oś freza znajdzie się prawie na X0. Krawędź freza o promieniu 5 mm sięgnie do ok. X5, czyli w głąb płytki." },
        { kind: "choice", q: "Punkt ma współrzędne X40 Y10. W programie zapisano `G01 X10. Y40.`. Dokąd przemieści się frez?", options: ["do punktu X10 Y40", "do punktu X40 Y10", "do punktu X50 Y50", "tylko wzdłuż osi X, do X10"], answer: 0, why: "Adres wskazuje oś, której dotyczy liczba. Po zamianie adresów frez trafia 30 mm na lewo i 30 mm w głąb od właściwego punktu." },
        { kind: "choice", q: "Który zapis oznacza 60 mm na sterowaniu Fanuc bez względu na ustawienie parametru?", options: ["`X60`", "`X60.`", "`X0.60`", "`X6.0`"], answer: 1, why: "Kropka dziesiętna usuwa zależność od parametru 3401#0." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak kropki na sterowaniu Fanuc", danger: true, x: "Blok `G00 Z5` bez kropki może oznaczać ruch szybki na wysokość 0,005 mm nad przedmiotem. Zapisuj `Z5.` także wtedy, gdy wartość jest całkowita." },
    { title: "Litera O zamiast cyfry zero", x: "Zapis `G0O` albo `X1O` powstaje przy ręcznym przepisywaniu programu. Sterowanie zgłosi błąd albo odczyta literę jako osobny adres." },
    { title: "Ten sam adres dwa razy w bloku", x: "Zapis `X10. X20.` w jednym bloku wywołuje alarm albo wykonanie tylko ostatniej wartości. Zależy to od sterowania. Dla każdej osi zapisuj w bloku tylko jedno słowo." },
    { title: "Komentarz w formacie innego sterowania", x: "W języku natywnym SINUMERIK nawias nie oznacza komentarza i wywołuje alarm. Przy przenoszeniu programu ze sterowania Fanuc zamień sposób zapisu komentarzy." },
  ],

  controllers: {
    rows: [
      ["Nazwa programu", "numer `O1000` w pierwszej linii", "nazwa pliku, na przykład `PLYTKA.MPF`"],
      ["Komentarz", "`(TEKST)`", "`; TEKST`"],
      ["`X60` bez kropki", "60 mm albo 0,060 mm, zależnie od parametru", "60 mm"],
      ["Pomijanie bloku", "`/` na początku bloku", "`/` na początku bloku"],
    ],
    note: "Wymiary zapisane z kropką, na przykład `X60.`, mają to samo znaczenie na obu sterowaniach.",
  },

  quiz: [
    { kind: "choice", review: "F0.2", q: "Jak obliczysz położenie maszynowe w osi X w uproszczonym modelu, bez dodatkowych przesunięć i korekcji?",
      options: ["przesunięcie + współrzędna z programu", "współrzędna z programu − przesunięcie", "przesunięcie − współrzędna z programu", "sama współrzędna z programu"], answer: 0,
      why: "Współrzędne w programie liczysz od punktu W, a położenie tego punktu jest zapisane w rejestrze przesunięcia." },
    { kind: "choice", q: "Jak nazywa się litera na początku słowa, na przykład X w `X60.`?",
      options: ["wartość", "adres", "blok", "komentarz"], answer: 1, why: "Litera jest adresem, a liczba po niej wartością." },
    { kind: "token", q: "Wskaż **funkcję przygotowawczą**.", block: "N10 S1200 M03 G01 X20.", answer: 3,
      why: "Funkcje przygotowawcze mają adres G." },
    { kind: "choice", q: "Operator włączył funkcję BLOCK SKIP. Co zrobi sterowanie z blokiem `/N50 M08`?",
      options: ["wykona go", "pominie go", "zatrzyma program", "zgłosi alarm"], answer: 1, why: "Ukośnik oznacza blok, który sterowanie pomija przy włączonej funkcji BLOCK SKIP." },
    { kind: "choice", q: "Od jakiego znaku zaczyna się komentarz w języku natywnym SINUMERIK?",
      options: ["`(`", "`;`", "`/`", "`%`"], answer: 1, why: "SINUMERIK używa średnika, a Fanuc nawiasów." },
    { kind: "gap", q: "Zapisz posuw 250 mm/min jako jedno słowo.", template: "{0}", answers: [["F250", "F250."]],
      why: "Słowo składa się z adresu F i wartości 250." },
    { kind: "choice", q: "Dlaczego w programie dla sterowania Fanuc zapisuje się `Z5.` z kropką?",
      options: ["bo kropka oznacza ruch szybki", "bo bez kropki wartość może oznaczać 0,005 mm", "bo bez kropki sterowanie zgłasza alarm", "bo kropka włącza wymiary absolutne"], answer: 1,
      why: "Zależnie od parametru 3401#0 wartość bez kropki może zostać odczytana w najmniejszych przyrostach wejściowych." },
  ],

  summary: [
    "Program składa się z bloków, które sterowanie wykonuje od góry. Blok składa się ze słów, a słowo z adresu i wartości.",
    "Kody G wybierają rodzaj ruchu i tryb pracy, a kody M sterują funkcjami maszyny. X, Y i Z określają położenie docelowe, F posuw, S prędkość obrotową, a T narzędzie.",
    "Komentarz zapisujesz w nawiasach na sterowaniu Fanuc i po średniku w języku natywnym SINUMERIK.",
    "Na sterowaniu Fanuc wymiary zapisuj z kropką. Bez niej znaczenie liczby zależy od parametru 3401#0.",
  ],

  sources: [
    { id: "fanuc", where: "format bloku, adresy, pomijanie bloku, zapis bez kropki (parametr 3401#0 DPI)", loc: "format programu: rozdz. 4, s. 79; DPI: rozdz. 7.2.16, s. 200" },
    { id: "sinumerik", where: "struktura programu i bloku, komentarze, nazwy programów" },
  ],
};
