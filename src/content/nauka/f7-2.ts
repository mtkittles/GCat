import type { LessonDoc } from "@/lib/lesson";

export const f7_2: LessonDoc = {
  id: "F7.2",
  seoOpis: "Podprogramy na sterowaniu SINUMERIK: plik SPF, wywołanie nazwą z powtórzeniami P, zakończenie RET albo M17 i przekazywanie parametrów przez PROC.",
  slug: "f7-2-podprogramy-sinumerik",
  title: "SINUMERIK: podprogramy i parametry",
  dialect: "sinumerik",
  minutes: 12,
  goal: "Zapiszesz podprogram SINUMERIK w osobnym pliku, wywołasz go nazwą z liczbą powtórzeń i przekażesz mu parametry.",

  theory: [
    { t: "h", x: "Podprogram w osobnym pliku", id: "pliki" },
    { t: "p", x: "SINUMERIK zapisuje program główny w pliku z rozszerzeniem MPF, a podprogram w osobnym pliku SPF. Podprogram wywołujesz jego **nazwą**, bez kodu M98. Nazwa może opisywać obróbkę, na przykład `SPIRALA`, albo mieć postać `L2000`." },
    { t: "table", head: ["Zapis", "Znaczenie"], rows: [
      ["`SPIRALA`", "jedno wykonanie podprogramu z pliku SPIRALA.SPF"],
      ["`SPIRALA P4`", "cztery wykonania"],
      ["`RET` albo `M17`", "koniec podprogramu i powrót do programu głównego"],
      ["`MCALL CYCLE81(…)`", "wywołanie modalne, powtarzane po każdym ruchu w płaszczyźnie XY (lekcja F5.1)"],
    ] },
    { t: "p", x: "Sterowanie szuka podprogramu najpierw w katalogu programu, który go wywołuje. Potem sprawdza globalny katalog podprogramów i katalogi cykli." },

    { t: "h", x: "Parametry podprogramu", id: "parametry" },
    { t: "p", x: "Podprogram SINUMERIK może przyjmować parametry, czyli wartości podane w wywołaniu. Ich nazwy i typy zapisujesz w pierwszym bloku po słowie `PROC`. Przykład zawiera podprogram obróbki otworu, który otrzymuje współrzędne X i Y." },
    { t: "code", x: "; OTWOR_M6.SPF\nPROC OTWOR_M6(REAL XP, REAL YP)\nG0 X=XP Y=YP\n; … nawiercenie, wiercenie i gwintowanie\nRET\n\n; w programie glownym\nOTWOR_M6(10, 10)\nOTWOR_M6(70, 10)", caption: "Jeden podprogram obrabia otwory w różnych miejscach. Współrzędne podajesz w nawiasie." },
    { t: "p", x: "Na sterowaniu Fanuc podobnie działa [[makro]] wywoływane kodem `G65`. W bloku `G65 P9001 X10. Y10.` wartość X trafia do zmiennej #24, a wartość Y do zmiennej #25. Makra mają własny zapis zmiennych i warunków, którego ten kurs nie obejmuje." },

    { t: "h", x: "Przenoszenie programu ze sterowania Fanuc", id: "przenoszenie" },
    { t: "ul", items: [
      "Zamień `M98 P2000 L4` na nazwę podprogramu z adresem `P4`.",
      "Przenieś treść programu O2000 do pliku SPF, a `M99` zamień na `RET` albo `M17`.",
      "Komentarze w nawiasach zapisz po średniku (lekcja F1.1).",
      "Sprawdź, czy maszyna ma włączony tryb ISO. W tym trybie sterowanie może wykonać zapis z M98 bez zmian.",
    ] },
    { t: "note", kind: "tip", x: "To ostatnia lekcja z nowym materiałem. Program płytki poniżej jest kompletny i możesz uruchomić go w symulatorze. W lekcji F8.1 napiszesz samodzielnie program nowego przedmiotu." },
  ],

  worked: {
    title: "Zwoje z płytki na sterowaniu SINUMERIK",
    intro: "Podprogram z jednym zwojem z lekcji F7.1 ma działać na sterowaniu SINUMERIK w języku natywnym. Rysunek pokazuje program główny, plik podprogramu oraz kolejność wywołania i powrotu.",
    data: [
      ["Program główny", "plik PLYTKA.MPF"],
      ["Podprogram", "plik SPIRALA.SPF w tym samym katalogu"],
      ["Położenie freza przed wywołaniem", "X64 Y25 Z0, środek kieszeni X60 Y25"],
    ],
    fig: "f72-flow",
    steps: [
      { x: "Zapisz zwój w pliku SPIRALA.SPF. Numer O nie jest potrzebny, a liczby całkowite mogą nie mieć kropki.", code: "G91 G3 I-4 Z-1" },
      { x: "Przywróć wymiary absolutne, tak jak na sterowaniu Fanuc.", code: "G90" },
      { x: "Zakończ podprogram.", code: "RET" },
      { x: "W programie głównym podaj nazwę podprogramu i liczbę wykonań.", code: "SPIRALA P4" },
    ],
    result: "Tor freza jest taki sam jak w lekcji F7.1. Zmienia się zapis wywołania, zakończenie podprogramu i miejsce jego przechowywania.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Symulator GCat wykonuje programy w zapisie Fanuc. Zapis SINUMERIK ćwiczysz tu na pytaniach.",
      questions: [
        { kind: "token", q: "Wskaż blok, który **wywołuje podprogram** trzy razy.", block: "G0 X10 Y10 | KIESZEN P3 | RET", answer: 1, why: "Blok zawiera nazwę podprogramu i liczbę wykonań w adresie P." },
        { kind: "order", q: "Ułóż plik podprogramu z parametrami.", items: ["RET", "PROC OTWOR(REAL XP, REAL YP)", "G0 X=XP Y=YP"], answer: [1, 2, 0], why: "Deklaracja parametrów stoi w pierwszym bloku, a podprogram kończy RET." },
        { kind: "choice", q: "Czym zakończysz podprogram w języku natywnym SINUMERIK?", options: ["RET albo M17", "M99 albo M98", "G80 albo G90", "MCALL albo PROC"], answer: 0, why: "Kod M99 należy do zapisu ISO i działa tylko w trybie ISO." },
        { kind: "choice", q: "W programie z przykładu wywołanie zapisano jako `SPIRALA`, bez `P4`. Jeden zwój schodzi o 1 mm. Jaką głębokość osiągnie frez?", options: ["1 mm", "4 mm", "2 mm", "0 mm"], answer: 0, why: "Bez adresu P podprogram wykonuje się jeden raz." },
        { kind: "gap", q: "Zapisz sześć wykonań podprogramu ROWEK.", template: "ROWEK P{0}", answers: [["6"]], why: "Adres P podaje liczbę wykonań." },
      ],
    },
  ],

  pitfalls: [
    { title: "M99 w pliku SPF", x: "Podprogram przeniesiony ze sterowania Fanuc kończy się nadal kodem M99. W języku natywnym SINUMERIK podprogram kończą `RET` albo `M17`." },
    { title: "Podprogram w niewłaściwym katalogu", x: "Sterowanie nie znajduje pliku i zgłasza alarm. Zapisz podprogram w katalogu programu głównego albo w globalnym katalogu podprogramów." },
    { title: "Nazwa taka sama jak nazwa cyklu", x: "W programie głównym nie widać, czy wywołujesz swój plik, czy cykl sterowania. Dodaj do nazwy oznaczenie przedmiotu, na przykład `PLYTKA_SPIRALA`." },
  ],

  controllers: {
    rows: [
      ["Miejsce podprogramu", "osobny program O… w pamięci", "plik SPF w katalogu programu albo podprogramów"],
      ["Wywołanie", "`M98 P2000`", "`SPIRALA` albo `L2000`"],
      ["Powtórzenia", "`P42000` albo `L4`", "`P4`"],
      ["Koniec", "`M99`", "`RET` albo `M17`"],
      ["Parametry", "makro `G65` ze zmiennymi #", "`PROC NAZWA(REAL A, …)`"],
    ],
    note: "Oba sterowania wykonują podprogram w ten sam sposób: wywołanie, powtórzenia i powrót do następnego bloku. Różni się zapis.",
  },

  quiz: [
    { kind: "choice", review: "F7.1", q: "Co oznacza blok `M98 P42000` na sterowaniu Fanuc, które zapisuje powtórzenia w adresie P?", options: ["cztery wykonania podprogramu O2000", "jedno wykonanie podprogramu O42000", "dwa tysiące wykonań podprogramu O4", "dwa wykonania podprogramu O4000"], answer: 0, why: "Ostatnie cztery cyfry to numer, a cyfra przed nimi to liczba powtórzeń." },
    { kind: "choice", q: "Jak wywołasz podprogram w języku natywnym SINUMERIK?", options: ["podając jego nazwę", "kodem M98 z numerem", "kodem G65 z numerem", "kodem M17 z nazwą"], answer: 0, why: "Nazwa pliku SPF zapisana w bloku jest wywołaniem." },
    { kind: "choice", q: "Które rozszerzenie ma plik podprogramu na sterowaniu SINUMERIK?", options: ["SPF", "MPF", "NC", "TXT"], answer: 0, why: "MPF to program główny, a SPF to podprogram." },
    { kind: "choice", q: "Co oznacza blok `PROC OTWOR(REAL XP, REAL YP)`?", options: ["podprogram przyjmuje dwa parametry", "cykl wierci dwa otwory jeden po drugim", "podprogram wykona się dwa razy", "sterowanie ustawi nowy punkt zerowy"], answer: 0, why: "W nawiasie są zapisane typy i nazwy parametrów." },
    { kind: "choice", q: "Co na sterowaniu Fanuc pozwala przekazać wartości do podprogramu?", options: ["makro wywołane kodem G65", "adres L w bloku M98", "przesunięcie kodem G52", "wymiary przyrostowe G91"], answer: 0, why: "Makro zapisuje wartości adresów w zmiennych." },
    { kind: "token", q: "Wskaż zapis, który **kończy podprogram** w języku natywnym SINUMERIK.", block: "M99 | MCALL | M17", answer: 2, why: "Podprogram kończy M17 albo RET." },
  ],

  summary: [
    "Podprogram SINUMERIK jest zapisany w osobnym pliku SPF i wywołujesz go nazwą.",
    "Liczbę wykonań podajesz w adresie P, na przykład `SPIRALA P4`.",
    "Podprogram kończy `RET` albo `M17`.",
    "Blok `PROC` podaje parametry podprogramu. Na sterowaniu Fanuc podobną funkcję ma makro G65.",
  ],

  sources: [
    { id: "sinumerik-pga", where: "nazwy podprogramów, kolejność przeszukiwania katalogów, P, M17, RET, PROC", loc: "rozdz. 1.24, s. 155–177" },
    { id: "sinumerik", where: "programy główne i podprogramy" },
    { id: "fanuc", where: "makro użytkownika G65", loc: "rozdz. 4, s. 87; rozdz. 5.6.1, s. 114; argumenty: rozdz. 5.3, s. 110–111" },
  ],
};
