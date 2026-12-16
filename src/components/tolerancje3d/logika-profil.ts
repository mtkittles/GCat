/*
  Profil linii i powierzchni w 3D (Profil3D.tsx). Zarys nominalny y(x) wyciągnięty wzdłuż Z; odchylenie mierzone wzdłuż
  normalnej, µm, dodatnie = za dużo materiału. Test: tests/bicie-profil.test.ts.
  n — naddatek, w — falistość (rozstęp), p — przesunięcie całości w górę, s — skręcenie (obrót przekroju rosnący wzdłuż Z).
*/
export type RodzajP = "linia" | "powierzchnia";
export interface BladP { n: number; w: number; p: number; s: number }
export const LX = 62, LZ = 40;
const F = 1.15 * Math.PI, H = 17;
export const zarysY = (u: number) => H * Math.sin(F * u);
/** Normalna zarysu w punkcie u ∈ [−1, 1] (na zewnątrz materiału, w górę). */
export function normalna(u: number): [number, number] { const d = (H * F * Math.cos(F * u)) / LX, l = Math.hypot(1, d); return [-d / l, 1 / l]; }
/** Ramię obrotu wokół Z względem połowy długości: odchylenie normalne przy obrocie o 1 µm na brzegu. */
const ramie = (u: number) => { const [nx, ny] = normalna(u); return (u * LX * ny - zarysY(u) * nx) / LX; };
export const odchP = (b: BladP, u: number, v: number) => b.n + (b.w / 2) * Math.cos(5 * Math.PI * u) + b.p * normalna(u)[1] + b.s * v * ramie(u);

/** Ruch pola bez bazy: przesunięcia i obrót przekroju, a dla powierzchni także pochylenia wzdłuż Z. */
const BAZA: Record<RodzajP, (u: number, v: number) => number[]> = {
  linia: (u) => [...normalna(u), ramie(u)],
  powierzchnia: (u, v) => { const [nx, ny] = normalna(u); return [nx, ny, ramie(u), v * nx, v * ny]; },
};
function rozwiaz(A: number[][], y: number[]): number[] {
  const n = y.length, M = A.map((r, i) => [...r, y[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    if (Math.abs(M[i][i]) < 1e-12) continue;
    for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
  }
  return M.map((r, i) => (Math.abs(r[i]) < 1e-12 ? 0 : r[n] / r[i]));
}
/** Najmniejsze możliwe największe odchylenie (strefa minimalna): metoda Lawsona, ważone najmniejsze kwadraty. */
export function dopasuj(g: number[][], d: number[]): { c: number[]; max: number } {
  const n = g[0].length; let w = d.map(() => 1 / d.length), naj = { c: Array(n).fill(0) as number[], max: Math.max(...d.map(Math.abs)) };
  for (let it = 0; it < 150; it++) {
    const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => g.reduce((s, r, k) => s + w[k] * r[i] * r[j], 0) + (i === j ? 1e-12 : 0)));
    const c = rozwiaz(A, Array.from({ length: n }, (_, i) => g.reduce((s, r, k) => s + w[k] * r[i] * d[k], 0)));
    const e = d.map((y, k) => Math.abs(y - g[k].reduce((s, v, i) => s + v * c[i], 0))), m = Math.max(...e);
    if (m < naj.max) naj = { c, max: m };
    const s = e.reduce((q, v, k) => q + v * w[k], 0); if (s < 1e-9 || m < 1e-6) break;
    w = w.map((v, k) => (v * e[k]) / s);
  }
  return naj;
}

const US = Array.from({ length: 61 }, (_, i) => -1 + i / 30), VS = [-1, -0.5, 0, 0.5, 1];
export interface WynikP { profil: number; rozstep: number; ruch: (u: number, v: number) => number }
/** Odchyłka profilu = 2 × największe odchylenie od środka pola. Z bazami pole stoi, bez baz jest dopasowane. `v` — przekrój dla profilu linii. */
export function ocenaP(r: RodzajP, b: BladP, bazy: boolean, v: number): WynikP {
  const licz = (vs: number[]): WynikP => {
    const P = vs.flatMap((q) => US.map((u): [number, number] => [u, q])), d = P.map(([u, q]) => odchP(b, u, q));
    const c = bazy ? null : dopasuj(P.map(([u, q]) => BAZA[r](u, q)), d).c, ruch = (u: number, q: number) => (c ? BAZA[r](u, q).reduce((s, x, i) => s + x * c[i], 0) : 0);
    const e = d.map((x, i) => x - ruch(...P[i]));
    return { profil: 2 * Math.max(...e.map(Math.abs)), rozstep: Math.max(...e) - Math.min(...e), ruch };
  };
  return licz(r === "linia" ? [v] : VS);
}
