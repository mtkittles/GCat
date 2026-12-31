import type { LessonDoc } from "@/lib/lesson";

export const t0_2: LessonDoc = {
  id: "T0.2",
  seoOpis: "Programowanie średnicowe na tokarce: X jako średnica, głębokość skrawania z różnicy średnic oraz faza i stożek w programie.",
  slug: "t0-2-programowanie-srednicowe",
  title: "Programowanie średnicowe",
  minutes: 12,
  goal: "Przeliczysz średnicę na promień i głębokość skrawania. Zapiszesz fazę, w której współrzędna X jest średnicą.",

  theory: [
    { t: "h", x: "Współrzędna X jest średnicą", id: "srednica" },
    { t: "p", x: "Na tokarkach współrzędną X programuje się zwykle jako **średnicę**. Zapis `X30.` ustawia ostrze 15 mm od osi obrotu. Średnice podaje też rysunek i pokazuje mikrometr, dlatego te wartości wpisujesz do programu bez przeliczania." },
    { t: "p", x: "Ustawienie sterowania może zmienić X na promień. Zanim uruchomisz program na nowej maszynie, sprawdź je w dokumentacji." },
    { t: "diagram", id: "t02-dia" },
    { t: "p", x: "Głębokość skrawania mierzy się promieniowo. Jest równa połowie różnicy średnic:" },
    { t: "wzor", f: "a_p = \\frac{D_1 - D_2}{2} \\\\ a_p = \\frac{40 - 30}{2} = 5\\ \\text{mm}", legend: "a_p — głębokość skrawania [mm]; D_1 — średnica przed przejściem [mm]; D_2 — średnica po przejściu [mm]", caption: "Głębokość skrawania; Z ⌀40 na ⌀30 jednym przejściem" },

    { t: "h", x: "Które adresy podają średnicę", id: "co" },
    { t: "table", head: ["Adres", "Wartość", "Uwagi"], rows: [
      ["**X**", "średnica", "`X30.` ustawia ostrze 15 mm od osi"],
      ["**U**", "przyrost średnicy", "`U-2.` przesuwa nóż o 1 mm w stronę osi (lekcja T1.2)"],
      ["**Z**, **W**", "długość wzdłuż osi", "bez przeliczania"],
      ["**R**", "promień łuku", "bez przeliczania, także gdy X jest średnicą"],
      ["**I**", "położenie środka łuku w osi X", "na sterowaniu Fanuc podawane promieniowo"],
    ], caption: "X i U podajesz jako średnicę, a R oraz I promieniowo." },

    { t: "h", x: "Fazy i stożki", id: "fazy" },
    { t: "p", x: "Faza 1 × 45° ma 1 mm długości w osi Z i 1 mm w kierunku promieniowym. Średnica zmienia się więc o 2 mm na każdy 1 mm długości." },
    { t: "diagram", id: "t02-chamfer" },
    { t: "wzor", f: "|\\Delta X| = 2 \\cdot |\\Delta Z| \\\\ |\\Delta X| = 2 \\cdot |\\Delta Z| \\cdot \\tan \\alpha", legend: "\\Delta X — zmiana średnicy [mm]; \\Delta Z — zmiana współrzędnej Z [mm]; \\alpha — półkąt stożka, czyli kąt między tworzącą a osią Z", caption: "Faza 45°; Stożek" },
    { t: "p", x: "Wzory podają wartości bezwzględne. Znaki zależą od kierunku ruchu, na przykład w stronę uchwytu współrzędna Z maleje. Kąt stożka z rysunku bywa podany jako pełny, czyli 2α. Do wzoru wstawiasz wtedy jego połowę." },
    { t: "diagram", id: "t02-taper" },
  ],

  worked: {
    title: "Podziel naddatek na dwa przejścia",
    intro: "Z pręta trzeba wykonać czop. Oblicz liczbę przejść i współrzędną X każdego z nich. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Pręt", "⌀40 mm, stal 42CrMo4 ulepszona"],
      ["Czop", "⌀30 mm, długość 20 mm"],
      ["Głębokość skrawania", "przyjęto najwyżej 2,5 mm na stronę"],
    ],
    fig: "t02-pass",
    steps: [
      { x: "Oblicz grubość warstwy na stronę. To połowa różnicy średnic.", code: "(40 − 30) / 2 = 5 mm" },
      { x: "Podziel ją przez głębokość jednego przejścia: 5 / 2,5 = 2.", code: "2 × 2,5 mm" },
      { x: "Każde przejście zmniejsza średnicę o 5 mm. Pierwsze: 40 − 5 = 35.", code: "X35." },
      { x: "Drugie przejście: 35 − 5 = 30.", code: "X30." },
    ],
    result: "Zmiana X o 5 mm oznacza głębokość skrawania 2,5 mm. Gdyby średnica zmieniała się co 2,5 mm, powstałyby cztery przejścia o głębokości tylko 1,25 mm.",
  },

  practice: [
    {
      kind: "lathejog",
      intro: "Obserwuj odczyt X. Przycisk „Pokaż promień” zmienia odczyt i zaznacza na rysunku odległość ostrza od osi.",
      goals: [
        { kind: "move", x: 50, z: -20, label: "5 mm nad powierzchnią pręta ⌀40, 20 mm od czoła" },
        { kind: "move", x: 40, z: 2, label: "na średnicy pręta, 2 mm przed czołem" },
        { kind: "move", x: 20, z: 2, label: "na średnicy przyszłego czopa ⌀20" },
      ],
    },
    {
      kind: "drill",
      intro: "Przelicz średnice, promienie i głębokość skrawania.",
      questions: [
        { kind: "gap", q: "Nóż zmniejsza średnicę z 36 na 30 mm jednym przejściem. Oblicz głębokość skrawania ap.", template: "{0} mm", answers: [["3"]], why: "Różnica średnic to 36 − 30 = 6 mm, a głębokość skrawania jest jej połową." },
        { kind: "gap", q: "Czop ⌀24 mm ma na czole fazę 1,5 × 45°. Na jakiej średnicy zaczyna się faza?", template: "X{0}", answers: [["21"]], why: "\\(24 - 2 \\cdot 1,5 = 21\\)." },
        { kind: "gap", q: "Czop ma mieć ⌀30 mm, a powstaje z pręta ⌀40 mm. Zamiast `X30.` zapisano promień: `X15.`. Podaj uzyskaną średnicę i głębokość skrawania w jednym przejściu.", template: "⌀{0}, ap {1} mm", answers: [["15"], ["12,5", "12.5"]], why: "X15 oznacza średnicę 15 mm. Głębokość skrawania to połowa różnicy średnic, a 40 − 15 = 25. Wynosi więc 12,5 mm zamiast 5 mm." },
        { kind: "choice", q: "Ostrze znajduje się w położeniu X40. Jak daleko jest od osi obrotu?", options: ["10 mm", "20 mm", "40 mm", "80 mm"], answer: 1, why: "X jest średnicą, a odległość od osi to jej połowa." },
      ],
    },
  ],

  pitfalls: [
    { title: "Promień zamiast średnicy", danger: true, x: "Czop ma ⌀30 mm, a w programie zapisano `X15.`. Nóż obrabia średnicę 15 mm i przedmiot jest brakiem. Głębokość skrawania jest też znacznie większa niż planowana, co grozi wykruszeniem płytki." },
    { title: "Głębokość skrawania równa różnicy średnic", x: "Przejście z ⌀40 na ⌀30 potraktowano jako 10 mm głębokości, a w rzeczywistości jest to 5 mm na stronę. Siła i moc obliczone z tej wartości są dwa razy za duże." },
    { title: "Średnica w adresie R", x: "Zaokrąglenie o promieniu 3 mm zapisano jako `R6.`. Adres R podaje promień łuku także wtedy, gdy X jest średnicą." },
    { title: "Faza zapisana jak na frezarce", x: "Dla fazy 1 × 45° przyjęto zmianę X o 1 mm na 1 mm długości. Promień zmienia się wtedy tylko o 0,5 mm. Zamiast fazy powstaje stożek o półkącie ok. 26,6°." },
  ],

  controllers: {
    rows: [
      ["X jako średnica", "ustala parametr maszyny, zwykle włączone", "`DIAMON`"],
      ["X jako promień", "ustala parametr maszyny", "`DIAMOF`"],
      ["Średnica przy G90, promień przy G91", "brak takiego trybu w kursie", "`DIAM90`"],
    ],
    note: "Na sterowaniu SINUMERIK sposób podawania X wybierasz w programie. Stan po włączeniu zależy od konfiguracji maszyny.",
  },

  quiz: [
    { kind: "choice", review: "T0.1", q: "Gdzie na tokarce leży X0?", options: ["na powierzchni pręta", "na osi obrotu", "na czole wałka", "na szczękach uchwytu"], answer: 1, why: "Położenie X0 wyznacza oś obrotu." },
    { kind: "choice", q: "Co oznacza `X30.`, gdy X jest średnicą?", options: ["ostrze 30 mm od osi obrotu", "ostrze 15 mm od osi obrotu", "ostrze 30 mm od czoła", "ostrze 60 mm od osi obrotu"], answer: 1, why: "Średnica 30 mm odpowiada odległości 15 mm od osi." },
    { kind: "gap", q: "Nóż zmniejsza średnicę z 50 na 42 mm jednym przejściem. Oblicz głębokość skrawania ap.", template: "{0} mm", answers: [["4"]], why: "Różnica średnic to 50 − 42 = 8 mm, a połowa to 4 mm." },
    { kind: "gap", q: "Faza 1 × 45° zaczyna się na czole stopnia w Z−20, a kończy na ⌀30 w Z−21. Na jakiej średnicy się zaczyna?", template: "X{0}", answers: [["28"]], why: "\\(30 - 2 \\cdot 1 = 28\\)." },
    { kind: "choice", q: "Łuk na przedmiocie ma promień 2 mm. Jak zapiszesz adres R, gdy X jest średnicą?", options: ["`R1.`", "`R2.`", "`R4.`", "`R-4.`"], answer: 1, why: "W bloku łuku adres R podaje promień, a nie średnicę." },
    { kind: "choice", q: "Dlaczego w programie tokarskim wygodnie jest podawać średnice?", options: ["podaje je rysunek i pokazuje mikrometr", "wymaga tego płaszczyzna pracy G18", "promienia nie można zaprogramować", "sterowanie szybciej oblicza tor noża"], answer: 0, why: "Wartości z rysunku i z pomiaru trafiają do programu bez przeliczania." },
  ],

  summary: [
    "Współrzędna X jest zwykle średnicą: X30 to 15 mm od osi obrotu.",
    "Głębokość skrawania to połowa różnicy średnic.",
    "Promień łuku R i składową I podajesz promieniowo, chociaż X jest średnicą.",
    "Przy fazie 45° średnica zmienia się dwa razy bardziej niż współrzędna Z.",
  ],

  sources: [
    { id: "fanuc", where: "programowanie średnicowe i promieniowe osi X", loc: "parametr 1006#3 DIA — rozdz. 7.2.7, s. 166" },
    { id: "sinumerik", where: "DIAMON, DIAMOF, DIAM90" },
    { id: "jemielniak", where: "toczenie: głębokość skrawania, średnice" },
  ],
};
