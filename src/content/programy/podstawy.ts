import type { LibProgram, LibTool } from "@/lib/programLibrary";

/*
  Krótkie programy do lekcji działu Podstawy (raport 01–09, F2c): jeden zabieg, jeden pomysł. Ten sam program otwiera
  lekcja (`components/technologia/interaktywne-programy.tsx`), galeria i /symulator?program=<slug>.
  Tokarka: pręt ⌀32, X w średnicy, Z0 na czole. Uproszczone tory bez korekcji promienia ostrza i doboru parametrów do maszyny.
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
