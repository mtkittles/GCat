/*
  Rachunki do lekcji „Jak powstaje wiór” (raport 01–09, 07.L01): skrawanie ortogonalne przy stałej szerokości.
  Grubości są danymi wejściowymi — model nie przewiduje grubości wióra z samego kąta natarcia.
*/
const RAD = Math.PI / 180;
/** Kąt ścinania [°] z grubości warstwy h, grubości wióra hch i kąta natarcia γ: tg φ = r cos γ / (1 − r sin γ), r = h/hch. */
export function katScinania(h: number, hch: number, gamma: number): number {
  const r = h / hch, g = gamma * RAD;
  return Math.atan2(r * Math.cos(g), 1 - r * Math.sin(g)) / RAD;
}
/** Spęczenie grubościowe Λh = hch/h. */
export const speczenie = (h: number, hch: number) => hch / h;
/** Spęczenie z przekrojów ΛA = (bch/b) · Λh; długość wióra to L₁/L₀ = 1/ΛA. */
export const speczeniePrzekroju = (lambdaH: number, szer: number) => szer * lambdaH;
/** Model Merchanta: φ = 45° + (γ − β)/2, β — kąt tarcia na powierzchni natarcia. */
export const katMerchanta = (gamma: number, beta: number) => 45 + (gamma - beta) / 2;

export type Pt = [number, number];
/**
  Siatka przechodząca przez umowną płaszczyznę ścinania (widok względem ostrza, materiał płynie w prawo).
  A — wierzchołek ostrza, H i T — grubość warstwy i wióra w pikselach. Punkt materiału: wysokość u (0…H) i droga q;
  przed płaszczyzną jedzie poziomo, za nią wzdłuż powierzchni natarcia z prędkością r razy mniejszą.
*/
export function siatka(A: Pt, H: number, T: number, gamma: number) {
  const g = gamma * RAD, C = Math.cos(g), S = Math.sin(g), r = H / T, K = (1 / r - S) / C;
  const wzdluz = ([x, y]: Pt, d: number): Pt => [x + S * d, y - C * d];
  /** punkt płaszczyzny ścinania na wysokości u */
  const naPl = (u: number): Pt => [A[0] - K * u, A[1] - u];
  const punkt = (u: number, q: number): Pt => (q + K * u < 0 ? [A[0] + q, A[1] - u] : wzdluz(naPl(u), r * (q + K * u)));
  return { C, S, K, r, wzdluz, naPl, punkt, B: naPl(H) };
}
