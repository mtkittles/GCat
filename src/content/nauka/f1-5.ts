import type { LessonDoc } from "@/lib/lesson";

const solution = "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f1_5: LessonDoc = {
  id: "F1.5",
  seoOpis: "Blok startowy programu CNC: G21 G90 G94 G17 G40 G49 G80, kolejność sekcji programu, różnica między M00 i M01 oraz M02 i M30, bezpieczny koniec.",
  slug: "f1-5-blok-startowy-koniec",
  title: "Blok startowy i koniec programu",
  minutes: 13,
  goal: "Napiszesz początek programu, który ustawia potrzebne tryby, i jego zakończenie. Ułożysz sekcje programu we właściwej kolejności.",

  theory: [
    { t: "h", x: "Zadanie bloku startowego", id: "po-co" },
    { t: "p", x: "Funkcje modalne mogą pozostać aktywne po poprzednim programie (lekcja F1.2). [[Blok bezpiecznego startu]] ustawia tryby, na których opierają się dalsze bloki, i wyłącza korekcje oraz cykl wiercenia." },
    { t: "table", head: ["Kod", "Działanie", "Skutek pominięcia"], rows: [
      ["`G21`", "wymiary w milimetrach", "po programie w calach `X60.` oznacza 60 cali"],
      ["`G90`", "wymiary absolutne", "po G91 współrzędne są odczytywane jako przyrosty"],
      ["`G94`", "posuw w mm/min", "po G95 `F400` oznacza 400 mm na obrót"],
      ["`G17`", "płaszczyzna XY", "łuki są wykonywane w innej płaszczyźnie albo wywołują alarm"],
      ["`G40`", "wyłączenie korekcji promienia", "tor jest odsunięty od konturu o promień freza"],
      ["`G49`", "wyłączenie korekcji długości", "sterowanie stosuje długość poprzedniego narzędzia"],
      ["`G80`", "wyłączenie cyklu wiercenia", "przejazd w osiach X i Y bez kodu ruchu może wykonać otwór"],
    ] },
    { t: "p", x: "Kody z różnych grup mogą być zapisane w jednym bloku. Dla czytelności dzielimy je na dwie linie: `G21 G90 G94 G17` i `G40 G49 G80`. Po nich wywołujemy `G54`, czyli punkt zerowy przedmiotu." },
    { t: "p", x: "Ten zestaw nie obejmuje wszystkich funkcji. Obrót układu, skalowanie i przesunięcie lokalne wyłącza się osobnymi kodami, jeżeli maszyna z nich korzysta." },
    { t: "p", x: "Blok startowy nie wybiera też rodzaju ruchu. Dlatego pierwszy ruch po wymianie narzędzia ma zapisany kod: `G00 G43 H1 Z50.`. Jest to ruch szybki w osi Z z włączeniem korekcji długości, którą omawia lekcja F4.1." },
    { t: "note", kind: "info", x: "Kurs dotyczy trzyosiowej frezarki pionowej ze sterowaniem typu Fanuc i programów w milimetrach. Producent obrabiarki może wymagać innych kodów albo innej kolejności. Sprawdź to w instrukcji, zanim zastosujesz program na maszynie." },

    { t: "h", x: "Układ programu", id: "szkielet" },
    { t: "p", x: "Program zaczyna się od nagłówka z komentarzami. Opisują one przedmiot, punkt zerowy i narzędzia, a operator czyta je przed uruchomieniem. Układ sekcji jest podobny w wielu programach. Narzędzie, rejestr H, punkt zerowy i wysokości dobierasz do konkretnej obróbki." },

    { t: "h", x: "Zatrzymanie i koniec programu", id: "koniec" },
    { t: "table", head: ["Kod", "Działanie"], rows: [
      ["`M00`", "zatrzymuje program, a wznowienie następuje po naciśnięciu CYCLE START"],
      ["`M01`", "zatrzymuje program tylko przy włączonej funkcji [[Optional Stop]]"],
      ["`M02`", "kończy program"],
      ["`M30`", "kończy program i zwykle wraca na jego początek (w Fanuc 0i-F zależy to od parametru 3404#4)"],
    ] },
    { t: "p", x: "Przed kodem `M30` narzędzie odjeżdża w osi Z na bezpieczną wysokość albo do punktu referencyjnego, a wrzeciono się zatrzymuje. Jeżeli program używał G91, przywróć G90. Dzięki temu operator wymienia przedmiot przy narzędziu odsuniętym od mocowania." },
    { t: "note", kind: "tip", x: "Przy pierwszej sztuce warto zapisać `M01` po pracy każdego narzędzia. Z włączoną funkcją Optional Stop operator może wtedy sprawdzić przedmiot. W produkcji wyłącza tę funkcję i program działa bez zatrzymań." },
  ],

  worked: {
    title: "Przygotuj początek i koniec programu płytki",
    intro: "Nowy program płytki trafi na maszynę, na której poprzedni program mógł zostawić G91, G95 albo włączoną korekcję. Zapisz początek i zakończenie, które nie zależą od tego stanu. Rysunek pokazuje kolejność sekcji.",
    data: [
      ["Maszyna", "trzyosiowa frezarka pionowa, sterowanie typu Fanuc"],
      ["Przedmiot", "płytka 80 × 50 mm z półfabrykatu 84 × 54 mm, W w lewym przednim narożniku konturu gotowego"],
      ["Narzędzie", "frez ⌀10 mm jako T1, rejestr H1, S2500"],
      ["Stan początkowy", "nieznany, zależny od poprzedniego programu"],
    ],
    fig: "f15-skeleton",
    steps: [
      { x: "Zapisz nagłówek: numer programu i nazwę przedmiotu w komentarzu.", code: "O1000 (PLYTKA)", line: 1 },
      { x: "W pierwszej linii bloku startowego wybierz milimetry, wymiary absolutne, posuw w mm/min i płaszczyznę XY.", code: "G21 G90 G94 G17", line: 2 },
      { x: "W drugiej wyłącz korekcje i cykl wiercenia, a potem wywołaj punkt zerowy przedmiotu.", code: "G40 G49 G80 → G54", line: 3, lineTo: 4 },
      { x: "Po wymianie narzędzia zapisz pierwszy ruch razem z kodem G00: przejazd w osi Z na wysokość nad przeszkodami.", code: "G00 G43 H1 Z50.", line: 6 },
      { x: "Na końcu odsuń narzędzie w osi Z, zatrzymaj wrzeciono i zakończ program.", code: "M05 … M30", line: 13, lineTo: 15 },
    ],
    result: "Program ustawia sam wszystkie tryby z tabeli, więc nie zależy pod tym względem od poprzedniego programu. Jeżeli maszyna korzysta z innych funkcji, na przykład z obrotu układu, wyłącz je zgodnie z jej instrukcją.",
    story: { program: story, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Program ma obróbkę, ale brakuje mu bloku startowego i zakończenia. Dopisz je w miejscu komentarzy.",
      brief: ["W miejscu pierwszego komentarza: jednostki, sposób wymiarowania, posuw w mm/min, płaszczyzna, wyłączenie korekcji i cyklu, punkt zerowy przedmiotu.", "W miejscu drugiego: zatrzymanie wrzeciona i koniec programu z powrotem na początek."],
      starter: "O1000 (PLYTKA)\n(TU START)\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\n(TU KONIEC)",
      checks: [{"t":"require","codes":["G21","G90","G94","G17","G40","G49","G80","G54"],"before":"move"},{"t":"require","codes":["M05","M30"]},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.","tolerance":0.05}],
      hints: ["Blok startowy z lekcji to `G21 G90 G94 G17`, potem `G40 G49 G80` i wybór punktu zerowego `G54`.", "Kod `M05` zatrzymuje wrzeciono, a `M30` kończy program i zwykle wraca na jego początek."],
      solution,
    },
    {
      kind: "drill",
      intro: "Ułóż sekcje programu i znajdź braki.",
      questions: [
        { kind: "bughunt", q: "W kursie wymiana narzędzia następuje po bloku startowym. Który blok jest zapisany w niewłaściwym miejscu?", program: "O1000 (PLYTKA)\nT1 M06\nG21 G90 G94 G17\nG40 G49 G80\nG54\nG00 G43 H1 Z50.\nS2500 M03", answer: 1, why: "W kursie najpierw ustawiamy tryby i wywołujemy G54, a potem zapisujemy T1 M06. Niektórzy producenci stosują inną kolejność. Haas w swoich przykładach umieszcza T1 M06 na początku, dlatego sprawdź instrukcję maszyny." },
        { kind: "order", q: "Ułóż bloki programu w kolejności przyjętej w kursie.",
          items: ["M30", "S2500 M03", "O1000 (PLYTKA)", "(OBROBKA)", "T1 M06", "G21 G90 G94 G17 G40 G49 G80", "M05"],
          answer: [2, 5, 4, 1, 3, 6, 0],
          why: "Kolejność to nagłówek, blok startowy, narzędzie, obroty, obróbka, zatrzymanie wrzeciona i koniec. Obroty włączasz po wymianie, bo podczas niej wrzeciono jest zatrzymane." },
        { kind: "choice", q: "Program zaczyna się od bloków `O1001`, `T1 M06`, `S3000 M03` i `G00 X0. Y0.`. Czego brakuje na początku?",
          options: ["kodu M30 i powrotu na początek", "bloku startowego i wyboru punktu zerowego", "postoju G04 po włączeniu wrzeciona", "drugiego narzędzia przygotowanego w magazynie"], answer: 1,
          why: "Bez kodów G21, G90, G94, G17, G40, G49, G80 i G54 program działa w stanie, który pozostawił poprzedni." },
        { kind: "choice", q: "Poprzedni program zakończył się w trybie G91. Nowy nie zawiera `G90`, a jego pierwszy ruch to `G00 X-20. Y10.`. Dokąd przemieści się frez?", options: ["o 20 mm w kierunku X− i 10 mm w kierunku Y+ od bieżącego położenia", "do położenia X−20 Y10 względem punktu W", "do położenia X−20 Y10 względem punktu zerowego maszyny", "do punktu referencyjnego przez punkt pośredni X−20 Y10"], answer: 0, why: "Kod G91 jest modalny i nadal obowiązuje, więc sterowanie odczytuje współrzędne jako przyrosty." },
        { kind: "token", q: "Wskaż kod, który zatrzymuje program **tylko przy włączonej funkcji Optional Stop**.", block: "M00 M01 M02 M30", answer: 1,
          why: "Kod M01 oznacza zatrzymanie warunkowe." },
      ],
    },
  ],

  pitfalls: [
    { title: "Aktywny cykl z poprzedniego programu", danger: true, x: "Program z otworami zakończył się bez `G80`. Jeżeli następny nie ma bloku startowego, przejazd w osiach X i Y zapisany bez kodu ruchu może wykonać otwór w niewłaściwym miejscu. Na sterowaniu Fanuc 0i-F cykl wyłącza także G00 albo G01, ale nie zastępuje to kodu G80 na początku programu." },
    { title: "Koniec programu bez odjazdu w osi Z", danger: true, x: "Program kończy się, gdy narzędzie jest 2 mm nad przedmiotem. Operator wymienia wtedy przedmiot tuż przy ostrzach. Następne uruchomienie zaczyna się od ruchu szybkiego na małej wysokości." },
    { title: "M00 zamiast M01", x: "Kod `M00` zatrzymuje program przy każdej sztuce. Jeżeli zatrzymanie jest potrzebne tylko przy kontroli pierwszej, zastosuj `M01`." },
    { title: "G49 po włączeniu korekcji długości", danger: true, x: "Kod `G49` zapisujesz w bloku startowym. Umieszczony po `G43` wyłączyłby korekcję długości, z której korzysta aktualne narzędzie (lekcja F4.1)." },
  ],

  controllers: {
    rows: [
      ["Wyłączenie korekcji długości", "`G49`", "`D0`, a stan bez zapisanego D zależy od ustawień maszyny"],
      ["Wyłączenie cyklu", "`G80`", "`MCALL` bez nazwy cyklu"],
      ["Koniec programu", "`M30`", "`M30` albo `M2`"],
      ["Przejazd do punktu referencyjnego", "`G91 G28 Z0.`", "`G74 Z1=0`"],
      ["Znak `%` na początku i końcu pliku", "wymagany przy transmisji", "niepotrzebny"],
    ],
    note: "Zadanie bloku startowego jest wspólne, ale kody się różnią. SINUMERIK łączy korekcję z numerem ostrza D, a cykle wywołuje podobnie jak podprogramy.",
  },

  quiz: [
    { kind: "choice", review: "F1.4", q: "Które kody wybierają milimetry i płaszczyznę XY?", options: ["`G20 G18`", "`G21 G17`", "`G21 G19`", "`G90 G17`"], answer: 1, why: "Kod G21 oznacza milimetry, a G17 płaszczyznę XY." },
    { kind: "choice", q: "Jakie jest zadanie kodu `G80` w bloku startowym?", options: ["włącza chłodziwo przed obróbką", "wyłącza cykl wiercenia z poprzedniego programu", "wybiera wymiary absolutne", "zatrzymuje wrzeciono przed wymianą"], answer: 1, why: "Aktywny cykl mógłby wykonać otwór podczas przejazdu w osiach X i Y zapisanego bez kodu ruchu." },
    { kind: "choice", q: "Czym zwykle różni się `M30` od `M02`?", options: ["M30 po zakończeniu wraca na początek programu", "M30 zatrzymuje program tylko na chwilę", "M02 działa tylko przy włączonej funkcji Optional Stop", "M02 zatrzymuje wrzeciono, a M30 nie"], answer: 0, why: "Oba kody kończą program, a M30 zwykle wraca też na jego początek. W Fanuc 0i-F zależy to od parametrów 3404#4 dla M30 i 3404#5 dla M02." },
    { kind: "token", q: "Wskaż kod, który **zawsze** zatrzymuje program.", block: "M01 M05 M00 M09", answer: 2, why: "Kod M00 zatrzymuje program bezwarunkowo. Kod M05 zatrzymuje tylko wrzeciono." },
    { kind: "order", q: "Ułóż bloki zakończenia programu, od odjazdu znad przedmiotu.", items: ["M30", "G00 Z50.", "G90", "M05", "G91 G28 Z0."], answer: [1, 3, 4, 2, 0],
      why: "Najpierw odsuwasz narzędzie i zatrzymujesz wrzeciono. Potem wykonujesz przejazd do punktu referencyjnego, przywracasz G90 i kończysz program." },
    { kind: "choice", q: "Dlaczego wrzeciono włączasz dopiero po `M06`?", options: ["bo podczas wymiany narzędzia wrzeciono jest zatrzymane", "bo kod M03 wymaga włączonej korekcji długości", "bo przed M06 działa tylko kierunek M04", "bo kod M06 zmienia jednostkę prędkości obrotowej"], answer: 0, why: "Procedura wymiany zatrzymuje wrzeciono, więc obroty włączasz dla nowego narzędzia." },
    { kind: "choice", q: "W którym miejscu programu zapisujesz `G49`?", options: ["w bloku startowym, przed G43", "bezpośrednio po G43", "po M30", "między S2500 a M03"], answer: 0, why: "Kod G49 wyłącza korekcję pozostałą po poprzednim programie. Zapisany po G43 wyłączyłby potrzebną korekcję." },
  ],

  summary: [
    "Blok startowy w kursie to G21 G90 G94 G17 oraz G40 G49 G80, a po nim G54. Na konkretnej maszynie sprawdź wymagania producenta.",
    "Kolejność sekcji to nagłówek, blok startowy, punkt zerowy, narzędzie i obroty, obróbka oraz zakończenie.",
    "Kod M00 zatrzymuje program zawsze, M01 tylko z funkcją Optional Stop, a M30 kończy program.",
    "Przed M30 odsuń narzędzie w osi Z i zatrzymaj wrzeciono. Jeżeli program używał G91, przywróć G90.",
    "Pierwszy ruch po wymianie narzędzia zapisz razem z kodem ruchu, na przykład `G00 G43 H1 Z50.`.",
  ],

  sources: [
    { id: "fanuc", where: "kody modalne i działające w jednym bloku, stan po włączeniu i resecie zależny od parametrów, wyłączenie cyklu kodem grupy 01, M30 i powrót na początek programu", loc: "rozdz. 3, s. 69; parametr 3404#4 M30: rozdz. 7.2.16, s. 201" },
    { id: "haas-workbook", where: "przykład programu z T1 M06 przed blokiem startowym", loc: "s. 42" },
    { id: "sinumerik", where: "koniec programu, D0, MCALL, G74" },
  ],
};
