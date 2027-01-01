import type { LessonDoc } from "@/lib/lesson";

const solution = "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\n(FZ = 0,04 MM, 4 OSTRZA, S2500: ZEJSCIE OK. 40% POSUWU KONTUROWEGO, ZAOKRAGLONE DO F150)\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nM09\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f2_3: LessonDoc = {
  id: "F2.3",
  seoOpis: "Posuw na frezarce: adres F, G94 i G95, wzór vf = fz · z · n, różnica między posuwem na ostrze a grubością wióra oraz parametry ap i ae.",
  slug: "f2-3-posuw-f-g94",
  title: "F, G94: posuw",
  minutes: 13,
  goal: "Obliczysz posuw minutowy z posuwu na ostrze. Ustawisz osobny posuw dla zejścia w osi Z i dla konturu.",

  theory: [
    { t: "h", x: "Posuw w milimetrach na minutę", id: "f-g94" },
    { t: "p", x: "Adres **F** podaje posuw, czyli prędkość, z jaką narzędzie przemieszcza się po torze. Przy aktywnym kodzie [[G94]] jest to wartość w mm/min. Zapis `F400` oznacza więc 400 mm na minutę. Programy w kursie wywołują `G94` w bloku startowym (lekcja F1.5)." },
    { t: "p", x: "Kod `G95` zmienia jednostkę na mm na obrót wrzeciona. Na frezarce używa się go rzadziej, na przykład przy gwintowaniu. Na tokarce posuw na obrót jest standardem, ale w systemie A sterowania Fanuc włącza go kod `G99`." },

    { t: "h", x: "Obliczanie posuwu", id: "obliczanie" },
    { t: "p", x: "Katalog narzędzia podaje **posuw na ostrze** [[fz]] dla określonego materiału, narzędzia i warunków skrawania. Jest to droga, o jaką frez przemieszcza się między wejściem kolejnych ostrzy w materiał. Frez z czterema ostrzami przemieszcza się więc w ciągu jednego obrotu o 4 · fz." },
    { t: "p", x: "Posuw minutowy obliczasz z posuwu na ostrze, liczby ostrzy i prędkości obrotowej:" },
    { t: "wzor", f: "v_f = f_z \\cdot z \\cdot n", legend: "v_f — posuw minutowy, adres F [mm/min]; f_z — posuw na ostrze [mm/ostrze]; z — liczba efektywnych ostrzy; n — prędkość obrotowa [obr/min]", caption: "Posuw minutowy" },
    { t: "diagram", id: "f23-fz" },

    { t: "h", x: "Posuw na ostrze a grubość wióra", id: "grubosc-wiora" },
    { t: "p", x: "Grubość wióra h nie jest tym samym co fz. Zależy od miejsca na obwodzie freza, w którym pracuje ostrze. Gdy krawędź skrawająca jest równoległa do osi freza ([[kąt przystawienia]] 90°), h w kierunku posuwu jest równe fz. Przy boku freza maleje do zera. Głowica 45° daje cieńszy wiór przy tym samym fz." },
    { t: "p", x: "Przy szerokości skrawania mniejszej niż połowa średnicy ostrza pracują tylko blisko boku. Największa grubość wióra jest wtedy mniejsza od fz. To zjawisko nazywa się [[pocienianie wióra|pocienianiem wióra]], a katalogi podają dla niego większe wartości fz. Zbyt cienki wiór sprawia, że ostrze zaczyna trzeć zamiast skrawać. Granica zależy od narzędzia i materiału." },
    { t: "diagram", id: "f23-wior" },

    { t: "h", x: "Głębokość ap i szerokość ae", id: "ap-ae" },
    { t: "p", x: "Ilość usuwanego materiału opisują dwa wymiary. **Głębokość skrawania ap** mierzy się wzdłuż osi freza. **Szerokość skrawania ae** mierzy się prostopadle do kierunku posuwu." },
    { t: "p", x: "W przykładzie płytki frez schodzi na Z−5 i usuwa z boku 2 mm naddatku, więc ap = 5 mm, a ae = 2 mm. Szerokość jest mniejsza niż połowa średnicy freza ⌀10 mm, dlatego wiór jest cieńszy od fz. W rzeczywistej obróbce sprawdź w katalogu, jaką wartość fz producent zaleca dla takiej szerokości." },
    { t: "more", title: "ap i ae na rysunku", blocks: [{ t: "diagram", id: "apae" }] },

    { t: "h", x: "Osobny posuw dla zejścia w osi Z", id: "dwa-posuwy" },
    { t: "p", x: "Gdy frez zagłębia się pionowo w materiał, skrawają ostrza na jego czole. Przy osi freza prędkość skrawania maleje do zera, a wióry trudno odprowadzić. Posuw wgłębny jest więc mniejszy od konturowego. Jego wartość podaje producent, a frez musi mieć ostrza sięgające do środka czoła." },
    { t: "p", x: "W programie płytki frez schodzi w położeniu X−20. Jego obwód znajduje się 13 mm od półfabrykatu, więc podczas zejścia niczego nie skrawa. Wartość `F150` jest przyjęta w kursie, aby pokazać dwa posuwy w jednym programie. Wynosi ok. 40% posuwu konturowego." },
    { t: "p", x: "Gdy frez schodzi nad materiałem, posuw wgłębny bierzesz z katalogu. Łagodniejsze wejście po rampie omawia lekcja F6.2." },
    { t: "note", kind: "info", x: "Ruch szybki `G00` nie korzysta z wartości F. Posuw ruchów roboczych operator może zmieniać pokrętłem korektora. Ustawienie 100% odpowiada wartości zapisanej w programie." },
  ],

  worked: {
    title: "Dobierz posuwy do obróbki boku płytki",
    intro: "Program ma sprowadzić frez na Z−5 obok półfabrykatu, a potem usunąć naddatek z lewego boku płytki. Jaki posuw zapiszesz dla zejścia, a jaki dla konturu? Numery kroków odpowiadają numerom na rysunku.",
    data: [
      ["Maszyna", "trzyosiowa frezarka pionowa, sterowanie typu Fanuc, G21 i G94"],
      ["Punkt zerowy W", "lewy przedni narożnik konturu gotowego, Z0 na górnej powierzchni"],
      ["Półfabrykat", "84 × 54 × 20 mm, stal nierdzewna 1.4301, po 2 mm naddatku na każdy bok"],
      ["Narzędzie", "frez z węglika ⌀10 mm, 4 ostrza, S2500 (lekcja F2.2)"],
      ["Posuw na ostrze", "fz = 0,04 mm, z zakresu 0,02–0,07 mm podanego przez ISCAR dla średnicy 10 mm"],
      ["Stan początkowy", "frez w położeniu X−20 Y10 Z5, włączone wrzeciono i chłodziwo"],
    ],
    fig: "f23-feeds",
    steps: [
      { x: "Oblicz posuw konturowy: \\(v_f = 0,04 \\cdot 4 \\cdot 2500 = 400\\) mm/min.", code: "F400" },
      { x: "Krok 1: zejście na Z−5 obok półfabrykatu. Frez nie skrawa, a posuw wynosi ok. 40% konturowego. To umowa przyjęta w kursie, a nie wartość z katalogu.", code: "G01 Z-5. F150", line: 12 },
      { x: "Krok 2: dojazd do X−5. Półfabrykat zaczyna się od X−2, więc na ostatnich 2 mm ostrza skrawają naddatek. Ten ruch już skrawa i dlatego ma posuw F400.", code: "G01 X-5. F400", line: 13 },
      { x: "Krok 3: ruch wzdłuż boku usuwa obwodem freza pas materiału o szerokości 2 mm i głębokości 5 mm. Wartość F400 nadal obowiązuje.", code: "G01 Y55.", line: 14 },
    ],
    result: "Zejście ma posuw 150 mm/min, a kontur 400 mm/min. Po zmianie narzędzia obliczasz posuw od nowa, bo zmieniają się n, z i fz. Gdyby frez zagłębiał się pionowo w materiał, posuw zejścia trzeba by wziąć z katalogu.",
    story: { program: story, from: 10, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "W programie brakuje posuwów. Oblicz posuw konturowy i zapisz osobny posuw dla zejścia w osi Z.",
      brief: ["Posuw konturowy: fz = 0,04 mm, 4 ostrza, S2500.", "Posuw zejścia obok półfabrykatu: 40% konturowego, zaokrąglone w dół do F150."],
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. (DOPISZ POSUW ZEJSCIA)\nG01 X-5. (DOPISZ POSUW KONTUROWY)\nG01 Y55.\nG00 Z50.\nM09\nM05\nM30",
      checks: [{"t":"feed","on":"plunge","f":150,"label":"Zejście w Z z aktywnym F150"},{"t":"feed","on":"xy","f":400,"label":"Kontur z aktywnym F400"},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.","tolerance":0.05}],
      hints: ["Posuw konturowy: \\(v_f = 0,04 \\cdot 4 \\cdot 2500 = 400\\) mm/min.", "40% z 400 to 160, a po zaokrągleniu w dół 150. Dopisz `F150` w bloku `G01 Z-5.`, a `F400` w bloku `G01 X-5.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz posuw minutowy i posuw na ostrze.",
      questions: [
        { kind: "gap", q: "Dane: fz = 0,05 mm, z = 3, n = 3000 obr/min. Oblicz posuw minutowy.", template: "F{0}", answers: [["450"]], why: "\\(v_f = 0,05 \\cdot 3 \\cdot 3000 = 450\\) mm/min." },
        { kind: "gap", q: "Program zawiera F600 i S3000, a frez ma 4 ostrza. Oblicz posuw na ostrze w milimetrach.", template: "fz = {0}", answers: [["0.05", "0,05", ".05"]], why: "\\(f_z = \\frac{600}{4 \\cdot 3000} = 0,05\\) mm." },
        { kind: "token", q: "Wskaż słowo, które ustawia **posuw**.", block: "G01 X80. Y0. F400", answer: 3, why: "Adres F podaje posuw, tutaj 400 mm/min." },
        { kind: "choice", q: "Po bloku `G01 X-5. F400` obwód freza ⌀10 mm leży na konturze gotowym X0, a półfabrykat zaczyna się od X−2. Następny blok to `G01 Y55.`. Co zrobi frez?", options: ["usunie 2 mm naddatku z posuwem 400 mm/min", "przejedzie obok materiału z posuwem 400 mm/min", "usunie 2 mm naddatku z posuwem 150 mm/min", "zatrzyma się, bo w bloku brakuje wartości F"], answer: 0, why: "Wartość F400 nadal obowiązuje. Między X−2 a X0 jest naddatek, więc frez usuwa go obwodem podczas ruchu wzdłuż osi Y." },
        { kind: "choice", q: "Frez 4-ostrzowy zastąpiono 2-ostrzowym, a fz i prędkość obrotowa się nie zmieniły. Jak zmieni się posuw minutowy?", options: ["pozostanie taki sam", "zmniejszy się o połowę", "zwiększy się dwukrotnie", "zmniejszy się czterokrotnie"], answer: 1, why: "Posuw minutowy jest proporcjonalny do liczby ostrzy." },
      ],
    },
  ],

  pitfalls: [
    { title: "Aktywny kod G95 z poprzedniego programu", danger: true, x: "Po programie z gwintowaniem pozostał aktywny kod `G95`. Zapis `F400` oznacza wtedy 400 mm na obrót. Sterowanie ograniczy posuw do największej dopuszczalnej wartości albo zgłosi alarm. Dlatego program zawiera `G94` w bloku startowym." },
    { title: "Niewłaściwa liczba ostrzy", x: "Dla freza 4-ostrzowego przyjęto z = 2, więc posuw jest dwa razy za mały. Wiór jest wtedy cieńszy od zakładanego. Ostrza mogą trzeć zamiast skrawać i szybciej się zużywać." },
    { title: "Zagłębianie w materiał z posuwem konturowym", danger: true, x: "Blok `G01 Z-5.` nad materiałem wykonuje się z posuwem ustawionym dla konturu. Może on być znacznie większy od dopuszczalnego posuwu wgłębnego i spowodować wykruszenie ostrzy albo złamanie freza. Sprawdź katalog albo wykonaj zejście obok przedmiotu." },
    { title: "Zbyt cienki wiór przy małym ae", x: "Przy małej szerokości skrawania wartość fz dobrana dla pełnej szerokości daje cieńszy wiór. Ostrze trze, a narzędzie się nagrzewa. Zastosuj poprawkę na pocienianie wióra podaną przez producenta." },
  ],

  controllers: {
    rows: [
      ["Posuw na minutę", "`G94`", "`G94`"],
      ["Posuw na obrót", "`G95`", "`G95`"],
      ["Posuw na ostrze w programie", "niedostępny, przeliczasz go na F", "`G95 FZ=0.04`, gdy liczba ostrzy jest wpisana w danych narzędzia"],
      ["Ruch szybki", "bez F, prędkość z parametrów", "bez F, prędkość z danych maszynowych"],
    ],
    note: "SINUMERIK może sam obliczyć posuw z posuwu na ostrze. Na sterowaniu Fanuc wartość F obliczasz przed zapisaniem programu.",
  },

  quiz: [
    { kind: "gap", review: "F2.2", q: "Frez ma średnicę 10 mm, a vc = 94 m/min. Oblicz prędkość obrotową n w pełnych obr/min.", template: "n = {0}", answers: [["2992", "2991", "2993"]], why: "\\(n = \\frac{1000 \\cdot 94}{\\pi \\cdot 10} \\approx 2992\\) obr/min." },
    { kind: "choice", q: "Co oznacza `F400` przy aktywnym kodzie `G94`?", options: ["400 mm/min", "400 mm/obr", "400 obr/min", "400 m/min"], answer: 0, why: "Kod G94 wybiera posuw na minutę." },
    { kind: "gap", q: "Dane: fz = 0,06 mm, z = 2, n = 5000 obr/min. Oblicz posuw minutowy.", template: "F{0}", answers: [["600"]], why: "\\(v_f = 0,06 \\cdot 2 \\cdot 5000 = 600\\) mm/min." },
    { kind: "choice", q: "Frez zagłębia się pionowo w materiał. Dlaczego posuw jest wtedy mniejszy od konturowego?", options: ["bo przy osi freza prędkość skrawania maleje do zera", "bo oś Z ma mniejszy zakres ruchu niż osie X i Y", "bo kod G01 ogranicza posuw w osi Z", "bo podczas zejścia pracuje tylko jedno ostrze"], answer: 0, why: "Skrawają ostrza na czole freza. Przy osi prędkość skrawania maleje do zera, a wióry trudno odprowadzić. Dopuszczalny posuw wgłębny podaje producent." },
    { kind: "choice", q: "Prędkość obrotową zwiększono z 2000 do 3000 obr/min, a fz się nie zmieniło. Jak zmieni się posuw minutowy?", options: ["pozostanie taki sam", "zwiększy się o połowę", "zmniejszy się o połowę", "zwiększy się dwukrotnie"], answer: 1, why: "Posuw minutowy jest proporcjonalny do prędkości obrotowej, a 3000 : 2000 = 1,5." },
    { kind: "choice", q: "W programie zapisano F400, a korektor posuwu ustawiono na 50%. Z jakim posuwem pracuje maszyna?", options: ["50 mm/min", "200 mm/min", "400 mm/min", "800 mm/min"], answer: 1, why: "Korektor mnoży posuw z programu: 0,5 · 400 = 200 mm/min." },
    { kind: "choice", q: "Który kod wybiera posuw w mm/min?", options: ["G94", "G95", "G96", "G97"], answer: 0, why: "Kod G94 oznacza posuw na minutę, a G95 posuw na obrót." },
  ],

  summary: [
    "Adres F podaje posuw: przy G94 w mm/min, a przy G95 w mm na obrót.",
    "Posuw minutowy obliczasz ze wzoru \\(v_f = f_z \\cdot z \\cdot n\\).",
    "Posuw na ostrze fz to droga między wejściami kolejnych ostrzy, a nie grubość wióra. Przy małej szerokości ae wiór jest cieńszy od fz.",
    "Głębokość ap mierzysz wzdłuż osi freza, a szerokość ae prostopadle do kierunku posuwu.",
    "Posuw przy pionowym zagłębianiu w materiał podaje producent freza. Jest on mniejszy od konturowego.",
    "Sterowanie pamięta wartość F, więc po zmianie narzędzia oblicz ją i zapisz od nowa.",
  ],

  sources: [
    { id: "sandvik", where: "posuw na ostrze, pocienianie wióra, wzór na posuw minutowy" },
    { id: "sandvik-kat-frezowanie", where: "przy kącie przystawienia 90° h = fz w kierunku posuwu, mniejszy kąt daje cieńszy wiór, h mniejsze od fz przy ae poniżej połowy średnicy" },
    { id: "tungaloy-grubosc-wiora", where: "największa grubość wióra przy frezowaniu obwodowym: 2 · fz · √(ae/D · (1 − ae/D))" },
    { id: "kuryjanski", where: "posuw na ostrze, posuw minutowy, głębokość i szerokość skrawania", loc: "s. 54" },
    { id: "jemielniak", where: "parametry skrawania przy frezowaniu" },
    { id: "iscar-vc-frezowanie", where: "posuw na ostrze od 0,002 do 0,007 średnicy freza dla stali nierdzewnej austenitycznej (grupa 14)" },
    { id: "fanuc", where: "F, G94 i G95, korektor posuwu", loc: "rozdz. 3.1, tab. 3.1, s. 73; rozdz. 4, s. 92" },
    { id: "sinumerik", where: "G94, G95, posuw na ostrze FZ" },
  ],
};
