import type { LessonDoc } from "@/lib/lesson";

const head = `O2008 (GWINT M20X1.5)
G18 G21 G40 G80 G99
G54
T0404 (NOZ DO GWINTOW 60ST)
G97 S1200 M03
M08
G00 X22. Z5.`;

const cyc = `G76 P010060 Q50 R0.05
G76 X18.16 Z-17. P920 Q300 F1.5`;

const tail = `G00 X44.
M09
M05
G28 U0.
G28 W0.
M30`;

const starter = `${head}
(DOPISZ CYKL G76: 1 PRZEJSCIE WYKANCZAJACE, KAT 60, MIN. WEJSCIE 0.05, NADDATEK 0.05)
(RDZEN FI18.16, KONIEC Z-17, WYSOKOSC ZWOJU 0.92, PIERWSZE WEJSCIE 0.3, SKOK 1.5)

${tail}`;

export const t7_1: LessonDoc = {
  id: "T7.1",
  seoOpis: "Cykl G76 na tokarce Fanuc: średnica rdzenia i wysokość zwoju, adresy P, Q, R i F, stałe obroty G97, rozbieg i rowek wybiegowy.",
  slug: "t7-1-g76-gwintowanie",
  title: "G76: cykl toczenia gwintu",
  minutes: 18,
  goal: "Obliczysz średnicę rdzenia i wysokość zwoju gwintu metrycznego. Zaprogramujesz gwint zewnętrzny cyklem G76.",

  theory: [
    { t: "h", x: "Toczenie gwintu nożem", id: "gwint" },
    { t: "p", x: "Nóż do gwintów ma zarys zwoju, dla gwintu metrycznego 60°. Posuw jest zsynchronizowany z obrotem wrzeciona. Na jeden obrót nóż przesuwa się o [[skok gwintu]]. Gwinty w kursie są jednokrotne, więc skok jest równy podziałce P." },
    { t: "p", x: "Bruzdę wykonuje się zwykle w kilku przejściach, bo pełna głębokość przeciążyłaby ostrze. Każde przejście zaczyna się przy tym samym położeniu kątowym wrzeciona. Dzięki temu nóż trafia w tę samą bruzdę." },
    { t: "diagram", id: "t71-profile" },
    { t: "wzor", f: "h_3 = 0,6134 \\cdot P \\\\ d_3 = d - 2 \\cdot h_3", legend: "h_3 — wysokość zwoju gwintu zewnętrznego [mm]; P — podziałka [mm]; d — średnica nominalna [mm]; d_3 — średnica rdzenia [mm]", caption: "Wysokość zwoju; Średnica rdzenia" },
    { t: "wzor", f: "h_3 = 0,6134 \\cdot 1,5 \\approx 0,92\\ \\text{mm} \\\\ d_3 = 20 - 2 \\cdot 0,92 = 18,16\\ \\text{mm}", caption: "Wysokość zwoju M20 × 1,5; Średnica rdzenia M20 × 1,5", kind: "obliczenie" },
    { t: "note", kind: "info", x: "Są to wymiary podstawowe. Dla klasy tolerancji 6g średnice gwintu są trochę mniejsze, także średnica czopa przed toczeniem gwintu. Przedziały podaje norma. Gotowy gwint sprawdza się pierścieniem albo mikrometrem do gwintów." },

    { t: "h", x: "Cykl G76 w dwóch blokach", id: "g76" },
    { t: "code", x: "G76 P010060 Q50 R0.05\nG76 X18.16 Z-17. P920 Q300 F1.5" },
    { t: "table", head: ["Adres", "Blok", "Znaczenie"], rows: [
      ["**P**`01 00 60`", "pierwszy", "liczba przejść wykańczających, wyjście skośne w dziesiątych skoku, kąt zarysu"],
      ["**Q**", "pierwszy", "najmniejsze wejście, bez kropki"],
      ["**R**", "pierwszy", "naddatek na przejście wykańczające, w milimetrach"],
      ["**X**", "drugi", "średnica rdzenia"],
      ["**Z**", "drugi", "koniec gwintu"],
      ["**P**", "drugi", "wysokość zwoju na stronę, bez kropki"],
      ["**Q**", "drugi", "pierwsze wejście na stronę, bez kropki"],
      ["**F**", "drugi", "skok gwintu"],
    ], caption: "Przy systemie 0,001 mm wartość 920 to 0,92 mm. Zapis dwublokowy dotyczy sterowania Fanuc." },
    { t: "p", x: "Głębokość po n-tym przejściu cykl oblicza ze wzoru \\(Q \\cdot \\sqrt{n}\\). Kolejne wejścia są więc coraz płytsze, a przekrój wióra pozostaje podobny. Porównaj to z wejściami o stałej głębokości." },
    { t: "diagram", id: "t71-przejscia" },
    { t: "p", x: "Cykl dosuwa nóż wzdłuż boku zarysu, a nie prostopadle do osi. Nóż skrawa wtedy głównie jedną krawędzią, a wiór łatwiej opuszcza bruzdę." },

    { t: "h", x: "Rozbieg, wybieg i obroty", id: "start" },
    { t: "ul", items: [
      "**Rozbieg:** oś Z musi osiągnąć prędkość \\(1200 \\cdot 1,5 = 1800\\) mm/min, zanim nóż dotknie materiału. W kursie rozbieg ma 5 mm. To założenie, bo potrzebna długość zależy od skoku, obrotów i dynamiki osi.",
      "**Wybieg:** gwint kończy się na Z−17, w rowku wybiegowym z lekcji T6.1. Rowek zaczyna się na Z−16, więc nóż wychodzi z materiału przed wycofaniem w osi X.",
      "**Obroty:** instrukcja Fanuc wymaga tej samej prędkości obrotowej od pierwszego do ostatniego przejścia. Przy G96 zmieniałaby się ona ze średnicą i skok byłby niewłaściwy. Dlatego stosujesz G97.",
    ] },
    { t: "note", kind: "warn", x: "Zatrzymanie posuwu podczas gwintu działa inaczej niż przy zwykłym ruchu. Na sterowaniu Fanuc 0i-F nóż w cyklu G76 szybko wycofuje się i wraca do punktu początkowego. Inne sterowanie może dokończyć przejście. Sprawdź to w instrukcji swojej obrabiarki." },
    { t: "note", kind: "info", x: "Potencjometr korekty posuwu zwykle nie działa podczas przejścia gwintu, bo posuw wynika ze skoku i obrotów. Nie zmieniaj też obrotów między przejściami." },
  ],

  worked: {
    title: "Wykonaj gwint M20 × 1,5 na wałku",
    intro: "Czop ⌀20 ma dostać gwint aż do rowka wybiegowego. Oblicz wymiary i wypełnij oba bloki cyklu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Czop", "⌀20 od Z0 do Z−16, dalej rowek ⌀17 do Z−20 i stopień ⌀30"],
      ["Nóż", "T0404, zarys 60°"],
      ["Wrzeciono", "G97 S1200, czyli ok. 75 m/min na ⌀20"],
      ["Punkt początkowy", "X22 Z5"],
    ],
    fig: "t71-job",
    steps: [
      { x: "Oblicz wysokość zwoju i średnicę rdzenia. Wysokość 0,92 mm zapisz jako P920.", code: "P920 · X18.16" },
      { x: "Zakończ gwint w rowku wybiegowym, 1 mm za czopem i 3 mm przed stopniem.", code: "Z-17." },
      { x: "Podaj pierwsze wejście 0,3 mm, najmniejsze 0,05 mm i naddatek 0,05 mm.", code: "Q300 · Q50 · R0.05" },
      { x: "Wybierz jedno przejście wykańczające, bez wyjścia skośnego, i kąt 60°.", code: "P010060" },
    ],
    result: "W symulatorze GCat cykl wykonuje 10 przejść, od ⌀19,4 do ⌀18,16. Początek przejść przesuwa się wraz z głębokością, bo nóż wchodzi wzdłuż boku zarysu. Liczbę przejść na obrabiarce sprawdź w symulacji sterowania.",
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz oba bloki G76. Sprawdzany jest tor wszystkich przejść i praca przy stałych obrotach.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\n${cyc}\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["G76"] },
        { t: "state", inLine: "G76", css: false, label: "Gwint G76 przy stałych obrotach (G97)" },
      ],
      hints: ["Pierwszy blok to `G76 P010060 Q50 R0.05`.", "Drugi blok to `G76 X18.16 Z-17. P920 Q300 F1.5`."],
      solution: starter.replace("(DOPISZ CYKL G76: 1 PRZEJSCIE WYKANCZAJACE, KAT 60, MIN. WEJSCIE 0.05, NADDATEK 0.05)\n(RDZEN FI18.16, KONIEC Z-17, WYSOKOSC ZWOJU 0.92, PIERWSZE WEJSCIE 0.3, SKOK 1.5)\n", `${cyc}\n`),
    },
    {
      kind: "drill",
      intro: "Oblicz wymiary gwintu zewnętrznego i sprawdź adresy cyklu. System wejściowy ma 0,001 mm.",
      questions: [
        { kind: "choice", q: "Czop ⌀20 kończy się rowkiem, a stopień ⌀30 zaczyna się na Z−20. Koniec gwintu wpisano jako `Z-21.`. Co stanie się w pierwszym przejściu?", options: ["nóż uderzy w czoło stopnia ⌀30", "gwint będzie dłuższy o 4 mm", "cykl skróci przejście do rowka", "nóż zatrzyma się na końcu czopa"], answer: 0, why: "Pierwsze przejście ma średnicę 19,4 mm, mniejszą od stopnia. Nóż przesuwa się do Z−21 z posuwem gwintu, więc zderza się ze stopniem." },
        { kind: "gap", q: "Oblicz wysokość zwoju h3 gwintu M12 × 1,75 z dokładnością do 0,01 mm.", template: "{0} mm", answers: [["1.07", "1,07"]], why: "\\(0,6134 \\cdot 1,75 \\approx 1,07\\) mm." },
        { kind: "gap", q: "Oblicz podstawową średnicę rdzenia gwintu M12 × 1,75 z dokładnością do 0,01 mm.", template: "X{0}", answers: [["9.86", "9,86", "9.85", "9,85"]], why: "\\(d_3 = 12 - 2 \\cdot 1,073 \\approx 9,85\\) mm. Po zaokrągleniu wysokości do 1,07 mm otrzymasz 9,86 mm." },
        { kind: "gap", q: "Wysokość zwoju wynosi 1,07 mm. Podaj wartość adresu P w drugim bloku G76.", template: "P{0}", answers: [["1070"]], why: "1,07 mm to 1070 przyrostów po 0,001 mm. Kropki nie zapisujesz." },
        { kind: "choice", q: "Dlaczego gwint toczy się przy G97?", options: ["obroty mają być takie same we wszystkich przejściach", "kod G96 nie działa na sterowaniu Fanuc z cyklem G76", "obroty mają rosnąć wraz z głębokością gwintu", "posuw przy G97 podaje się w milimetrach na minutę"], answer: 0, why: "Przy zmiennych obrotach skok gwintu byłby niewłaściwy." },
      ],
    },
  ],

  pitfalls: [
    { title: "Za krótki rozbieg", x: "Cykl zaczyna się na Z1 przy skoku 1,5 mm. Oś Z może nie osiągnąć pełnej prędkości przed materiałem, a wtedy pierwsze zwoje mają niedokładny skok. Sprawdź je sprawdzianem i w razie potrzeby wydłuż rozbieg." },
    { title: "Koniec gwintu na stopniu", danger: true, x: "Zapisano `Z-20.` zamiast `Z-17.`. Nóż dochodzi do stopnia z posuwem 1800 mm/min i uderza w jego czoło. Gwint kończ w rowku wybiegowym, z odstępem od stopnia." },
    { title: "Wysokość zwoju z kropką", x: "Zapisano `P0.92` zamiast `P920`. Zależnie od parametru pojawi się alarm albo gwint o głębokości mniejszej niż 0,001 mm." },
    { title: "Zmiana obrotów w trakcie gwintu", danger: true, x: "Operator zmienia potencjometrem obroty między przejściami. Opóźnienie osi Z jest wtedy inne, więc kolejne przejście przesuwa się względem bruzdy. Gwint może nie przejść kontroli." },
  ],

  controllers: {
    rows: [
      ["Cykl toczenia gwintu", "`G76`, dwa bloki", "`CYCLE97` albo `CYCLE99`"],
      ["Jedno przejście w cyklu", "`G92` w systemie A", "blok `G33`"],
      ["Wysokość zwoju i wejścia", "P i Q bez kropki", "parametry cyklu w milimetrach"],
    ],
    note: "Kod G92 na tokarce Fanuc w systemie A jest prostym cyklem gwintu. Na frezarce ustawia układ współrzędnych.",
  },

  quiz: [
    { kind: "choice", review: "T6.2", q: "Którego kodu użyjesz do obrotów przy wierceniu w osi przedmiotu?", options: ["`G97`", "`G96`", "`G50`", "`G98`"], answer: 0, why: "Obroty mają być stałe i obliczone dla średnicy wiertła." },
    { kind: "choice", q: "Toczysz gwint jednokrotny M20 × 1,5. O ile nóż przesuwa się w osi Z na jeden obrót wrzeciona?", options: ["o 1,5 mm", "o 0,92 mm", "o 0,3 mm", "o 3,0 mm"], answer: 0, why: "Droga na obrót jest równa skokowi, a w gwincie jednokrotnym skok równa się podziałce." },
    { kind: "gap", q: "Oblicz wysokość zwoju h3 gwintu M16 × 2 z dokładnością do 0,01 mm.", template: "{0} mm", answers: [["1.23", "1,23"]], why: "\\(0,6134 \\cdot 2 \\approx 1,23\\) mm." },
    { kind: "choice", q: "Co oznacza adres X w drugim bloku G76?", options: ["średnicę rdzenia gwintu", "średnicę nominalną gwintu", "wysokość jednego zwoju", "średnicę punktu początkowego"], answer: 0, why: "Jest to średnica, do której nóż dochodzi w ostatnim przejściu." },
    { kind: "choice", q: "Dlaczego kolejne wejścia cyklu G76 są coraz płytsze?", options: ["aby przekrój wióra pozostał podobny", "aby skok gwintu stopniowo malał", "aby wrzeciono zwiększyło obroty", "aby skrócić drogę noża w osi Z"], answer: 0, why: "Bruzda poszerza się z głębokością. Przy stałych wejściach wiór byłby coraz większy." },
    { kind: "choice", q: "Czop z gwintem kończy się stopniem. Gdzie zaprogramujesz koniec gwintu?", options: ["w rowku wybiegowym przed stopniem", "na czole stopnia, bez odstępu", "za czołem stopnia, w materiale", "w połowie długości czopa"], answer: 0, why: "Nóż musi wyjść z materiału i mieć odstęp od stopnia." },
  ],

  summary: [
    "Na jeden obrót nóż przesuwa się o skok. Obroty są stałe, dlatego gwint toczy się przy G97.",
    "Dla gwintu zewnętrznego \\(h_3 \\approx 0,6134 \\cdot P\\), a \\(d_3 = d - 2 \\cdot h_3\\). Są to wymiary podstawowe.",
    "Pierwszy blok G76 podaje przejścia wykańczające, kąt, najmniejsze wejście i naddatek. Drugi podaje rdzeń, koniec, wysokość zwoju, pierwsze wejście i skok.",
    "Gwint wymaga rozbiegu przed czołem i wybiegu za ostatnim zwojem. Ich długość zależy od skoku, obrotów i obrabiarki.",
  ],

  sources: [
    { id: "fanuc", where: "cykl gwintu G76, G32, G92 na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 75, 77, 78; rozdz. 4, s. 84 i 90; parametry 5130–5131 i 5140–5143: rozdz. 7.2.22, s. 238" },
    { id: "fanuc-0if-tokarka", where: "głębokość po n-tym przejściu, skrawanie jedną krawędzią, zatrzymanie posuwu w cyklu G76, stałe obroty i niedokładny skok na początku", loc: "rozdz. 4.2.7, s. 82–87; rozdz. 3.2, s. 24–27" },
    { id: "iso965-1", where: "klasa tolerancji 6g gwintu zewnętrznego" },
    { id: "sinumerik", where: "CYCLE97, CYCLE99, G33" },
    { id: "sandvik", where: "toczenie gwintów: wejścia, profil, sposoby dosuwu" },
  ],
};
