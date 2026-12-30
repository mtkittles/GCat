/*
  Ślad noża na powierzchni toczonej wzdłuż osi (lekcja T2.3): teoretyczna wysokość nierówności Rt i średnia Ra.
  Kształt ostrza przy powierzchni: naroże o promieniu r, a za nim krawędź pomocnicza nachylona pod kątem κ′r = 180° − κr − εr.
  Powierzchnia to dolna obwiednia ostrzy przesuniętych co f. Dopóki f ≤ 2 · r · sin κ′r, tworzy ją samo naroże i Rt ≈ f² / (8r).
  Wymiary w mm. Rachunek jest czysto geometryczny: bez zużycia, drgań, narostu i sprężystego powrotu materiału.
*/
export interface OstrzeSladu { nazwa: string; kr: number; eps: number }
export const OSTRZA = {
  cnmg: { nazwa: "płytka C, κr 95°", kr: 95, eps: 80 },
  vbmt: { nazwa: "płytka V, κr 93°", kr: 93, eps: 35 },
} as const satisfies Record<string, OstrzeSladu>;
export type OstrzeId = keyof typeof OSTRZA;

const rad = (d: number) => (d * Math.PI) / 180;
/** kąt przystawienia krawędzi pomocniczej [°] */
export const katPomocniczy = (o: OstrzeSladu) => 180 - o.kr - o.eps;
/** największy posuw, przy którym powierzchnię tworzy samo naroże [mm/obr] */
export const posuwGraniczny = (r: number, kp: number) => 2 * r * Math.sin(rad(kp));
/** wzór z lekcji [mm] */
export const rtWzor = (f: number, r: number) => (f * f) / (8 * r);

/** wysokość ostrza nad najniższym punktem; x > 0: strona krawędzi pomocniczej (w stronę konika) */
export function ostrzeNad(x: number, r: number, kp: number): number {
  if (x <= -r) return Infinity;
  const xs = r * Math.sin(rad(kp));
  if (x <= xs) return r - Math.sqrt(r * r - x * x);
  return r * (1 - Math.cos(rad(kp))) + (x - xs) * Math.tan(rad(kp));
}

/** wysokość powierzchni w punkcie x po przejściach noża w położeniach `poz` */
export const powierzchnia = (x: number, poz: readonly number[], r: number, kp: number) => poz.reduce((m, p) => Math.min(m, ostrzeNad(x - p, r, kp)), Infinity);

export interface Slad { rt: number; ra: number; wzor: number; graniczny: number; pomocnicza: boolean }
/** Rt i Ra jednego okresu powierzchni, liczone z kształtu ostrza [mm] */
export function slad(f: number, r: number, kp: number): Slad {
  const N = 4000, y = Array.from({ length: N + 1 }, (_, i) => { const x = (i / N) * f; return Math.min(ostrzeNad(x, r, kp), ostrzeNad(x - f, r, kp)); });
  const rt = Math.max(...y), sr = y.slice(1).reduce((a, v, i) => a + (v + y[i]) / 2, 0) / N, ra = y.slice(1).reduce((a, v, i) => a + (Math.abs(v - sr) + Math.abs(y[i] - sr)) / 2, 0) / N;
  const graniczny = posuwGraniczny(r, kp);
  return { rt, ra, wzor: rtWzor(f, r), graniczny, pomocnicza: f > graniczny + 1e-9 };
}
