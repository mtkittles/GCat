/*
  Wspólny przykład kart noży tokarskich (raport 01–09, E8, decyzja Łukasza 22.12.2026): tuleja z pręta ⌀40.
  Korpus ⌀38, gwint M36 × 1,5 od Z0 do Z−20, rowek wybiegowy, otwór ⌀20 (wiertło 140°, Z−35) wytaczany na ⌀26 do Z−30,
  fazy 1 × 45° na zewnątrz, przecięcie na długości 40 mm. FANUC, system A: X w średnicy, Z0 na gotowym czole,
  pręt z naddatkiem 1 mm na czole. Każda karta pokazuje program do swojej operacji; zgodność bloków w MDX sprawdza tests/tuleja.test.ts.
*/
export const POCZATEK = `G18 G21 G40 G80 G99
G54
(SUROWKA: PRET FI40, WYSIEG 60)`;
export const ZEWNETRZNE = `T0101 (NOZ CNMG 120408)
G50 S3000
G96 S200 M03
M08
G00 X44. Z0.
G01 X-1.6 F0.15
G00 Z2.
G00 X42.
G71 U2. R0.5
G71 P10 Q20 U0.4 W0.1 F0.25
N10 G00 X30.
G01 X36. Z-1. F0.15
Z-23.
X38. Z-24.
Z-45.
N20 X42.
G00 X50. Z5.
G42 G00 X42. Z2.
G70 P10 Q20
G40 G00 X100. Z100.
M09`;
export const WIERCENIE = `T0505 (WIERTLO FI20 140ST)
G97 S1200 M03
M08
G00 X0. Z2.
G01 Z-35. F0.1
G00 Z2.
G00 X100. Z100.
M09`;
export const WYTACZANIE = `T0202 (WYTACZAK DCMT 070204)
G50 S2500
G96 S180 M03
M08
G00 X23. Z2.
G01 Z-30. F0.15
G01 X22.
G00 Z2.
G00 X25.6
G01 Z-30. F0.15
G01 X24.6
G00 Z2.
G00 X26.
G01 Z-30. F0.08
G01 X25.
G00 Z2.
G00 X100. Z100.
M09`;
export const ROWEK = `T0303 (PRZECINAK 3MM)
G50 S2500
G96 S120 M03
M08
G00 X44. Z2.
G00 Z-23.
G00 X40.
G01 X33. F0.05
G00 X40.
G00 X100. Z100.
M09`;
export const GWINT = `T0404 (NOZ DO GWINTOW 60ST)
G97 S800 M03
M08
G00 X40. Z5.
G76 P010060 Q50 R0.05
G76 X34.12 Z-21.5 P940 Q400 F1.5
G00 X100. Z100.
M09`;
/** Przejścia G32 z dosuwem zmodyfikowanym 29° (głębokości Sandvik Coromant 0,23…0,94 mm), do porównania z G76. */
export const PRZEJSCIA_G32: readonly [number, number][] = [[35.54, 4.873], [35.16, 4.767], [34.82, 4.673], [34.54, 4.595], [34.32, 4.534], [34.12, 4.479]];
export const GWINT_G32 = [
  "T0404 (NOZ DO GWINTOW 60ST)", "G97 S800 M03", "M08", "G00 X40. Z5.",
  ...PRZEJSCIA_G32.flatMap(([x, z]) => [`G00 Z${z}`, `G00 X${x}`, "G32 Z-21.5 F1.5", "G00 X40."]),
  "G00 Z5.", "G00 X100. Z100.", "M09",
].join("\n");
export const PRZECIECIE = `T0303 (PRZECINAK 3MM)
G50 S2500
G96 S120 M03
M08
G00 X44. Z2.
G00 Z-43.
G01 X4. F0.1
G01 X1. F0.025
G00 X44.
G00 X100. Z100.
M09`;
export const KONIEC = `M05
M30`;
export type Operacja = "zewnetrzne" | "wytaczanie" | "rowek" | "gwint" | "przeciecie";
const KOLEJ: [Operacja | "wiercenie", string][] = [
  ["zewnetrzne", ZEWNETRZNE], ["wiercenie", WIERCENIE], ["wytaczanie", WYTACZANIE], ["rowek", ROWEK], ["gwint", GWINT], ["przeciecie", PRZECIECIE],
];
/** Program od początku do danej operacji włącznie. */
export function programDo(op: Operacja) {
  const i = KOLEJ.findIndex(([k]) => k === op);
  return [POCZATEK, ...KOLEJ.slice(0, i + 1).map(([, b]) => b), KONIEC].join("\n");
}
/** Program do rowka włącznie, potem gwint przejściami G32 zamiast G76 — do porównania na karcie noża do gwintów. */
export function programG32() {
  return [POCZATEK, ZEWNETRZNE, WIERCENIE, WYTACZANIE, ROWEK, GWINT_G32, KONIEC].join("\n");
}
export const DANE = {
  pret: 40, wysieg: 60, korpus: 38, gwint: { d: 36, P: 1.5, z0: 0, z1: -20 }, otwor: { d0: 20, d: 26, z: -30, zW: -35, phiW: 140 },
  dlugosc: 40, rE: 0.8, rEw: 0.4, vc: 200, G50: 3000, f: 0.15, vcW: 180, G50w: 2500,
  rowek: { z0: -20, z1: -23, d: 33 }, wybieg: -21.5, przeciecie: { z: -43, w: 3 },
} as const;
