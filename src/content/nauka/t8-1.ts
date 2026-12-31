import type { LessonDoc } from "@/lib/lesson";

const head = `O2010 (TRZY ROWKI)
G18 G21 G40 G80 G99
G54
T0303 (NOZ DO ROWKOW 3MM, POMIAR NA LEWYM NAROZU)
G50 S3000
G96 S120 M03
M08
G00 X34. Z-10.`;

const tail = `G00 X44.
M09
M05
G28 U0.
G28 W0.
M30`;

const sub = `O3000 (ROWEK I PRZESUNIECIE)
G01 X26. F0.05
G00 X34.
W-10.
M99`;

const starter = `${head}
(DOPISZ WYWOLANIE PODPROGRAMU O3000 TRZY RAZY)

${tail}
(DOPISZ PODPROGRAM O3000: ROWEK DO FI26,)
(WYCOFANIE NA FI34, PRZESUNIECIE W-10, M99)
`;

export const t8_1: LessonDoc = {
  id: "T8.1",
  seoOpis: "Podprogram na tokarce Fanuc: wywołanie M98 z powtórzeniami, przesunięcie adresem W, koniec M99 i praca z podajnikiem pręta.",
  slug: "t8-1-podprogramy-tokarka",
  title: "M98, M99: podprogram na tokarce",
  minutes: 13,
  goal: "Zapiszesz powtarzalny element wałka w podprogramie. Przesuniesz go wzdłuż osi Z adresem W.",

  theory: [
    { t: "h", x: "Do czego służy podprogram", id: "zasady" },
    { t: "p", x: "[[Podprogram]] to fragment programu zapisany raz i wykonywany wiele razy. Na sterowaniu Fanuc ma własny numer O. Wywołuje go kod `M98` z numerem w adresie P. Kod `M99` kończy podprogram i wraca do bloku zapisanego po wywołaniu." },
    { t: "p", x: "Liczbę powtórzeń zapisuje się zależnie od sterowania. W kursie podaje ją adres L, na przykład `M98 P3000 L3`. Na innych sterowaniach stoi ona przed czterocyfrowym numerem, czyli `M98 P33000`." },
    { t: "p", x: "Na tokarce podprogram przydaje się w trzech sytuacjach:" },
    { t: "ul", items: [
      "**Powtarzalny element wzdłuż osi:** kilka jednakowych rowków albo faz w stałych odstępach.",
      "**Kilka części z jednego pręta:** ten sam kontur wykonywany kolejno po przesunięciu punktu zerowego.",
      "**Praca z podajnikiem pręta:** program główny kończy się kodem `M99` i zaczyna od początku. Pętlę zatrzymuje licznik części albo koniec pręta. Sposób zatrzymania opisuje instrukcja obrabiarki.",
    ] },

    { t: "h", x: "Przesunięcie adresem W", id: "w" },
    { t: "p", x: "Na frezarce ruch w podprogramie wymagał kodu `G91` i powrotu do `G90`. Na tokarce Fanuc w systemie A wystarczy adres **W**. Podaje on przyrost w osi Z tylko w swoim bloku, więc nie zmienia żadnego trybu." },
    { t: "diagram", id: "t81-grooves" },
    { t: "code", x: "M98 P3000 L3          (TRZY ROWKI)\n…\nM30\nO3000 (ROWEK I PRZESUNIECIE)\nG01 X26. F0.05        (WCIECIE)\nG00 X34.              (WYCOFANIE)\nW-10.                 (NASTEPNY ROWEK)\nM99", caption: "W symulatorze GCat podprogram zapisujesz pod blokiem M30 programu głównego." },
    { t: "note", kind: "warn", x: "Ostatnie wykonanie podprogramu także kończy się ruchem `W-10.`. Po trzecim rowku nóż znajduje się na Z−40. Po powrocie działa też ostatni kod modalny z podprogramu, tutaj G00. Uwzględnij oba fakty w następnym bloku programu głównego." },

    { t: "h", x: "Podprogram na sterowaniu SINUMERIK", id: "sinumerik" },
    { t: "p", x: "Podprogram ma tam własną nazwę i osobny plik `.SPF`. Wywołanie `ROWEK P3` oznacza trzy wykonania. Przyrost w osi Z zapisuje się jako `Z=IC(-10)`, a podprogram kończy `RET` albo `M17`." },
    { t: "note", kind: "tip", x: "To ostatnia lekcja z nowym materiałem. Program wałka na końcu strony jest kompletny. Uruchom go w symulatorze, a potem przejdź do zadania końcowego w lekcji T9.1." },
  ],

  worked: {
    title: "Wykonaj trzy rowki na wałku ⌀30",
    intro: "Wałek ma trzy jednakowe rowki w odstępach 10 mm. Zapisz rowek raz, w podprogramie, i wywołaj go trzy razy. Numery na rysunku odpowiadają numerom kroków.",
    data: [
      ["Przedmiot", "wałek ⌀30 mm, Z0 na czole"],
      ["Rowki", "3 mm szerokości, dno ⌀26, lewa krawędź na Z−10, Z−20 i Z−30"],
      ["Nóż", "T0303, 3 mm, zmierzony na lewym narożu"],
      ["Wrzeciono", "G50 S3000, G96 S120 M03"],
    ],
    fig: "t81-count",
    steps: [
      { x: "Ustaw nóż nad pierwszym rowkiem, 2 mm nad powierzchnią wałka.", code: "G00 X34. Z-10." },
      { x: "Zapisz w podprogramie wcięcie, wycofanie w osi X i przesunięcie o 10 mm w stronę uchwytu.", code: "G01 X26. → G00 X34. → W-10." },
      { x: "Zakończ podprogram.", code: "M99" },
      { x: "W programie głównym wywołaj go trzy razy.", code: "M98 P3000 L3" },
    ],
    result: "Po trzecim wykonaniu nóż znajduje się na Z−40, 2 mm nad wałkiem. Pięć rowków uzyskasz, zmieniając `L3` na `L5`. Wcześniej sprawdź długość wałka i odstęp od szczęk.",
  },

  practice: [
    {
      kind: "task",
      mode: "lathe",
      intro: "Dopisz wywołanie oraz podprogram O3000 pod blokiem M30. Sprawdzany jest tor noża w trzech rowkach.",
      starter,
      checks: [
        { t: "cut", reference: `${head}\nG01 X26. F0.05\nG00 X34.\nW-10.\nG01 X26.\nG00 X34.\nW-10.\nG01 X26.\nG00 X34.\nW-10.\n${tail}`, tolerance: 0.05 },
        { t: "require", codes: ["M98", "M99"] },
      ],
      hints: ["Wywołanie to `M98 P3000 L3`.", "Podprogram ma bloki: `O3000`, `G01 X26. F0.05`, `G00 X34.`, `W-10.` i `M99`."],
      solution: starter
        .replace("(DOPISZ WYWOLANIE PODPROGRAMU O3000 TRZY RAZY)\n", "M98 P3000 L3\n")
        .replace("(DOPISZ PODPROGRAM O3000: ROWEK DO FI26,)\n(WYCOFANIE NA FI34, PRZESUNIECIE W-10, M99)\n", `${sub}\n`),
    },
    {
      kind: "drill",
      intro: "Oblicz położenie noża po kolejnych wykonaniach. Z0 leży na czole, a uchwyt znajduje się po stronie Z−.",
      questions: [
        { kind: "gap", q: "W podprogramie z przykładu blok `W-10.` przeniesiono na początek, przed `G01 X26.`. Nóż nadal startuje z Z−10, a wywołanie ma `L3`. Na jakich współrzędnych Z wypadnie lewa krawędź rowków?", template: "Z{0}, Z{1}, Z{2}", answers: [["-20"], ["-30"], ["-40"]], why: "Każde wykonanie najpierw przesuwa nóż o 10 mm, a potem wcina. Rowka na Z−10 nie ma, a ostatni leży na Z−40." },
        { kind: "gap", q: "Nóż startuje z Z−5. Podprogram kończy się ruchem `W-8.`, a wywołanie ma `L4`. Na jakiej współrzędnej Z znajdzie się nóż po powrocie do programu głównego?", template: "Z{0}", answers: [["-37"]], why: "\\(-5 - 4 \\cdot 8 = -37\\)." },
        { kind: "choice", q: "Podprogram w systemie A kończy się ruchem `W-10.`. Czy przed M99 trzeba przywrócić wymiarowanie absolutne?", options: ["nie, bo W działa tylko w swoim bloku", "tak, kodem G90 na początku podprogramu", "tak, kodem G91 w bloku po wywołaniu", "tak, ale tylko przy kilku powtórzeniach"], answer: 0, why: "Adres W podaje przyrost w jednym bloku i nie włącza żadnego trybu." },
        { kind: "choice", q: "Program główny pracuje z podajnikiem pręta i kończy się kodem `M99`. Co stanie się po tym kodzie?", options: ["program zacznie się od początku", "wrzeciono zatrzyma się na stałe", "sterowanie skasuje korekcje noży", "nóż wróci do punktu początkowego cyklu"], answer: 0, why: "Pętlę przerywa licznik części albo sygnał końca pręta." },
      ],
    },
  ],

  pitfalls: [
    { title: "Pominięte ostatnie przesunięcie", danger: true, x: "Po trzecim rowku nóż znajduje się 10 mm dalej niż ten rowek. Następny ruch przyrostowy zaczyna się więc w innym miejscu, niż zakładał programista. Do kolejnej operacji dojeżdżaj współrzędnymi absolutnymi." },
    { title: "Brak wycofania w osi X", danger: true, x: "Po `G01 X26.` zapisano od razu `W-10.`. Nóż przesuwa się w osi Z, gdy jest jeszcze w rowku. Ostrze uderza w ściankę i może się złamać." },
    { title: "M99 na końcu programu bez podajnika", danger: true, x: "Program główny kończy się kodem M99, choć obrabiarka nie ma podajnika ani licznika części. Cykl zaczyna się ponownie na gotowym przedmiocie." },
  ],

  controllers: {
    rows: [
      ["Trzy wykonania", "`M98 P3000 L3` albo `M98 P33000`", "`ROWEK P3`"],
      ["Przyrost w osi Z", "`W-10.`", "`Z=IC(-10)`"],
      ["Koniec podprogramu", "`M99`", "`RET` albo `M17`"],
      ["Pętla programu głównego", "`M99` w programie głównym", "zależnie od obrabiarki"],
    ],
    note: "Zapis powtórzeń sprawdź w instrukcji. Sterowanie, które nie zna adresu L, może wykonać podprogram tylko raz albo zgłosić alarm.",
  },

  quiz: [
    { kind: "choice", review: "T7.2", q: "Po bloku G32 nóż znajduje się w bruździe gwintu. Jaki ruch wykonasz najpierw?", options: ["wycofanie w osi X", "powrót w osi Z", "następne przejście", "zmianę noża"], answer: 0, why: "Powrót w osi Z z nożem w bruździe zniszczyłby zwoje." },
    { kind: "choice", q: "Co robi blok `M98 P3000 L3` na sterowaniu, które zna adres L?", options: ["trzy razy wykonuje podprogram O3000", "raz wykonuje podprogram O3 od bloku 3000", "trzy razy wykonuje cały program główny", "wykonuje trzy pierwsze bloki O3000"], answer: 0, why: "Adres P podaje numer podprogramu, a L liczbę wykonań." },
    { kind: "choice", q: "Jak na tokarce Fanuc w systemie A przesuniesz nóż o 10 mm w stronę uchwytu, bez zmiany trybu?", options: ["`W-10.`", "`Z-10.`", "`U-10.`", "`K-10.`"], answer: 0, why: "Adres W podaje przyrost w osi Z, a U w osi X." },
    { kind: "gap", q: "Nóż startuje z Z−12. Podprogram kończy się ruchem `W-6.`, a wywołanie ma `L5`. Podaj końcową współrzędną Z.", template: "Z{0}", answers: [["-42"]], why: "\\(-12 - 5 \\cdot 6 = -42\\)." },
    { kind: "choice", q: "Jak w języku natywnym SINUMERIK zapiszesz trzy wykonania podprogramu ROWEK?", options: ["`ROWEK P3`", "`ROWEK L3`", "`M98 ROWEK`", "`RET ROWEK`"], answer: 0, why: "Podprogram wywołuje jego nazwa, a adres P podaje liczbę wykonań." },
  ],

  summary: [
    "Kod M98 wywołuje podprogram, a M99 wraca do bloku po wywołaniu. Zapis powtórzeń zależy od sterowania.",
    "Adres W przesuwa nóż w osi Z tylko w swoim bloku. Kody G91 i G90 nie są potrzebne.",
    "Ostatnie wykonanie także zawiera przesunięcie, dlatego sprawdź końcowe położenie noża.",
    "Kod M99 w programie głównym tworzy pętlę. Stosuje się go na przykład z podajnikiem pręta.",
  ],

  sources: [
    { id: "fanuc", where: "podprogramy na tokarce, przyrosty U i W", loc: "adresy U i W: rozdz. 4, s. 91; zagnieżdżanie: rozdz. 5.6, s. 114" },
    { id: "emco-fanuc-21mb", where: "M98: numer podprogramu i powtórzenia w adresie P, M99 w podprogramie i w programie głównym", loc: "s. D30" },
    { id: "fanuc-0if-opis", where: "liczba powtórzeń w adresie L", loc: "rozdz. 5.30" },
    { id: "sinumerik", where: "podprogramy, P, IC, RET" },
  ],
};
