/*
  Wspólny przykład kart Otwory i gwinty (raport 01–09, decyzja Łukasza 21.12.2026): płyta 60 × 40 × 20, Z0 na górze,
  otwór w X30 Y20 — nawiertak 142°, wiertło ⌀8,5 140° (G83), gwintownik M10 × 1,5 z nakrojem B (G84, bez M29: funkcję gwintowania sztywnego ustala producent maszyny). Każda karta pokazuje
  program do swojej operacji; zgodność bloków w MDX z tym plikiem sprawdza tests/otwory.test.ts.
*/
export const POCZATEK = `(POLFABRYKAT 60X40X20)
G21 G90 G94 G17
G40 G49 G80
G54`;
export const NAWIERCANIE = `T1 M06 (NAWIERTAK FI10 142ST)
G00 G43 H1 Z50.
S2000 M03
G00 X30. Y20.
G00 Z10.
G99 G81 Z-1. R2. F200
G80
G00 Z50.
M05`;
export const WIERCENIE = `T2 M06 (WIERTLO FI8.5 140ST)
G00 G43 H2 Z50.
S2996 M03
M08
G00 X30. Y20.
G00 Z10.
G99 G83 Z-23. R2. Q4. F449
G80
G00 Z50.
M09
M05`;
export const GWINTOWANIE = `T3 M06 (GWINTOWNIK M10X1.5 FORMA B)
G00 G43 H3 Z50.
S400 M03
M08
G00 X30. Y20.
G00 Z10.
G99 G84 Z-27.5 R5. F600
G80
G00 Z50.
M09
M05`;
export const KONIEC = "M30";
/** Program od początku do danej operacji włącznie. */
export const programDo = (op: "nawiercanie" | "wiercenie" | "gwintowanie") => [POCZATEK, NAWIERCANIE, ...(op !== "nawiercanie" ? [WIERCENIE] : []), ...(op === "gwintowanie" ? [GWINTOWANIE] : []), KONIEC].join("\n");
export const DANE = { plyta: [60, 40, 20], x: 30, y: 20, D: 8.5, phiW: 140, phiN: 142, Z: -23, R: 2, Q: 4, zN: -1, n: 2996, f: 0.15 } as const;
