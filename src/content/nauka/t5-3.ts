import type { LessonDoc } from "@/lib/lesson";

export const t5_3: LessonDoc = {
  id: "T5.3",
  seoOpis: "CYCLE95 na sterowaniu SINUMERIK: parametry NPP, MID, FALZ, FALX i VARI, kontur w podprogramie oraz odpowiedniki cykli G71 i G70.",
  slug: "t5-3-cycle95-sinumerik",
  title: "CYCLE95: obróbka konturu na SINUMERIK",
  dialect: "sinumerik",
  minutes: 12,
  goal: "Rozpoznasz główne parametry cyklu CYCLE95. Przeniesiesz na niego dane z cykli G71 i G70.",

  theory: [
    { t: "h", x: "Jeden cykl, kilka rodzajów obróbki", id: "cycle95" },
    { t: "p", x: "Język natywny sterowania SINUMERIK nie ma osobnych kodów G71, G72 i G70. Obróbkę wzdłuż konturu wykonuje jeden cykl. W starszych wersjach jest to `CYCLE95`, a w nowszych `CYCLE952`, zwykle wypełniany w edytorze cykli." },
    { t: "p", x: "Kontur zapisuje się w podprogramie albo między etykietami w programie. Cykl otrzymuje jego nazwę, głębokość skrawania, naddatki, posuwy i rodzaj obróbki. W trybie ISO sterowanie przyjmuje też zapis G71, zależnie od wersji." },
    { t: "diagram", id: "t53-cycle95" },
    { t: "table", head: ["Parametr", "Znaczenie", "Odpowiednik w G71 i G70"], rows: [
      ["NPP", "nazwa konturu", "`P… Q…`"],
      ["MID", "największa głębokość skrawania", "`U` w pierwszym bloku"],
      ["FALZ, FALX", "naddatki w osi Z i w osi X", "`W` i `U` w drugim bloku"],
      ["FAL", "naddatek wzdłuż konturu", "brak"],
      ["FF1, FF2, FF3", "posuwy: zgrubny, wcinania i wykańczający", "`F` w G71 i w konturze"],
      ["VARI", "rodzaj obróbki, od 1 do 12", "wybór G71, G72 albo G70"],
      ["DT, DAM", "postój i długość drogi do łamania wióra", "brak"],
      ["_VRT", "odsunięcie od konturu podczas obróbki zgrubnej", "`R` w pierwszym bloku"],
    ], caption: "Kolejność według starszej składni: NPP, MID, FALZ, FALX, FAL, FF1, FF2, FF3, VARI, DT, DAM, _VRT." },
    { t: "p", x: "Parametr VARI łączy trzy wybory. Określa obróbkę zgrubną, wykańczającą albo obie, kierunek wzdłużny albo poprzeczny oraz powierzchnię zewnętrzną albo wewnętrzną." },
    { t: "note", kind: "warn", x: "Nie zakładaj, że wartości w osi X są podane w promieniu. Dla MID decyduje o tym dana nastawcza cykli `_ZSD[0]`. Dla FALX i nowszych wersji sprawdź instrukcję cykli swojego sterowania." },
    { t: "p", x: "W tej lekcji przyjmujemy, że MID i FALX są podane w promieniu. Naddatek 0,2 mm na stronę to wtedy `U0.4` na sterowaniu Fanuc i FALX = 0,2 w cyklu CYCLE95." },

    { t: "h", x: "Kontur jako podprogram", id: "kontur" },
    { t: "code", x: "; KONTUR.SPF\nG1 X14 Z2\nX20 Z-1\nZ-20\nX28\nX30 Z-21\nZ-39\nG2 X32 Z-40 CR=1\nG1 X35\nG3 X36 Z-40.5 CR=0.5\nG1 Z-55\nX42\nRET", caption: "Ten sam kontur co w blokach N10–N20. Promień łuku podaje CR=, a podprogram kończy RET." },
    { t: "note", kind: "info", x: "Współrzędne X są tu średnicami. Program główny musi więc używać programowania średnicowego, które włącza funkcja `DIAMON` (lekcja T0.2)." },

    { t: "h", x: "Przeniesienie programu wałka", id: "przeniesienie" },
    { t: "table", head: ["Fanuc", "SINUMERIK"], rows: [
      ["bloki N10–N20", "podprogram `KONTUR.SPF`"],
      ["oba bloki G71", "CYCLE95 z VARI dla obróbki zgrubnej"],
      ["`G70 P10 Q20`", "drugie wywołanie CYCLE95 z VARI dla wykończenia"],
      ["`G50 S3000`", "`LIMS=3000`"],
      ["`T0101`", "`T1 D1`"],
    ] },
  ],

  worked: {
    title: "Przenieś dane cyklu G71 do CYCLE95",
    intro: "Program wałka ma działać na sterowaniu SINUMERIK. Ustal wartości czterech parametrów cyklu. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Bloki na sterowaniu Fanuc", "`G71 U2. R0.5` i `G71 P10 Q20 U0.4 W0.1 F0.3`"],
      ["Założenie", "MID i FALX podane w promieniu"],
      ["Kontur", "podprogram KONTUR.SPF"],
    ],
    fig: "t53-map",
    steps: [
      { x: "Naddatek U0.4 jest podany w średnicy. Na stronę jest to 0,2 mm.", code: "FALX = 0.2" },
      { x: "Naddatek w osi Z przepisz bez zmian.", code: "FALZ = 0.1" },
      { x: "Posuw zgrubny także pozostaje taki sam.", code: "FF1 = 0.3" },
      { x: "Głębokość z pierwszego bloku G71 jest podana na stronę, tak jak przyjęte MID.", code: "MID = 2" },
    ],
    result: "Gdyby przepisać FALX = 0,4, naddatek byłby dwa razy większy. Nóż wykańczający zdejmowałby go jednym przejściem.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Symulator GCat używa zapisu Fanuc, dlatego parametry cyklu ćwiczysz na pytaniach.",
      questions: [
        { kind: "gap", q: "W drugim bloku G71 zapisano `U0.6`. Cykl CYCLE95 przyjmuje naddatek FALX w promieniu. Podaj wartość FALX.", template: "{0}", answers: [["0.3", "0,3"]], why: "Naddatek 0,6 mm w średnicy to 0,3 mm na stronę." },
        { kind: "gap", q: "Z bloku `U0.4` przepisano wprost FALX = 0,4. Cykl przyjmuje FALX w promieniu. Ile milimetrów na stronę zostanie na wykończenie?", template: "{0} mm", answers: [["0,4", "0.4"]], why: "Cykl odczytuje wartość jako promień, więc naddatek jest dwa razy większy niż 0,2 mm z programu Fanuc." },
        { kind: "choice", q: "Czym w języku natywnym SINUMERIK zastąpisz blok `G70 P10 Q20`?", options: ["wywołaniem CYCLE95 z innym VARI", "wywołaniem podprogramu kodem M98", "blokiem G70 bez adresów P i Q", "blokiem RET na końcu konturu"], answer: 0, why: "Parametr VARI wybiera obróbkę zgrubną albo wykańczającą." },
        { kind: "choice", q: "Jak w języku natywnym SINUMERIK zapiszesz promień łuku 1 mm?", options: ["`CR=1`", "`R1.`", "`I1`", "`K1`"], answer: 0, why: "Adres R oznacza w tym języku parametr obliczeniowy." },
      ],
    },
  ],

  pitfalls: [
    { title: "Średnica wpisana jako promień", x: "Wartość U0.4 przepisano jako FALX = 0,4, a cykl przyjmuje ją w promieniu. Na wykończenie zostaje 0,4 mm na stronę zamiast 0,2 mm." },
    { title: "Kontur z zapisem Fanuc", x: "Kontur skopiowano razem z komentarzami w nawiasach i promieniami `R1.`. W języku natywnym komentarz zaczyna średnik, a promień łuku podaje CR=." },
    { title: "Składnia z innej wersji cyklu", danger: true, x: "Przykład pochodzi ze starszego sterowania, a nowsze ma inną liczbę albo kolejność parametrów. Cykl zgłosi alarm albo użyje złych wartości. Parametry wprowadź w edytorze cykli i sprawdź tor w symulacji." },
  ],

  controllers: {
    rows: [
      ["Obróbka zgrubna wzdłużna", "`G71`", "`CYCLE95` albo `CYCLE952`, VARI"],
      ["Obróbka zgrubna poprzeczna", "`G72`", "ten sam cykl, VARI"],
      ["Wykończenie", "`G70`", "ten sam cykl, VARI"],
      ["Naddatek w osi X", "`U` w średnicy", "FALX według instrukcji cyklu"],
      ["Ograniczenie obrotów", "`G50 S…`", "`LIMS=…`"],
    ],
    note: "Na sterowaniu Fanuc rodzaj obróbki wybiera kod, a na SINUMERIK parametr cyklu.",
  },

  quiz: [
    { kind: "choice", review: "T5.2", q: "Kontur jest typu I. Jaki ruch zawiera jego pierwszy blok w cyklu G72?", options: ["tylko w osi Z", "tylko w osi X", "w obu osiach", "po łuku G03"], answer: 0, why: "W cyklu G71 pierwszy blok ma ruch tylko w osi X." },
    { kind: "choice", q: "Który parametr CYCLE95 podaje nazwę konturu?", options: ["NPP", "MID", "VARI", "FF1"], answer: 0, why: "Cykl odczytuje kontur z podprogramu albo z bloków między etykietami." },
    { kind: "choice", q: "Skąd wiesz, czy FALX podaje się w promieniu, czy w średnicy?", options: ["z instrukcji cykli tego sterowania", "z bloku G71 w programie Fanuc", "z oznaczenia płytki wykańczającej", "z wartości MID w tym samym cyklu"], answer: 0, why: "Sposób podawania wartości zależy od wersji i ustawień cyklu." },
    { kind: "choice", q: "Który parametr CYCLE95 wybiera między obróbką zgrubną a wykańczającą?", options: ["VARI", "FALZ", "NPP", "DAM"], answer: 0, why: "VARI określa też kierunek przejść i rodzaj powierzchni." },
    { kind: "choice", q: "Czym w języku natywnym SINUMERIK zastąpisz `G50 S3000`?", options: ["`LIMS=3000`", "`MID=3000`", "`G96 S3000`", "`CR=3000`"], answer: 0, why: "LIMS ogranicza prędkość obrotową przy stałej prędkości skrawania." },
  ],

  summary: [
    "Na sterowaniu SINUMERIK jeden cykl wykonuje obróbkę zgrubną i wykańczającą. Rodzaj wybiera parametr VARI.",
    "Kontur zapisujesz w podprogramie albo między etykietami. Współrzędne w średnicy wymagają funkcji DIAMON.",
    "Naddatek U z cyklu G71 jest podany w średnicy. Sposób podawania MID i FALX sprawdź w instrukcji cykli.",
    "Składnia zależy od wersji sterowania, dlatego parametry wprowadzaj w edytorze cykli.",
  ],

  sources: [
    { id: "sinumerik-cycles", where: "składnia i parametry CYCLE95, dana nastawcza _ZSD[0] dla MID", loc: "CYCLE95: s. 4-227; dane nastawcze cykli tokarskich: s. 4-212" },
    { id: "sinumerik", where: "programowanie średnicowe DIAMON, LIMS, promień łuku CR=" },
    { id: "fanuc", where: "G71, G72, G70: porównanie", loc: "rozdz. 3.2, tab. 3.2, s. 77; rozdz. 4, s. 90" },
    { id: "sinumerik-iso-t", where: "G70–G76 w trybie ISO, typy G71", loc: "rozdz. 4.1.2, s. 79–85" },
  ],
};
