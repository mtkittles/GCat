import type { LessonDoc } from "@/lib/lesson";

const starter = `O1004 (OTWORY POD M6)
G21 G90 G94 G17
G40 G49 G80
G54
T3 M06 (WIERTLO FI5 HSS-CO 135ST)
G00 G43 H3 Z50.
S900 M03
M08
(DOPISZ: G83 DLA CZTERECH OTWOROW)
(Z-18. R2. Q4. F90, NA KONIEC G80)

M09
M05
M30`;

const cycle = `G83 X10. Y10. Z-18. R2. Q4. F90
X70.
Y40.
X10.
G80`;

const solution = starter.replace("(DOPISZ: G83 DLA CZTERECH OTWOROW)\n(Z-18. R2. Q4. F90, NA KONIEC G80)\n", cycle);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f5_2: LessonDoc = {
  id: "F5.2",
  seoOpis: "Cykle G83 i G73: wiercenie z wycofaniem, dobór Q, liczba zagłębień od płaszczyzny R i długość stożka wiertła w głębokości otworu pod gwint.",
  slug: "f5-2-g83-g73",
  title: "G83, G73: wiercenie z wycofaniem",
  minutes: 15,
  goal: "Dobierzesz cykl do głębokości otworu i obliczysz kolejne zagłębienia. Wyznaczysz położenie wierzchołka wiertła dla wymaganej głębokości.",

  theory: [
    { t: "h", x: "Wiór w głębokim otworze", id: "wior" },
    { t: "p", x: "W płytkim otworze wiór wychodzi na zewnątrz rowkami wiertła. W głębszym może się zakleszczać. Rośnie wtedy moment skrawania i temperatura, a wiertło może się złamać." },
    { t: "p", x: "Głębokość, od której potrzebne są wycofania, zależy od wiertła, materiału i chłodzenia. Podaje ją katalog. Dla swoich wierteł ze stali szybkotnącej do stali nierdzewnych Mitsubishi Materials zaleca wycofania powyżej czterech średnic." },
    { t: "p", x: "Cykle z wycofaniem dzielą otwór na odcinki o długości **Q**:" },
    { t: "table", head: ["Cykl", "Ruch po każdym zagłębieniu", "Zastosowanie"], rows: [
      ["[[G83]]", "wyjazd do płaszczyzny R i powrót nad poprzednie dno", "głębsze otwory, z których trzeba wyprowadzić wiór"],
      ["[[G73]]", "krótkie cofnięcie, którego długość ustawia parametr", "łamanie długiego wióra bez wyjazdu z otworu"],
      ["`G81`", "bez wycofania", "płytkie otwory i wiertła z węglika z chłodzeniem przez wrzeciono"],
    ] },
    { t: "p", x: "Zagłębienia liczy się od płaszczyzny **R**, a nie od powierzchni Z0. Od R2 do Z−18 jest 20 mm, więc Q4 daje pięć zagłębień. Ich dna leżą na Z−2, Z−6, Z−10, Z−14 i Z−18. Pierwsze zagłębienie zaczyna się 2 mm nad materiałem, dlatego wierci tylko 2 mm." },
    { t: "p", x: "Jeżeli droga nie dzieli się przez Q, ostatnie zagłębienie jest krótsze. Wysokość, na której wiertło po powrocie znów zaczyna skrawać, ustawia parametr sterowania." },
    { t: "diagram", id: "f52-peck" },
    { t: "p", x: "Wartość Q jest dodatnia i zapisujesz ją z kropką: `Q4.` oznacza 4 mm. Zapis bez kropki może oznaczać tysięczne części milimetra, zależnie od parametru (lekcja F1.1)." },
    { t: "note", kind: "info", x: "Wiertła z węglika z kanałami chłodzącymi pracują zwykle bez wycofań, bo ciecz pod ciśnieniem wypłukuje wióry. Każde ponowne wejście jest dla kruchego ostrza uderzeniem. W stali nierdzewnej austenitycznej unikaj też bardzo małego Q, bo dno utwardza się podczas skrawania." },

    { t: "h", x: "Współrzędna Z określa wierzchołek wiertła", id: "czubek" },
    { t: "p", x: "Wartość Z w cyklu podaje położenie wierzchołka wiertła. Otwór ma pełną średnicę dopiero wyżej, o długość stożka. W otworze pod gwint liczy się właśnie głębokość pełnej średnicy (lekcja F5.3)." },
    { t: "diagram", id: "f52-tip" },
    { t: "p", x: "Stożek w przekroju składa się z dwóch trójkątów prostokątnych. Jedna przyprostokątna to promień wiertła, a kąt przy wierzchołku to połowa kąta wiertła. Długość stożka obliczasz więc tak:" },
    { t: "wzor", f: "l = \\frac{D / 2}{\\tan(\\varphi / 2)}", legend: "l — długość stożka na końcu wiertła [mm]; D — średnica wiertła [mm]; \\varphi — kąt wierzchołkowy wiertła", caption: "Długość stożka wiertła" },
    { t: "wzor", f: "l = \\frac{D/2}{\\tan 59^{\\circ}} \\approx \\frac{D/2}{1,66} \\approx 0,30 \\cdot D \\\\ l = \\frac{D/2}{\\tan 67,5^{\\circ}} \\approx \\frac{D/2}{2,41} \\approx 0,21 \\cdot D \\\\ l = \\frac{D/2}{\\tan 70^{\\circ}} \\approx \\frac{D/2}{2,75} \\approx 0,18 \\cdot D", caption: "Wiertło 118°; Wiertło 135°; Wiertło 140°", kind: "obliczenie" },
    { t: "p", x: "Współczynniki 0,30, 0,21 i 0,18 są skrótami tego samego wzoru dla trzech często spotykanych kątów. Dla innego kąta użyj wzoru." },
  ],

  worked: {
    title: "Otwór pod gwint M6 o długości 12 mm",
    intro: "Płytka ma otrzymać gwint M6 × 1 w otworze nieprzelotowym, z pełnym zarysem do głębokości 12 mm. Oblicz położenie wierzchołka wiertła i wybierz cykl. Rysunek pokazuje kolejne głębokości i zagłębienia wiertła.",
    data: [
      ["Płytka", "grubość 20 mm, stal nierdzewna 1.4301, Z0 na górnej powierzchni"],
      ["Gwintownik", "nakrój formy C, przyjęto 3 zwoje, czyli 3 mm"],
      ["Zapas pod gwintownikiem", "2 mm na wióry i dokładność nawrotu, wartość przyjęta w przykładzie"],
      ["Wiertło", "⌀5 mm, HSS-Co, kąt 135°, chłodzenie z zewnątrz"],
    ],
    fig: "f52-plan",
    steps: [
      { x: "Koniec gwintownika schodzi poniżej pełnego gwintu o długość nakroju: 12 + 3 = 15 mm.", code: "15 mm" },
      { x: "Dodaj zapas na wióry: 15 + 2 = 17 mm. Do tej głębokości otwór ma mieć pełną średnicę.", code: "17 mm" },
      { x: "Dodaj stożek wiertła: 2,5 / tan 67,5° to ok. 1,0 mm. Wierzchołek schodzi na głębokość 17 + 1 = 18 mm.", code: "Z-18.", line: 9 },
      { x: "Wybierz cykl. Głębokość to 18 / 5, czyli 3,6 średnicy. Jest bliska granicy z katalogu, wiór z tej stali jest długi, a ciecz dopływa z zewnątrz. W przykładzie stosujemy wycofania.", code: "G83", line: 9 },
      { x: "Podziel drogę od R2 do Z−18, czyli 20 mm, na pięć zagłębień po 4 mm.", code: "Q4.", line: 9 },
    ],
    result: "Blok cyklu to `G83 X10. Y10. Z-18. R2. Q4. F90`. Pod wierzchołkiem wiertła pozostaje 2 mm materiału. Przy S900 prędkość skrawania wynosi ok. 14 m/min, a posuw 0,1 mm/obr. Dla podobnego wiertła Mitsubishi Materials podaje 950 obr/min i 0,12 mm/obr. Wartości dla swojego wiertła sprawdź w katalogu.",
    story: { program: story, from: 8, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50], r: 10 }, tool: 5 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz wiercenie czterech otworów cyklem G83. Program sprawdza tor roboczy oraz użycie kodów G83 i G80. Możesz wypróbować inną wartość Q.",
      starter,
      checks: [
        { t: "cut", reference: `G90\nG00 Z50.\n${cycle}`, tolerance: 0.05 },
        { t: "require", codes: ["G83", "G80"] },
      ],
      hints: ["Pierwszy blok zawiera wszystkie dane cyklu: `G83 X10. Y10. Z-18. R2. Q4. F90`.", "Następne bloki to `X70.`, `Y40.`, `X10.` i `G80`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz głębokości i dobierz cykl.",
      questions: [
        { kind: "gap", q: "Wiertło ⌀8 mm ma kąt wierzchołkowy 118°. Oblicz długość stożka z dokładnością do 0,1 mm.", template: "{0} mm", answers: [["2.4", "2,4"]], why: "\\(l = \\frac{4}{\\tan 59^{\\circ}} \\approx \\frac{4}{1,66} \\approx 2,4\\) mm." },
        { kind: "gap", q: "Cykl G83 zawiera Z−20, R2 i Q5. Ile zagłębień wykona wiertło?", template: "{0}", answers: [["5"]], why: "Od R2 do Z−20 jest 22 mm. Cztery zagłębienia mają po 5 mm, a piąte 2 mm." },
        { kind: "choice", q: "W bloku z przykładu zmieniono `Q4.` na `Q6.`, a wartości R2 i Z−18 pozostały bez zmian. Gdzie wypadną dna kolejnych zagłębień?", options: ["Z−4, Z−10, Z−16, Z−18", "Z−6, Z−12, Z−18", "Z−2, Z−8, Z−14, Z−18", "Z−6, Z−12, Z−16, Z−18"], answer: 0, why: "Zagłębienia liczy się od R2, więc pierwsze dno leży na Z−4. Ostatnie zagłębienie jest krótsze i kończy się na Z−18." },
        { kind: "choice", q: "Otwór ma głębokość 2,5 średnicy, a długi wiór owija się wokół wiertła. Który cykl łamie wiór bez wyjazdu z otworu?", options: ["G73", "G83", "G82", "G84"], answer: 0, why: "Cykl G73 po każdym zagłębieniu tylko krótko cofa wiertło. Nie traci czasu na wyjazd do płaszczyzny R." },
      ],
    },
  ],

  pitfalls: [
    { title: "Wartość Q bez kropki albo z minusem", x: "Zapis `Q4` może oznaczać 0,004 mm, zależnie od parametru. Wiertło wykona wtedy tysiące wycofań. Wartość Q zapisuj z kropką i bez znaku minus." },
    { title: "Głębokość gwintu zapisana jako Z wiertła", danger: true, x: "Dla gwintu o długości 12 mm zapisano `Z-12.`. Otwór ma wtedy pełną średnicę tylko do ok. 11 mm. Gwintownik, który musi zejść na Z−15, uderza w dno i może się złamać." },
    { title: "Zbędne wycofania wiertła z węglika", x: "Wiertło z węglika z chłodzeniem przez wrzeciono pracuje w cyklu G83 z małym Q. Każde wejście obciąża ostrze uderzeniem o dno i może wykruszyć krawędzie. Sprawdź zalecenia producenta." },
  ],

  controllers: {
    rows: [
      ["Wycofanie do płaszczyzny R", "`G83 X Y Z R Q F`", "`CYCLE83` z usuwaniem wiórów"],
      ["Łamanie wióra", "`G73 X Y Z R Q F`, cofnięcie z parametru", "`CYCLE83` z łamaniem wióra"],
      ["Długość zagłębienia", "stała, podana adresem Q", "pierwsza głębokość, stopniowe zmniejszanie i wartość najmniejsza"],
    ],
    note: "W sterowaniu SINUMERIK cykl CYCLE83 obejmuje oba sposoby pracy i może zmniejszać kolejne zagłębienia. Na sterowaniu Fanuc wartość Q w cyklach G83 i G73 jest stała.",
  },

  quiz: [
    { kind: "choice", review: "F5.1", q: "Co robi kod `G80` zapisany po ostatnim otworze?", options: ["wyłącza cykl wiercenia", "powtarza ostatni otwór", "zmienia płaszczyznę R", "zatrzymuje wrzeciono"], answer: 0, why: "Bez kodu G80 następna współrzędna X albo Y wykona kolejny otwór." },
    { kind: "choice", q: "Skąd wiadomo, od jakiej głębokości stosować wycofania dla konkretnego wiertła?", options: ["z zaleceń producenta wiertła", "z parametru sterowania", "ze średnicy nawiertaka", "z długości rejestru H"], answer: 0, why: "Granica zależy od budowy wiertła, materiału i sposobu chłodzenia, dlatego podaje ją katalog." },
    { kind: "choice", q: "Co robi cykl G83 po każdym zagłębieniu o długości Q?", options: ["wyjeżdża wiertłem do płaszczyzny R", "cofa wiertło o ułamek milimetra", "zatrzymuje obroty wrzeciona", "zmienia kierunek obrotów"], answer: 0, why: "Pełny wyjazd usuwa wiór z otworu. Krótkie cofnięcie wykonuje cykl G73." },
    { kind: "gap", q: "Wiertło ⌀10 mm ma kąt wierzchołkowy 140°. Oblicz długość stożka z dokładnością do 0,1 mm.", template: "{0} mm", answers: [["1.8", "1,8"]], why: "\\(l = \\frac{5}{\\tan 70^{\\circ}} \\approx \\frac{5}{2,75} \\approx 1,8\\) mm." },
    { kind: "gap", q: "Wiertło ⌀6 mm ma kąt 118°. Otwór ma mieć pełną średnicę do głębokości 20 mm, a Z0 leży na powierzchni. Oblicz współrzędną Z wierzchołka z dokładnością do 0,1 mm.", template: "Z{0}", answers: [["-21.8", "-21,8"]], why: "Stożek ma długość 3 / tan 59°, czyli ok. 1,8 mm. Wierzchołek schodzi na głębokość 20 + 1,8 = 21,8 mm." },
    { kind: "token", q: "Wskaż słowo, które podaje **długość jednego zagłębienia**.", block: "G83 X10. Y10. Z-18. R2. Q4. F90", answer: 5, why: "Słowo Q4. oznacza zagłębienie o długości 4 mm." },
  ],

  summary: [
    "Cykl G83 po każdym zagłębieniu wyjeżdża do płaszczyzny R i wyprowadza wiór. Cykl G73 tylko krótko cofa wiertło.",
    "Potrzebę wycofań określa katalog wiertła, zależnie od głębokości, materiału i chłodzenia.",
    "Zagłębienia liczy się od płaszczyzny R. Wartość Q jest dodatnia i zapisana z kropką.",
    "Współrzędna Z określa wierzchołek wiertła. Pełna średnica kończy się wyżej o długość stożka.",
    "Głębokość otworu pod gwint to pełny gwint, nakrój, zapas i stożek wiertła razem.",
  ],

  sources: [
    { id: "fanuc", where: "cykle G73 i G83, adres Q", loc: "rozdz. 3.1, tab. 3.1, s. 73; rozdz. 4, s. 89 (wspólny schemat cykli)" },
    { id: "haas", where: "G83, wartość Q liczona od płaszczyzny R" },
    { id: "sinumerik", where: "CYCLE83" },
    { id: "mitsubishi-va-pdm-sus", where: "wiertło do stali nierdzewnych ⌀5: 950 obr/min i 0,12 mm/obr, a wycofania powyżej 4 średnic" },
    { id: "hss-co-135", where: "wiertło HSS-Co DIN 338 ⌀5: kąt wierzchołkowy 135°, długość 86 mm, rowki 52 mm" },
    { id: "sandvik", where: "wiercenie głębokie, usuwanie wióra, geometria wierteł" },
    { id: "jemielniak", where: "wiercenie, geometria wiertła krętego" },
    { id: "mmc-grupy-materialow", where: "umacnianie stali nierdzewnej austenitycznej, długi wiór" },
  ],
};
