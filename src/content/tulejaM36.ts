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
export const KONIEC = `M05
M30`;
export type Operacja = "zewnetrzne" | "wytaczanie";
const KOLEJ: [Operacja | "wiercenie", string][] = [["zewnetrzne", ZEWNETRZNE], ["wiercenie", WIERCENIE], ["wytaczanie", WYTACZANIE]];
/** Program od początku do danej operacji włącznie. */
export function programDo(op: Operacja) {
  const i = KOLEJ.findIndex(([k]) => k === op);
  return [POCZATEK, ...KOLEJ.slice(0, i + 1).map(([, b]) => b), KONIEC].join("\n");
}
export const DANE = {
  pret: 40, wysieg: 60, korpus: 38, gwint: { d: 36, P: 1.5, z0: 0, z1: -20 }, otwor: { d0: 20, d: 26, z: -30, zW: -35, phiW: 140 },
  dlugosc: 40, rE: 0.8, rEw: 0.4, vc: 200, G50: 3000, f: 0.15, vcW: 180, G50w: 2500,
} as const;
