import type { LessonDoc } from "@/lib/lesson";

const starter = `O1006 (PLANOWANIE)
G21 G90 G94 G17
G40 G49 G80
G54
T5 M06 (GLOWICA FI63 5Z 45ST)
G00 G43 H5 Z50.
S500 M03
M08
(DOPISZ: NAJAZD NAD X-40 Y28, ZEJSCIE NA Z0 OBOK PLYTKI)
(JEDNO PRZEJSCIE DO X120 Z F400, ODJAZD NA Z50)

M09
M05
M30`;

const pass = `G00 X-40. Y28.
G00 Z5.
G01 Z0. F200
G01 X120. F400
G00 Z50.`;

const solution = starter.replace("(DOPISZ: NAJAZD NAD X-40 Y28, ZEJSCIE NA Z0 OBOK PLYTKI)\n(JEDNO PRZEJSCIE DO X120 Z F400, ODJAZD NA Z50)\n", pass);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const f6_1: LessonDoc = {
  id: "F6.1",
  seoOpis: "Planowanie głowicą frezową: położenie osi względem przedmiotu, początek i koniec przejścia, obroty, posuw przy kącie przystawienia 45° i wydajność skrawania.",
  slug: "f6-1-planowanie",
  title: "Planowanie głowicą",
  minutes: 15,
  goal: "Zaplanujesz górną powierzchnię głowicą. Dobierzesz położenie jej osi, początek i koniec przejścia oraz posuw przy kącie przystawienia 45°.",

  theory: [
    { t: "h", x: "Pierwsza operacja", id: "po-co" },
    { t: "p", x: "Planowanie to frezowanie płaskiej powierzchni, najczęściej głowicą z płytkami wymiennymi. Usuwa naddatek i tworzy powierzchnię, od której mierzysz głębokości następnych operacji. Dlatego zwykle wykonuje się je na początku." },
    { t: "p", x: "Surowa płytka jest o 1 mm wyższa od gotowej. Głowica usuwa ten naddatek jednym przejściem, a splanowana powierzchnia leży na Z0." },

    { t: "h", x: "Położenie osi głowicy", id: "polozenie" },
    { t: "p", x: "[[ae — szerokość skrawania|Szerokość skrawania]] **ae** to szerokość pasa, który głowica obrabia w jednym przejściu. Sandvik Coromant zaleca głowicę o średnicy większej od ae o 20–50%. Płytka ma 50 mm szerokości, a głowica 63 mm średnicy, czyli o 26% więcej. Wystarcza więc jedno przejście." },
    { t: "p", x: "Osi głowicy nie prowadź dokładnie w osi przedmiotu. Wiór na wyjściu ostrza jest wtedy tak samo gruby jak na wejściu, a takie ustawienie sprzyja drganiom. Oś przesuwa się w stronę, z której ostrza wchodzą w materiał. Wiór na wyjściu staje się cieńszy." },
    { t: "p", x: "Przy obrotach w prawo i posuwie w kierunku X+ ostrza wchodzą od tylnej krawędzi płytki, czyli od Y50. Oś głowicy przebiega dlatego na Y28, a oś płytki leży na Y25. Głowica obejmuje pas od Y−3,5 do Y59,5." },
    { t: "diagram", id: "f61-os" },
    { t: "p", x: "Przejście zaczyna się i kończy poza przedmiotem. Głowica wchodzi w materiał bokiem i nie zatrzymuje się na obrabianej powierzchni. Odległość osi głowicy od krawędzi płytki to promień głowicy i kilka milimetrów zapasu." },
    { t: "wzor", f: "X = 0 - \\left(\\frac{63}{2} + 8,5\\right) = -40 \\\\ X = 80 + \\left(\\frac{63}{2} + 8,5\\right) = 120", caption: "Początek przejścia; Koniec przejścia", kind: "obliczenie" },

    { t: "h", x: "Kąt przystawienia i posuw", id: "posuw" },
    { t: "p", x: "Głowice do planowania mają najczęściej [[kąt przystawienia]] 45°. Wiór jest wtedy cieńszy niż posuw na ostrze. Gdy głowica obejmuje co najmniej połowę swojej średnicy, największą grubość wióra obliczasz ze wzoru:" },
    { t: "wzor", f: "h_{ex} = f_z \\cdot \\sin \\kappa_r", legend: "h_{ex} — największa grubość wióra [mm]; f_z — posuw na ostrze [mm/ostrze]; \\kappa_r — kąt przystawienia głowicy", caption: "Największa grubość wióra" },
    { t: "p", x: "Dla kąta 45° grubość wióra to ok. 0,71 · fz. Głowica 45° może więc pracować z większym posuwem na ostrze niż głowica 90° przy tej samej grubości wióra. Wartość fz podaje katalog dla konkretnej głowicy i płytki." },
    { t: "wzor", f: "n = \\frac{1000 \\cdot 100}{\\pi \\cdot 63} \\approx 505\\ \\text{obr/min} \\\\ v_f = 0,16 \\cdot 5 \\cdot 500 = 400\\ \\text{mm/min} \\\\ h_{ex} = 0,16 \\cdot 0,71 \\approx 0,11\\ \\text{mm}", caption: "Prędkość obrotowa; Posuw minutowy; Grubość wióra przy 45°", kind: "obliczenie" },
    { t: "p", x: "Wydajność skrawania mówi, ile materiału głowica usuwa w ciągu minuty:" },
    { t: "wzor", f: "Q = \\frac{a_p \\cdot a_e \\cdot v_f}{1000}", legend: "Q — wydajność skrawania [cm³/min]; a_p — głębokość skrawania [mm]; a_e — szerokość skrawania [mm]; v_f — posuw minutowy [mm/min]", caption: "Wydajność skrawania" },
    { t: "wzor", f: "Q = \\frac{1 \\cdot 50 \\cdot 400}{1000} = 20\\ \\text{cm}^3\\text{/min}", caption: "Planowanie płytki", kind: "obliczenie" },

    { t: "h", x: "Powierzchnia szersza niż głowica", id: "szersze" },
    { t: "p", x: "Szeroką powierzchnię dzielisz na kilka przejść. Możesz wykonać wszystkie w jednym kierunku i wracać poza materiałem albo prowadzić głowicę zygzakiem." },
    { t: "diagram", id: "f61-strategy" },
    { t: "note", kind: "tip", x: "Chropowatość po planowaniu zależy głównie od posuwu na obrót i kształtu płytek. Płytki wygładzające (wiper) mają krótką krawędź równoległą do obrabianej powierzchni. Pozwalają zwiększyć posuw bez pogorszenia chropowatości." },
  ],

  worked: {
    title: "Planowanie płytki",
    intro: "Górna powierzchnia płytki ma 1 mm naddatku, który trzeba usunąć jednym przejściem. Oblicz położenie początku i końca przejścia oraz obroty i posuw. Rysunek pokazuje płytkę z góry i oba skrajne położenia głowicy.",
    data: [
      ["Płytka", "80 × 50 mm, stal nierdzewna 1.4301, W w lewym przednim narożniku"],
      ["Głowica", "⌀63 mm, 5 płytek, kąt przystawienia 45°"],
      ["Parametry", "vc = 100 m/min, fz = 0,16 mm/ostrze"],
    ],
    fig: "f61-face",
    steps: [
      { x: "Poprowadź oś głowicy na Y28, czyli 3 mm od osi płytki w stronę wejścia ostrzy.", code: "Y28.", line: 9 },
      { x: "Zacznij przejście poza płytką. Promień głowicy to 31,5 mm, a zapas 8,5 mm.", code: "X-40.", line: 9 },
      { x: "Oblicz obroty i posuw: \\(n = \\frac{1000 \\cdot 100}{\\pi \\cdot 63} \\approx 505\\) obr/min, po zaokrągleniu 500. Posuw to \\(v_f = 0,16 \\cdot 5 \\cdot 500 = 400\\) mm/min.", code: "S500 F400" },
      { x: "Zejdź na Z0 obok płytki, z posuwem roboczym.", code: "G01 Z0. F200", line: 11 },
      { x: "Przejedź jednym ruchem do położenia za płytką.", code: "G01 X120. F400", line: 12 },
    ],
    result: "Przejście to pięć bloków: `G00 X-40. Y28.`, `G00 Z5.`, `G01 Z0. F200`, `G01 X120. F400` i `G00 Z50.`. Od tej lekcji planowanie jest pierwszą operacją w programie płytki.",
    story: { program: story, from: 8, part: { x: [0, 80], y: [0, 50] }, tool: 63 },
  },

  practice: [
    {
      kind: "task",
      intro: "Dopisz przejście planujące. Program sprawdza tor roboczy, dojazd obok płytki i położenie końcowe.",
      starter,
      checks: [
        { t: "approach", x: -40, y: 28, z: 5, label: "Dojazd w XY na bezpiecznej wysokości, potem zejście na Z5 obok płytki" },
        { t: "cut", reference: `G90\nG00 Z50.\n${pass}`, tolerance: 0.05 },
        { t: "end", x: 120, y: 28, z: 50, label: "Głowica kończy za płytką na Z50" },
      ],
      hints: ["Najpierw `G00 X-40. Y28.`, potem `G00 Z5.`.", "Dalej `G01 Z0. F200`, `G01 X120. F400` i `G00 Z50.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Oblicz położenie głowicy i parametry.",
      questions: [
        { kind: "gap", q: "Głowica ⌀80 mm planuje przedmiot od X0 do X120. Na końcu przejścia ma zostać 10 mm odstępu między głowicą a przedmiotem. Do jakiego X dojeżdża jej oś?", template: "X{0}", answers: [["170"]], why: "Oś mija koniec przedmiotu o promień głowicy i odstęp, czyli 40 + 10 = 50 mm. Współrzędna to 120 + 50 = 170." },
        { kind: "gap", q: "Głębokość skrawania ap = 2 mm, szerokość ae = 40 mm, posuw vf = 600 mm/min. Oblicz wydajność skrawania Q w cm³/min.", template: "{0}", answers: [["48"]], why: "\\(Q = \\frac{2 \\cdot 40 \\cdot 600}{1000} = 48\\) cm³/min." },
        { kind: "choice", q: "W przykładzie zmieniono blok dojazdu na `G00 X-20. Y28.`. Co się stanie podczas ruchu `G01 Z0.`?", options: ["głowica zejdzie pionowo w naddatek na pasie o szerokości 11,5 mm", "głowica zejdzie obok płytki, tak jak wcześniej", "sterowanie samo przesunie początek przejścia poza płytkę", "głowica zatrzyma się na Z5 i zgłosi brak posuwu"], answer: 0, why: "Promień głowicy to 31,5 mm, więc jej krawędź sięga do X11,5. Płytka zaczyna się na X0. Głowica skrawa wtedy czołem, zamiast wejść w materiał bokiem." },
        { kind: "choice", q: "Przedmiot ma 60 mm szerokości i ma być splanowany jednym przejściem. Którą głowicę wybierzesz według zalecenia z lekcji?", options: ["⌀80 mm", "⌀63 mm", "⌀50 mm", "⌀125 mm"], answer: 0, why: "Średnica powinna być o 20–50% większa od 60 mm, czyli mieścić się w zakresie 72–90 mm." },
      ],
    },
  ],

  pitfalls: [
    { title: "Początek przejścia nad przedmiotem", danger: true, x: "Głowica schodzi na Z0 nad materiałem i skrawa czołem na całej szerokości. Płytki mogą się wykruszyć, a w miejscu wejścia zostaje ślad." },
    { title: "Oś głowicy na krawędzi przedmiotu", x: "Każde ostrze wchodzi w materiał od razu z największą grubością wióra. Takie uderzenia skracają trwałość płytek. Przesuń oś nad przedmiot albo wybierz głowicę o innej średnicy." },
    { title: "Posuw dobrany jak dla głowicy 90°", x: "Przy kącie 45° ten sam posuw na ostrze daje wiór cieńszy o ok. 30%. Zbyt cienki wiór zwiększa tarcie i nagrzewa ostrza. Weź fz z karty głowicy, której używasz." },
    { title: "Za krótkie wyjście z materiału", x: "Przejście kończy się, zanim cała głowica minie krawędź. Na końcu przedmiotu zostaje nieobrobiony fragment w kształcie łuku." },
  ],

  controllers: {
    rows: [
      ["Planowanie", "ruchy zapisane ręcznie, jak w tej lekcji", "ręcznie albo cykl `CYCLE61`"],
      ["Kilka przejść", "zapisane kolejnymi ruchami", "parametr cyklu: jeden kierunek albo zygzak"],
    ],
    note: "SINUMERIK ma cykl planowania CYCLE61, który sam oblicza przejścia i wyjścia z materiału. Na sterowaniu Fanuc planowanie zapisujesz ręcznie, w systemie CAM albo w programowaniu dialogowym, jeśli maszyna je ma.",
  },

  quiz: [
    { kind: "choice", review: "F5.4", q: "Między otworami stoi docisk wyższy od płaszczyzny R. Który kod ustawisz przed przejazdem nad nim?", options: ["G98", "G99", "G80", "G91"], answer: 0, why: "Kod G98 po każdym otworze wraca na poziom początkowy, czyli wyżej niż płaszczyzna R." },
    { kind: "choice", q: "Dlaczego planowanie wykonuje się zwykle na początku obróbki?", options: ["tworzy powierzchnię, od której mierzy się głębokości", "głowica jest najcięższym narzędziem w magazynie", "kod G54 działa dopiero po planowaniu", "frez trzpieniowy wymaga gładkiej powierzchni"], answer: 0, why: "Splanowana powierzchnia leży na Z0 i jest odniesieniem dla następnych operacji." },
    { kind: "choice", q: "Po co oś głowicy przesuwa się względem osi przedmiotu w stronę wejścia ostrzy?", options: ["żeby wiór na wyjściu ostrza był cieńszy", "żeby głowica miała większą prędkość obrotową", "żeby zmniejszyć głębokość skrawania", "żeby skrócić drogę dojazdu"], answer: 0, why: "Wyjście z materiału przy grubym wiórze jest dla ostrza trudniejsze niż wejście." },
    { kind: "gap", q: "Głowica ⌀50 mm ma 4 płytki. Przyjęto fz = 0,12 mm/ostrze i S1200. Jaką wartość F w mm/min wpiszesz?", template: "F{0}", answers: [["576"]], why: "\\(v_f = 0,12 \\cdot 4 \\cdot 1200 = 576\\) mm/min." },
    { kind: "gap", q: "Głowica ma kąt przystawienia 45° i obejmuje ponad połowę swojej średnicy. Posuw na ostrze to 0,2 mm. Oblicz największą grubość wióra z dokładnością do 0,01 mm.", template: "{0} mm", answers: [["0.14", "0,14"]], why: "\\(h_{ex} = 0,2 \\cdot \\sin 45^{\\circ} \\approx 0,2 \\cdot 0,71 \\approx 0,14\\) mm." },
    { kind: "choice", q: "Gdzie powinno zaczynać się przejście planujące?", options: ["poza przedmiotem, dalej niż promień głowicy", "nad środkiem przedmiotu, na wysokości Z0", "dokładnie nad krawędzią przedmiotu", "w punkcie zerowym przedmiotu W"], answer: 0, why: "Głowica schodzi wtedy poza materiałem i wchodzi w niego bokiem." },
  ],

  summary: [
    "Planowanie usuwa naddatek i tworzy powierzchnię odniesienia. Zwykle jest pierwszą operacją.",
    "Średnica głowicy powinna być o 20–50% większa od szerokości skrawania.",
    "Oś głowicy przesuwa się względem osi przedmiotu w stronę wejścia ostrzy. Przejście zaczyna się i kończy poza przedmiotem.",
    "Przy kącie przystawienia 45° grubość wióra to ok. 0,71 · fz.",
    "Wydajność skrawania: \\(Q = \\frac{a_p \\cdot a_e \\cdot v_f}{1000}\\) [cm³/min].",
  ],

  sources: [
    { id: "sandvik-frezowanie-czolowe", where: "głowice 45° najczęstsze przy planowaniu, średnica o 20–50% większa od szerokości skrawania" },
    { id: "sandvik-tor-freza", where: "oś głowicy poza osią przedmiotu, drgania przy ustawieniu symetrycznym, wyjście ostrza przy grubym wiórze" },
    { id: "sandvik-kat-frezowanie", where: "grubość wióra a kąt przystawienia" },
    { id: "sandvik", where: "płytki wygładzające, chropowatość po planowaniu" },
    { id: "jemielniak", where: "frezowanie czołowe, wydajność skrawania" },
    { id: "sinumerik", where: "CYCLE61, frezowanie płaszczyzn" },
  ],
};
