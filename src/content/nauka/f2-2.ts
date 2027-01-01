import type { LessonDoc } from "@/lib/lesson";

export const f2_2: LessonDoc = {
  id: "F2.2",
  seoOpis: "Prędkość obrotowa wrzeciona na frezarce: adres S, kody M03, M04 i M05, wzór n = 1000 · vc / (π · D) oraz praca przy ograniczonych obrotach.",
  slug: "f2-2-obroty-s-m03",
  title: "S, M03, M04, M05: obroty wrzeciona",
  minutes: 12,
  goal: "Obliczysz prędkość obrotową wrzeciona z prędkości skrawania i średnicy narzędzia. Włączysz obroty we właściwym kierunku.",

  theory: [
    { t: "h", x: "Prędkość obrotowa i kierunek", id: "s-kierunek" },
    { t: "p", x: "Adres **S** podaje prędkość obrotową wrzeciona, w kursie w obr/min. Samo słowo `S2500` nie uruchamia wrzeciona. Obroty włącza dopiero kod kierunku: [[M03]] w prawo albo [[M04]] w lewo. Kod [[M05]] zatrzymuje wrzeciono." },
    { t: "p", x: "Kierunek oceniasz, patrząc od strony wrzeciona na przedmiot. Obroty w prawo są wtedy zgodne z ruchem wskazówek zegara." },
    { t: "diagram", id: "f22-dir" },
    { t: "p", x: "Większość frezów i wierteł jest prawotnąca i pracuje przy `M03`. Kod `M04` stosuje się do narzędzi lewotnących i w niektórych operacjach, na przykład przy wytaczaniu wstecznym." },

    { t: "h", x: "Prędkość skrawania i średnica", id: "obliczanie" },
    { t: "p", x: "Producent narzędzia podaje zalecaną [[vc|prędkość skrawania vc]] w m/min. Jest to prędkość ostrza względem materiału na średnicy D. Prędkość obrotowa n zależy od niej i od średnicy narzędzia D. Im mniejsza średnica, tym większej prędkości obrotowej potrzeba, aby ostrze osiągnęło tę samą prędkość skrawania. Dla nawiertaka wstawiasz średnicę, na której rzeczywiście skrawa." },
    { t: "wzor", f: "n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}", legend: "n — prędkość obrotowa [obr/min]; v_c — prędkość skrawania [m/min]; D — średnica narzędzia [mm]", caption: "Prędkość obrotowa wrzeciona (1000 zamienia metry na milimetry)" },
    { t: "diagram", id: "vc" },
    { t: "p", x: "W kursie wynik zaokrąglamy w dół do pełnych setek. Rzeczywista prędkość skrawania jest więc nieco mniejsza od przyjętej." },

    { t: "h", x: "Ograniczenie prędkości obrotowej", id: "limit" },
    { t: "p", x: "Obliczona prędkość może przekraczać wartość dopuszczalną dla wrzeciona, oprawki albo narzędzia. Programujesz wtedy najmniejszą z tych granic. Rzeczywistą prędkość skrawania obliczasz ze wzoru \\(v_c = \\frac{\\pi \\cdot D \\cdot n}{1000}\\)." },
    { t: "p", x: "Posuw przeliczasz dla nowej prędkości obrotowej (lekcja F2.3). Zwiększenie posuwu nie przywraca prędkości skrawania, a tylko bardziej obciąża ostrza." },

    { t: "h", x: "Miejsce w programie", id: "miejsce" },
    { t: "p", x: "Obroty włączasz po wymianie narzędzia, przed dojazdem do przedmiotu: `S2500 M03`. Kolejność słów S i M w bloku nie ma znaczenia. Po zakończeniu pracy narzędzia i odjeździe wrzeciono zatrzymuje kod `M05`." },
    { t: "note", kind: "info", x: "Kod `G96` utrzymuje stałą prędkość skrawania, zmieniając obroty razem ze średnicą. Stosuje się go głównie na tokarkach i omawia go ścieżka Toczenie. To, czy frezarka ma tę funkcję, zależy od sterowania i jego opcji." },
  ],

  worked: {
    title: "Oblicz S dla dwóch materiałów",
    intro: "Ten sam frez ma obrabiać stal nierdzewną i stop aluminium. Oblicz prędkość obrotową dla obu materiałów i porównaj ją z wartością dopuszczalną. Na rysunku możesz zmieniać średnicę freza i prędkość skrawania.",
    data: [
      ["Narzędzie", "frez z węglika ⌀10 mm, prawotnący"],
      ["Stal nierdzewna 1.4301", "vc = 80 m/min, z zakresu 60–110 m/min podanego przez ISCAR"],
      ["Aluminium 6061", "vc = 800 m/min, z zakresu 800–900 m/min podanego przez ISCAR"],
      ["Ograniczenie", "8000 obr/min, przyjęte dla wrzeciona, oprawki i freza"],
    ],
    fig: "f22-limit",
    steps: [
      { x: "Stal nierdzewna: \\(n = \\frac{1000 \\cdot 80}{\\pi \\cdot 10} \\approx 2546\\) obr/min. Zaokrąglasz w dół do pełnych setek.", code: "S2500" },
      { x: "Aluminium: \\(n = \\frac{1000 \\cdot 800}{\\pi \\cdot 10} \\approx 25\\,465\\) obr/min. To ponad trzy razy więcej niż dopuszczalne 8000 obr/min.", code: "25465" },
      { x: "Programujesz więc wartość dopuszczalną.", code: "S8000" },
      { x: "Rzeczywista prędkość skrawania dla aluminium: \\(v_c = \\frac{\\pi \\cdot 10 \\cdot 8000}{1000} \\approx 251\\) m/min.", code: "vc ≈ 251" },
      { x: "Frez jest prawotnący, więc w obu programach wybierasz obroty w prawo.", code: "M03" },
    ],
    result: "Dla stali nierdzewnej zapisujesz `S2500 M03`, a dla aluminium `S8000 M03`. W aluminium frez pracuje z prędkością skrawania mniejszą od zalecanej. Posuw obliczasz dla rzeczywistych obrotów i sprawdzasz, czy producent dopuszcza takie warunki.",
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Oblicz prędkość obrotową i włącz wrzeciono. Frez z węglika ⌀10 mm jest prawotnący, przedmiot jest ze stali nierdzewnej 1.4301, a vc = 80 m/min.",
      brief: ["Zastosuj wzór \\(n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}\\) i zaokrąglij wynik w dół do pełnych setek.", "Wybierz obroty w prawo."],
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\n(TU OBROTY)\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.\nM09\nM05\nM30",
      checks: [{"t":"state","s":2500,"dir":"cw","label":"Każdy ruch roboczy przy S2500 i obrotach w prawo (M03)"},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.","tolerance":0.05}],
      hints: ["\\(\\frac{1000 \\cdot 80}{\\pi \\cdot 10} \\approx 2546\\) obr/min. Po zaokrągleniu w dół do pełnych setek otrzymasz 2500.", "Frez prawotnący pracuje przy obrotach w prawo, więc zapisujesz `S2500 M03`."],
      solution: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG00 Z50.\nM09\nM05\nM30",
    },
    {
      kind: "drill",
      intro: "Oblicz prędkości i rozpoznaj kody. Wyniki podawaj w pełnych obrotach na minutę.",
      questions: [
        { kind: "bughunt", q: "Frez T1 jest prawotnący. Znajdź błędny blok.", program: "T1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M04\nM08\nG00 X-20. Y10.", answer: 2, why: "Kod M04 włącza obroty w lewo. Frez prawotnący obraca się wtedy powierzchniami przyłożenia do materiału, więc trze zamiast skrawać i może się uszkodzić. Poprawny zapis to S2500 M03." },
        { kind: "gap", q: "Frez ma średnicę 8 mm, a vc = 100 m/min. Oblicz prędkość obrotową n.", template: "n = {0}", answers: [["3979", "3978", "3980"]], why: "\\(n = \\frac{1000 \\cdot 100}{\\pi \\cdot 8} \\approx 3979\\) obr/min." },
        { kind: "gap", q: "W programie zapisano S8000 dla freza ⌀10 mm. Frez zastąpiono narzędziem ⌀6 mm, a wartość S pozostała bez zmian. Oblicz prędkość skrawania i zaokrąglij ją do pełnych m/min.", template: "vc ≈ {0}", answers: [["151", "150"]], why: "\\(v_c = \\frac{\\pi \\cdot 6 \\cdot 8000}{1000} \\approx 151\\) m/min. Mniejsza średnica przy tych samych obrotach daje mniejszą prędkość skrawania, dlatego S oblicza się dla każdego narzędzia osobno." },
        { kind: "token", q: "Wskaż słowo, które **uruchamia** wrzeciono.", block: "S1800 M03 M08", answer: 1, why: "Kod M03 włącza obroty w prawo z prędkością zadaną słowem S1800. Kod M08 włącza chłodziwo." },
        { kind: "choice", q: "Wiertła ⌀5 mm i ⌀20 mm mają pracować z tą samą prędkością skrawania. Jak dobierzesz prędkość obrotową?", options: ["dla ⌀5 mm cztery razy większą", "dla ⌀20 mm cztery razy większą", "taką samą dla obu wierteł", "dla ⌀5 mm dwa razy większą"], answer: 0, why: "Przy stałej prędkości skrawania prędkość obrotowa jest odwrotnie proporcjonalna do średnicy, a 20 : 5 = 4." },
        { kind: "choice", q: "Który kod wybierzesz dla freza prawotnącego?", options: ["M03", "M04", "M05", "M06"], answer: 0, why: "Narzędzia prawotnące pracują przy obrotach w prawo, które włącza kod M03." },
      ],
    },
  ],

  pitfalls: [
    { title: "Promień zamiast średnicy we wzorze", danger: true, x: "We wzorze występuje średnica D. Po wstawieniu promienia otrzymasz prędkość obrotową dwa razy za dużą, a ostrza szybko się przegrzeją." },
    { title: "M04 z narzędziem prawotnącym", danger: true, x: "Ostrza trą powierzchnią przyłożenia zamiast skrawać. Narzędzie się nagrzewa i może się wykruszyć albo złamać." },
    { title: "S bez kodu M03", danger: true, x: "Po wymianie narzędzia program zawiera `S3000`, ale nie ma `M03`. Wrzeciono pozostaje zatrzymane, a następny ruch roboczy wprowadza nieruchome narzędzie w materiał." },
    { title: "Prędkość obrotowa poprzedniego narzędzia", x: "Sterowanie pamięta wartość S po wymianie narzędzia. Wiertło ⌀3 mm pracujące z obrotami dobranymi dla freza ⌀10 mm ma prędkość skrawania ponad trzy razy mniejszą. Obliczaj S osobno dla każdego narzędzia." },
  ],

  controllers: {
    rows: [
      ["Prędkość obrotowa", "`S2500`", "`S2500` dla wrzeciona głównego"],
      ["Kierunek i zatrzymanie", "`M03` `M04` `M05`", "`M3` `M4` `M5`"],
      ["Stała prędkość obrotowa", "`G97`, jeżeli sterowanie ma funkcję G96", "`G97`"],
    ],
    note: "Na maszynach z kilkoma wrzecionami SINUMERIK podaje ich numer w adresie, na przykład `S1=2500` i `M1=3`. Na frezarce z jednym wrzecionem wystarczą `S` i `M3`.",
  },

  quiz: [
    { kind: "choice", review: "F2.1", q: "Co trzeba zrobić po `M06`, zanim nowe narzędzie zacznie skrawać?", options: ["włączyć obroty wrzeciona", "ponownie wykonać bazowanie osi", "wywołać kod M06 drugi raz", "zmienić płaszczyznę na G18"], answer: 0, why: "Po wymianie wrzeciono zwykle pozostaje zatrzymane, więc zapisujesz S i M03 dla nowego narzędzia." },
    { kind: "choice", q: "Wrzeciono jest zatrzymane. Co robi samo słowo `S2000`?", options: ["włącza obroty w prawo", "zapamiętuje prędkość obrotową", "włącza obroty w lewo", "wywołuje alarm"], answer: 1, why: "Wrzeciono rusza dopiero po kodzie M03 albo M04." },
    { kind: "gap", q: "Frez ma średnicę 12 mm, a vc = 90 m/min. Oblicz prędkość obrotową n w pełnych obr/min.", template: "n = {0}", answers: [["2387", "2386", "2388"]], why: "\\(n = \\frac{1000 \\cdot 90}{\\pi \\cdot 12} \\approx 2387\\) obr/min." },
    { kind: "choice", q: "Skąd patrzysz, gdy oceniasz kierunek obrotów M03?", options: ["od strony wrzeciona na przedmiot", "od strony przedmiotu na wrzeciono", "od przodu maszyny na stojak", "od strony magazynu na stół"], answer: 0, why: "Na frezarce pionowej jest to widok z góry. Obroty w prawo są wtedy zgodne z ruchem wskazówek zegara." },
    { kind: "choice", q: "Z obliczeń wynika n = 11 400 obr/min, a wrzeciono dopuszcza 10 000 obr/min. Oprawka i frez dopuszczają więcej. Co zaprogramujesz?", options: ["`S11400`", "`S10000`", "`S5700`", "`S21400`"], answer: 1, why: "Obowiązuje najmniejsza z granic, czyli 10 000 obr/min. Prędkość skrawania spadnie do ok. 88% przyjętej, a posuw obliczasz dla S10000." },
    { kind: "token", q: "Wskaż kod, który **zatrzymuje** wrzeciono.", block: "M03 M08 M05 M30", answer: 2, why: "Zatrzymanie wrzeciona zapisujesz kodem M05." },
    { kind: "choice", q: "We wzorze na n wstawiono promień zamiast średnicy. Jaki będzie wynik?", options: ["dwa razy za duży", "dwa razy za mały", "cztery razy za duży", "taki sam"], answer: 0, why: "Mianownik jest dwa razy mniejszy, więc wynik jest dwa razy większy." },
  ],

  summary: [
    "Adres S podaje prędkość obrotową, kody M03 i M04 włączają obroty, a M05 zatrzymuje wrzeciono.",
    "Prędkość obrotową obliczasz ze wzoru \\(n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}\\). Mniejsza średnica wymaga większej prędkości obrotowej.",
    "Wynik ograniczasz do wartości dopuszczalnej dla wrzeciona, oprawki i narzędzia. Prędkość skrawania jest wtedy mniejsza, a posuw trzeba przeliczyć.",
    "Obroty włączasz po każdej wymianie narzędzia, przed dojazdem do przedmiotu.",
  ],

  sources: [
    { id: "jemielniak", where: "prędkość skrawania i prędkość obrotowa wrzeciona" },
    { id: "hoffmann-nawiertak-10", where: "prędkość nawiertaka liczona dla rzeczywistej średnicy" },
    { id: "kuryjanski", where: "wzór n = 1000 · vc / (π · D)", loc: "s. 53" },
    { id: "iscar-vc-frezowanie", where: "prędkość skrawania 60–110 m/min dla stali nierdzewnej austenitycznej (grupa 14)" },
    { id: "iscar-vc-frezy-vhm", where: "prędkość skrawania 800–900 m/min dla stopów aluminium, frezy z węglika", loc: "s. 86" },
    { id: "fanuc", where: "funkcja S, M03, M04 i M05" },
    { id: "sinumerik", where: "S, M3, M4, M5, adresowanie wrzecion" },
  ],
};
