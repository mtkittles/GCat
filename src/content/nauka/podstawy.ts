import type { Block } from "@/lib/article";
import type { LessonDoc } from "@/lib/lesson";

/*
  Moduł P „Podstawy” (issue #31 §6): trzy krótkie lekcje przed modułem Maszyna, wspólne dla
  frezowania i toczenia. Treść jest jedna; identyfikator ma prefiks ścieżki (FP.1 / TP.1),
  bo postęp i plan ścieżki liczą lekcje osobno w każdej ścieżce.
  W tekście nie ma odwołań do numerów lekcji jednej ścieżki — te same lekcje stoją w obu.
  Rysunki występują tylko tu — kolejne lekcje ich nie powtarzają.
*/

type P = "F" | "T";

const mill = (h?: string): Block[] => [
  ...(h ? [{ t: "h" as const, x: h, id: "frezarka" }] : []),
  { t: "p", x: "We frezarce ze stołem krzyżowym stół przesuwa się w osiach X i Y, a wrzeciennik w osi Z. We frezarce z ruchomym stojakiem, takiej jak na rysunku, stół stoi. W osiach X i Y jedzie stojak, a w osi Z wrzeciennik. Są też frezarki bramowe, w których jedzie brama z wrzeciennikiem, i układy mieszane. Nawet maszyny jednego typu mogą się różnić tym, co porusza się w której osi." },
  { t: "diagram", id: "p1-mill" },
];
const lathe = (h?: string): Block[] => [
  ...(h ? [{ t: "h" as const, x: h, id: "tokarka" }] : []),
  { t: "p", x: "Wrzeciono tokarki obraca uchwyt, a szczęki uchwytu trzymają przedmiot. Nóż siedzi w oprawce na głowicy narzędziowej. Głowica przesuwa się na suporcie w osiach X i Z. Długi wałek podpiera kieł konika." },
  { t: "diagram", id: "t01-machine" },
];

const p1 = (k: P): LessonDoc => ({
  id: `${k}P.1`,
  seoOpis: k === "F"
    ? "Ruch główny i posuwowy na frezarce: co się obraca, co przesuwa w osiach X, Y i Z i dlaczego program opisuje ruch narzędzia względem przedmiotu."
    : "Ruch główny i posuwowy na tokarce: przedmiot obraca się w uchwycie, suport przesuwa nóż w osiach X i Z. Program opisuje ruch narzędzia względem przedmiotu.",
  slug: "p-1-obrabiarka-i-ruchy",
  title: "Obrabiarka i jej ruchy",
  minutes: 7,
  goal: "Rozpoznasz ruch główny i ruchy posuwowe na frezarce i na tokarce. Wyjaśnisz, dlaczego program opisuje ruch narzędzia względem przedmiotu.",

  theory: [
    { t: "h", x: "Ruch główny i ruch posuwowy", id: "ruchy" },
    { t: "p", x: "Do skrawania potrzebne są dwa ruchy. **Ruch główny** nadaje prędkość skrawania. **Ruch posuwowy** przesuwa narzędzie względem przedmiotu, który w lekcjach nazywamy też detalem. Przy frezowaniu i toczeniu ruch główny jest obrotem. Przy struganiu i dłutowaniu biegnie po prostej." },
    { t: "ul", items: [
      "**Na frezarce** ruch główny wykonuje narzędzie: wrzeciono obraca frez. Ruchy posuwowe w osiach X, Y i Z wykonują stół, stojak i wrzeciennik, zależnie od budowy maszyny.",
      "**Na tokarce** ruch główny wykonuje przedmiot: wrzeciono obraca uchwyt z prętem. Ruchy posuwowe w osiach X i Z wykonuje suport z głowicą narzędziową.",
    ] },

    // Maszyna własnej ścieżki w treści, druga — w zwijanym porównaniu (#80, FP.1).
    ...(k === "F"
      ? [...mill("Co się przesuwa we frezarce"), { t: "more" as const, title: "Dla porównania: tokarka", blocks: lathe() }]
      : [...lathe("Co się przesuwa w tokarce"), { t: "more" as const, title: "Dla porównania: frezarka", blocks: mill() }]),

    { t: "h", x: "Program opisuje ruch narzędzia względem przedmiotu", id: "wzgledny" },
    { t: "p", x: "Współrzędne w programie podają położenie narzędzia względem przedmiotu, niezależnie od budowy maszyny. Tak definiuje je norma ISO 841. Gdy w danej osi przesuwa się stół, jedzie on w przeciwną stronę. Stół jedzie w lewo, więc narzędzie przesuwa się względem przedmiotu w prawo, czyli w X+." },
    { t: "p", x: "Dzięki temu ten sam tor zapisujesz tymi samymi współrzędnymi na maszynach o różnej budowie. O tym, który zespół się ruszy, decyduje sterowanie. Resztę programu i tak dostosowujesz do konkretnej maszyny: kody M, wymianę narzędzia, korekcje i procedurę startową." },
  ],

  worked: {
    title: "Co się przesuwa w bloku G01 X60.",
    intro: "Narzędzie stoi w X20, a następny blok przesuwa je do X60. Ten sam blok wykonują dwie frezarki o różnej budowie.",
    data: [
      ["Maszyny", "frezarka ze stołem krzyżowym i frezarka z ruchomym stojakiem, obie z rysunku"],
      ["Program", "aktywne G90, milimetry, narzędzie w X20 po poprzednim bloku"],
      ["Odczyt", "ekran współrzędnych przedmiotu (Fanuc ABSOLUTE, SINUMERIK WCS)"],
    ],
    steps: [
      { x: "Narzędzie ma przejść z X20 do X60, czyli o 40 mm w stronę X+ względem przedmiotu.", code: "G01 X60." },
      { x: "We frezarce ze stołem krzyżowym wrzeciennik nie rusza się w osi X. Stół z przedmiotem jedzie o 40 mm w lewo." },
      { x: "We frezarce z ruchomym stojakiem stół stoi, a stojak z wrzeciennikiem jedzie o 40 mm w prawo." },
      { x: "Na obu maszynach odczyt X na ekranie współrzędnych przedmiotu zmienia się z 20 na 60. Ekran współrzędnych maszynowych pokaże inne liczby, ale ich różnica też wyniesie 40 mm." },
    ],
    result: "Na każdej z tych maszyn jedzie co innego, a tor w programie i odczyt względem przedmiotu są takie same.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Rozpoznaj ruchy na obu obrabiarkach.",
      questions: [
        { kind: "choice", q: "Co wykonuje ruch główny na tokarce?", options: ["suport z nożem", "wrzeciono z uchwytem i przedmiotem", "konik", "łoże"], answer: 1, why: "Na tokarce obraca się przedmiot zamocowany w uchwycie. Suport z nożem wykonuje ruchy posuwowe." },
        { kind: "choice", q: "Program na frezarce ze stołem krzyżowym przesuwa narzędzie w X−. W którą stronę jedzie stół?", options: ["w lewo", "w prawo", "stół stoi, przesuwa się wrzeciennik", "w górę"], answer: 1, why: "Narzędzie ma się przesunąć względem przedmiotu w lewo, więc stół z przedmiotem jedzie w prawo." },
        { kind: "choice", q: "Co przesuwa się w osi X we frezarce z ruchomym stojakiem?", options: ["stół", "imadło", "stojak z wrzeciennikiem", "nic, oś X jest tylko w programie"], answer: 2, why: "W tej maszynie stół stoi, a w osi X jedzie stojak razem z wrzeciennikiem." },
      ],
    },
  ],

  pitfalls: [
    { title: "Ruch stołu odczytany jako kierunek osi", x: "Na frezarce ze stołem krzyżowym stół jedzie w lewo, a operator uznaje to za X−. To jest X+, bo liczy się ruch narzędzia względem przedmiotu. Przy ręcznym przesuwie osi taka pomyłka odwraca znak." },
    { title: "Przyzwyczajenie do jednej maszyny", x: "Przed pracą na nowej maszynie sprawdź, co przesuwa się w której osi. Kierunki osi w programie są takie same, ale zobaczysz inny ruch i gdzie indziej może dojść do kolizji." },
  ],

  quiz: [
    { kind: "choice", q: "Co wykonuje ruch główny na frezarce?", options: ["obracające się wrzeciono z narzędziem", "przesuwający się stół", "wrzeciennik przesuwający się w osi Z", "imadło z przedmiotem"], answer: 0, why: "Ruch główny to obrót wrzeciona z frezem. Przesuwy stołu i wrzeciennika to ruchy posuwowe." },
    { kind: "choice", q: "Co wykonuje ruch główny na tokarce?", options: ["nóż", "suport", "przedmiot zamocowany w uchwycie", "konik"], answer: 2, why: "Na tokarce wrzeciono obraca uchwyt z przedmiotem, a nóż na suporcie wykonuje ruchy posuwowe." },
    { kind: "choice", q: "Co opisują współrzędne w programie?", options: ["położenie stołu względem łoża", "położenie narzędzia względem przedmiotu", "kąt obrotu wrzeciona", "położenie imadła na stole"], answer: 1, why: "Program podaje położenie narzędzia względem przedmiotu (ISO 841). Nie ma znaczenia, który zespół maszyny się przesuwa." },
    { kind: "choice", q: "Stół frezarki ze stołem krzyżowym jedzie o 30 mm w prawo. Jaki to ruch narzędzia względem przedmiotu?", options: ["X+30", "X−30", "Y+30", "Z−30"], answer: 1, why: "Przedmiot jedzie ze stołem w prawo, więc narzędzie przesuwa się względem niego w lewo. To ruch X−30." },
    { kind: "choice", q: "W których osiach przesuwa się nóż tokarki dwuosiowej?", options: ["X i Z", "X i Y", "tylko Z", "Y i Z"], answer: 0, why: "Suport z głowicą narzędziową przesuwa się w osi X (średnica) i w osi Z (wzdłuż osi obrotu)." },
  ],

  summary: [
    "Na frezarce obraca się narzędzie, a na tokarce przedmiot. To jest ruch główny. Ruchy posuwowe wykonują stół, stojak, wrzeciennik albo suport.",
    "Budowa maszyny decyduje, co przesuwa się w danej osi.",
    "Program podaje położenie narzędzia względem przedmiotu, dlatego stół jedzie w przeciwną stronę.",
  ],

  sources: [
    { id: "iso841", where: "ruch narzędzia względem przedmiotu, kierunki osi" },
    { id: "haas-workbook", where: "osie maszyny, ruch stołu i wrzeciona, punkt zerowy maszyny", loc: "s. 1–8 (PDF 7–14)" },
    { id: "haas-vf2-uklad", where: "proporcje frezarki ze stołem krzyżowym na rysunku" },
    { id: "chiron-fz18", where: "proporcje frezarki z ruchomym stojakiem na rysunku" },
    { id: "kuryjanski", where: "ruch główny i ruch posuwowy, podstawowe parametry skrawania", loc: "s. 51–54" },
    { id: "kitagawa-b208", where: "średnica uchwytu na rysunku tokarki" },
    { id: "haas-st10-uklad", where: "szerokość uchwytu i układ przestrzeni roboczej tokarki" },
    { id: "kitagawa-szczeki", where: "wymiary szczęk na rysunku tokarki" },
    { id: "hoffmann-kiel-mk4", where: "wymiary kła obrotowego na rysunku tokarki" },
  ],
});

const p2 = (k: P): LessonDoc => ({
  id: `${k}P.2`,
  seoOpis: k === "F"
    ? "Frez, oprawka i wrzeciono: długość narzędzia L, rejestr H w G43, wysięg i punkt programowany. Dlaczego bezpieczny tor nie chroni oprawki przed kolizją."
    : "Zespół narzędziowy na start ścieżki toczenia: oprawka, wysięg, punkt programowany, tabela korekcji (geometria i zużycie), nóż tokarski z płytką wymienną.",
  slug: "p-2-zespol-narzedziowy",
  title: "Zespół narzędziowy",
  minutes: 7,
  goal: "Nazwiesz elementy zespołu narzędziowego i powiesz, od czego mierzysz długość narzędzia. Wyjaśnisz, dlaczego oprawka może się zderzyć mimo poprawnego toru w programie.",

  theory: [
    { t: "h", x: "Budowa zespołu narzędziowego", id: "zespol" },
    { t: "p", x: "Narzędzie mocujesz w **oprawce narzędziowej**, a oprawkę w gnieździe **wrzeciona**. Frez ma **część chwytową**, która siedzi w oprawce, i **część roboczą** z ostrzami. Odcinek narzędzia wystający z oprawki to **wysięg**." },
    { t: "diagram", id: "p2-assembly" },

    { t: "h", x: "Długość narzędzia", id: "dlugosc" },
    { t: "p", x: "**Długość narzędzia L** to odległość od płaszczyzny odniesienia do punktu programowanego, czyli do punktu narzędzia, który prowadzi program. W lekcjach płaszczyzną odniesienia jest czoło wrzeciona **N**. Na konkretnej maszynie zależy ona od sposobu pomiaru i ustawień sterowania." },
    { t: "p", x: "Długość mierzysz na przyrządzie do ustawiania narzędzi albo na maszynie i wpisujesz do tabeli korekcji. W programie wybierasz ją adresem H w bloku z [[G43]]." },
    { t: "note", kind: "info", x: "W lekcjach L jest dodatnia, a wysokość czoła wrzeciona liczysz w układzie programu: N = Z punktu programowanego + L. Ekran współrzędnych maszynowych pokaże inną liczbę, bo zależy ona jeszcze od przesunięcia punktu zerowego. O tym jest moduł Maszyna." },

    { t: "h", x: "Program prowadzi jeden punkt", id: "punkt" },
    { t: "p", x: "Współrzędne w programie frezarki podają położenie **punktu programowanego**. Frez walcowo-czołowy ma go na osi, w płaszczyźnie czoła, a wiertło w wierzchołku. Program nie opisuje oprawki, wrzeciona ani reszty narzędzia, ale wszystko to jedzie razem z tym punktem. Dlatego tor może być poprawny, a oprawka i tak może uderzyć w imadło, docisk albo przedmiot." },
    { t: "p", x: "Wybieraj możliwie krótki wysięg, przy którym oprawka mija przeszkody z zapasem. Zbyt długi zmniejsza sztywność: narzędzie mocniej się ugina i łatwiej wpada w drgania." },

    { t: "h", x: "Geometria i zużycie", id: "geometria" },
    { t: "p", x: "Tabela korekcji ma zwykle dwie grupy wartości. **Geometria** to zmierzona długość i średnica. **Zużycie** to niewielka poprawka, którą wpisujesz na przykład po pomiarze przedmiotu. Na sterowaniu Haas pola długości nazywają się Length Geometry i Length Wear. Nazwy pól i sposób sumowania zależą od sterowania." },

    { t: "h", x: "Podstawowe narzędzia", id: "rodzaje" },
    { t: "ul", items: [
      "**Frez walcowo-czołowy** ma ostrza na obwodzie i na czole. Frezujesz nim kontury, kieszenie i płaszczyzny.",
      "**Frez kulisty** ma część roboczą zakończoną półkulą. Obrabiasz nim powierzchnie krzywoliniowe.",
      "**Nawiertakiem**, czyli wiertłem do punktowania, robisz płytkie stożkowe nawiercenie, które ustala początek wiercenia. Nakiełek pod kieł tokarki to inna operacja. Kąt nawiertaka dobierasz do wiertła według zaleceń producenta narzędzi.",
      "**Wiertłem krętym** wiercisz otwory.",
      "**Gwintownikiem maszynowym** gwintujesz otwór wywiercony na średnicę pod gwint.",
      "**Nóż tokarski składany** to na przykład oprawka z płytką wymienną, której wierzchołek ma promień naroża. Są też noże jednolite i lutowane.",
    ] },
  ],

  worked: {
    title: "Dwa narzędzia na tej samej wysokości Z5",
    intro: "Frez T1 ma długość 85,2 mm, a wiertło T2 ma 102,7 mm. Punkt programowany każdego z nich ma się zatrzymać 5 mm nad górną powierzchnią przedmiotu, czyli na Z5.",
    data: [
      ["Długość od", "czoła wrzeciona N, jak w całym kursie"],
      ["T1", "frez walcowo-czołowy, L = 85,2 mm, punkt programowany na osi, w płaszczyźnie czoła"],
      ["T2", "wiertło, L = 102,7 mm, punkt programowany w wierzchołku"],
      ["Rachunek", "N = Z punktu programowanego + L, a Z0 leży na górnej powierzchni przedmiotu"],
    ],
    steps: [
      { x: "W programie wpisujesz dla obu narzędzi tę samą wysokość.", code: "Z5." },
      { x: "Z frezem czoło wrzeciona zatrzyma się na Z90,2, bo 5 + 85,2 = 90,2." },
      { x: "Z wiertłem zatrzyma się na Z107,7, bo 5 + 102,7 = 107,7. To 17,5 mm wyżej." },
      { x: "Sterowanie liczy to za Ciebie, gdy długości są w tabeli korekcji, a program włącza korekcję długości." },
    ],
    result: "Współrzędna w programie jest jedna, a wrzeciono zatrzymuje się na dwóch różnych wysokościach. Bez wpisanej długości sterowanie nie wie, gdzie jest punkt programowany.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Policz wysokości i ułóż zespół narzędziowy.",
      questions: [
        { kind: "gap", q: "Frez ma długość L = 92,5 mm. Punkt programowany ma się zatrzymać na Z10. Na jakiej wysokości zatrzyma się czoło wrzeciona N?", template: "Z{0}", answers: [["102.5", "102,5"]], why: "N = Z punktu programowanego + L = 10 + 92,5 = 102,5." },
        { kind: "choice", q: "Kontur na Z−12 biegnie obok docisku, którego górna powierzchnia leży na Z10. Oprawka ⌀32 jest szersza od freza i sięga nad docisk. Wysięg liczysz od czoła oprawki do punktu programowanego. Przy jakim oprawka minie docisk?", options: ["30 mm, bo czoło oprawki będzie na Z18, czyli 8 mm nad dociskiem", "15 mm, bo czoło oprawki będzie na Z3", "wysięg nie ma znaczenia, liczy się tylko tor freza", "każdy wysięg, bo program prowadzi frez obok docisku"], answer: 0, why: "Do Z punktu programowanego dodajesz wysięg. Przy 30 mm czoło oprawki jest na −12 + 30 = 18, czyli nad dociskiem. Przy 15 mm jest na −12 + 15 = 3, czyli poniżej górnej powierzchni docisku, i dojdzie do kolizji. Wybierasz najkrótszy wysięg, który daje zapas." },
        { kind: "order", q: "Ułóż elementy od wrzeciona do punktu programowanego narzędzia.", items: ["część robocza", "wrzeciono", "część chwytowa narzędzia", "oprawka narzędziowa"], answer: [1, 3, 2, 0], why: "Wrzeciono trzyma oprawkę, a oprawka trzyma część chwytową narzędzia. Dalej jest część robocza z ostrzami." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zbyt mały wysięg przy wysokim mocowaniu", x: "Frez wchodzi w otwór obok docisku. Szersza oprawka opuszcza się razem z nim i uderza w docisk, choć tor w programie jest poprawny. Dobierz taki wysięg, żeby oprawka minęła wszystko, co ma w zasięgu.", danger: true },
    { title: "Numer rejestru zamiast wartości", x: "H1 w programie to numer rejestru, a nie długość. Długość to liczba zapisana w tym rejestrze, np. 85,2 mm. Przy błędnym numerze sterowanie weźmie długość innego narzędzia." },
  ],

  quiz: [
    { kind: "choice", q: "Od czego mierzysz w lekcjach długość narzędzia L?", options: ["od górnej powierzchni przedmiotu", "od czoła wrzeciona N do punktu programowanego narzędzia", "od stołu do punktu programowanego", "od oprawki do końca części chwytowej"], answer: 1, why: "W lekcjach płaszczyzną odniesienia jest czoło wrzeciona N. Na konkretnej maszynie zależy ona od sposobu pomiaru." },
    { kind: "choice", q: "Gdzie leży punkt programowany freza walcowo-czołowego?", options: ["w środku oprawki", "na osi freza, w płaszczyźnie jego czoła", "na krawędzi wrzeciona", "w najszerszym punkcie ostrza"], answer: 1, why: "Współrzędne podają położenie punktu na osi freza, w płaszczyźnie czoła. Reszty zespołu program nie opisuje." },
    { kind: "choice", q: "Tor punktu programowanego jest bezpieczny. Dlaczego mimo to może dojść do kolizji?", options: ["bo sterowanie nie zna długości narzędzia", "bo oprawka i wrzeciono są szersze i mogą zahaczyć o przeszkodę obok toru", "bo czubek porusza się szybciej niż oprawka", "bo program prowadzi środek oprawki"], answer: 1, why: "Program prowadzi jeden punkt, ale maszyna przesuwa cały zespół: wrzeciono, oprawkę i narzędzie." },
    { kind: "choice", q: "Co zwykle wpisujesz w kolumnie „zużycie” korekcji długości?", options: ["całą zmierzoną długość", "niewielką poprawkę, np. po pomiarze przedmiotu", "numer narzędzia", "prędkość obrotową wrzeciona"], answer: 1, why: "Geometria to zmierzona długość, a zużycie to niewielka poprawka. Nazwy i sposób sumowania zależą od sterowania." },
    { kind: "choice", q: "Co wykonuje ruch główny na frezarce?", options: ["przesuwający się stół", "obracające się wrzeciono z narzędziem", "wrzeciennik w osi Z", "imadło"], answer: 1, why: "Ruch główny frezarki to obrót wrzeciona z narzędziem.", review: `${k}P.1` },
  ],

  summary: [
    "Zespół narzędziowy tworzą wrzeciono, oprawka i narzędzie, które ma część chwytową i część roboczą.",
    "Długość L mierzysz od płaszczyzny odniesienia do punktu programowanego i wpisujesz do tabeli korekcji. W lekcjach tą płaszczyzną jest czoło wrzeciona N.",
    "Program prowadzi jeden punkt, a zderzyć się może cały zespół. Wysięg ma być możliwie krótki, ale z zapasem nad przeszkodami.",
  ],

  sources: [
    { id: "haas-basic", where: "pola Length Geometry i H (Length) Wear w tabeli narzędzi", loc: "s. 39" },
    { id: "kuryjanski", where: "budowa narzędzia: część chwytowa i robocza", loc: "s. 26–29" },
    { id: "fanuc", where: "G43 H, korekcja długości z rejestru", loc: "rozdz. 4, s. 85" },
    { id: "haas-sk40-er32", where: "wymiary oprawki ER32 na rysunku zespołu narzędziowego" },
    { id: "hoffmann-frez-10", where: "wymiary freza ⌀10 na rysunku" },
  ],
});

const p3 = (k: P): LessonDoc => ({
  id: `${k}P.3`,
  seoOpis: k === "F"
    ? "Przed pierwszym uruchomieniem programu na frezarce: punkt zerowy W i G54, mocowanie w imadle na podkładkach, głębokość obróbki względem szczęk."
    : "Przed pierwszym uruchomieniem programu na tokarce: punkt zerowy w osi obrotu na czole, mocowanie w szczękach uchwytu, korekcje narzędzi.",
  slug: "p-3-ustawienie-przedmiotu",
  title: "Ustawienie przedmiotu",
  minutes: 8,
  goal: "Wymienisz, co ustalić przed pierwszym uruchomieniem programu: punkt zerowy, mocowanie, położenie szczęk i docisków oraz dane narzędzi.",

  theory: [
    { t: "h", x: "Baza wymiarowa i punkt zerowy przedmiotu", id: "baza" },
    { t: "p", x: "Wymiary na rysunku wykonawczym są podane od baz wymiarowych: krawędzi, powierzchni albo osi. [[zero detalu|Punkt zerowy przedmiotu]] W najwygodniej umieścić w takiej bazie. Na frezarce jest to zwykle narożnik albo środek przedmiotu, a na tokarce oś obrotu na czole. Po zamocowaniu przedmiotu mierzysz położenie W na maszynie i wpisujesz je do rejestru przesunięcia punktu zerowego, np. [[G54–G59|G54]]." },
    { t: "h", x: "Mocowanie przedmiotu", id: "mocowanie" },
    { t: "p", x: "Na frezarce mocujesz przedmiot zwykle w imadle maszynowym albo dociskami do stołu, a na tokarce w szczękach uchwytu. Szczęki i dociski wystają poza przedmiot, dlatego sprawdź względem nich głębokość obróbki i drogi przejazdów." },
    { t: "p", x: "Imadło z podkładkami ma trzy zadania:" },
    { t: "ul", items: [
      "**Ustala** położenie: przedmiot przylega do stałej szczęki i do podkładek.",
      "**Podpiera**: podkładki przenoszą siłę skrawania skierowaną w dół i wyznaczają wysokość.",
      "**Mocuje**: szczęka ruchoma dociska przedmiot, żeby podczas skrawania nie przesunął się, nie obrócił i nie uniósł.",
    ] },
    { t: "diagram", id: "p3-setup" },
    { t: "h", x: "Przed pierwszym uruchomieniem", id: "lista" },
    { t: "p", x: "Ta lista obejmuje tylko część przygotowania. Pełną kolejność czynności podaje instrukcja maszyny i zakładu." },
    { t: "ul", items: [
      "Przedmiot leży na podkładkach, przylega do szczęki stałej i jest dociśnięty.",
      "Punkt zerowy jest zmierzony po zamocowaniu i wpisany do rejestru przesunięcia, np. G54.",
      "Długości narzędzi, a na tokarce korekcje, są zmierzone i wpisane do tabeli korekcji.",
      "Znasz wysokość bezpieczną nad szczękami i dociskami, w programie i przy ręcznych dojazdach.",
      "Program jest napisany na to sterowanie i na ten tryb programowania maszyny.",
    ] },
  ],

  worked: {
    title: "Jak głęboko można frezować płytkę w imadle",
    intro: "Płytka 80 × 50 × 20 leży w imadle na podkładkach, a szczęki obejmują ją na wysokości 14 mm. Kontur zewnętrzny ma mieć głębokość 5 mm. Frez ⌀12 przechodzi tuż obok płytki, nad szczękami. Tak jak na rysunku wyżej patrzysz na płytkę z przodu, w rzucie XZ.",
    data: [
      ["Przedmiot", "płytka 80 × 50 × 20 na podkładkach, szczęki obejmują 14 mm wysokości"],
      ["Zero W", "lewy przedni narożnik górnej powierzchni, a Z0 leży na tej powierzchni. W rzucie XZ to lewy górny róg, w rzucie z góry (XY) lewy dolny"],
      ["Narzędzie", "frez ⌀12, kontur zewnętrzny tuż obok płytki"],
      ["Założenie", "liczysz tylko frez i górną krawędź szczęk, oprawkę i kształt szczęk sprawdzasz osobno"],
    ],
    steps: [
      { x: "Płytka wystaje ponad szczęki o 20 − 14 = 6 mm. Górna krawędź szczęk leży więc na Z−6." },
      { x: "Przy konturze na Z−5 czoło freza jest 1 mm nad szczęką. Czy taki zapas wystarczy, zależy od kształtu szczęk, oprawki i wymagań zakładu.", code: "G01 Z-5." },
      { x: "Przy konturze na Z−8 frez wszedłby w szczękę na 2 mm. Do takiej głębokości mocujesz płytkę inaczej." },
      { x: "Między operacjami przejeżdżasz na wysokości bezpiecznej, ponad przedmiotem i imadłem, np. na Z50." },
    ],
    result: "Głębokość z rysunku sprawdzasz razem z mocowaniem. Tutaj frez na Z−5 mija szczękę o 1 mm, a na Z−8 w nią wchodzi. Przy innym zamocowaniu policz to od nowa.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Policz wysokość szczęk i ułóż czynności w kolejności.",
      questions: [
        { kind: "gap", q: "Płytka ma 25 mm wysokości, szczęki obejmują ją na wysokości 18 mm. Na jakiej wysokości Z leży górna krawędź szczęk, jeżeli Z0 leży na górnej powierzchni płytki?", template: "Z{0}", answers: [["-7", "−7"]], why: "25 − 18 = 7 mm ponad szczękami, więc górna krawędź szczęk leży na Z−7." },
        { kind: "order", q: "Ułóż te trzy czynności w kolejności.", items: ["zmierz punkt zerowy i wpisz go do G54", "zamocuj przedmiot", "uruchom program w trybie pracy blok po bloku"], answer: [1, 0, 2], why: "Punkt zerowy mierzysz na zamocowanym przedmiocie. Program uruchamiasz na końcu, najpierw blok po bloku." },
        { kind: "choice", q: "Co przenosi siłę skrawania skierowaną w dół, gdy przedmiot leży w imadle?", options: ["podkładki pod przedmiotem", "szczęka ruchoma", "śruba imadła", "punkt zerowy W"], answer: 0, why: "Podkładki podpierają przedmiot i ustalają jego wysokość. Szczęka ruchoma dociska go poziomo." },
      ],
    },
  ],

  pitfalls: [
    { title: "Punkt zerowy zmierzony przed dociśnięciem", x: "Punkt zerowy był już zmierzony, a przedmiot przesunął się przy dokręcaniu imadła. Cała obróbka wychodzi przesunięta o ten błąd." },
    { title: "Głębokość bez sprawdzenia szczęk", x: "Kontur zewnętrzny jest głębszy niż część przedmiotu nad szczękami, więc frez wchodzi w imadło. Od wysokości przedmiotu odejmij wysokość, na której trzymają go szczęki. Tyle masz do dyspozycji.", danger: true },
  ],

  quiz: [
    { kind: "gap", q: "Płytka o wysokości 20 mm jest zamocowana w imadle na wysokości 12 mm. Na jakiej wysokości Z leży górna krawędź szczęk?", template: "Z{0}", answers: [["-8", "−8"]], why: "20 − 12 = 8 mm ponad szczękami, więc górna krawędź szczęk leży na Z−8." },
    { kind: "choice", q: "Co wpisujesz do rejestru przesunięcia G54?", options: ["długość narzędzia", "położenie punktu zerowego przedmiotu względem punktu zerowego maszyny", "prędkość obrotową wrzeciona", "wysokość szczęk imadła"], answer: 1, why: "Rejestr przesunięcia przechowuje współrzędne punktu zerowego przedmiotu. Od tego punktu sterowanie liczy wymiary z programu." },
    { kind: "choice", q: "Kiedy mierzysz punkt zerowy przedmiotu?", options: ["przed zamocowaniem przedmiotu", "po zamocowaniu przedmiotu", "po pierwszym wykonaniu programu", "nie trzeba go mierzyć, oblicza go sterowanie"], answer: 1, why: "Przedmiot może się przesunąć przy mocowaniu, dlatego punkt zerowy mierzysz dopiero po zamocowaniu." },
    { kind: "choice", q: "Górna krawędź szczęk leży na Z−6. Co się stanie przy konturze zewnętrznym na głębokości Z−8?", options: ["frez pozostawi 2 mm materiału", "frez wejdzie w szczękę na 2 mm", "nic, szczęki są niżej", "sterowanie samo skróci zejście"], answer: 1, why: "Z−8 leży 2 mm poniżej górnej krawędzi szczęk, więc frez wchodzi w szczękę." },
    { kind: "choice", q: "Od czego mierzysz w lekcjach długość narzędzia L?", options: ["od stołu", "od czoła wrzeciona N do punktu programowanego", "od górnej powierzchni przedmiotu", "od szczęk imadła"], answer: 1, why: "L to odległość od czoła wrzeciona N, czyli od płaszczyzny odniesienia używanej w lekcjach, do punktu programowanego.", review: `${k}P.2` },
  ],

  summary: [
    "Punkt zerowy przedmiotu umieszczasz w bazie wymiarowej, mierzysz po zamocowaniu i wpisujesz do rejestru przesunięcia.",
    "Przedmiot przylega do stałej szczęki, leży na podkładkach i jest dociśnięty.",
    "Szczęki i dociski wystają poza przedmiot, dlatego sprawdzasz względem nich głębokość i przejazdy.",
    "Przed uruchomieniem sprawdzasz punkt zerowy, długości narzędzi, wysokość bezpieczną i to, czy program jest na właściwe sterowanie.",
  ],

  sources: [
    { id: "haas-basic", where: "przesunięcia punktu zerowego G54–G59 i G154 P1–P99, współrzędne zera przedmiotu", loc: "s. 43" },
    { id: "fanuc", where: "G54–G59, wybór układu współrzędnych przedmiotu", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 87" },
  ],
});

export const podstawy = (k: P): LessonDoc[] => [p1(k), p2(k), p3(k)];
