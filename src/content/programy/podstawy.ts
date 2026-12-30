import type { LibProgram, LibTool } from "@/lib/programLibrary";

/*
  Krótkie programy do lekcji działu Podstawy (raport 01–09, F2c): jeden zabieg, jeden pomysł. Ten sam program otwiera
  lekcja (`components/technologia/interaktywne-programy.tsx`), galeria i /symulator#program=<slug>.
  Tokarka: pręt ⌀32, X w średnicy, Z0 na czole. Uproszczone tory bez korekcji promienia ostrza i doboru parametrów do maszyny.
  Frezarka: płyta 80 × 50 × 12, zero w lewym dolnym narożu górnej powierzchni, każdy program zaczyna od nowej płyty.
  Zmiany wobec raportu: surówka w komentarzu (inaczej symulator bierze średnicę z toru), w O3107 wiertło ⌀18 przed
  wytaczaniem i nazwa noża, którą symulator rozpoznaje jako wytaczak.
*/
const LEKCJA_T = { href: "/technologia/podstawy/toczenie", label: "Toczenie" };
const CNMG: LibTool = { kind: "turning", name: "Nóż zewnętrzny CNMG 120408", d: 0.8, angle: 95, shape: "C" };
const VBMT: LibTool = { kind: "turning", name: "Nóż do profili VBMT 160404", d: 0.4, angle: 93, shape: "V" };

type Dane = { nr: number; slug: string; title: string; seoTitle?: string; op: string; summary: string; features: string[]; len: number; tools: Record<number, LibTool>; ops: LibProgram["ops"]; kod: string };
const tokarka = ({ nr, op, len, kod, ...p }: Dane): LibProgram => ({
  ...p, mode: "lathe", category: "Podstawy obróbki", level: "podstawowy", stock: { d: 32, len }, lesson: LEKCJA_T,
  src: `O${nr} (${op})\n(POKAZ DO SYMULATORA)\n(SUROWKA: PRET FI32, WYSIEG ${len})\nG18 G21 G40 G80 G99\nG54\n${kod}\nG00 X40.\nG00 Z5.\nM05\nM30`,
});

export const PODSTAWY_TOCZENIE: LibProgram[] = [
  tokarka({
    nr: 3101, slug: "toczenie-planowanie-czola", title: "Planowanie czoła", op: "PLANOWANIE CZOLA", len: 30,
    summary: "Nóż przesuwa się od obwodu do osi i zbiera 0,5 mm z czoła pręta ⌀32. Posuw jest prostopadły do osi obrotu.",
    features: ["G01", "oś X"], tools: { 101: CNMG }, ops: [{ t: 101, op: "Planowanie czoła, 0,5 mm", how: "G01 X0 F0,12" }],
    kod: "T0101 (NOZ CNMG 120408)\nG97 S600 M03\nG00 X34. Z2.\nG00 Z-0.5\nG01 X0. F0.12\nG00 Z2.",
  }),
  tokarka({
    nr: 3102, slug: "toczenie-wzdluzne", title: "Toczenie wzdłużne", op: "TOCZENIE WZDLUZNE", len: 55,
    summary: "Czop ⌀30 na długości 40 mm z pręta ⌀32. Średnica jest stała, zmienia się tylko Z.",
    features: ["G01", "oś Z"], tools: { 101: CNMG }, ops: [{ t: 101, op: "Czop ⌀30 na długości 40 mm", how: "G01 Z−40 F0,2" }],
    kod: "T0101 (NOZ CNMG 120408)\nG97 S600 M03\nG00 X34. Z2.\nG00 X30.\nG01 Z-40. F0.2\nG01 X34.\nG00 Z2.",
  }),
  tokarka({
    nr: 3103, slug: "toczenie-stozka", title: "Toczenie stożka", op: "TOCZENIE STOZKA", len: 35,
    summary: "X i Z zmieniają się w jednym bloku. Średnica rośnie od ⌀28 na czole do ⌀32 po 20 mm.",
    features: ["G01 X Z"], tools: { 101: VBMT }, ops: [{ t: 101, op: "Stożek ⌀28 do ⌀32 na 20 mm", how: "G01 X32 Z−20 F0,12" }],
    kod: "T0101 (NOZ VBMT 160404)\nG97 S600 M03\nG00 X34. Z2.\nG00 X28.\nG01 Z0. F0.12\nG01 X32. Z-20.\nG00 X36.",
  }),
  tokarka({
    nr: 3104, slug: "toczenie-profilowe", title: "Toczenie profilowe", op: "TOCZENIE PROFILOWE", len: 35,
    summary: "Czop ⌀28, a za nim łuk R2 do ⌀32. Nóż prowadzi ostrze po zarysie złożonym z prostej i łuku.",
    features: ["G01", "G02 R"], tools: { 101: VBMT }, ops: [{ t: 101, op: "Czop ⌀28 i przejście R2", how: "G01 Z−18, G02 X32 Z−20 R2" }],
    kod: "T0101 (NOZ VBMT 160404)\nG97 S600 M03\nG00 X34. Z2.\nG00 X28.\nG01 Z-18. F0.12\nG02 X32. Z-20. R2.\nG00 X36.",
  }),
  tokarka({
    nr: 3105, slug: "toczenie-rowka", title: "Toczenie rowka", op: "TOCZENIE ROWKA", len: 35,
    summary: "Przecinak szerokości 3 mm wchodzi promieniowo w wałek i zostawia rowek o dnie ⌀28.",
    features: ["G01 X", "rowek"], tools: { 101: { kind: "grooving", name: "Nóż do rowków 3 mm", d: 3 } }, ops: [{ t: 101, op: "Rowek 3 mm do ⌀28", how: "G01 X28 F0,08" }],
    kod: "T0101 (NOZ DO ROWKOW 3MM)\nG97 S600 M03\nG00 X36. Z2.\nG00 Z-12.\nG01 X28. F0.08\nG00 X36.",
  }),
  tokarka({
    nr: 3106, slug: "toczenie-przecinanie", title: "Przecinanie pręta", op: "PRZECINANIE", len: 35,
    summary: "Ten sam ruch co przy rowku, ale ostrze dochodzi do osi. Symulator nie pokazuje opadania odciętej części.",
    features: ["G01 X0", "odcinanie"], tools: { 101: { kind: "grooving", name: "Przecinak 2 mm", d: 2 } }, ops: [{ t: 101, op: "Przecięcie na długości 18 mm", how: "G01 X0 F0,06, lewe naroże na Z−20" }],
    kod: "T0101 (PRZECINAK 2MM)\nG97 S600 M03\nG00 X36. Z2.\nG00 Z-20.\nG01 X0. F0.06\nG00 X36.",
  }),
  tokarka({
    nr: 3107, slug: "toczenie-wytaczanie", title: "Wytaczanie na tokarce", op: "WYTACZANIE", len: 35,
    summary: "Najpierw wiertło ⌀18 w osi, potem wytaczak powiększa otwór do ⌀20 na głębokości 15 mm.",
    features: ["wiercenie w osi", "G01 Z"], tools: { 202: { kind: "drill", name: "Wiertło ⌀18", d: 18 }, 101: { kind: "boring", name: "Wytaczak CCMT 060204", d: 0.4, angle: 95, shape: "C" } },
    ops: [{ t: 202, op: "Otwór ⌀18 w osi", how: "G01 Z−32 F0,2" }, { t: 101, op: "Wytaczanie do ⌀20, gł. 15", how: "G01 Z−15 F0,12" }],
    kod: "T0202 (WIERTLO FI18)\nG97 S600 M03\nG00 X0. Z5.\nG01 Z-32. F0.2\nG00 Z5.\nG00 X40.\nM05\nT0101 (WYTACZAK CCMT 060204)\nG97 S600 M03\nG00 X16. Z2.\nG00 X20.\nG01 Z-15. F0.12\nG01 X16.\nG00 Z2.",
  }),
  tokarka({
    nr: 3108, slug: "toczenie-gwintu", title: "Nacinanie gwintu, jedno przejście", op: "NACINANIE GWINTU", len: 35,
    summary: "Jedno przejście G32 o skoku 2 mm. Pokazuje synchronizację posuwu z obrotem, bez pełnej głębokości gwintu.",
    features: ["G32"], tools: { 101: { kind: "threading", name: "Nóż do gwintów 60°", angle: 60 } }, ops: [{ t: 101, op: "Pierwsze przejście gwintu, skok 2 mm", how: "G32 Z−16 F2" }],
    kod: "T0101 (NOZ DO GWINTOW 60ST)\nG97 S600 M03\nG00 X36. Z4.\nG00 X31.6\nG32 Z-16. F2.\nG00 X36.\nG00 Z4.",
  }),
];

/* ================= frezowanie: płyta 80 × 50 × 12, O3201–O3212 ================= */
const LEKCJA_F = { href: "/technologia/podstawy/frezowanie", label: "Frezowanie" };
const FREZ10: LibTool = { kind: "endmill", name: "Frez ⌀10", d: 10 };

type DaneF = Omit<Dane, "len">;
const frezarka = ({ nr, op, kod, ...p }: DaneF): LibProgram => ({
  ...p, mode: "mill", category: "Podstawy obróbki", level: "podstawowy", stock: { x: 80, y: 50, z: 12, ox: 0, oy: 0, oz: 12 }, lesson: LEKCJA_F,
  src: `O${nr} (${op})\n(POKAZ DO SYMULATORA)\n(POLFABRYKAT 80X50X12)\nG21 G17 G90 G94 G40 G80 G54\n${kod}\nG00 Z15.\nM05\nM30`,
});
const start = (narz = "FREZ FI10") => `T01 M06 (${narz})\nG00 G43 H01 Z15.\nS2400 M03\n`;

/** Pętle trochoidy odcinkami G01: okrąg R5 przesuwany o 4 mm na obrót, osiem pętli po 16 odcinków. */
const petle = () => Array.from({ length: 128 }, (_, i) => {
  const k = i + 1, a = (k * Math.PI) / 8, f = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3);
  return `G01 X${f(-10 + 5 * Math.sin(a) + k / 4)} Y${f(25 - 5 * Math.cos(a))}${i ? "" : " F280."}`;
}).join("\n");

export const PODSTAWY_FREZOWANIE: LibProgram[] = [
  frezarka({
    nr: 3201, slug: "frezowanie-czolowe", title: "Frezowanie czołowe", op: "FREZOWANIE CZOLOWE",
    summary: "Głowica ⌀40 w dwóch przejściach zbiera 0,5 mm z całej góry płyty. Powierzchnia powstaje pod czołem freza.",
    features: ["G01", "głowica"], tools: { 1: { kind: "facemill", name: "Głowica ⌀40", d: 40, flutes: 3 } }, ops: [{ t: 1, op: "Planowanie góry płyty, 0,5 mm", how: "G01, przejścia Y12 i Y38" }],
    kod: `${start("GLOWICA FI40")}G00 X-24. Y12.\nG00 Z2.\nG01 Z-0.5 F100.\nG01 X104. F320.\nG01 Y38.\nG01 X-24.`,
  }),
  frezarka({
    nr: 3202, slug: "frezowanie-walcowe", title: "Frezowanie walcowe", op: "FREZOWANIE WALCOWE",
    summary: "Obwód freza obrabia bok płyty na całej wysokości. Czoło wystaje 0,5 mm poniżej spodu i nie skrawa.",
    features: ["G01", "obwód freza"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Bok płyty, warstwa 2 mm", how: "G01 X−10 na Z−12,5" }],
    kod: `${start()}G00 X90. Y-3.\nG00 Z2.\nG01 Z-12.5 F100.\nG01 X-10. F300.`,
  }),
  frezarka({
    nr: 3203, slug: "frezowanie-walcowo-czolowe", title: "Frezowanie walcowo-czołowe", seoTitle: "Frezowanie walcowo-czołowe stopnia", op: "FREZOWANIE WALCOWO-CZOLOWE",
    summary: "Stopień szerokości 4 mm i głębokości 3 mm. Obwód freza tworzy ściankę, a czoło tworzy dno.",
    features: ["G01", "stopień"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Stopień 4 × 3 mm", how: "G01 X−10 na Y−1 Z−3" }],
    kod: `${start()}G00 X90. Y-1.\nG00 Z2.\nG01 Z-3. F100.\nG01 X-10. F300.`,
  }),
  frezarka({
    nr: 3204, slug: "frezowanie-wspolbiezne", title: "Frezowanie współbieżne", op: "FREZOWANIE WSPOLBIEZNE",
    summary: "Dolna krawędź płyty, obroty M03, przejazd od prawej do lewej. Ostrze zaczyna od najgrubszej warstwy.",
    features: ["G01 X−", "M03"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Stopień 2 × 3 mm, współbieżnie", how: "G01 X90 → X−10" }],
    kod: `${start()}G00 X90. Y-3.\nG00 Z2.\nG01 Z-3. F100.\nG01 X-10. F300.`,
  }),
  frezarka({
    nr: 3205, slug: "frezowanie-przeciwbiezne", title: "Frezowanie przeciwbieżne", op: "FREZOWANIE PRZECIWBIEZNE",
    summary: "Ten sam stopień i te same obroty, ale przejazd od lewej do prawej. Ostrze zaczyna od warstwy o grubości zero.",
    features: ["G01 X+", "M03"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Stopień 2 × 3 mm, przeciwbieżnie", how: "G01 X−10 → X90" }],
    kod: `${start()}G00 X-10. Y-3.\nG00 Z2.\nG01 Z-3. F100.\nG01 X90. F300.`,
  }),
  frezarka({
    nr: 3206, slug: "frezowanie-rowka", title: "Rowek otwarty", op: "ROWEK OTWARTY",
    summary: "Frez ⌀10 przejeżdża środkiem płyty całą szerokością. Jedna ścianka powstaje współbieżnie, druga przeciwbieżnie.",
    features: ["G01", "pełna szerokość"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Rowek 10 × 3 mm", how: "G01 X90 na Y25" }],
    kod: `${start()}G00 X-10. Y25.\nG00 Z2.\nG01 Z-3. F100.\nG01 X90. F260.`,
  }),
  frezarka({
    nr: 3207, slug: "frezowanie-kieszeni-kolowej", title: "Kieszeń kołowa", op: "KIESZEN KOLOWA",
    summary: "Trzy okręgi toru o promieniach 4, 7 i 10 mm dają kieszeń ⌀30. Frez zagłębia się w osi, więc musi mieć ostrza do środka.",
    features: ["G03 I J", "kieszeń"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Kieszeń ⌀30 × 2 mm", how: "G03 na R4, R7 i R10" }],
    kod: `${start()}G00 X40. Y25.\nG00 Z2.\nG01 Z-2. F100.\nG01 X44. F250.\nG03 I-4. J0.\nG01 X47.\nG03 I-7. J0.\nG01 X50.\nG03 I-10. J0.\nG01 X40.`,
  }),
  frezarka({
    nr: 3208, slug: "frezowanie-konturu", title: "Kontur zewnętrzny", op: "KONTUR ZEWNETRZNY",
    summary: "Obrys 70 × 40 mm z narożami R5. Środek freza jedzie 5 mm obok, dlatego łuki toru mają R10.",
    features: ["G02 R", "tor środka"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Obrys 70 × 40, naroża R5", how: "G01 i G02 R10 na Z−2" }],
    kod: `${start()}G00 X-10. Y10.\nG00 Z2.\nG01 Z-2. F100.\nG01 X0. F280.\nG01 Y40.\nG02 X10. Y50. R10.\nG01 X70.\nG02 X80. Y40. R10.\nG01 Y10.\nG02 X70. Y0. R10.\nG01 X10.\nG02 X0. Y10. R10.\nG01 X-10.`,
  }),
  frezarka({
    nr: 3209, slug: "frezowanie-powierzchni-przestrzennej", title: "Powierzchnia przestrzenna", seoTitle: "Frezowanie powierzchni przestrzennej", op: "POWIERZCHNIA PRZESTRZENNA",
    summary: "Jedenaście przejść freza kulistego ⌀10 co 3 mm. Między przejściami zostają grzbiety, tu celowo duże.",
    features: ["G01 Y Z", "frez kulisty"], tools: { 1: { kind: "ballnose", name: "Frez kulisty ⌀10", d: 10 } }, ops: [{ t: 1, op: "Wypukły pas, krok 3 mm", how: "G01 X, między przejściami G01 Y Z" }],
    kod: `${start("FREZ KULISTY FI10")}G00 X-8. Y10.\nG00 Z2.\nG01 Z-3. F100.\n${[[10, "-3."], [13, "-2.28"], [16, "-1.72"], [19, "-1.32"], [22, "-1.08"], [25, "-1.00"], [28, "-1.08"], [31, "-1.32"], [34, "-1.72"], [37, "-2.28"], [40, "-3.00"]].map(([y, z], i) => `${i ? `G01 Y${y}. Z${z}\n` : ""}G01 X${i % 2 ? "-8" : "88"}. F320.`).join("\n")}`,
  }),
  frezarka({
    nr: 3210, slug: "frezowanie-gwintu", title: "Frezowanie gwintu", op: "FREZOWANIE GWINTU",
    summary: "Najpierw otwór ⌀18, potem frez do gwintów ⌀8. Na każdy obieg po torze R6 podnosi się o skok 1,5 mm.",
    features: ["G03 z ruchem Z", "frez do gwintów"], tools: { 1: FREZ10, 2: { kind: "threadmill", name: "Frez do gwintów ⌀8, skok 1,5", d: 8, flutes: 1.5 } },
    ops: [{ t: 1, op: "Otwór ⌀18 × 8 mm po linii śrubowej", how: "G03 I−4, 2 mm na obieg" }, { t: 2, op: "Trzy zwoje o skoku 1,5 mm", how: "G03 I−6, Z w górę" }],
    kod: `${start()}G00 X44. Y25.\nG00 Z2.\nG01 Z0. F100.\nG03 I-4. J0. Z-2. F200.\nG03 I-4. J0. Z-4.\nG03 I-4. J0. Z-6.\nG03 I-4. J0. Z-8.\nG03 I-4. J0.\nG00 Z15.\nM05\nT02 M06 (FREZ DO GWINTOW FI8 P1.5)\nG00 G43 H02 Z15.\nS1800 M03\nG00 X40. Y25.\nG00 Z1.\nG01 Z-6. F90.\nG01 X46. F120.\nG03 I-6. J0. Z-4.5\nG03 I-6. J0. Z-3.\nG03 I-6. J0. Z-1.5\nG01 X40.\nG00 Z3.`,
  }),
  frezarka({
    nr: 3211, slug: "frezowanie-trochoidalne-petle", title: "Frezowanie trochoidalne", op: "FREZOWANIE TROCHOIDALNE",
    summary: "Osiem pętli o promieniu 5 mm, każda przesunięta o 4 mm. Frez ⌀8 wchodzi w rowek kolejnymi pętlami, nie na wprost.",
    features: ["pętle", "G01 odcinkami"], tools: { 1: { kind: "endmill", name: "Frez ⌀8", d: 8 } }, ops: [{ t: 1, op: "Wejście w rowek 18 × 2 mm", how: "pętle R5 co 4 mm" }],
    kod: `${start("FREZ FI8")}G00 X-10. Y20.\nG00 Z2.\nG01 Z-2. F100.\n${petle()}`,
  }),
  frezarka({
    nr: 3212, slug: "frezowanie-srubowe", title: "Interpolacja śrubowa", op: "INTERPOLACJA SRUBOWA",
    summary: "Frez schodzi po linii śrubowej, 1 mm na obieg. Ostatni okrąg na stałej głębokości wyrównuje dno otworu ⌀18.",
    features: ["G03 z ruchem Z", "zagłębianie"], tools: { 1: FREZ10 }, ops: [{ t: 1, op: "Otwór ⌀18 × 4 mm", how: "G03 I−4, 1 mm na obieg" }],
    kod: `${start()}G00 X44. Y25.\nG00 Z2.\nG01 Z0. F100.\nG03 I-4. J0. Z-1. F200.\nG03 I-4. J0. Z-2.\nG03 I-4. J0. Z-3.\nG03 I-4. J0. Z-4.\nG03 I-4. J0.`,
  }),
];
