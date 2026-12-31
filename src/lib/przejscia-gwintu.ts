/*
  Przejścia przy toczeniu gwintu (lekcje T7.1 i T7.2). Głębokości na stronę, w mm.
  G76: głębokość po n-tym przejściu to Δd · √n (FANUC B-64604EN-1, rozdz. 4.2.7), wejście nie mniejsze niż Q z pierwszego bloku,
  na końcu naddatek R i przejście wykańczające. G32: rozkład Sandvik Coromant dla podanej liczby przejść.
*/
export const GWINT = { d: 20, P: 1.5, h3: 0.92, qMin: 0.05, nadd: 0.05 } as const;
const r3 = (v: number) => Math.round(v * 1e6) / 1e6;

/** kolejne głębokości cyklu G76 dla pierwszego wejścia `q` */
export function glebokosciG76(q: number, h: number = GWINT.h3, qMin: number = GWINT.qMin, nadd: number = GWINT.nadd): number[] {
  const g: number[] = [], cel = h - nadd;
  for (let n = 1, a = 0; a < cel - 1e-9 && n < 200; n++) { a = Math.min(cel, Math.max(q * Math.sqrt(n), a + qMin)); g.push(r3(a)); }
  return [...g, h];
}
/** to samo pierwsze wejście powtarzane do końca, do porównania */
export function glebokosciStale(q: number, h: number = GWINT.h3): number[] {
  const g: number[] = [];
  for (let a = q; a < h - 1e-9; a += q) g.push(r3(a));
  return [...g, h];
}
/** rozkład Sandvik Coromant: Δap(x) = ap / √(nap − 1) · √Y, Y = 0,3 dla pierwszego przejścia, potem x − 1 */
export const glebokosciSandvik = (nap: number, h: number = GWINT.h3): number[] => Array.from({ length: nap }, (_, i) => (h / Math.sqrt(nap - 1)) * Math.sqrt(i === 0 ? 0.3 : i));

/** Przekrój wióra w kolejnych przejściach [mm²] dla ostrego zarysu 60°: różnica dwóch trójkątów. Nie zależy od sposobu dosuwu. */
export const przekroje = (g: readonly number[]): number[] => g.map((x, i) => (x * x - (i ? g[i - 1] * g[i - 1] : 0)) * Math.tan(Math.PI / 6));
