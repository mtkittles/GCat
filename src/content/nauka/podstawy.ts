import type { Block } from "@/lib/article";
import type { LessonDoc, Question } from "@/lib/lesson";

/*
  Moduł P „Podstawy” (issue #31 §6): trzy krótkie lekcje przed modułem Maszyna, wspólne dla
  frezowania i toczenia. Identyfikator ma prefiks ścieżki (FP.1 / TP.1), bo postęp i plan ścieżki
  liczą lekcje osobno w każdej ścieżce. Treść jest wspólna, a wersję zależną od ścieżki (`k`) dostaje to,
  co dotyczy tylko frezarki albo tylko tokarki: G43 i H, G90 w systemie A, imadło i uchwyt (korekta 2026-12-30).
  W tekście nie ma odwołań do numerów lekcji jednej ścieżki, bo te same lekcje stoją w obu.
  Rysunki występują tylko tu, kolejne lekcje ich nie powtarzają.
  Język: docs/jezyk.md.
*/

type P = "F" | "T";
/** wariant dla ścieżki: pierwszy dla frezowania, drugi dla toczenia */
const wg = <A,>(k: P, f: A, t: A): A => (k === "F" ? f : t);

const mill = (h?: string): Block[] => [
  ...(h ? [{ t: "h" as const, x: h, id: "frezarka" }] : []),
  { t: "p", x: "Rysunek pokazuje dwie konstrukcje frezarki pionowej. W maszynie A, ze stołem krzyżowym, stół przesuwa się w osiach X i Y, a wrzeciennik w osi Z. W maszynie B, z ruchomym stojakiem, stół pozostaje nieruchomy. Stojak przemieszcza się w osiach X i Y, a wrzeciennik w osi Z." },
  { t: "p", x: "Spotyka się też inne rozwiązania, na przykład frezarki z ruchomą bramą. Nawet maszyny tego samego typu mogą różnić się tym, który zespół porusza się w danej osi." },
  { t: "diagram", id: "p1-mill" },
];
const lathe = (h?: string): Block[] => [
  ...(h ? [{ t: "h" as const, x: h, id: "tokarka" }] : []),
  { t: "p", x: "Wrzeciono tokarki obraca uchwyt, a szczęki uchwytu trzymają przedmiot. Nóż jest zamocowany w oprawce na głowicy narzędziowej. Głowica przemieszcza się na suporcie w osiach X i Z. Długi wałek można dodatkowo podeprzeć kłem konika." },
  { t: "diagram", id: "t01-machine" },
  { t: "p", x: "Oś Z jest równoległa do osi obrotu przedmiotu, a oś X jest do niej prostopadła. Na tokarkach CNC współrzędną X często programuje się jako średnicę. Ostrze odsunięte od osi obrotu o 20 mm ma wtedy współrzędną X40." },
];

const p1 = (k: P): LessonDoc => ({
  id: `${k}P.1`,
  seoOpis: wg(k,
    "Ruch główny i posuwowy na frezarce: co się obraca, co przemieszcza się w osiach X, Y i Z i dlaczego program opisuje ruch narzędzia względem przedmiotu.",
    "Ruch główny i posuwowy na tokarce: przedmiot obraca się w uchwycie, a nóż porusza się w osiach X i Z. Program opisuje ruch narzędzia względem przedmiotu."),
  slug: "p-1-obrabiarka-i-ruchy",
  title: "Obrabiarka i jej ruchy",
  minutes: 8,
  goal: "Rozpoznasz ruch główny i ruchy posuwowe na frezarce i na tokarce. Wyjaśnisz, dlaczego program opisuje ruch narzędzia względem przedmiotu.",

  theory: [
    { t: "h", x: "Ruch główny i ruch posuwowy", id: "ruchy" },
    { t: "p", x: "Podczas frezowania i toczenia wyróżnia się dwa podstawowe ruchy. **Ruch główny** nadaje prędkość potrzebną do skrawania materiału. **Ruch posuwowy** przemieszcza narzędzie względem przedmiotu obrabianego, dzięki czemu ostrze skrawa kolejne fragmenty materiału. Przedmiot obrabiany nazywamy w kursie także detalem." },
    { t: "p", x: "Przy frezowaniu i toczeniu ruch główny jest obrotowy. Przy struganiu i dłutowaniu jest prostoliniowy." },
    { t: "ul", items: [
      "**Na frezarce** ruch główny wykonuje narzędzie: wrzeciono obraca frez. Ruchy posuwowe w osiach X, Y i Z wykonują zespoły obrabiarki, takie jak stół, stojak albo wrzeciennik. Zależy to od jej konstrukcji.",
      "**Na tokarce** ruch główny wykonuje przedmiot: wrzeciono obraca uchwyt z zamocowanym prętem. Ruchy posuwowe w osiach X i Z wykonuje suport z głowicą narzędziową.",
    ] },

    // Maszyna własnej ścieżki w treści, druga w zwijanym porównaniu (#80, FP.1).
    ...(k === "F"
      ? [...mill("Które zespoły frezarki się poruszają"), { t: "more" as const, title: "Dla porównania: tokarka", blocks: lathe() }]
      : [...lathe("Które zespoły tokarki się poruszają"), { t: "more" as const, title: "Dla porównania: frezarka", blocks: mill() }]),

    { t: "h", x: "Program opisuje ruch narzędzia względem przedmiotu", id: "wzgledny" },
    { t: "p", x: "Współrzędne w programie opisują położenie narzędzia względem przedmiotu. Tak definiuje układ współrzędnych obrabiarki norma ISO 841: przedmiot traktuje się jako nieruchomy, a przemieszcza się narzędzie. Który zespół porusza się naprawdę, zależy od konstrukcji obrabiarki." },
    ...wg<Block[]>(k, [], [{ t: "p", x: "W tokarce z rysunku oba ruchy posuwowe wykonuje nóż, więc ruch suportu ma taki sam zwrot jak ruch zapisany w programie. Inaczej jest w osi, w której przesuwa się stół z przedmiotem, na przykład na frezarce." }]),
    { t: "p", x: `Na frezarkach ${wg(k, "z rysunku", "z rysunku porównawczego")} oś X+ jest skierowana w prawo, gdy patrzysz od przodu maszyny w stronę stojaka. W takim układzie osi przesunięcie stołu w lewo odpowiada ruchowi narzędzia względem przedmiotu w kierunku X+. Na innej obrabiarce sprawdź zwroty osi w jej dokumentacji.` },
    { t: "p", x: "Ten sam tor możesz więc zapisać tymi samymi współrzędnymi dla maszyn o różnej konstrukcji. Cały program trzeba jednak dostosować do konkretnej obrabiarki i jej sterowania. Dotyczy to między innymi wymiany narzędzia, korekcji i funkcji zapisywanych kodami M, takich jak włączenie wrzeciona." },
  ],

  worked: {
    title: "Co się porusza w bloku G01 X60.",
    intro: `${wg(k, "", "Przykład z frezarki. ")}Narzędzie znajduje się w położeniu X20, a następny blok programu to G01 X60. Kod G01 oznacza ruch po linii prostej z zadanym posuwem. Przy aktywnym kodzie G90 współrzędna X60 określa położenie docelowe, a nie długość ruchu.${wg(k, "", " Na tokarkach Fanuc pracujących w systemie A kod G90 ma inne znaczenie.")}`,
    data: [
      ["Maszyny", "frezarka ze stołem krzyżowym (A) i frezarka z ruchomym stojakiem (B)"],
      ["Układ osi", "oś X+ skierowana w prawo, gdy patrzysz od przodu maszyny"],
      ["Stan programu", "aktywne G90, wymiary w milimetrach, aktywny układ współrzędnych przedmiotu, posuw F zadany wcześniej"],
      ["Położenie początkowe", "X20"],
      ["Odczyt", "ekran współrzędnych przedmiotu (Fanuc ABSOLUTE, SINUMERIK WCS)"],
    ],
    steps: [
      { x: "Narzędzie ma przejść z X20 do X60. Przemieszczenie względem przedmiotu wynosi 60 − 20 = 40 mm w kierunku X+.", code: "G01 X60." },
      { x: "W maszynie A wrzeciennik nie porusza się w osi X. Stół z przedmiotem przesuwa się o 40 mm w lewo." },
      { x: "W maszynie B stół pozostaje nieruchomy. Stojak z wrzeciennikiem przesuwa się o 40 mm w prawo." },
      { x: "Na obu maszynach odczyt X w układzie współrzędnych przedmiotu zmienia się z 20 na 60. W układzie maszynowym liczby są inne, ale zmiana również wynosi 40 mm." },
    ],
    result: "Na każdej z tych maszyn porusza się inny zespół, ale zapis ruchu w programie i odczyt względem przedmiotu są takie same. Gdyby narzędzie było w położeniu X50, ten sam blok przemieściłby je tylko o 10 mm.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Rozpoznaj ruchy tokarki i frezarki.",
      questions: [
        { kind: "choice", q: "Który element tokarki wykonuje ruch główny?", options: ["suport z głowicą i nożem", "wrzeciono z uchwytem i przedmiotem", "konik z kłem obrotowym", "łoże z prowadnicami"], answer: 1, why: "Na tokarce obraca się przedmiot zamocowany w uchwycie. Suport z nożem wykonuje ruchy posuwowe." },
        { kind: "choice", q: "Oś X+ frezarki ze stołem krzyżowym jest skierowana w prawo, gdy patrzysz od przodu maszyny. Program przemieszcza narzędzie w kierunku X−. W którą stronę przesuwa się stół?", options: ["w lewo", "w prawo", "pozostaje nieruchomy, przesuwa się wrzeciennik", "w górę"], answer: 1, why: "Narzędzie ma się przemieścić względem przedmiotu w lewo, więc stół z przedmiotem przesuwa się w prawo." },
        { kind: "choice", q: "Który zespół przemieszcza się w osi X we frezarce z ruchomym stojakiem?", options: ["stół", "imadło", "stojak z wrzeciennikiem", "żaden, oś X istnieje tylko w programie"], answer: 2, why: "W tej konstrukcji stół pozostaje nieruchomy, a w osi X przemieszcza się stojak razem z wrzeciennikiem." },
      ],
    },
  ],

  pitfalls: [
    { title: "Kierunek ruchu stołu wzięty za kierunek osi", x: "Stół frezarki z rysunku przesuwa się w lewo, a operator uznaje to za ruch w kierunku X−. Narzędzie przemieszcza się jednak względem przedmiotu w kierunku X+. Przy ręcznym sterowaniu osiami taka pomyłka może spowodować ruch w przeciwnym kierunku." },
    { title: "Przyzwyczajenie do jednej maszyny", x: "Przed pracą na nowej obrabiarce sprawdź, które zespoły poruszają się w poszczególnych osiach. Zapis toru może być taki sam, ale przemieszczają się inne elementy i w innych miejscach może dojść do kolizji." },
  ],

  quiz: [
    { kind: "choice", q: "Który element frezarki wykonuje ruch główny?", options: ["wrzeciono z zamocowanym narzędziem", "stół z przedmiotem", "wrzeciennik przemieszczający się w osi Z", "imadło z przedmiotem"], answer: 0, why: "Ruch główny to obrót wrzeciona z frezem. Przemieszczenia stołu, stojaka i wrzeciennika podczas skrawania to ruchy posuwowe." },
    { kind: "choice", q: "Wałek jest zamocowany w uchwycie tokarki. Co wykonuje ruch główny podczas toczenia?", options: ["nóż zamocowany w oprawce", "suport z głowicą narzędziową", "wałek obracany przez wrzeciono", "konik podpierający wałek"], answer: 2, why: "Na tokarce wrzeciono obraca uchwyt z przedmiotem, a nóż na suporcie wykonuje ruchy posuwowe." },
    { kind: "choice", q: "Co opisują współrzędne w programie?", options: ["położenie stołu względem łoża", "położenie narzędzia względem przedmiotu", "kąt obrotu wrzeciona", "położenie imadła na stole"], answer: 1, why: "Program opisuje położenie narzędzia względem przedmiotu, który traktuje się jako nieruchomy (ISO 841). Nie zależy to od tego, który zespół obrabiarki się przemieszcza." },
    { kind: "choice", q: "Oś X+ frezarki ze stołem krzyżowym jest skierowana w prawo, gdy patrzysz od przodu maszyny. Stół przesunął się o 30 mm w prawo. Jak przemieściło się narzędzie względem przedmiotu?", options: ["o 30 mm w kierunku X+", "o 30 mm w kierunku X−", "o 30 mm w kierunku Y+", "o 30 mm w kierunku Z−"], answer: 1, why: "Przedmiot przesunął się ze stołem w prawo, więc narzędzie przemieściło się względem niego w lewo, czyli w kierunku X−." },
    { kind: "choice", q: "W których osiach porusza się nóż tokarki dwuosiowej?", options: ["X i Z", "X i Y", "tylko Z", "Y i Z"], answer: 0, why: "Suport z głowicą narzędziową porusza się w osi X, prostopadłej do osi obrotu przedmiotu, i w osi Z, która jest do niej równoległa." },
  ],

  summary: [
    "Ruch główny na frezarce wykonuje narzędzie, a na tokarce przedmiot. Ruchy posuwowe wykonują zespoły takie jak stół, stojak, wrzeciennik albo suport.",
    "To, który zespół porusza się w danej osi, zależy od konstrukcji obrabiarki.",
    "Program opisuje ruch narzędzia względem przedmiotu. Jeżeli w danej osi przesuwa się stół, jego ruch ma przeciwny zwrot.",
  ],

  sources: [
    { id: "iso841", where: "ruch narzędzia względem nieruchomego przedmiotu, kierunki osi frezarki pionowej i tokarki" },
    { id: "haas-workbook", where: "osie maszyny, ruch stołu i wrzeciona, punkt zerowy maszyny", loc: "s. 1–8 (PDF 7–14)" },
    { id: "fanuc", where: "ruch prostoliniowy G01 i wymiary absolutne G90, systemy kodów tokarki, programowanie osi X w średnicy", loc: "rozdz. 3.1, tab. 3.1, s. 71 i 73; rozdz. 3.2, tab. 3.2, s. 75–78; parametr 1006#3 DIA, rozdz. 7.2.7, s. 166" },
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
  seoOpis: wg(k,
    "Zespół narzędziowy na frezarce: długość narzędzia L a wysięg, punkt programowany, G43 i rejestr H, geometria i zużycie. Skąd biorą się kolizje oprawki.",
    "Zespół narzędziowy: oprawka, długość narzędzia a wysięg, punkt programowany, korekcja geometrii i zużycia oraz nóż tokarski z wymienną płytką."),
  slug: "p-2-zespol-narzedziowy",
  title: "Zespół narzędziowy",
  minutes: 9,
  goal: "Nazwiesz elementy zespołu narzędziowego i odróżnisz długość narzędzia od wysięgu. Wyjaśnisz, dlaczego oprawka może zderzyć się z mocowaniem mimo poprawnego toru w programie.",

  theory: [
    { t: "h", x: "Budowa zespołu narzędziowego", id: "zespol" },
    { t: "p", x: "**Zespół narzędziowy** składa się z narzędzia skrawającego i elementów, które służą do jego zamocowania. Na frezarce jest to przede wszystkim **oprawka narzędziowa**. Gotowy zespół mocujesz we **wrzecionie**, które jest częścią obrabiarki, a nie zespołu narzędziowego." },
    { t: "p", x: "Frez ma **część chwytową**, mocowaną w oprawce, i **część roboczą** z ostrzami." },
    ...wg<Block[]>(k, [], [{ t: "p", x: "Na tokarce nóż mocujesz w oprawce na głowicy narzędziowej. Na wrzecionie zamocowany jest uchwyt z przedmiotem. Rysunek pokazuje zespół frezarski, bo łatwo na nim odróżnić długość od wysięgu." }]),
    { t: "diagram", id: "p2-assembly" },

    { t: "h", x: "Długość narzędzia i wysięg", id: "dlugosc" },
    { t: "p", x: "**Długość narzędzia L** to odległość mierzona wzdłuż osi narzędzia od przyjętej płaszczyzny odniesienia do punktu programowanego. **Wysięg** to długość odcinka narzędzia, który wystaje z oprawki. Tych pojęć nie można stosować zamiennie:" },
    { t: "ul", items: [
      "długość L jest potrzebna sterowaniu, żeby wyznaczyć położenie punktu programowanego,",
      "wysięg wpływa na sztywność, ugięcie i drgania narzędzia, na dostęp do obrabianych powierzchni i na ryzyko kolizji oprawki z mocowaniem.",
    ] },
    { t: "p", x: "W kursie przyjmujemy, że płaszczyzną odniesienia **N** jest czoło wrzeciona, tak jak na rysunku. Na konkretnej obrabiarce zależy ona od złącza narzędziowego, sposobu pomiaru i ustawień sterowania." },
    { t: "p", x: "Długość mierzysz na przyrządzie do ustawiania narzędzi albo na obrabiarce i wpisujesz do tabeli korekcji. Na frezarce ze sterowaniem typu Fanuc lub Haas korekcję długości włączasz kodem [[G43]]. Adres H wskazuje rejestr, w którym długość jest zapisana. H1 oznacza więc rejestr numer 1, a nie długość 1 mm." },
    { t: "p", x: "W natywnym języku SINUMERIK nie ma kodu G43. Korekcja działa razem z wybranym narzędziem T i numerem ostrza D. Kod G43 z adresem H przyjmuje dopiero tryb ISO tego sterowania." },
    ...wg<Block[]>(k, [], [{ t: "p", x: "Nóż tokarski ma osobne korekcje w osi X i w osi Z. Na tokarce ze sterowaniem typu Fanuc wybierasz je razem z narzędziem słowem T, na przykład T0101, a nie kodem G43." }]),
    { t: "note", kind: "info", x: "W przykładach długość L jest dodatnia, a położenie płaszczyzny odniesienia liczysz w układzie współrzędnych przedmiotu: N = Z punktu programowanego + L. W układzie maszynowym ta liczba jest inna, bo zależy też od przesunięcia punktu zerowego." },

    { t: "h", x: "Punkt programowany narzędzia", id: "punkt" },
    { t: "p", x: `Współrzędne w programie określają położenie **punktu programowanego** narzędzia. W przypadku freza walcowo-czołowego jest to zwykle punkt na osi freza, w płaszczyźnie jego czoła. W przypadku wiertła jest to jego wierzchołek.${wg(k, "", " W przypadku noża tokarskiego jest to teoretyczny wierzchołek ostrza.")} Po włączeniu korekcji promienia program opisuje kontur przedmiotu, a sterowanie wyznacza tor narzędzia. Ten temat ma osobne lekcje.` },
    { t: "p", x: "Sprawdzenie toru tego punktu nie wystarcza do wykluczenia kolizji. Razem z nim przemieszcza się cały zespół narzędziowy. Uwzględnij więc także średnicę narzędzia, wymiary oprawki i wrzeciona oraz położenie elementów mocujących przedmiot." },
    { t: "p", x: "Dobieraj możliwie mały wysięg, który umożliwia wykonanie obróbki z odpowiednim zapasem względem przeszkód. Zbyt duży wysięg zmniejsza sztywność zespołu narzędziowego. Zbyt mały może doprowadzić do zderzenia oprawki z mocowaniem." },

    { t: "h", x: "Korekcja geometrii i korekcja zużycia", id: "geometria" },
    { t: "p", x: "Tabela korekcji ma zwykle dwie grupy wartości. **Wartości geometryczne** opisują wymiary narzędzia, na przykład jego długość oraz promień albo średnicę. **Korekcja zużycia** to niewielka poprawka, którą wprowadzasz na przykład po pomiarze przedmiotu. Podstawowe dane geometryczne pozostają wtedy bez zmian." },
    { t: "p", x: "W sterowaniu Haas długość wpisujesz w polu Length Geometry, a jej zużycie w polu H (Length) Wear. Nazwy pól i sposób stosowania korekcji zależą od układu sterowania." },

    { t: "h", x: "Podstawowe narzędzia", id: "rodzaje" },
    { t: "ul", items: [
      "**Frez walcowo-czołowy** ma ostrza na obwodzie i na czole. Służy do frezowania konturów, kieszeni i płaszczyzn.",
      "**Frez kulisty** ma część roboczą zakończoną półkulą. Służy do obróbki powierzchni krzywoliniowych.",
      "**Wiertło do punktowania**, nazywane też nawiertakiem NC, wykonuje płytkie nawiercenie. Ułatwia ono rozpoczęcie wiercenia we właściwym miejscu. Kąt wierzchołkowy dobierasz według zaleceń producenta narzędzi.",
      "**Nawiertak do nakiełków** wykonuje nakiełek, czyli gniazdo, w którym opiera się kieł tokarki. To inne zastosowanie niż punktowanie.",
      "**Wiertło kręte** służy do wiercenia otworów.",
      "**Gwintownik maszynowy** wykonuje gwint w otworze o odpowiednio dobranej średnicy.",
      "**Nóż tokarski składany** ma oprawkę i wymienną płytkę skrawającą, której wierzchołek jest zaokrąglony promieniem naroża. Stosuje się też noże jednolite i lutowane.",
    ] },
  ],

  worked: {
    title: "Dwa narzędzia o różnej długości na wysokości Z5",
    intro: `${wg(k, "", "Przykład z frezarki. ")}Frez T1 ma długość L = 85,2 mm, a wiertło T3 ma długość L = 102,7 mm. Punkt programowany każdego z nich ma znaleźć się 5 mm nad górną powierzchnią przedmiotu, czyli na Z5. Na jakiej wysokości będzie wtedy czoło wrzeciona?`,
    data: [
      ["Płaszczyzna odniesienia", "czoło wrzeciona N, zgodnie z umową przyjętą w kursie"],
      ["T1", "frez walcowo-czołowy, L = 85,2 mm, punkt programowany na osi, w płaszczyźnie czoła"],
      ["T3", "wiertło, L = 102,7 mm, punkt programowany w wierzchołku"],
      ["Punkt zerowy", "Z0 na górnej powierzchni przedmiotu"],
      ["Obliczenie", "N = Z punktu programowanego + L"],
    ],
    steps: [
      { x: "W programie zapisujesz dla obu narzędzi tę samą współrzędną.", code: "Z5." },
      { x: "Po zamocowaniu freza T1 czoło wrzeciona znajdzie się 5 + 85,2 = 90,2 mm nad powierzchnią Z0." },
      { x: "Po zamocowaniu wiertła T3 znajdzie się 5 + 102,7 = 107,7 mm nad powierzchnią Z0, czyli o 17,5 mm wyżej." },
      { x: "Obie wysokości są obliczone w układzie współrzędnych przedmiotu. Nie są to wartości, które zobaczysz na ekranie układu maszynowego." },
      { x: "Sterowanie wykonuje te obliczenia samo, jeżeli długości są wpisane do tabeli korekcji, a korekcja długości jest włączona." },
    ],
    result: "Ta sama współrzędna Z w programie daje dwa różne położenia wrzeciona. Bez poprawnej długości narzędzia sterowanie nie wyznaczy właściwego położenia punktu programowanego.",
  },

  practice: [
    {
      kind: "drill",
      intro: "Oblicz wysokości i ułóż elementy w kolejności.",
      questions: [
        { kind: "gap", q: "Frez ma długość L = 92,5 mm. Jego punkt programowany ma znaleźć się na Z10. Jaką współrzędną Z w układzie przedmiotu będzie miało czoło wrzeciona N?", template: "Z{0}", answers: [["102.5", "102,5"]], why: "N = Z punktu programowanego + L = 10 + 92,5 = 102,5." },
        { kind: "choice", q: "Frez obrabia kontur na Z−12 obok docisku, którego górna powierzchnia leży na Z10. Oprawka ⌀32 mm jest szersza od freza i przechodzi nad dociskiem. Przy jakim wysięgu czoło oprawki minie docisk?", options: ["przy 30 mm", "przy 20 mm", "przy 15 mm", "przy każdym, bo frez przechodzi obok docisku"], answer: 0, why: "Współrzędna Z czoła oprawki to Z punktu programowanego plus wysięg. Przy 30 mm wynosi −12 + 30 = 18, czyli 8 mm ponad dociskiem. Przy 20 mm wynosi 8, a przy 15 mm wynosi 3, więc oprawka zderzy się z dociskiem. Obliczenie obejmuje tylko czoło oprawki, resztę zespołu sprawdzasz osobno." },
        { kind: "order", q: "Ułóż elementy w kolejności od wrzeciona obrabiarki do punktu programowanego freza.", items: ["część robocza freza", "wrzeciono obrabiarki", "część chwytowa freza", "oprawka narzędziowa"], answer: [1, 3, 2, 0], why: "Zespół narzędziowy mocowany we wrzecionie zaczyna się od oprawki. W oprawce jest zamocowana część chwytowa freza, a dalej znajduje się część robocza z ostrzami." },
      ],
    },
  ],

  pitfalls: [
    { title: "Zbyt mały wysięg obok wysokiego mocowania", x: "Frez schodzi na głębokość obok docisku, a szersza od niego oprawka opuszcza się razem z nim. Tor w programie jest poprawny, ale oprawka zderza się z dociskiem. Dobierz wysięg tak, aby oprawka mijała elementy mocujące z zapasem.", danger: true },
    { title: "Numer rejestru pomylony z długością", x: "W sterowaniach typu Fanuc H1 oznacza numer rejestru korekcji, a nie długość narzędzia. Długość, na przykład 85,2 mm, jest zapisana w tym rejestrze. Przy błędnym numerze sterowanie zastosuje niewłaściwą wartość i może dojść do kolizji.", danger: true },
  ],

  quiz: [
    { kind: "choice", q: "Którą odległość nazywamy w kursie długością narzędzia L?", options: ["od górnej powierzchni przedmiotu do czoła wrzeciona", "od czoła wrzeciona N do punktu programowanego", "od czoła oprawki do punktu programowanego", "od stołu do punktu programowanego"], answer: 1, why: "W kursie długość liczysz od czoła wrzeciona N. Odcinek narzędzia od czoła oprawki to wysięg." },
    { kind: "choice", q: "Gdzie zwykle leży punkt programowany freza walcowo-czołowego?", options: ["na osi oprawki, w połowie jej wysokości", "na osi freza, w płaszczyźnie jego czoła", "na osi wrzeciona, w płaszczyźnie N", "na obwodzie freza, w połowie długości ostrza"], answer: 1, why: "Współrzędne w programie określają zwykle położenie punktu na osi freza, w płaszczyźnie jego czoła." },
    { kind: "choice", q: "Tor punktu programowanego omija docisk. Dlaczego mimo to może dojść do kolizji?", options: ["bo sterowanie pomija korekcję długości w pobliżu docisku", "bo oprawka albo wrzeciono są szersze od narzędzia i mogą uderzyć w docisk", "bo wierzchołek narzędzia porusza się szybciej niż oprawka", "bo współrzędne określają położenie środka oprawki"], answer: 1, why: "Współrzędne określają położenie jednego punktu, ale przemieszcza się cały zespół narzędziowy razem z wrzecionem." },
    { kind: "choice", q: "Co zwykle wprowadzasz jako korekcję zużycia długości?", options: ["całą zmierzoną długość narzędzia", "niewielką poprawkę do zmierzonej długości", "numer gniazda narzędzia w magazynie", "prędkość obrotową wrzeciona"], answer: 1, why: "Zmierzoną długość zapisujesz jako wartość geometryczną, a korekcja zużycia to niewielka poprawka. Nazwy pól zależą od układu sterowania." },
    { kind: "choice", q: "Który element frezarki wykonuje ruch główny?", options: ["stół z zamocowanym przedmiotem", "wrzeciono z zamocowanym narzędziem", "wrzeciennik poruszający się w osi Z", "imadło z przedmiotem"], answer: 1, why: "Ruch główny frezarki to obrót wrzeciona z narzędziem.", review: `${k}P.1` },
  ],

  summary: [
    "Zespół narzędziowy tworzą narzędzie skrawające i elementy mocujące, przede wszystkim oprawka. Wrzeciono jest częścią obrabiarki.",
    "Długość L liczysz od płaszczyzny odniesienia do punktu programowanego. Wysięg to odcinek narzędzia, który wystaje z oprawki.",
    ...wg(k, [], ["Nóż tokarski ma osobne korekcje w osiach X i Z. W sterowaniach typu Fanuc wybierasz je słowem T."]),
    "Program określa położenie punktu programowanego, ale zderzyć może się każdy element zespołu narzędziowego. Dobieraj możliwie mały wysięg z zapasem względem przeszkód.",
  ],

  sources: [
    { id: "haas-basic", where: "pola Length Geometry, H (Length) Wear i Diameter Geometry w tabeli narzędzi", loc: "s. 39" },
    { id: "kuryjanski", where: "budowa narzędzia: część chwytowa i robocza", loc: "s. 26–29" },
    { id: "fanuc", where: wg(k, "G43 H, korekcja długości z rejestru", "G43 H na frezarce, funkcja T i korekcje geometrii na tokarce"), loc: wg(k, "rozdz. 4, s. 85", "rozdz. 4, s. 85; ekran korekcji, rozdz. 1.6.1, s. 31") },
    { id: "sinumerik", where: "korekcja narzędzia w języku natywnym: narzędzie T i ostrze D" },
    { id: "sinumerik-iso-m", where: "tryb ISO: długość pod adresem H, promień pod adresem D, kody G43, G44 i G49" },
    { id: "titan-nawiertaki", where: "wiertła do punktowania: kąt dobiera się do kąta wiertła" },
    { id: "din333", where: "nawiertaki do nakiełków 60°" },
    { id: "haas-sk40-er32", where: "wymiary oprawki ER32 na rysunku zespołu narzędziowego" },
    { id: "hoffmann-frez-10", where: "wymiary freza ⌀10 na rysunku" },
  ],
});

const p3 = (k: P): LessonDoc => ({
  id: `${k}P.3`,
  seoOpis: wg(k,
    "Przed pierwszym uruchomieniem programu na frezarce: punkt zerowy W i G54, ustalenie i mocowanie w imadle, głębokość obróbki względem szczęk.",
    "Przed pierwszym uruchomieniem programu na tokarce: punkt zerowy na osi obrotu i czole przedmiotu, mocowanie w uchwycie, korekcje narzędzi."),
  slug: "p-3-ustawienie-przedmiotu",
  title: "Ustawienie przedmiotu",
  minutes: 9,
  goal: "Wymienisz czynności przygotowawcze przed pierwszym uruchomieniem programu. Odróżnisz bazę wymiarową od punktu zerowego i sprawdzisz głębokość obróbki względem szczęk imadła.",

  theory: [
    { t: "h", x: "Baza wymiarowa i punkt zerowy przedmiotu", id: "baza" },
    { t: "p", x: "**Baza wymiarowa** to powierzchnia, krawędź albo oś, od której podano wymiary na rysunku wykonawczym. [[zero detalu|Punkt zerowy przedmiotu]] **W** to konkretny punkt: początek układu współrzędnych używanego w programie. Zwykle wybierasz go w powiązaniu z bazami wymiarowymi, żeby łatwiej odczytywać i programować wymiary." },
    { t: "p", x: wg(k,
      "Na frezarce jest to często narożnik albo środek górnej powierzchni przedmiotu. Na tokarce jest to zwykle punkt przecięcia osi obrotu z powierzchnią czołową przedmiotu.",
      "Na tokarce jest to zwykle punkt przecięcia osi obrotu z powierzchnią czołową przedmiotu. Na frezarce jest to często narożnik albo środek górnej powierzchni.") },
    { t: "p", x: "Obrabiarka ma też własny, stały **punkt zerowy maszyny**. Po zamocowaniu przedmiotu wyznaczasz położenie punktu W względem niego. Wynik wpisujesz do rejestru **przesunięcia punktu zerowego**, na przykład [[G54–G59|G54]]. Sterowanie przelicza dzięki temu współrzędne z programu na położenie w układzie maszynowym." },

    { t: "h", x: "Ustalenie, podparcie i mocowanie przedmiotu", id: "mocowanie" },
    { t: "p", x: "**Ustalenie** określa położenie przedmiotu na obrabiarce. **Podparcie** przejmuje obciążenie i ogranicza ugięcie przedmiotu. **Mocowanie** utrzymuje ustalone położenie podczas obróbki. Jeden element może pełnić kilka z tych funkcji." },
    ...wg<Block[]>(k, [
      { t: "p", x: "Na frezarce przedmiot mocujesz często w imadle maszynowym na podkładkach równoległych:" },
      { t: "ul", items: [
        "szczęka stała jest powierzchnią ustalającą, do której przylega przedmiot,",
        "podkładki podpierają przedmiot i wyznaczają jego wysokość,",
        "szczęka ruchoma wywiera siłę mocującą i dociska przedmiot do szczęki stałej,",
        "zderzak boczny, nazywany też oporem, ustala położenie przedmiotu wzdłuż szczęk.",
      ] },
      { t: "p", x: "Bez zderzaka szczęki i podkładki nie wyznaczają położenia wzdłuż szczęk. Dociśnięcie szczęki nie gwarantuje też, że przedmiot przylega do podkładek, dlatego sprawdź to po zamocowaniu." },
      { t: "p", x: "Szczęki i dociski wystają poza przedmiot. Sprawdź względem nich głębokość obróbki i drogi przejazdów." },
    ], [
      { t: "p", x: "Na tokarce przedmiot mocujesz często w uchwycie samocentrującym:" },
      { t: "ul", items: [
        "szczęki ustalają oś przedmiotu i jednocześnie go mocują,",
        "zderzak w uchwycie, nazywany też oporem, ustala położenie przedmiotu wzdłuż osi Z,",
        "kieł konika podpiera koniec długiego wałka.",
      ] },
      { t: "p", x: "Szczęki wystają poza przedmiot i obracają się razem z nim. Sprawdź, na jaką odległość zbliżają się do nich nóż i jego oprawka." },
      { t: "p", x: "Na frezarce przedmiot mocujesz często w imadle maszynowym. Szczęka stała ustala jego położenie, podkładki go podpierają, a szczęka ruchoma wywiera siłę mocującą. Takie zamocowanie pokazują rysunek i przykład w tej lekcji." },
    ]),
    { t: "diagram", id: "p3-setup" },

    { t: "h", x: "Przed pierwszym uruchomieniem", id: "lista" },
    { t: "p", x: "Lista obejmuje tylko część przygotowania. Nie zastępuje instrukcji obrabiarki ani procedur obowiązujących w zakładzie." },
    { t: "ul", items: [
      wg(k, "Przedmiot jest ustalony, przylega do podkładek i jest zamocowany.", "Przedmiot jest ustalony i zamocowany w uchwycie, a długi wałek podparty kłem."),
      "Położenie punktu zerowego jest wyznaczone po zamocowaniu i wpisane do rejestru przesunięcia, na przykład G54.",
      wg(k, "Długości i pozostałe korekcje narzędzi są zmierzone i wpisane do tabeli.", "Korekcje noży w osiach X i Z są zmierzone i wpisane do tabeli."),
      wg(k, "Bezpieczna wysokość przejazdu nad przedmiotem i elementami mocującymi jest wyznaczona.", "Bezpieczne położenie do wymiany narzędzia jest wyznaczone, z dala od przedmiotu, uchwytu i konika."),
      "Program jest dostosowany do danego układu sterowania i trybu programowania.",
      "Program i drogi przejazdów są sprawdzone, na przykład w symulacji.",
    ] },
    { t: "p", x: "Pierwsze uruchomienie prowadzisz pod kontrolą. Ograniczasz prędkość ruchów szybkich i włączasz pracę blok po bloku, w której sterowanie zatrzymuje program po każdym bloku. Posuw regulujesz pokrętłem albo przyciskami na pulpicie. Żadna z tych funkcji sama nie gwarantuje pracy bez kolizji, a ich działanie zależy od obrabiarki." },
  ],

  worked: {
    title: "Głębokość obróbki a wysokość szczęk imadła",
    intro: `${wg(k, "", "Przykład z frezarki. ")}Płytka o wymiarach 80 × 50 × 20 mm leży w imadle na podkładkach. Szczęki obejmują jej dolne 14 mm. Kontur zewnętrzny należy obrobić frezem ⌀12 mm na głębokość 5 mm. Na części toru frez przechodzi nad szczęką. Zmień głębokość na rysunku i sprawdź, kiedy dojdzie do kolizji.`,
    data: [
      ["Przedmiot", "płytka 80 × 50 × 20 mm, szczęki obejmują dolne 14 mm"],
      ["Punkt zerowy W", "lewy przedni narożnik górnej powierzchni, na której leży Z0"],
      ["Narzędzie", "frez ⌀12 mm prowadzony tuż obok płytki"],
      ["Założenie", "porównujesz tylko czoło freza i górną powierzchnię szczęk"],
    ],
    fig: "p3-glebokosc",
    steps: [
      { x: "Płytka wystaje ponad szczęki o 20 − 14 = 6 mm. Górna powierzchnia szczęk ma więc współrzędną Z−6." },
      { x: "Przy obróbce na Z−5 między czołem freza a szczęką pozostaje geometryczny odstęp 1 mm.", code: "G01 Z-5." },
      { x: "Taki odstęp nie oznacza jeszcze bezpiecznej obróbki. Sprawdź kształt szczęk, wymiary narzędzia i oprawki, dokładność ustawienia oraz wymagany zapas bezpieczeństwa." },
      { x: "Przy obróbce na Z−8 frez zagłębiłby się w szczękę na 2 mm na odcinku toru, który przebiega nad nią. Obróbka na taką głębokość wymaga zmiany sposobu zamocowania płytki." },
      { x: "Między operacjami przemieszczasz narzędzie na wcześniej wyznaczonej bezpiecznej wysokości przejazdu. W tym przykładzie może to być Z50 w układzie przedmiotu, jeżeli zakres ruchu osi na to pozwala i na drodze nie ma przeszkód." },
    ],
    result: `Głębokość obróbki sprawdzasz razem ze sposobem zamocowania przedmiotu. Górna powierzchnia szczęk leży tu na Z−6, więc przy Z−5 pozostaje odstęp 1 mm. Przy Z−8 frez zderzyłby się ze szczęką na odcinku toru, który przebiega nad nią.${wg(k, "", " Na tokarce w ten sam sposób porównujesz najdalsze położenie noża z położeniem szczęk uchwytu.")}`,
  },

  practice: [
    {
      kind: "drill",
      intro: "Oblicz położenie szczęk i ułóż czynności w kolejności.",
      questions: [
        { kind: "gap", q: "Płytka ma wysokość 25 mm, a szczęki imadła obejmują jej dolne 18 mm. Z0 znajduje się na górnej powierzchni płytki. Jaką współrzędną Z ma górna powierzchnia szczęk?", template: "Z{0}", answers: [["-7", "−7"]], why: "Płytka wystaje ponad szczęki o 25 − 18 = 7 mm. Z0 znajduje się na jej górnej powierzchni, więc górna powierzchnia szczęk ma współrzędną Z−7." },
        { kind: "order", q: "Ułóż czynności w kolejności, od zamocowania przedmiotu do pierwszego uruchomienia programu.", items: ["wyznacz punkt zerowy przedmiotu i wpisz przesunięcie do rejestru", "przeprowadź kontrolowane pierwsze uruchomienie", "zamocuj przedmiot", "sprawdź program, korekcje narzędzi, mocowanie i drogi przejazdów"], answer: [2, 0, 3, 1], why: "Punkt zerowy wyznaczasz na zamocowanym przedmiocie. Dane, program i drogi przejazdów sprawdzasz, gdy wszystko jest już wpisane. Dopiero potem prowadzisz kontrolowane uruchomienie, zgodnie z instrukcją obrabiarki i procedurami zakładu." },
        wg<Question>(k,
          { kind: "choice", q: "Przedmiot leży w imadle na podkładkach równoległych. Który element wyznacza jego wysokość i podpiera go od dołu?", options: ["podkładki równoległe", "szczęka ruchoma", "zderzak boczny", "śruba imadła"], answer: 0, why: "Podkładki podpierają przedmiot i wyznaczają jego wysokość. Szczęka ruchoma wywiera siłę mocującą, a zderzak boczny ustala położenie wzdłuż szczęk." },
          { kind: "choice", q: "Wałek jest zamocowany w uchwycie samocentrującym. Co ustala położenie jego osi?", options: ["szczęki uchwytu", "zderzak w uchwycie", "głowica narzędziowa", "suport"], answer: 0, why: "Szczęki centrują wałek i jednocześnie go mocują. Zderzak ustala położenie wzdłuż osi Z." }),
      ],
    },
  ],

  pitfalls: [
    { title: "Punkt zerowy wyznaczony przed zamocowaniem", x: "Położenie punktu zerowego było już zmierzone, a przedmiot przesunął się podczas mocowania. Obrabiane powierzchnie mogą powstać w niewłaściwym położeniu." },
    wg(k,
      { title: "Głębokość obróbki bez sprawdzenia szczęk", x: "Kontur zewnętrzny sięga poniżej górnej powierzchni szczęk, więc frez zderza się z imadłem tam, gdzie przechodzi nad szczęką. Od wysokości przedmiotu odejmij wysokość części objętej szczękami, a od otrzymanej wartości wymagany zapas bezpieczeństwa.", danger: true },
      { title: "Długość toczenia bez sprawdzenia szczęk", x: "Program prowadzi nóż zbyt blisko uchwytu, więc nóż albo jego oprawka zderza się z obracającymi się szczękami. Porównaj najdalsze położenie noża w osi Z z położeniem szczęk i uwzględnij wymagany zapas bezpieczeństwa.", danger: true }),
    { title: "Praca blok po bloku zamiast sprawdzenia programu", x: "Praca blok po bloku zatrzymuje program dopiero po wykonaniu bloku, więc nie zapobiegnie kolizji w trakcie ruchu. Najpierw sprawdź program, korekcje i drogi przejazdów.", danger: true },
  ],

  quiz: [
    { kind: "gap", q: "Płytka ma wysokość 20 mm, a szczęki imadła obejmują jej dolne 12 mm. Z0 znajduje się na górnej powierzchni płytki. Jaką współrzędną Z ma górna powierzchnia szczęk?", template: "Z{0}", answers: [["-8", "−8"]], why: "Płytka wystaje ponad szczęki o 20 − 12 = 8 mm. Z0 znajduje się na jej górnej powierzchni, więc górna powierzchnia szczęk ma współrzędną Z−8." },
    { kind: "choice", q: "Co zapisujesz w rejestrze przesunięcia G54?", options: ["długość narzędzia liczoną od czoła wrzeciona", "położenie punktu zerowego przedmiotu w układzie maszynowym", "położenie punktu programowanego względem oprawki", "wysokość szczęk imadła nad powierzchnią stołu"], answer: 1, why: "Rejestr przechowuje położenie punktu zerowego przedmiotu w układzie maszynowym. Na tej podstawie sterowanie przelicza współrzędne z programu." },
    { kind: "choice", q: "Kiedy wyznaczasz punkt zerowy przedmiotu?", options: ["przed zamocowaniem przedmiotu", "po zamocowaniu przedmiotu", "po pierwszym wykonaniu programu", "nie trzeba go wyznaczać, sterowanie robi to samo"], answer: 1, why: "Przedmiot może przesunąć się podczas mocowania, dlatego punkt zerowy wyznaczasz dopiero potem." },
    { kind: "choice", q: "Z0 znajduje się na górnej powierzchni płytki, a górna powierzchnia szczęk na Z−6. Co się stanie, gdy frez obrabiający kontur na Z−8 przejdzie nad szczęką?", options: ["minie szczękę z odstępem 2 mm", "zagłębi się w szczękę na 2 mm", "zatrzyma się na Z−6", "pozostawi 2 mm materiału na płytce"], answer: 1, why: "Z−8 leży 2 mm poniżej górnej powierzchni szczęk, więc na tym odcinku toru dojdzie do kolizji." },
    { kind: "choice", q: "Czym różni się długość narzędzia L od wysięgu?", options: ["niczym, to dwie nazwy tej samej wielkości", "długość liczysz od płaszczyzny odniesienia, a wysięg od czoła oprawki", "długość dotyczy tylko wierteł, a wysięg tylko frezów", "długość liczysz od czoła oprawki, a wysięg od płaszczyzny odniesienia"], answer: 1, why: "Długość L liczysz od płaszczyzny odniesienia, w kursie od czoła wrzeciona N. Wysięg to odcinek narzędzia, który wystaje z oprawki.", review: `${k}P.2` },
  ],

  summary: [
    "Punkt zerowy W to początek układu współrzędnych przedmiotu. Wybierasz go w powiązaniu z bazami wymiarowymi, a jego położenie wyznaczasz po zamocowaniu i wpisujesz do rejestru przesunięcia.",
    "Ustalenie określa położenie przedmiotu, podparcie przejmuje obciążenie, a mocowanie utrzymuje przedmiot w ustalonym położeniu.",
    wg(k, "Głębokość obróbki i przejazdy sprawdzasz względem szczęk, docisków i całego zespołu narzędziowego.", "Położenie noża i przejazdy sprawdzasz względem szczęk uchwytu, przedmiotu i konika."),
    "Pierwsze uruchomienie poprzedza sprawdzenie programu, korekcji i mocowania. Praca blok po bloku nie zastępuje tej kontroli.",
  ],

  sources: [
    { id: "haas-basic", where: "przesunięcia punktu zerowego G54–G59 i G154 P1–P99, współrzędne zera przedmiotu", loc: "s. 43" },
    { id: "fanuc", where: "G54–G59, wybór układu współrzędnych przedmiotu", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 87" },
    { id: "carrlane-bazowanie", where: "elementy ustalające wyznaczają położenie przedmiotu, a docisk utrzymuje z nimi kontakt" },
    { id: "sbctc-frezarka", where: "szczęka stała i ruchoma imadła, przyleganie przedmiotu do podkładek" },
    ...wg(k, [], [
      { id: "ctemag-oporka", where: "zderzak w uchwycie ustala położenie części w osi Z" },
      { id: "cim-dlugie-walki", where: "konik podpiera koniec długiego przedmiotu" },
    ]),
    { id: "wpi-haas", where: "pierwsze uruchomienie: symulacja na ekranie, ruch szybki 5% albo 25%, kontrola pozostałej drogi", loc: "s. 17–20" },
    { id: "haas-trident-pulpit", where: "praca blok po bloku, symulacja, regulacja posuwu i ruchu szybkiego" },
  ],
});

export const podstawy = (k: P): LessonDoc[] => [p1(k), p2(k), p3(k)];
