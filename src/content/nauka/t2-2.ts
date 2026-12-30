import type { LessonDoc } from "@/lib/lesson";
import { T1_TAIL } from "./t1-common";

const starter = `O2001 (WALEK)
G18 G21 G40 G80 G99
G54
T0101 (NOZ ZEWN. CNMG R0.8)
(TU WRZECIONO)
M08
G00 X44. Z0.
G01 X-1.6 F0.15
G00 Z2.
${T1_TAIL}`;

export const t2_2: LessonDoc = {
  id: "T2.2",
  seoOpis: "G96 i G97 na tokarce: stała prędkość skrawania albo stałe obroty, wzór na prędkość obrotową, ograniczenie G50 i kierunek obrotów M03.",
  slug: "t2-2-g96-g97-limit-obrotow",
  title: "G96, G97, G50: obroty wrzeciona",
  minutes: 14,
  goal: "Wybierzesz stałą prędkość skrawania albo stałą prędkość obrotową. Ograniczysz obroty wrzeciona kodem G50.",

  theory: [
    { t: "h", x: "Stała prędkość obrotowa: G97", id: "g97" },
    { t: "p", x: "Po kodzie [[G97]] adres S podaje prędkość obrotową. Zapis `G97 S1200` oznacza 1200 obr/min na każdej średnicy. Prędkość skrawania zależy wtedy od średnicy: na ⌀40 jest dwa razy większa niż na ⌀20." },
    { t: "p", x: "Obroty włącza kod `M03` albo `M04`. Kierunek oceniasz, patrząc od strony wrzeciona w stronę konika. M03 oznacza wtedy obroty zgodne z ruchem wskazówek zegara. Nóż prawy, który toczy w stronę uchwytu, pracuje zwykle przy M03, a lewy przy M04. Przed uruchomieniem sprawdź też, jak zamocowano nóż w głowicy." },

    { t: "h", x: "Stała prędkość skrawania: G96", id: "g96" },
    { t: "p", x: "Po kodzie [[G96]] adres S podaje prędkość skrawania w m/min. Sterowanie oblicza prędkość obrotową z bieżącej średnicy i zmienia ją podczas ruchu w osi X." },
    { t: "wzor", f: "n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}", legend: "n — prędkość obrotowa [obr/min]; v_c — prędkość skrawania, przy G96 wartość S [m/min]; D — bieżąca średnica [mm]", caption: "Prędkość obrotowa przy G96" },
    { t: "wzor", f: "n = \\frac{1000 \\cdot 200}{\\pi \\cdot 40} \\approx 1592\\ \\text{obr/min} \\\\ n = \\frac{1000 \\cdot 200}{\\pi \\cdot 20} \\approx 3183\\ \\text{obr/min}", caption: "⌀40, G96 S200; ⌀20, G96 S200", kind: "obliczenie" },
    { t: "p", x: "Stała prędkość skrawania daje podobną powierzchnię na różnych średnicach i bardziej równomierne zużycie płytki. Skraca też obróbkę małych średnic, bo wrzeciono obraca się tam szybciej." },
    { t: "p", x: "Prędkość skrawania dobierasz z katalogu płytki dla danego materiału. Wałek jest ze stali 42CrMo4 ulepszonej. Dla tej grupy ISCAR podaje 190–260 m/min w gatunku IC8250. W kursie przyjmujemy 200 m/min zgrubnie i 250 m/min na gotowo." },

    { t: "h", x: "Ograniczenie prędkości obrotowej: G50", id: "g50" },
    { t: "p", x: "Gdy nóż zbliża się do osi, średnica maleje do zera, a obliczona prędkość obrotowa rośnie bez końca. Blok `G50 S3000` zapisany przed G96 ogranicza ją do 3000 obr/min. Poniżej średnicy granicznej wrzeciono utrzymuje tę wartość, a prędkość skrawania maleje." },
    { t: "wzor", f: "D_{gr} = \\frac{1000 \\cdot v_c}{\\pi \\cdot n_{max}} \\\\ D_{gr} = \\frac{1000 \\cdot 200}{\\pi \\cdot 3000} \\approx 21,2\\ \\text{mm}", legend: "D_{gr} — średnica graniczna [mm]; n_{max} — prędkość obrotowa z bloku G50 [obr/min]", caption: "Średnica graniczna; G96 S200, G50 S3000" },
    { t: "diagram", id: "t22-css" },
    { t: "note", kind: "warn", x: "Ograniczenie dobierasz do uchwytu, szczęk i przedmiotu, a nie tylko do wrzeciona. Siła odśrodkowa odciąga szczęki i zmniejsza siłę zacisku. Przedmiot długi albo niewyważony wymaga mniejszej prędkości obrotowej." },

    { t: "h", x: "Kiedy stosować G97", id: "kiedy-g97" },
    { t: "ul", items: [
      "**Wiercenie w osi.** Współrzędna X wynosi 0, więc przy G96 wrzeciono od razu osiągnęłoby ograniczenie. Prędkość obrotową obliczasz dla średnicy wiertła.",
      "**Toczenie gwintu.** Prędkość obrotowa musi być taka sama we wszystkich przejściach (moduł T7).",
    ] },
    { t: "note", kind: "info", x: "Kod `G97` bez słowa S zachowuje prędkość obrotową zadaną ostatnio przy G96. Jest to wartość zadana, a nie chwilowa, bo wrzeciono może jeszcze przyspieszać albo zwalniać. Jeżeli w bloku z G97 jest też ruch, kolejność działań zależy od sterowania i producenta maszyny. Dlatego w kursie zawsze zapisujemy S razem z G97." },
  ],

  worked: {
    title: "Oblicz obroty przy planowaniu czoła",
    intro: "Nóż planuje czoło od średnicy większej niż pręt aż do osi obrotu. Oblicz prędkość obrotową na początku ruchu i średnicę, od której działa ograniczenie. Numery na wykresie odpowiadają numerom kroków.",
    data: [
      ["Prędkość skrawania", "200 m/min, zapis `G96 S200`"],
      ["Ograniczenie", "3000 obr/min, zapis `G50 S3000`"],
      ["Droga noża", "od X44 do osi obrotu"],
    ],
    fig: "t22-face",
    steps: [
      { x: "Oblicz prędkość obrotową na początku, na ⌀44: \\(n = \\frac{1000 \\cdot 200}{\\pi \\cdot 44} \\approx 1447\\).", code: "1447 obr/min" },
      { x: "Oblicz średnicę graniczną: \\(D_{gr} = \\frac{1000 \\cdot 200}{\\pi \\cdot 3000} \\approx 21,2\\).", code: "⌀21,2" },
      { x: "Od ⌀21,2 do osi wrzeciono utrzymuje 3000 obr/min, a prędkość skrawania maleje do zera.", code: "3000 obr/min" },
      { x: "Zapisz ograniczenie przed włączeniem stałej prędkości skrawania.", code: "G50 S3000 → G96 S200 M03" },
    ],
    result: "Środek czoła, poniżej ⌀21,2, jest obrabiany z prędkością skrawania mniejszą niż 200 m/min. Bez ograniczenia wrzeciono przyspieszałoby aż do największej prędkości, na jaką pozwala maszyna.",
  },

  practice: [
    {
      kind: "task", mode: "lathe",
      intro: "Dopisz ustawienia wrzeciona do planowania czoła w miejscu komentarza.",
      brief: ["Ograniczenie prędkości obrotowej do 3000 obr/min.", "Stała prędkość skrawania 200 m/min.", "Obroty kodem M03."],
      starter,
      checks: [{ t: "require", codes: ["G50", "S3000", "G96", "S200", "M03"] }, { t: "order", first: "G50", then: "G96", label: "Limit G50 przed G96" }, { t: "cut", reference: "G18 G99\nG00 X44. Z0.\nG01 X-1.6 F0.15\nG00 Z2.", tolerance: 0.05 }],
      hints: ["Pierwszy blok to ograniczenie: `G50 S3000`.", "Drugi blok to `G96 S200 M03`. S podaje teraz prędkość skrawania w m/min."],
      solution: starter.replace("(TU WRZECIONO)", "G50 S3000\nG96 S200 M03"),
    },
    {
      kind: "css",
      intro: "Zmieniaj średnicę i obserwuj prędkość obrotową. Potem zmień prędkość skrawania i ograniczenie, aby sprawdzić, jak przesuwa się średnica graniczna.",
      vc: 200, limit: 3000,
    },
    {
      kind: "drill",
      intro: "Oblicz prędkość obrotową i średnicę graniczną.",
      questions: [
        { kind: "bughunt", q: "Nóż ma splanować czoło aż do osi. Który blok jest zapisany w niewłaściwym miejscu?", program: "T0101\nG96 S200 M03\nG50 S3000\nG00 X44. Z0.\nG01 X-1.6 F0.15", answer: 2, why: "Blok G50 musi poprzedzać G96. Tutaj wrzeciono rusza, zanim sterowanie pozna ograniczenie." },
        { kind: "gap", q: "W przykładzie zmieniono ograniczenie na `G50 S2000`, a vc nadal wynosi 200 m/min. Oblicz średnicę graniczną z dokładnością do 0,1 mm.", template: "⌀{0}", answers: [["31,8", "31.8"]], why: "\\(D_{gr} = \\frac{1000 \\cdot 200}{\\pi \\cdot 2000} \\approx 31,8\\) mm. Przy mniejszym ograniczeniu większa część czoła jest obrabiana z malejącą prędkością skrawania." },
        { kind: "gap", q: "Działa `G96 S180`. Oblicz prędkość obrotową na ⌀30 w pełnych obr/min.", template: "n = {0}", answers: [["1910", "1909", "1911"]], why: "\\(n = \\frac{1000 \\cdot 180}{\\pi \\cdot 30} \\approx 1910\\) obr/min." },
        { kind: "gap", q: "Działają `G50 S2500` i `G96 S150`. Oblicz średnicę graniczną z dokładnością do 0,1 mm.", template: "⌀{0}", answers: [["19.1", "19,1"]], why: "\\(D_{gr} = \\frac{1000 \\cdot 150}{\\pi \\cdot 2500} \\approx 19,1\\) mm." },
        { kind: "choice", q: "Wiertło ⌀8 mm ma wykonać otwór w osi wałka. Jak zadasz obroty?", options: ["G97 z obrotami dla ⌀8 mm", "G97 z obrotami dla ⌀40 mm", "G96 z prędkością skrawania wiertła", "G50 z obrotami dla ⌀8 mm"], answer: 0, why: "Wiertło znajduje się na X0, więc sterowanie nie obliczy właściwej prędkości z położenia osi X. Prędkość obrotowa zależy od średnicy wiertła." },
      ],
    },
  ],

  pitfalls: [
    { title: "G96 bez ograniczenia G50", danger: true, x: "Podczas planowania do osi wrzeciono przyspiesza do największej prędkości maszyny. Siła zacisku szczęk maleje i przedmiot może wypaść z uchwytu." },
    { title: "G50 zapisane po G96", danger: true, x: "Wrzeciono rusza kodem M03 z bloku G96, a ograniczenie pojawia się dopiero w następnym. Na małej średnicy zdąży przyspieszyć ponad dopuszczalną wartość." },
    { title: "G97 bez słowa S", x: "Po `G96 S200` zapisano samo `G97`. Wrzeciono nie przechodzi na 200 obr/min, tylko zachowuje prędkość zadaną przy G96. Na ⌀50 jest to ok. 1273 obr/min. Zapisuj nową wartość w tym samym bloku, na przykład `G97 S1200`." },
    { title: "Błędna korekcja X noża", x: "Sterowanie oblicza obroty z bieżącej współrzędnej X. Jeżeli korekcja noża jest błędna, wynik dotyczy innej średnicy niż obrabiana." },
  ],

  controllers: {
    rows: [
      ["Stała prędkość skrawania", "`G96 S200`", "`G96 S200`"],
      ["Stała prędkość obrotowa", "`G97 S1200`", "`G97 S1200`"],
      ["Ograniczenie obrotów", "`G50 S3000` (system A), `G92 S3000` (B i C)", "`LIMS=3000`"],
      ["Kierunek i zatrzymanie", "`M03` `M04` `M05`", "`M3` `M4` `M5`"],
    ],
    note: "Kody G96 i G97 mają na obu sterowaniach to samo znaczenie. Różni się zapis ograniczenia.",
  },

  quiz: [
    { kind: "choice", review: "T2.1", q: "Co oznacza słowo `T0303`?", options: ["pozycja 3, korekcja nr 3", "pozycja 30, korekcja nr 3", "pozycja 3, prędkość nr 3", "nóż nr 303 bez korekcji"], answer: 0, why: "Dwie pierwsze cyfry to pozycja w głowicy, a dwie ostatnie to numer korekcji." },
    { kind: "choice", q: "Działa kod G96. Co oznacza `S200`?", options: ["200 m/min", "200 obr/min", "200 mm/min", "200 mm/obr"], answer: 0, why: "Przy G96 adres S podaje prędkość skrawania." },
    { kind: "gap", q: "Działa `G96 S200`. Oblicz prędkość obrotową na ⌀50 w pełnych obr/min.", template: "n = {0}", answers: [["1273", "1274"]], why: "\\(n = \\frac{1000 \\cdot 200}{\\pi \\cdot 50} \\approx 1273\\) obr/min." },
    { kind: "choice", q: "Po co przed G96 zapisujesz `G50 S3000`?", options: ["aby ograniczyć obroty na małych średnicach", "aby zwiększyć posuw na małych średnicach", "aby wybrać korekcję dla noża", "aby przesunąć punkt zerowy na czoło"], answer: 0, why: "Bez ograniczenia obliczona prędkość obrotowa rosłaby bez końca, gdy nóż zbliża się do osi." },
    { kind: "choice", q: "W którym przypadku zadajesz obroty kodem G97?", options: ["wiercenie w osi wałka", "planowanie czoła", "toczenie stopnia wałka", "toczenie stożka"], answer: 0, why: "Wiertło znajduje się na X0, więc sterowanie nie może obliczyć obrotów ze współrzędnej X." },
    { kind: "choice", q: "Co dzieje się z prędkością skrawania poniżej średnicy granicznej?", options: ["maleje razem ze średnicą", "rośnie razem z obrotami", "pozostaje równa wartości S", "zależy tylko od posuwu"], answer: 0, why: "Wrzeciono utrzymuje stałą prędkość obrotową, więc prędkość skrawania zależy już tylko od średnicy." },
    { kind: "choice", q: "Skąd patrzysz na tokarce, gdy oceniasz kierunek obrotów M03?", options: ["od wrzeciona w stronę konika", "od konika w stronę wrzeciona", "od operatora w stronę głowicy", "z góry na oś obrotu"], answer: 0, why: "Obroty M03 są wtedy zgodne z ruchem wskazówek zegara. Z drugiej strony wyglądają na przeciwne." },
  ],

  summary: [
    "Przy G97 adres S podaje prędkość obrotową, a przy G96 prędkość skrawania.",
    "Prędkość obrotową przy G96 sterowanie oblicza ze wzoru \\(n = \\frac{1000 \\cdot v_c}{\\pi \\cdot D}\\).",
    "Przed G96 zapisujesz `G50 S…`. Wartość dobierasz do uchwytu, szczęk i przedmiotu.",
    "Poniżej średnicy granicznej prędkość skrawania maleje.",
    "Wiercenie w osi i toczenie gwintu wykonujesz przy G97.",
  ],

  sources: [
    { id: "fanuc", where: "G96, G97, G50 na tokarce", loc: "rozdz. 3.2, tab. 3.2, s. 76 i 78; rozdz. 4, s. 86 (G50 S_) i s. 92 (G96/G97)" },
    { id: "iscar-ic8250", where: "prędkość skrawania 190–260 m/min dla stali stopowej ulepszonej (grupa 8)" },
    { id: "ats-uchwyt-tulejkowy", where: "siła odśrodkowa odciąga szczęki i rośnie z kwadratem prędkości obrotowej" },
    { id: "schunk-rota-s2", where: "siła odśrodkowa zmniejsza siłę zacisku przy mocowaniu z zewnątrz" },
    { id: "mms-noz-prawy-lewy", where: "nóż prawy z M03, nóż lewy z M04 przy obróbce w stronę uchwytu" },
    { id: "fanuc-30i-programowanie", where: "G97 bez S: obroty przeliczone z prędkości skrawania G96", loc: "rozdz. 9.3, s. 98–101" },
    { id: "fanuc-6t-b", where: "G97 bez S: obroty z bloku poprzedzającego G97", loc: "rozdz. 8.2.4, uwaga 10, s. 161" },
    { id: "fanuc-15b", where: "G97 bez S i powrót do G96 bez S", loc: "rozdz. 10.2, s. 152–155" },
    { id: "sinumerik", where: "G96, G97, LIMS" },
    { id: "sinumerik-840d-nc", where: "G97 bez S: zostają ostatnie obroty ustawione przez G96", loc: "rozdz. 2.6.3" },
    { id: "sinumerik-808d-toczenie", where: "G97 bez S: ostatnie obroty z aktywnego G96", loc: "rozdz. 1.5.1, s. 72" },
    { id: "sandvik", where: "prędkość skrawania przy toczeniu" },
  ],
};
