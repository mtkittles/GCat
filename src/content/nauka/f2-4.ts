import type { LessonDoc } from "@/lib/lesson";

const solution = "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nM09\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution.replace("G01 Y55.\nG00 Z50.", "G01 Y55.\nG00 Z5.");

export const f2_4: LessonDoc = {
  id: "F2.4",
  seoOpis: "Kody M08 i M09 w programie CNC: kiedy włączyć i wyłączyć chłodziwo, po co się je stosuje, kiedy obrabiać na sucho i skąd biorą się pęknięcia cieplne.",
  slug: "f2-4-chlodziwo-m08-m09",
  title: "M08, M09: chłodziwo",
  minutes: 9,
  goal: "Włączysz i wyłączysz chłodziwo we właściwym miejscu programu. Ocenisz, kiedy lepiej obrabiać na sucho.",

  theory: [
    { t: "h", x: "Kody chłodziwa", id: "kody" },
    { t: "p", x: "**Chłodziwo** to potoczna nazwa cieczy chłodząco-smarującej. Kod [[M08]] włącza zwykle chłodzenie zalewowe, czyli strumień z dyszy ustawionej obok narzędzia. Kod [[M09]] wyłącza jego podawanie." },
    { t: "p", x: "Kod `M07` włącza na części maszyn mgłę albo inny dodatkowy sposób chłodzenia. Jego znaczenie określa producent obrabiarki. Tak samo jest z kodami chłodzenia przez wrzeciono i nadmuchu powietrza. Sprawdzisz je w dokumentacji maszyny." },
    { t: "diagram", id: "f24-coolant" },

    { t: "h", x: "Zadania chłodziwa", id: "po-co" },
    { t: "ul", items: [
      "odprowadza ciepło z ostrza i przedmiotu, co ogranicza zmiany wymiarów podczas obróbki,",
      "smaruje strefę skrawania i ogranicza narost na ostrzu, zwłaszcza w aluminium,",
      "wypłukuje wióry z otworów i kieszeni, dzięki czemu frez nie przecina ich ponownie.",
    ] },

    { t: "h", x: "Obróbka na sucho", id: "sucho" },
    { t: "p", x: "Chłodziwo nie zawsze jest korzystne. Podczas frezowania ostrze w każdym obrocie nagrzewa się i stygnie. Strumień, który dociera do niego nieregularnie, zwiększa te wahania temperatury. Na krawędzi z węglika mogą wtedy powstać **pęknięcia cieplne**, czyli drobne rysy prostopadłe do krawędzi." },
    { t: "p", x: "O sposobie chłodzenia decyduje zalecenie producenta dla konkretnego narzędzia, materiału i operacji. Często spotkasz takie zalecenia:" },
    { t: "table", head: ["Obróbka", "Typowe zalecenie"], rows: [
      ["żeliwo szare", "na sucho"],
      ["stal nierdzewna, frezowanie zgrubne płytkami z węglika", "na sucho, aby ograniczyć pęknięcia cieplne"],
      ["stal nierdzewna, frezowanie wykańczające", "chłodziwo albo mgła, gdy wymaga tego jakość powierzchni"],
      ["stopy tytanu i niklu, narzędzia z węglika", "obfite chłodzenie, często pod wysokim ciśnieniem"],
      ["stopy niklu, frezy ceramiczne", "na sucho, bo ceramika źle znosi gwałtowne schładzanie"],
    ], caption: "Wskazówki ogólne, które nie zastępują katalogu narzędzia. Więcej w dziale Technologia, w lekcji o chłodzeniu i smarowaniu." },
    { t: "note", kind: "warn", x: "Jeżeli frezujesz węglikiem z chłodzeniem zalewowym, podawaj chłodziwo obficie i bez przerw przez cały czas skrawania. Jeżeli strumień nie dociera stabilnie do ostrza, sprawdź, czy producent dopuszcza pracę na sucho z nadmuchem albo minimalne smarowanie (MQL)." },

    { t: "h", x: "Miejsce w programie", id: "miejsce" },
    { t: "p", x: "Kod `M08` zapisujesz po włączeniu obrotów, przed dojazdem do przedmiotu. Kod `M09` zapisujesz po zakończeniu skrawania, przed wymianą narzędzia albo końcem programu. Na większości maszyn `M30` też wyłącza chłodziwo, ale jawny zapis `M09` ułatwia czytanie programu." },
  ],

  worked: {
    title: "Chłodziwo w programie płytki",
    intro: "Chłodziwo ma płynąć przez cały czas skrawania, ale nie podczas wymiany narzędzia i nie po zatrzymaniu wrzeciona. W którym miejscu programu zapiszesz M08 i M09? Numery kroków odpowiadają numerom na osi czasu.",
    data: [
      ["Narzędzie", "frez z węglika ⌀10 mm, producent zaleca dla tej operacji chłodzenie zalewowe"],
      ["Materiał", "stal nierdzewna 1.4301, półfabrykat 84 × 54 mm"],
      ["Operacja", "bok płytki na wymiar gotowy, ap = 5 mm, ae = 2 mm"],
    ],
    fig: "f24-time",
    steps: [
      { x: "Krok 1: po wymianie narzędzia włącz obroty.", code: "S2500 M03", line: 7 },
      { x: "Krok 2: włącz chłodziwo przed dojazdem. Strumień obejmuje ostrza, zanim frez dotknie materiału.", code: "M08", line: 8 },
      { x: "Krok 3: po obróbce konturu odsuń narzędzie w osi Z.", code: "G00 Z5.", line: 14 },
      { x: "Krok 4: wyłącz chłodziwo, a potem zatrzymaj wrzeciono. Taką kolejność przyjmujemy w kursie na końcu operacji.", code: "M09 → M05", line: 15, lineTo: 16 },
    ],
    result: "Chłodziwo płynie podczas dojazdu, całej obróbki konturu i odjazdu. Oba kody znajdziesz też w programie płytki poniżej.",
    story: { program: story, from: 6, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Włącz chłodzenie zalewowe przed dojazdem do przedmiotu i wyłącz je przed zatrzymaniem wrzeciona.",
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\n(DOPISZ WLACZENIE CHLODZIWA ZALEWOWEGO)\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\n(DOPISZ WYLACZENIE CHLODZIWA)\nM05\nM30",
      checks: [{"t":"coolant","label":"Chłodziwo włączone podczas każdego ruchu roboczego, także zejścia obok przedmiotu, i wyłączone przed M05","offBeforeStop":true},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.","tolerance":0.05}],
      hints: ["Kod `M08` zapisz po włączeniu obrotów, przed dojazdem do przedmiotu.", "Kod `M09` zapisz po odjeździe w osi Z, przed `M05`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Rozpoznaj kody i ich miejsce w programie.",
      questions: [
        { kind: "order", q: "Ułóż bloki w kolejności przyjętej w kursie.", items: ["M09", "(OBROBKA)", "T1 M06", "M08", "S2500 M03"], answer: [2, 4, 3, 1, 0], why: "Po wymianie narzędzia włączasz obroty i chłodziwo. Po obróbce wyłączasz chłodziwo." },
        { kind: "token", q: "Wskaż kod, który **włącza** chłodzenie zalewowe.", block: "M05 M09 M08 M03", answer: 2, why: "Chłodzenie zalewowe włącza zwykle kod M08." },
        { kind: "choice", q: "W programie z przykładu blok `M08` przeniesiono za ruch `G01 Y55.`, który obrabia bok płytki. Jaki będzie skutek?", options: ["bok płytki zostanie obrobiony bez chłodziwa", "chłodziwo popłynie już od kodu M03", "sterowanie zgłosi alarm w bloku G01", "chłodziwo popłynie od początku programu"], answer: 0, why: "Kod M08 działa dopiero od bloku, w którym jest zapisany. Chłodziwo popłynie więc po zakończeniu skrawania." },
        { kind: "choice", q: "Frez z węglika pracuje, a strumień chłodziwa dociera do ostrzy nieregularnie. Co grozi krawędziom?", options: ["pęknięcia cieplne", "korozja krawędzi", "zbyt gruby wiór", "zmiana kąta ostrza"], answer: 0, why: "Nieregularny strumień zwiększa wahania temperatury ostrza." },
      ],
    },
  ],

  pitfalls: [
    { title: "Nieregularny strumień przy frezowaniu", x: "Strumień trafia w ostrza tylko na części toru, na przykład zasłania go ścianka kieszeni. Rosną wtedy wahania temperatury i ryzyko pęknięć cieplnych. Popraw ustawienie dysz albo sprawdź, czy producent narzędzia dopuszcza pracę na sucho z nadmuchem." },
    { title: "Dysze ustawione dla innego narzędzia", x: "Po wymianie na dłuższe albo krótsze narzędzie strumień może mijać ostrza. Jeżeli dysze ustawia się ręcznie, sprawdź je dla każdego narzędzia przy pierwszej sztuce." },
    { title: "Pomiar ciepłego przedmiotu", x: "Przedmiot zmierzony zaraz po obróbce jest cieplejszy i większy niż w temperaturze odniesienia 20 °C. Przy małych tolerancjach poczekaj na wyrównanie temperatury przed pomiarem." },
  ],

  controllers: {
    rows: [
      ["Chłodzenie zalewowe", "`M08`", "`M8`"],
      ["Mgła", "`M07`, zależnie od maszyny", "`M7`, zależnie od maszyny"],
      ["Wyłączenie", "`M09`", "`M9`"],
      ["Chłodzenie przez wrzeciono", "kod producenta maszyny", "kod producenta maszyny"],
    ],
    note: "Kody M08 i M09 są wspólne dla obu sterowań. Kody chłodzenia przez wrzeciono i nadmuchu nadaje producent maszyny.",
  },

  quiz: [
    { kind: "gap", review: "F2.3", q: "Dane: fz = 0,04 mm, z = 4, n = 3000 obr/min. Oblicz posuw minutowy.", template: "F{0}", answers: [["480"]], why: "\\(v_f = 0,04 \\cdot 4 \\cdot 3000 = 480\\) mm/min." },
    { kind: "choice", q: "Co robi kod `M09`?", options: ["włącza chłodziwo", "wyłącza chłodziwo", "włącza mgłę", "zatrzymuje wrzeciono"], answer: 1, why: "Kod M09 wyłącza chłodziwo, a wrzeciono zatrzymuje M05." },
    { kind: "choice", q: "W którym miejscu programu zapisujesz `M08`?", options: ["po włączeniu obrotów, przed dojazdem do przedmiotu", "przed wymianą narzędzia, razem z T", "po odjeździe narzędzia, przed M05", "w bloku startowym, razem z G80"], answer: 0, why: "Chłodziwo ma płynąć, zanim narzędzie zacznie skrawać." },
    { kind: "choice", q: "Który materiał zwykle obrabia się na sucho?", options: ["żeliwo szare", "stop tytanu", "stop aluminium", "stal nierdzewną podczas wiercenia"], answer: 0, why: "Według ISCAR chłodziwo podczas obróbki żeliwa szarego powoduje gwałtowne zmiany temperatury ostrza i skraca jego trwałość." },
    { kind: "choice", q: "Dlaczego przy obróbce stopów tytanu narzędziami z węglika stosuje się obfite chłodzenie?", options: ["bo stop słabo przewodzi ciepło, które gromadzi się przy ostrzu", "bo stop jest miękki i przywiera do stołu maszyny", "bo stop wymaga większej prędkości skrawania niż aluminium", "bo stop odprowadza ciepło szybciej niż stal"], answer: 0, why: "Do przedmiotu i wióra odpływa mniej ciepła niż przy obróbce stali, więc więcej pozostaje przy ostrzu." },
    { kind: "choice", q: "Frez ceramiczny obrabia stop niklu. Co zwykle zaleca producent narzędzia?", options: ["pracę bez chłodziwa", "obfite chłodzenie zalewowe", "chłodziwo tylko przy wejściu w materiał", "mgłę włączaną kodem M07"], answer: 0, why: "Ceramika pracuje w bardzo wysokiej temperaturze i źle znosi gwałtowne schładzanie. Dla narzędzi z węglika w tych samych stopach zaleca się zwykle obfite chłodzenie." },
    { kind: "token", q: "Wskaż kod, który na części maszyn włącza **mgłę**.", block: "M08 M07 M09", answer: 1, why: "Mgłę włącza zwykle M07, o ile maszyna ją ma. Znaczenie kodu podaje instrukcja maszyny." },
  ],

  summary: [
    "Kod M08 włącza zwykle chłodzenie zalewowe, a M09 je wyłącza. Znaczenie M07 zależy od maszyny.",
    "Chłodziwo włączasz po obrotach, przed dojazdem do przedmiotu, a wyłączasz po zakończeniu skrawania.",
    "Podczas frezowania węglikiem strumień ma być obfity i ciągły. Nieregularny zwiększa ryzyko pęknięć cieplnych.",
    "Część obróbek wykonuje się na sucho. Decyduje zalecenie producenta dla danego narzędzia, materiału i operacji.",
  ],

  sources: [
    { id: "sandvik", where: "chłodzenie przy frezowaniu, pęknięcia cieplne, obróbka na sucho" },
    { id: "sandvik-frezowanie-materialy", where: "stal nierdzewna: frezowanie zgrubne na sucho, wykańczające z chłodziwem albo mgłą, gdy wymaga tego powierzchnia" },
    { id: "sandvik-ceramic", where: "frezowanie stopów żaroodpornych frezami ceramicznymi bez chłodziwa" },
    { id: "iscar-world-zeliwo", where: "żeliwo: chłodzenie na mokro powoduje szok termiczny i skraca trwałość ostrza" },
    { id: "jemielniak", where: "ciecze obróbkowe i ich funkcje" },
    { id: "fanuc", where: "funkcje M07, M08, M09" },
  ],
};
