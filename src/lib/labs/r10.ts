/*
  GCat Labs · R10 (pakiet I, audyt 12.2026): obrys detalu a tor środka freza.
  Płytka 80 × 50, naroża R10, zero w lewym dolnym narożu detalu. Frez Ø6 albo Ø10 (r = Ø/2).
  Bez korekcji (G40) programujesz tor środka: proste odsunięte o r, łuki R10 + r.
  Z korekcją (G41 D…) programujesz obrys detalu, a odsunięcie robi sterowanie.
*/
export const PART = { w: 80, h: 50, r: 10 } as const;
export const TOOLS = [6, 10] as const;
export type ToolD = (typeof TOOLS)[number];

const n = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));

/** Promień łuku toru środka przy narożu R10 dla freza Ø d. */
export const pathRadius = (d: ToolD) => PART.r + d / 2;

/** Gdyby środek freza poprowadzić po obrysie z rysunku (G40, R10): co zostanie z płytki. */
export function wrongPart(d: ToolD) {
  const r = d / 2;
  return { w: PART.w - d, h: PART.h - d, r: PART.r - r };
}

const head = (d: ToolD, title: string) => `O4010 (GCAT LABS R10 - ${title})
G21 G90 G94 G17
G40 G49 G80
G54
T1 M06 (FREZ FI${d})
G00 G43 H1 Z50.
S2400 M03`;

/** G40: współrzędne toru środka. */
export function programG40(d: ToolD) {
  const r = d / 2, R = pathRadius(d), W = PART.w, H = PART.h, c = PART.r;
  return `${head(d, "BEZ KOREKCJI")}
(TOR SRODKA: ODSUNIECIE ${n(r)} MM, LUKI R${n(R)})
G00 X-20. Y${n(c)} Z5.
G01 Z-3. F120
G01 X${n(-r)} F400
G01 Y${n(H - c)}
G02 X${n(c)} Y${n(H + r)} R${n(R)}
G01 X${n(W - c)}
G02 X${n(W + r)} Y${n(H - c)} R${n(R)}
G01 Y${n(c)}
G02 X${n(W - c)} Y${n(-r)} R${n(R)}
G01 X${n(c)}
G02 X${n(-r)} Y${n(c)} R${n(R)}
G00 Z50.
M05
M30`;
}

/** G41: współrzędne obrysu detalu, odsunięcie z tabeli korekcji (D1 = promień freza). */
export function programG41(d: ToolD) {
  const W = PART.w, H = PART.h, c = PART.r;
  return `${head(d, "KOREKCJA G41")}
(OBRYS DETALU R${n(c)}, D1 = ${n(d / 2)} MM W TABELI KOREKCJI)
G00 X-20. Y${n(c)} Z5.
G01 Z-3. F120
G41 D1 G01 X0. F400
G01 Y${n(H - c)}
G02 X${n(c)} Y${n(H)} R${n(c)}
G01 X${n(W - c)}
G02 X${n(W)} Y${n(H - c)} R${n(c)}
G01 Y${n(c)}
G02 X${n(W - c)} Y0. R${n(c)}
G01 X${n(c)}
G02 X0. Y${n(c)} R${n(c)}
G40 G01 X-20.
G00 Z50.
M05
M30`;
}
