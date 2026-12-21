/*
  Gwinty (raport 01–09, karty 04.11–04.12): głębokość gwintownika i posuw G84, tor osi freza do gwintów z kontrolą
  kontaktu obwiedni ze ścianką otworu. Długości w mm, obroty w obr/min. Geometria idealna: bez bicia i odkształceń.
*/

/* ───────────── gwintownik ───────────── */
/** Z końca gwintownika: Zk = −(Lg + nz · P). Zakłada brak odcinka czołowego i pomiar długości do końca narzędzia. */
export const zKonca = (Lg: number, nz: number, P: number) => -(Lg + nz * P);
/** Gdzie jest pierwszy pełny ząb, gdy koniec gwintownika stoi na Z. */
export const pierwszyPelny = (Z: number, nz: number, P: number) => Z + nz * P;
/** Posuw w G84: G94 → mm/min (n · P · zaczepy), G95 → mm/obr (P · zaczepy). */
export const posuwG84 = (tryb: "G94" | "G95", n: number, P: number, zaczepy = 1) => (tryb === "G94" ? n * P * zaczepy : P * zaczepy);
/** Czas ruchu posuwem na drodze L przy stałym posuwie, bez nawrotu i rozpędzania [s]. */
export const czasPosuwu = (L: number, n: number, P: number) => (60 * L) / (n * P);
/** Otwór pod gwintownik skrawający (orientacyjnie): D − P. */
export const otworPod = (D: number, P: number) => D - P;

/** Przykłady przekroju: przelotowy zgodny z programem (nakrój B na 5 zwojach) i nieprzelotowy (nakrój C na 3 zwojach). */
export const PRZEKROJ = {
  przelotowy: { grubosc: 20, nz: 5, P: 1.5, R: 5, Lg: 20 },
  nieprzelotowy: { grubosc: 30, nz: 3, P: 1.5, R: 5, Lg: 15, luz: 2.5 },
} as const;

/* ───────────── frez do gwintów ───────────── */
type Pkt = { x: number; y: number; z: number };
type Odc = { k: "l"; a: Pkt; b: Pkt } | { k: "c"; cx: number; cy: number; r: number; a0: number; a1: number; z0: number; z1: number };
const deg = Math.PI / 180;
export const OTWOR = { x: 30, y: 30, dOtw: 14, dGw: 16, dFr: 12, P: 2, z: 4, n: 2653, fz: 0.05 } as const;

/** Tor osi freza: „program” jak w karcie (wejście po prostej i łuku R1) albo „wariant” z wejściem półokręgiem od osi. */
export function tor(w: "program" | "wariant"): Odc[] {
  const p = (x: number, y: number, z: number): Pkt => ({ x, y, z });
  return w === "program"
    ? [
        { k: "l", a: p(30, 30, -15), b: p(31, 29, -15) },
        { k: "c", cx: 31, cy: 30, r: 1, a0: -90, a1: 0, z0: -15, z1: -14.75 },
        { k: "c", cx: 30, cy: 30, r: 2, a0: 0, a1: 360, z0: -14.75, z1: -12.75 },
        { k: "c", cx: 31, cy: 30, r: 1, a0: 0, a1: 90, z0: -12.75, z1: -12.5 },
        { k: "l", a: p(31, 31, -12.5), b: p(30, 30, -12.5) },
      ]
    : [
        { k: "c", cx: 31, cy: 30, r: 1, a0: 180, a1: 360, z0: -15.25, z1: -14.75 },
        { k: "c", cx: 30, cy: 30, r: 2, a0: 0, a1: 360, z0: -14.75, z1: -12.75 },
        { k: "c", cx: 31, cy: 30, r: 1, a0: 0, a1: 180, z0: -12.75, z1: -12.25 },
      ];
}
const dl = (o: Odc) => (o.k === "l" ? Math.hypot(o.b.x - o.a.x, o.b.y - o.a.y) : (Math.abs(o.a1 - o.a0) * deg * o.r));
const wOdc = (o: Odc, t: number): Pkt => o.k === "l"
  ? { x: o.a.x + (o.b.x - o.a.x) * t, y: o.a.y + (o.b.y - o.a.y) * t, z: o.a.z + (o.b.z - o.a.z) * t }
  : (() => { const a = (o.a0 + (o.a1 - o.a0) * t) * deg; return { x: o.cx + o.r * Math.cos(a), y: o.cy + o.r * Math.sin(a), z: o.z0 + (o.z1 - o.z0) * t }; })();

/** Punkt toru dla s ∈ [0, 1] (po długości w XY) i numer odcinka. */
export function punkt(w: "program" | "wariant", s: number) {
  const o = tor(w), L = o.map(dl), suma = L.reduce((a, b) => a + b, 0);
  let d = Math.min(1, Math.max(0, s)) * suma;
  for (let i = 0; i < o.length; i++) { if (d <= L[i] + 1e-12 || i === o.length - 1) return { ...wOdc(o[i], Math.min(1, d / L[i])), odc: i }; d -= L[i]; }
  throw new Error("tor");
}
/** Wcięcie obwiedni freza w ścianę otworu przed gwintowaniem [mm]; ≤ 0 — brak kontaktu. */
export const wciecie = (q: { x: number; y: number }, o = OTWOR) => Math.hypot(q.x - o.x, q.y - o.y) + o.dFr / 2 - o.dOtw / 2;
/** Pierwszy kontakt na torze: s, punkt i rodzaj odcinka. */
export function pierwszyKontakt(w: "program" | "wariant", krok = 1e-5) {
  for (let s = 0; s <= 1; s += krok) { const q = punkt(w, s); if (wciecie(q) > 1e-9) { const o = tor(w)[q.odc]; return { s, q, odcinek: o.k === "l" ? ("prosta" as const) : ("luk" as const) }; } }
  return null;
}
/** Promień toru A = (Do − D)/2 i posuw środka narzędzia vf = vfm · (Do − D)/Do. */
export const promienToru = (Do: number, D: number) => (Do - D) / 2;
export const posuwSrodka = (vfm: number, Do: number, D: number) => (vfm * (Do - D)) / Do;
/** Liczba obrotów wrzeciona podczas jednego pełnego obiegu osi freza. */
export const obrotyNaObieg = (A: number, F: number, n: number) => ((2 * Math.PI * A) / F) * n;
