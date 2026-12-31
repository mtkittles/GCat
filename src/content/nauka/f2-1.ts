import type { LessonDoc } from "@/lib/lesson";

const solution = "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nM09\nM05\nT2 M06 (NAWIERTAK)\nG00 G43 H2 Z50.\nS600 M03\nG00 X12. Y10.\nG00 Z2.\nG01 Z-3. F36\nG00 Z50.\nM05\nM30";

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution.replace("T1 M06 (FREZ FI10)\n", "T1 M06 (FREZ FI10)\nT2\n");

export const f2_1: LessonDoc = {
  id: "F2.1",
  seoOpis: "Wymiana narzędzia na frezarce CNC: różnica między T a M06, przygotowanie następnego narzędzia w magazynie, numer T, gniazdo i rejestr H.",
  slug: "f2-1-wymiana-narzedzia",
  title: "T, M06: wymiana narzędzia",
  minutes: 11,
  goal: "Zapiszesz w programie wymianę narzędzia razem z tym, co musi jej towarzyszyć. Przygotujesz następne narzędzie podczas pracy poprzedniego.",

  theory: [
    { t: "h", x: "T wybiera narzędzie, M06 je wymienia", id: "t-m06" },
    { t: "p", x: "Adres **T** podaje numer narzędzia. Kod [[M06]] wykonuje wymianę, czyli zamienia narzędzie we wrzecionie na wybrane." },
    { t: "p", x: "Część magazynów może przygotować narzędzie wcześniej. Nazywa się to preselekcją. Samo słowo `T2` powoduje wtedy tylko obrót magazynu i ustawienie narzędzia nr 2 w pozycji wymiany, a we wrzecionie nadal pozostaje poprzednie. Działanie preselekcji zależy od budowy magazynu." },
    { t: "diagram", id: "f21-change" },
    { t: "code", x: "T1 M06   (WYMIANA NA T1)\nT2       (PRZYGOTUJ T2)\n…        (OBROBKA NARZEDZIEM T1)\nM06      (WYMIANA NA T2)", caption: "Magazyn ustawia T2 podczas pracy T1, więc wymiana trwa krócej." },

    { t: "h", x: "Przebieg wymiany", id: "przebieg" },
    { t: "p", x: "Przebieg wymiany określa producent obrabiarki. Zwykle oś Z odjeżdża do pozycji wymiany, a wrzeciono zatrzymuje się w określonym położeniu kątowym. Następnie podajnik zamienia narzędzia." },
    { t: "p", x: "Po wymianie wrzeciono zwykle pozostaje **zatrzymane**. Obroty włączasz ponownie dla nowego narzędzia, co omawia lekcja F2.2." },
    { t: "note", kind: "warn", x: "Na części maszyn kod `M06` nie wykonuje odjazdu w osi Z. Program musi wtedy przed wymianą przemieścić oś Z do właściwej pozycji, na przykład blokiem `G91 G28 Z0.`. Sprawdź to w dokumentacji maszyny." },

    { t: "h", x: "Numer narzędzia, gniazdo i rejestr", id: "tabela" },
    { t: "p", x: "Łatwo pomylić trzy różne numery:" },
    { t: "ul", items: [
      "**numer narzędzia T**, którego używasz w programie,",
      "**numer gniazda** magazynu, w którym narzędzie się znajduje,",
      "**numer rejestru korekcji H**, w którym jest zapisana długość narzędzia.",
    ] },
    { t: "p", x: "Powiązanie numeru T z gniazdem jest zapisane w tabeli narzędzi. Magazyn z dowolnym rozmieszczeniem może odłożyć narzędzie w innym gnieździe niż to, z którego je pobrał." },
    { t: "p", x: "W kursie przyjmujemy, że numer H jest równy numerowi T. Samo wywołanie T nie włącza jednak korekcji długości. Robi to kod `G43` z adresem H, który omawia lekcja F4.1." },
    { t: "p", x: "Programista i operator korzystają z tego samego spisu narzędzi. Zapisuje się go w nagłówku programu albo w karcie ustawczej." },
    { t: "table", head: ["T", "Narzędzie", "⌀ [mm]", "Rejestr długości"], rows: [
      ["`T1`", "frez walcowo-czołowy z węglika, 4 ostrza", "10", "`H1`"],
      ["`T2`", "wiertło do punktowania (nawiertak NC) 90°", "10", "`H2`"],
      ["`T3`", "wiertło HSS-Co 135°, otwór pod gwint M6", "5", "`H3`"],
      ["`T4`", "gwintownik maszynowy M6 × 1", "6", "`H4`"],
      ["`T5`", "głowica frezowa 45°, 5 płytek", "63", "`H5`"],
    ], caption: "Narzędzia do płytki, która powstaje w tej ścieżce. Wiertło T2 wykonuje punktowanie z fazką. Kąt takiego wiertła dobierasz według zaleceń producenta narzędzi." },
  ],

  worked: {
    title: "Program z dwoma narzędziami",
    intro: "Płytkę najpierw obrabia frez T1, a potem wiertło do punktowania T2. Magazyn ma przygotować T2, zanim frez zakończy pracę. Numery kroków odpowiadają numerom na osi czasu.",
    data: [
      ["Maszyna", "centrum obróbkowe z magazynem i preselekcją"],
      ["Wymiana", "kod M06 sam wykonuje odjazd do pozycji wymiany"],
      ["Narzędzia", "T1: frez ⌀10 mm, rejestr H1. T2: wiertło do punktowania ⌀10 mm, rejestr H2"],
    ],
    fig: "f21-time",
    steps: [
      { x: "Krok 1: wymień narzędzie na frez T1.", code: "T1 M06", line: 5 },
      { x: "Krok 2: od razu wybierz T2. Magazyn ustawia je w pozycji wymiany, a program przechodzi do pracy freza.", code: "T2", line: 6 },
      { x: "Krok 3: wykonaj obróbkę frezem, odsuń go w osi Z i zatrzymaj wrzeciono.", code: "… M05", line: 10, lineTo: 17 },
      { x: "Krok 4: wymień narzędzie na T2, włącz korekcję H2 i obroty.", code: "T2 M06 → S… M03", line: 18, lineTo: 20 },
    ],
    result: "Magazyn przygotował T2 podczas pracy freza, więc przy wymianie nie trzeba na nie czekać. Zapis `T2 M06` powtarza numer narzędzia, dzięki czemu program jest czytelny. Na maszynach z preselekcją zwykle wystarcza samo `M06`.",
    story: { program: story, stock: [-2, -2, 82, 52], part: { x: [0, 80], y: [0, 50] }, tool: 10 },
  },

  practice: [
    {
      kind: "task", mode: "mill",
      intro: "Po frezowaniu program ma przejść na wiertło do punktowania T2. Dopisz wymianę narzędzia i bloki, które muszą jej towarzyszyć.",
      brief: ["Zatrzymanie wrzeciona.", "Wymiana na T2.", "Korekcja długości z rejestru H2 i przejazd na Z50.", "Prędkość obrotowa 600 obr/min, obroty w prawo."],
      starter: "O1000 (PLYTKA)\nG21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06 (FREZ FI10)\nG00 G43 H1 Z50.\nS2500 M03\nM08\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nM09\n(TU WYMIANA NA T2)\nG00 X12. Y10.\nG00 Z2.\nG01 Z-3. F36\nG00 Z50.\nM05\nM30",
      checks: [{"t":"state","at":{"x":12,"y":10},"tool":2,"h":2,"s":600,"dir":"cw","label":"Otwór w X12 Y10 wykonuje T2 z korekcją H2 i obrotami S600 w prawo"},{"t":"stopBeforeChange","label":"Wymiana narzędzia przy zatrzymanym wrzecionie (M05 przed M06)"},{"t":"cut","reference":"G90\nG00 X-20. Y10.\nG00 Z5.\nG01 Z-5. F150\nG01 X-5. F400\nG01 Y55.\nG00 Z50.\nG00 X12. Y10.\nG00 Z2.\nG01 Z-3. F36\nG00 Z50.","tolerance":0.05}],
      hints: ["Kolejność bloków to `M05`, `T2 M06`, `G00 G43 H2 Z50.` i `S600 M03`.", "W kursie numer rejestru H jest równy numerowi narzędzia, więc dla T2 zapisujesz H2."],
      solution,
    },
    {
      kind: "drill",
      intro: "Rozpoznaj wybór, przygotowanie i wymianę narzędzia.",
      questions: [
        { kind: "token", q: "Wskaż słowo, które **wykonuje** wymianę.", block: "N20 T3 M06", answer: 2, why: "Słowo T3 wybiera narzędzie, a M06 wykonuje wymianę." },
        { kind: "gap", q: "Zapisz wymianę na narzędzie nr 5.", template: "T{0} M{1}", answers: [["5"], ["06", "6"]], why: "T5 wybiera narzędzie, a M06 wykonuje wymianę." },
        { kind: "choice", q: "Maszyna ma magazyn z preselekcją, a we wrzecionie jest T1. Program wykonuje blok `T4`, a potem ruch roboczy. Które narzędzie skrawa?", options: ["T1", "T4", "żadne, wrzeciono jest puste", "to, które ma większy numer H"], answer: 0, why: "Samo słowo T4 tylko przygotowuje narzędzie w magazynie. Bez M06 we wrzecionie pozostaje T1." },
        { kind: "choice", q: "W programie z przykładu usunięto samodzielny blok `T2` po `T1 M06`. Wymiana `T2 M06` po obróbce pozostała. Co się zmieni?", options: ["wymiana potrwa dłużej", "do wrzeciona trafi ponownie T1", "sterowanie zgłosi alarm przy M06", "korekcja H2 nie zostanie włączona"], answer: 0, why: "Magazyn zacznie szukać T2 dopiero przy wymianie, a maszyna będzie na nie czekać. Program działa poprawnie, tylko wolniej." },
        { kind: "order", q: "Na maszynie z przykładu kod M06 sam wykonuje odjazd do pozycji wymiany. Ułóż bloki zmiany z T1 na T2.", items: ["S600 M03", "M05", "T2 M06", "G00 Z50."], answer: [3, 1, 2, 0], why: "Najpierw odsuwasz narzędzie od przedmiotu i zatrzymujesz wrzeciono. Potem wykonujesz wymianę i włączasz obroty dla nowego narzędzia. Na innej maszynie przed M06 może być potrzebny blok `G91 G28 Z0.`." },
      ],
    },
  ],

  pitfalls: [
    { title: "T bez M06", danger: true, x: "W programie zapisano `T2` zamiast `T2 M06`. Magazyn przygotował wiertło, ale we wrzecionie pozostał frez. Dalsza część programu wykona więc frezem ruchy przeznaczone dla wiertła." },
    { title: "Inny spis narzędzi na maszynie", danger: true, x: "W programie T3 oznacza wiertło ⌀6,8 mm, a w magazynie pod tym numerem znajduje się frez ⌀20 mm. Przed uruchomieniem porównaj spis narzędzi z nagłówka programu z tabelą na maszynie." },
    { title: "Brak włączenia obrotów po wymianie", danger: true, x: "Po wymianie narzędzia wrzeciono zwykle pozostaje zatrzymane. Ruch roboczy bez `M03` kończy się alarmem albo wejściem nieruchomego narzędzia w materiał." },
  ],

  controllers: {
    rows: [
      ["Wybór narzędzia", "`T1`", "`T1` albo nazwa `T=\"FREZ_FI10\"`"],
      ["Wymiana", "`M06`", "`M6`"],
      ["Korekcja narzędzia", "osobny blok `G43 H1` (lekcja F4.1)", "numer ostrza `D1` razem z narzędziem"],
      ["Przygotowanie następnego", "`T2` podczas obróbki", "`T2` podczas obróbki, zależnie od konfiguracji"],
    ],
    note: "Na sterowaniu SINUMERIK korekcję wybiera numer ostrza `D` powiązany z narzędziem. Na frezarce ze sterowaniem Fanuc korekcję długości włącza osobny kod `G43`.",
  },

  quiz: [
    { kind: "choice", review: "F1.5", q: "Który zestaw kodów tworzy w kursie blok startowy?", options: ["`G21 G90 G94 G17 G40 G49 G80`", "`T1 M06 S2500 M03 M08`", "`G00 G43 H1 Z50.`", "`M09 M05 M30`"], answer: 0, why: "Blok startowy ustawia tryby oraz wyłącza korekcje i cykl wiercenia." },
    { kind: "choice", q: "Co robi samo słowo `T2` na maszynie, której magazyn ma preselekcję?", options: ["wymienia narzędzie we wrzecionie na T2", "ustawia T2 w pozycji wymiany", "włącza korekcję długości H2", "zatrzymuje wrzeciono przed wymianą"], answer: 1, why: "Wymianę wykonuje dopiero kod M06, a korekcję długości włącza G43 z adresem H." },
    { kind: "token", q: "Wskaż słowo, które **wybiera** narzędzie.", block: "N40 M06 T7", answer: 2, why: "Słowo T7 wybiera narzędzie nr 7." },
    { kind: "choice", q: "W jakim stanie jest zwykle wrzeciono bezpośrednio po `M06`?", options: ["obraca się tak jak przed wymianą", "jest zatrzymane", "obraca się w lewo", "obraca się z prędkością S1"], answer: 1, why: "Wymiana wymaga zatrzymanego wrzeciona. Obroty włączasz ponownie dla nowego narzędzia." },
    { kind: "gap", q: "Zapisz wymianę na narzędzie nr 12.", template: "T{0} M{1}", answers: [["12"], ["06", "6"]], why: "T12 wybiera narzędzie, a M06 wykonuje wymianę." },
    { kind: "choice", q: "Po co wybiera się następne narzędzie zaraz po wymianie poprzedniego?", options: ["aby skrócić czas następnej wymiany", "aby włączyć korekcję następnego narzędzia", "aby zmienić kierunek obrotów wrzeciona", "aby zapisać długość narzędzia w tabeli"], answer: 0, why: "Magazyn ustawia narzędzie podczas obróbki, więc przy M06 nie trzeba na nie czekać." },
    { kind: "choice", q: "Gdzie operator sprawdzi, które narzędzie ma w programie numer T3?", options: ["w nagłówku programu i tabeli narzędzi", "w rejestrze przesunięcia G54", "w ustawieniach płaszczyzny G17", "na ekranie położenia MACHINE"], answer: 0, why: "Numer T wskazuje pozycję w spisie narzędzi, który musi zgadzać się z tabelą na maszynie." },
  ],

  summary: [
    "Słowo T wybiera narzędzie, a kod M06 je wymienia. Przy preselekcji samo T przygotowuje narzędzie w magazynie.",
    "Numer narzędzia T, numer gniazda i numer rejestru H to trzy różne rzeczy.",
    "Po M06 wrzeciono zwykle pozostaje zatrzymane, dlatego obroty włączasz ponownie.",
    "Spis narzędzi z nagłówka programu musi zgadzać się z tabelą na maszynie.",
  ],

  sources: [
    { id: "fanuc", where: "tabela korekcji narzędzi", loc: "ekran korekcji: rozdz. 1.6.1, s. 31" },
    { id: "sinumerik", where: "wywołanie T i M6, ostrza D, zarządzanie narzędziami" },
    { id: "haimer-sk40-weldon-10", where: "wymiary oprawek na rysunkach" },
  ],
};
