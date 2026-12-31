import type { LessonDoc } from "@/lib/lesson";

const solution = "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X0. Y0.\nG00 Z5.\nG01 Z-3. F150\nG91\nG01 X20. F400\nY30.\nX30.\nY-30.\nG90\nG00 Z50.\nM09\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f1_3: LessonDoc = {
  id: "F1.3",
  seoOpis: "Czym różnią się wymiary absolutne G90 od przyrostowych G91, jak przeliczać współrzędne w obie strony i dlaczego po G91 trzeba wrócić do G90.",
  slug: "f1-3-g90-g91",
  title: "G90, G91: wymiary absolutne i przyrostowe",
  minutes: 14,
  goal: "Zapiszesz ten sam kontur w wymiarach absolutnych i przyrostowych. Przeliczysz współrzędne z jednego zapisu na drugi.",

  theory: [
    { t: "h", x: "Dwa sposoby podawania położenia docelowego", id: "dwa-sposoby" },
    { t: "p", x: "Przy **wymiarach absolutnych**, czyli po wywołaniu [[G90]], każda współrzędna określa położenie docelowe względem punktu zerowego przedmiotu W." },
    { t: "p", x: "Przy **wymiarach przyrostowych**, czyli po wywołaniu [[G91]], współrzędne X, Y i Z określają przemieszczenie względem bieżącego położenia narzędzia. Posuw F, prędkość S i numery rejestrów zapisujesz tak samo jak przy G90. Znak minus oznacza ruch w kierunku ujemnym osi." },
    { t: "p", x: "Można to porównać do podawania drogi. „Polna 80” prowadzi w to samo miejsce niezależnie od punktu wyjścia, jak G90. „Idź 80 m prosto” prowadzi w miejsce zależne od punktu wyjścia, jak G91." },
    { t: "diagram", id: "f13-absinc" },
    { t: "table", head: ["Odcinek", "G90, położenie docelowe", "G91, przyrost"], rows: [
      ["od W do prawego przedniego narożnika", "`X80. Y0.`", "`X80.`"],
      ["do prawego tylnego narożnika", "`X80. Y50.`", "`Y50.`"],
      ["do lewego tylnego narożnika", "`X0. Y50.`", "`X-80.`"],
      ["powrót do W", "`X0. Y0.`", "`Y-50.`"],
    ], caption: "W trybie G91 oś, która się nie przemieszcza, ma przyrost 0 i można ją pominąć." },

    { t: "h", x: "Przeliczanie", id: "przeliczanie" },
    { t: "code", x: "przyrost = docelowe − bieżące\ndocelowe = bieżące + przyrost", caption: "Położenie docelowe i bieżące podajesz względem punktu W." },
    { t: "p", x: "Frez znajduje się w położeniu X80 Y50 i ma dojechać do X20 Y50. Przyrost w osi X wynosi 20 − 80 = −60, więc zapisujesz `G91 X-60.`." },
    { t: "demo", mode: "mill", title: "Obrys płytki w trybie G91",
      src: "G21 G90 G94 G17 G54\nG00 Z50.\nG00 X0. Y0.\nG00 Z5.\nG01 Z-1. F150\nG91\nG01 X80. F400\nY50.\nX-80.\nY-50.\nG90\nG00 Z5.\nM30",
      caption: "Po wywołaniu `G91` każdy ruch zaczyna się w miejscu, w którym zakończył się poprzedni. Kod `G90` przywraca wymiary absolutne przed odjazdem." },

    { t: "h", x: "Zastosowanie G91", id: "kiedy" },
    { t: "ul", items: [
      "Powtarzalne fragmenty toru, na przykład ten sam rowek w kilku miejscach. Zapisuje się je zwykle w podprogramach, które omawia moduł F7.",
      "Odjazd do punktu referencyjnego. Blok `G91 G28 Z0.` przemieszcza oś Z do punktu referencyjnego bez ruchu w osiach X i Y.",
      "Krótkie przemieszczenia względem bieżącego położenia, wprowadzane ręcznie przy maszynie.",
    ] },
    { t: "note", kind: "tip", x: "Wymiary z rysunku programuj zwykle w trybie G90. Błędna współrzędna działa wtedy tylko do chwili podania nowej wartości dla tej osi. W trybie G91 błąd w jednym bloku przesuwa wszystkie następne punkty." },

    { t: "h", x: "Oba kody są modalne", id: "modalny" },
    { t: "p", x: "Kody G90 i G91 należą do jednej grupy, więc obowiązuje kod wywołany ostatnio (lekcja F1.2). Po fragmencie w trybie G91 wywołaj `G90`, zanim kolejne bloki zaczną podawać współrzędne względem punktu W." },
  ],

  worked: {
    title: "Zamień zapis konturu z G90 na G91",
    intro: "W trybie G90 kontur z rysunku ma kolejne położenia docelowe: `X20. Y0.`, `X20. Y30.`, `X50. Y30.` i `X50. Y0.`. Zapisz go w trybie G91, podając dla każdego odcinka przyrost od bieżącego położenia. Numery kroków odpowiadają odcinkom na rysunku.",
    data: [
      ["Położenie początkowe", "nad punktem W, X0 Y0, na głębokości Z−3"],
      ["Obliczenie", "przyrost = położenie docelowe − położenie bieżące"],
      ["Sprawdzenie", "położenie bieżące + przyrost = położenie docelowe"],
    ],
    fig: "f13-run",
    steps: [
      { x: "Odcinek 1, do X20 Y0: przyrost w osi X wynosi 20 − 0 = 20. Współrzędna Y się nie zmienia.", code: "X20.", line: 13 },
      { x: "Odcinek 2, do X20 Y30: przyrost w osi Y wynosi 30 − 0 = 30. Współrzędna X się nie zmienia.", code: "Y30.", line: 14 },
      { x: "Odcinek 3, do X50 Y30: przyrost w osi X wynosi 50 − 20 = 30. Sprawdzenie: 20 + 30 = 50.", code: "X30.", line: 15 },
      { x: "Odcinek 4, do X50 Y0: przyrost w osi Y wynosi 0 − 30 = −30. Znak minus oznacza ruch w kierunku Y−.", code: "Y-30.", line: 16 },
    ],
    result: "W trybie G91 kolejne bloki to `X20.`, `Y30.`, `X30.` i `Y-30.`. Suma przyrostów w osi X wynosi 20 + 30 = 50, a w osi Y 30 − 30 = 0. Zgadza się to z ostatnim położeniem X50 Y0.",
    story: { program: story, from: 11, tool: 10 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Zapisz kontur z przykładu w wymiarach przyrostowych. Program sprawdza tor roboczy i to, czy ruchy konturu wykonano w trybie G91.",
      brief: ["Położenia docelowe względem punktu W: X20 Y0, X20 Y30, X50 Y30, X50 Y0. Położenie początkowe: X0 Y0.", "Zapisz je w trybie G91 jako przyrosty od poprzedniego punktu."],
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X0. Y0.\nG00 Z5.\nG01 Z-3. F150\n(TU TOR W G91)\nG90\nG00 Z50.\nM09\nM05\nM30",
      checks: [{"t":"cut","reference":"G90\nG00 X0. Y0.\nG00 Z5.\nG01 Z-3. F150\nG01 X20. F400\nY30.\nX50.\nY0.\nG00 Z50.","tolerance":0.05},{"t":"state","on":"xy","abs":false,"label":"Ruchy konturu wykonane przy aktywnym G91"},{"t":"end","x":50,"y":0,"z":50,"label":"Koniec w położeniu X50 Y0 Z50"}],
      hints: ["Po wywołaniu `G91` wartości X i Y są przyrostami od bieżącego położenia. Zapis X20. oznacza przemieszczenie o 20 mm w kierunku X+.", "Kolejne bloki to `G01 X20. F400`, `Y30.`, `X30.` i `Y-30.`. Blok `G90` pod komentarzem przywraca wymiary absolutne przed odjazdem."],
      solution,
    },
    {
      kind: "drill",
      intro: "Przeliczaj współrzędne w obie strony. Minus wpisuj zwykłym znakiem „-”.",
      questions: [
        { kind: "choice", q: "Gdzie znajdzie się frez po wykonaniu tych bloków?", code: "G90 G00 X10. Y5.\nG91 G01 X20. F300\nY15.\nX-5.", options: ["X25 Y20", "X30 Y20", "X−5 Y15", "X15 Y20"], answer: 0, why: "Oś X: 10 + 20 = 30, a potem 30 − 5 = 25. Oś Y: 5 + 15 = 20." },
        { kind: "gap", q: "Frez znajduje się w położeniu X10 Y10 i ma dojechać do X60 Y10. Zapisz ruch w trybie G91.", template: "G91 X{0}", answers: [["50"]], why: "Przyrost w osi X wynosi 60 − 10 = 50. Współrzędna Y się nie zmienia, więc możesz ją pominąć." },
        { kind: "gap", q: "Frez znajduje się w położeniu X60 Y40 i ma dojechać do X20 Y15. Zapisz ruch w trybie G91.", template: "G91 X{0} Y{1}", answers: [["-40"], ["-25"]], why: "Przyrosty wynoszą 20 − 60 = −40 oraz 15 − 40 = −25." },
        { kind: "gap", q: "Frez znajduje się w położeniu X30 Y20 i wykonuje blok `G91 X-15. Y25.`. Jakie współrzędne absolutne osiągnie?", template: "X{0} Y{1}", answers: [["15"], ["45"]], why: "Do bieżącego położenia dodajesz przyrosty: 30 − 15 = 15 oraz 20 + 25 = 45." },
        { kind: "choice", q: "Przyrosty z przykładu przepisano bez kodu `G91`, więc sterowanie pracuje w trybie G90. Kolejne bloki to `X20.`, `Y30.`, `X30.` i `Y-30.`, a początek jest w X0 Y0. Gdzie zakończy ruch frez?", options: ["w położeniu X30 Y−30", "w położeniu X50 Y0", "w położeniu X0 Y0", "w położeniu X50 Y30"], answer: 0, why: "W trybie G90 każda współrzędna jest położeniem docelowym: X20 Y0, X20 Y30, X30 Y30 i X30 Y−30. Pierwsze dwa punkty są zgodne z konturem, więc błąd widać dopiero na trzecim odcinku." },
        { kind: "choice", q: "Frez znajduje się w położeniu X0. Po kodzie `G91` program trzy razy wykonuje blok `X10.`. Jaką współrzędną X osiągnie frez?", options: ["X10", "X30", "X0", "X20"], answer: 1, why: "Każdy blok przemieszcza frez o 10 mm od bieżącego położenia, razem o 30 mm." },
      ],
    },
  ],

  pitfalls: [
    { title: "Brak G90 po fragmencie w G91", danger: true, x: "Po bloku `G91 G28 Z0.` program wykonuje `X20.`, a programista zakłada położenie względem punktu W. Sterowanie przemieści jednak narzędzie o 20 mm od bieżącego położenia. Dlatego w programie płytki zaraz po G28 jest `G90`." },
    { title: "Błąd przenoszony na następne punkty", x: "W trybie G91 każdy ruch zaczyna się w miejscu, w którym zakończył się poprzedni. Pomyłka w jednym bloku przesuwa więc całą dalszą część toru." },
    { title: "Głębokość podana w G91", danger: true, x: "Blok `G91 Z-5.` oznacza zejście o 5 mm od bieżącego położenia, a nie na 5 mm poniżej Z0. Frez, który znajdował się na Z5, zakończy ruch na Z0." },
    { title: "Sumowanie zaokrągleń", x: "Przyrosty zaokrąglane do 0,001 mm w wielu blokach mogą dać sumę inną niż wymiar z rysunku. Wymiary tolerowane wygodniej programować w trybie G90, od bazy, bo łatwiej je porównać z rysunkiem. Sam tryb nie zmienia dokładności obrabiarki." },
  ],

  controllers: {
    rows: [
      ["Tryb wymiarowania", "`G90` albo `G91`", "`G90` albo `G91`"],
      ["Tryb dla jednej osi", "niedostępny na frezarce", "`X=IC(10)` przyrostowo, `X=AC(10)` absolutnie"],
      ["Stan po włączeniu", "zależy od parametru, zwykle G90", "zależy od danych maszynowych, zwykle G90"],
    ],
    note: "SINUMERIK pozwala łączyć oba sposoby w jednym bloku dzięki `AC` i `IC`. Na frezarce ze sterowaniem Fanuc tryb obowiązuje dla wszystkich osi w bloku.",
  },

  quiz: [
    { kind: "choice", review: "F1.2", q: "W linii 10 program wywołuje `G91`. Dalej nie ma już kodów G90 ani G91. Jaki tryb wymiarowania obowiązuje w linii 20?",
      options: ["absolutny G90", "przyrostowy G91", "absolutny dla X, przyrostowy dla Y", "żaden, sterowanie zgłosi alarm"], answer: 1, why: "Kod G91 jest modalny i obowiązuje do wywołania G90." },
    { kind: "choice", q: "Co oznacza blok `G91 X20.` przy aktywnym kodzie ruchu?",
      options: ["przejazd do X20 względem punktu W", "przemieszczenie o 20 mm w kierunku X+", "ustawienie nowego punktu zerowego w X20", "przemieszczenie o 20 mm w kierunku X−"], answer: 1,
      why: "W trybie G91 wartość jest przyrostem od bieżącego położenia." },
    { kind: "gap", q: "Frez znajduje się w położeniu X80 Y50 i ma dojechać do X20 Y50. Podaj przyrost dla trybu G91.", template: "X{0}", answers: [["-60"]], why: "Od położenia docelowego odejmujesz bieżące: 20 − 80 = −60." },
    { kind: "gap", q: "Frez znajduje się w położeniu X0 Y0. W trybie G91 wykonuje kolejno `X30.`, `Y20.` i `X-10.`. Jakie współrzędne absolutne osiągnie?", template: "X{0} Y{1}", answers: [["20"], ["20"]], why: "Oś X: 30 − 10 = 20. Oś Y ma tylko jeden przyrost, 20 mm." },
    { kind: "choice", q: "Czoło freza znajduje się na Z5. Program wykonuje blok `G91 G01 Z-5. F100`. Na jakiej współrzędnej Z zakończy się ruch?",
      options: ["Z−5", "Z0", "Z−10", "Z5"], answer: 1, why: "Przyrost liczy się od bieżącego położenia: 5 − 5 = 0." },
    { kind: "choice", q: "Do którego zadania tryb G91 pasuje najlepiej?",
      options: ["do wymiarów tolerowanych podanych od bazy", "do powtarzania tego samego toru w kilku miejscach", "do ustawienia punktu zerowego przedmiotu", "do obróbki z większą dokładnością"], answer: 1,
      why: "Ten sam zapis przyrostowy działa w każdym miejscu, z którego zostanie wywołany." },
    { kind: "choice", q: "Dlaczego w programie płytki po bloku `G91 G28 Z0.` zapisano `G90`?",
      options: ["bo G28 działa tylko w trybie G90", "bo dalej współrzędne liczy się od punktu W", "bo G90 zatrzymuje wrzeciono", "bo G90 wyłącza korekcję długości"], answer: 1,
      why: "Kod G91 jest modalny. Bez G90 kolejne wartości byłyby przyrostami." },
  ],

  summary: [
    "W trybie G90 współrzędna określa położenie docelowe względem punktu W, a w trybie G91 przemieszczenie od bieżącego położenia.",
    "Przyrost to różnica położenia docelowego i bieżącego.",
    "Tryb G91 stosujesz do powtarzalnych fragmentów i odjazdów, a G90 do wymiarów z rysunku.",
    "Oba kody są modalne, dlatego po fragmencie w G91 wywołaj G90.",
  ],

  sources: [
    { id: "fanuc", where: "programowanie absolutne i przyrostowe, G90 i G91", loc: "rozdz. 3.1, tab. 3.1, s. 73; rozdz. 4, s. 91" },
    { id: "sinumerik", where: "G90 i G91, wymiary AC i IC dla pojedynczej osi" },
  ],
};
