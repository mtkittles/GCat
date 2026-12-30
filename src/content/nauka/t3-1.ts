import type { LessonDoc } from "@/lib/lesson";
import { T3_HEAD, T3_TAIL } from "./t3-common";

const pass = `G00 X36.4
G01 Z-54.8 F0.3
X42.
G00 Z2.`;

const starter = `${T3_HEAD}
(DOPISZ PRZEJSCIE NA FI36.4 DO Z-54.8)
(WYJSCIE NA FI42 I POWROT PRZED CZOLO)

${T3_TAIL}`;

const solution = starter.replace("(DOPISZ PRZEJSCIE NA FI36.4 DO Z-54.8)\n(WYJSCIE NA FI42 I POWROT PRZED CZOLO)\n", `${pass}\n`);

/** Program przykładu przewijanego (Etap 12, B3) — kroki wskazują jego linie. */
const story = solution;

export const t3_1: LessonDoc = {
  id: "T3.1",
  seoOpis: "G00 na tokarce: cztery ruchy przejścia zgrubnego, wyjście z materiału z posuwem, powrót ponad prętem i odległość noża od szczęk.",
  slug: "t3-1-g00-ruch-szybki",
  title: "G00: ruch szybki na tokarce",
  minutes: 12,
  goal: "Zaprogramujesz przejście zgrubne z dojazdem i powrotem ruchem szybkim. Sprawdzisz odstęp noża od pręta i szczęk.",

  theory: [
    { t: "h", x: "Ruch szybki", id: "g00" },
    { t: "p", x: "Kod [[G00]] przesuwa nóż z prędkością zapisaną w parametrach maszyny. Adres F nie ma na nią wpływu. Ruch szybki służy tylko do przejazdów poza materiałem." },
    { t: "p", x: "Przy ruchu w dwóch osiach tor zależy od ustawień sterowania. Osie mogą przesuwać się razem po prostej albo niezależnie, każda z własną prędkością. Przy przedmiocie zapisuj więc ruch szybki osobno w osi X i osobno w osi Z." },

    { t: "h", x: "Cztery ruchy jednego przejścia", id: "przejscie" },
    { t: "diagram", id: "t31-pass" },
    { t: "ul", items: [
      "**Dojazd na średnicę:** ruch szybki w osi X. Nóż znajduje się przed czołem, więc nie dotyka materiału.",
      "**Toczenie:** ruch roboczy wzdłuż osi Z.",
      "**Wyjście z materiału:** ruch roboczy w osi X, ponad średnicę pręta. Ostrze skrawa jeszcze na czole stopnia, dlatego potrzebny jest posuw.",
      "**Powrót:** ruch szybki w osi Z przed czoło, ponad prętem.",
    ] },

    { t: "h", x: "Odstęp od pręta i szczęk", id: "punkty" },
    { t: "p", x: "Odstęp sprawdzasz od elementów, które naprawdę znajdują się na drodze noża: od surowego pręta i od szczęk. Kontur gotowego wałka do tego nie wystarcza." },
    { t: "p", x: "Pręt ma odchyłkę średnicy i bicie. W kursie nóż wraca 1 mm nad jego powierzchnią, czyli dla pręta ⌀40 na średnicy 42 mm. Koniec toczenia w osi Z porównujesz z wysięgiem pręta ze szczęk." },
    { t: "p", x: "Dojazd z punktu referencyjnego może łączyć obie osie, jeżeli na żadnym możliwym torze nie ma przeszkody. Sprawdź konik, szczęki i wystające narzędzia w głowicy." },
    { t: "note", kind: "warn", x: "Przy pierwszym uruchomieniu programu ogranicz ruch szybki [[potencjometr korekty|korektorem]], na przykład do 25%, i pracuj blok po bloku. Takie ustawienie daje czas na reakcję, ale nie zastępuje sprawdzenia toru." },
  ],

  worked: {
    title: "Zapisz pierwsze przejście zgrubne",
    intro: "Czoło wałka jest splanowane, a nóż znajduje się przed nim. Zapisz przejście, które zostawi naddatek pod stopień ⌀36, i sprawdź odstępy. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "pręt ⌀40 mm, stal 42CrMo4 ulepszona, Z0 na czole"],
      ["Zamocowanie", "pręt wystaje 70 mm ze szczęk"],
      ["Położenie noża", "X−1,6 Z2, po planowaniu czoła"],
      ["Przejście", "⌀36,4 mm do Z−54,8, czyli z naddatkiem 0,2 mm na stronę i 0,2 mm w osi Z"],
    ],
    fig: "t31-clear",
    steps: [
      { x: "Dojedź ruchem szybkim na średnicę przejścia. Nóż jest 2 mm przed czołem.", code: "G00 X36.4", line: 11 },
      { x: "Tocz wzdłuż osi. Szczęki zaczynają się na Z−70, więc pozostaje 70 − 54,8 = 15,2 mm.", code: "G01 Z-54.8 F0.3", line: 12 },
      { x: "Wyjdź z materiału z posuwem, 1 mm nad powierzchnię pręta.", code: "X42.", line: 13 },
      { x: "Wróć przed czoło ruchem szybkim. Na całej drodze nóż jest ponad prętem.", code: "G00 Z2.", line: 14 },
    ],
    result: "Przejście zapisujesz czterema blokami. Oba odstępy wynikają z pręta i zamocowania, dlatego po zmianie wysięgu sprawdzasz je ponownie.",
    story: { program: story, from: 10, bar: { d: 40, z: [-70, 0] } },
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz pierwsze przejście zgrubne w miejscu komentarza. Sprawdzany jest tor i końcowe położenie noża.",
      starter,
      checks: [
        { t: "cut", reference: `${T3_HEAD}\n${pass}`, tolerance: 0.05 },
        { t: "end", x: 42, z: 2, label: "Nóż kończy nad czołem, ponad prętem (X42 Z2)" },
      ],
      hints: ["Dojazd i toczenie to `G00 X36.4` i `G01 Z-54.8 F0.3`.", "Wyjście to `X42.`, a powrót `G00 Z2.`."],
      solution,
    },
    {
      kind: "drill",
      intro: "Sprawdź kolejność ruchów i odstępy. Z0 leży na czole wałka.",
      questions: [
        { kind: "order", q: "Ułóż bloki jednego przejścia. Nóż znajduje się na początku przed czołem.", items: ["`G00 Z2.`", "`G01 Z-30. F0.3`", "`G00 X34.`", "`G01 X42.`"], answer: [2, 1, 3, 0], why: "Kolejno: dojazd na średnicę, toczenie, wyjście z materiału i powrót przed czoło." },
        { kind: "gap", q: "Pręt zamocowano z wysięgiem 60 mm zamiast 70 mm i ponownie zmierzono Z0. Przejście nadal kończy się na Z−54,8. Oblicz odległość od szczęk.", template: "{0} mm", answers: [["5,2", "5.2"]], why: "Szczęki zaczynają się teraz na Z−60, więc pozostaje 60 − 54,8 = 5,2 mm." },
        { kind: "choice", q: "Nóż skończył toczyć ⌀30 i nadal dotyka przedmiotu. Który blok zapiszesz jako następny?", options: ["`G01 X42.`", "`G00 X42.`", "`G00 Z2.`", "`G28 W0.`"], answer: 0, why: "Ostrze najpierw wychodzi z materiału z posuwem. Ruch szybki może wykruszyć płytkę, a ruch w osi Z rysuje obrobioną średnicę." },
      ],
    },
  ],

  pitfalls: [
    { title: "Powrót bez wyjścia w osi X", danger: true, x: "Po toczeniu zapisano od razu `G00 Z2.`. Ostrze przesuwa się ruchem szybkim po obrobionej średnicy i ją rysuje, a przy tym może się wykruszyć." },
    { title: "Dojazd na średnicę za czołem", danger: true, x: "Nóż znajduje się na ujemnej współrzędnej Z, a program zawiera `G00 X36.4`. Ruch szybki prowadzi ostrze wprost w pręt." },
    { title: "Wyjście z materiału ruchem szybkim", danger: true, x: "Zapisano `G00 X42.` zamiast `G01 X42.`. Ostrze skrawa jeszcze na czole stopnia, więc ruch szybki może je wykruszyć." },
    { title: "Powrót tuż przy powierzchni pręta", danger: true, x: "Wyjście kończy się na ⌀40, czyli na średnicy nominalnej pręta. Rzeczywista średnica i bicie mogą być większe, więc podczas powrotu ostrze może uderzyć w pręt." },
  ],

  controllers: {
    rows: [
      ["Ruch szybki", "`G00`", "`G0`"],
      ["Tor przy ruchu w dwóch osiach", "wybiera parametr: po prostej albo niezależnie", "`RTLION` po prostej, `RTLIOF` niezależnie"],
      ["Prędkość", "parametry maszyny i korektor", "dane maszynowe i korektor"],
    ],
    note: "Osobne bloki dla osi X i Z dają na obu sterowaniach ten sam tor, bez względu na ustawienia.",
  },

  quiz: [
    { kind: "choice", review: "T2.3", q: "Dlaczego planowanie czoła kończysz za osią obrotu?", options: ["aby naroże obrobiło środek czoła", "aby wrzeciono zmniejszyło obroty", "aby nóż szybciej wrócił przed czoło", "aby włączyć korekcję promienia"], answer: 0, why: "Program określa położenie punktu P, a zaokrąglone naroże styka się z czołem w odległości rε od niego." },
    { kind: "choice", q: "Kiedy nóż może wejść na średnicę przejścia ruchem szybkim?", options: ["gdy znajduje się przed czołem", "gdy znajduje się przy stopniu", "gdy działa kod G96", "gdy posuw jest mniejszy niż 0,1 mm/obr"], answer: 0, why: "Przed czołem nie ma materiału, więc ruch w osi X odbywa się poza nim." },
    { kind: "choice", q: "Dlaczego wyjście z materiału na stopniu programujesz z posuwem?", options: ["ostrze skrawa jeszcze na czole stopnia", "kod G00 nie działa w osi X", "ruch szybki zmienia średnicę wałka", "posuw wyłącza stałą prędkość skrawania"], answer: 0, why: "Podczas ruchu w osi X krawędź obrabia czoło stopnia. Ruch szybki mógłby ją wykruszyć." },
    { kind: "choice", q: "Od czego zależy prędkość ruchu `G00 Z2.`?", options: ["od wartości F z poprzedniego bloku", "od parametrów maszyny i korektora", "od prędkości skrawania przy G96", "od średnicy obrabianego pręta"], answer: 1, why: "Kod G00 nie korzysta z adresu F." },
    { kind: "token", q: "Wskaż słowo, które przesuwa nóż **ponad powierzchnię pręta**.", block: "X36.4 | Z-54.8 | X42. | Z2.", answer: 2, why: "Średnica 42 mm jest większa od średnicy pręta 40 mm." },
  ],

  summary: [
    "Przejście to cztery ruchy: dojazd na średnicę, toczenie, wyjście z materiału i powrót.",
    "Z materiału wychodzisz z posuwem. Ruch szybki wykonujesz tylko poza materiałem.",
    "Powrót odbywa się w kursie 1 mm nad powierzchnią pręta.",
    "Koniec toczenia porównujesz z położeniem szczęk po każdej zmianie wysięgu.",
  ],

  sources: [
    { id: "fanuc", where: "G00 na tokarce, tor ruchu szybkiego", loc: "rozdz. 3.2, tab. 3.2, s. 75; rozdz. 4, s. 79" },
    { id: "sinumerik", where: "G0, RTLION/RTLIOF" },
    { id: "hoffmann-pclnr", where: "kąt przystawienia noża zgrubnego 95°, dlatego krawędź obrabia czoło stopnia dopiero przy wyjściu w osi X" },
  ],
};
