/* Tuleja z pręta ⌀40 — rachunki kart noży tokarskich (raport 01–09, E8). Program: src/content/tulejaM36.ts.
   Wartości przykładowe są przyjęte do rachunku; dane narzędzi z katalogów producentów (A16R-SDUCR 07: Dmin 20, WF 11). */
import { stozek } from "./otwory";

/** Obroty przy G96 z limitem G50 [obr/min] */
export const obrotyG96 = (vc: number, D: number, limit: number) => Math.min(limit, (1000 * vc) / (Math.PI * D));
/** Średnica, poniżej której działa limit G50 [mm] */
export const granicaLimitu = (vc: number, limit: number) => (1000 * vc) / (Math.PI * limit);
/** Prędkość skrawania na średnicy D przy n [m/min] */
export const vcNa = (D: number, n: number) => (Math.PI * D * n) / 1000;
/** Teoretyczna wysokość śladów posuwu dla łuku naroża [µm] */
export const hTeor = (f: number, rE: number) => (1000 * f * f) / (8 * rE);

/** Kontur wykończeniowy N10–N20 (X w średnicy) od punktu startu cyklu X42 Z2 */
export const KONTUR: readonly [number, number][] = [[30, 2], [36, -1], [36, -23], [38, -24], [38, -45], [42, -45]];
/** Promień konturu r(z) dla z w zakresie konturu (kontur jest funkcją z: X rośnie, Z maleje) */
export function rKonturu(z: number, kontur: readonly [number, number][] = KONTUR) {
  for (let i = 0; i < kontur.length - 1; i++) {
    const [x0, z0] = kontur[i], [x1, z1] = kontur[i + 1];
    if (z <= z0 && z >= z1 && z0 !== z1) return (x0 + ((z - z0) / (z1 - z0)) * (x1 - x0)) / 2;
  }
  return NaN;
}
/** Poziomy zgrubne G71 typu I (poglądowo): co U od promienia startu, do konturu przesuniętego o U/2 w X i W w Z.
    Zwraca promień poziomu i Z końca przejścia (pierwsze miejsce, gdzie kontur z naddatkiem sięga poziomu). */
export function poziomyG71(xStart = 42, zStart = 2, d = 2, u = 0.4, w = 0.1) {
  const zMin = KONTUR.at(-1)![1], wyn: { r: number; z: number }[] = [];
  const rN = (z: number) => rKonturu(z - w) + u / 2;
  const rMin = rN(zStart);
  for (let r = xStart / 2 - d; r > rMin; r -= d) {
    let z = zStart;
    while (z > zMin + w && !(rN(z) >= r)) z = Math.round((z - 0.01) * 1000) / 1000;
    wyn.push({ r, z });
  }
  return wyn;
}

/** Wiertło w osi: koniec pełnej średnicy i średnica na danym Z (idealny stożek) */
export function wiertlo(D: number, kat: number, zTip: number) {
  const L = stozek(D, kat);
  return { L, pelnaDo: zTip + L, srednicaNa: (z: number) => (z <= zTip ? 0 : Math.min(D, (2 * (z - zTip) * D) / (2 * L))) };
}

/** Przejścia wytaczaka z programu: X przejścia, X po odsunięciu, posuw */
export const PRZEJSCIA = [{ x: 23, xo: 22, f: 0.15 }, { x: 25.6, xo: 24.6, f: 0.15 }, { x: 26, xo: 25, f: 0.08 }] as const;
export function tabelaWytaczania(vc = 180, limit = 2500, d0 = 20) {
  let prev = d0;
  return PRZEJSCIA.map((p) => {
    const n = obrotyG96(vc, p.x, limit), wiersz = { ...p, ap: Math.round(((p.x - prev) / 2) * 1000) / 1000, n, vf: p.f * n, odsuniecie: (p.x - p.xo) / 2 };
    prev = p.x; return wiersz;
  });
}

/** Wytaczak w otworze: oś trzonka leży o WF od wierzchołka. Prześwit trzonka po stronie przeciwnej do ostrza. */
export function przeswit(xTip: number, dOtw: number, Dtrz = 16, WF = 11) {
  const os = xTip / 2 - WF;                  // przesunięcie osi trzonka od osi przedmiotu (w stronę ostrza dodatnie)
  return { os, przeciwna: os - Dtrz / 2 + dOtw / 2, odOstrza: dOtw / 2 - (os + Dtrz / 2) };
}

/* ---------- E8b: rowek, gwint M36 × 1,5, przecinanie ---------- */
/** Średnica podziałowa gwintu metrycznego ISO 68-1: d2 = d − 0,6495 · P */
export const d2Metr = (d: number, P: number) => d - 0.649519 * P;
/** Kąt wzniosu φ = arctan[Ph / (π · d2)] [°], skok Ph = z · P */
export const katWzniosu = (L: number, d2: number) => (Math.atan(L / (Math.PI * d2)) * 180) / Math.PI;
/** Głębokości po przejściach (Sandvik Coromant): Δap_x = ap / √(n − 1) · √Y, Y = 0,3; 1; 2; …; n − 1 */
export function glebokosci(ap: number, n: number) {
  return Array.from({ length: n }, (_, i) => (ap / Math.sqrt(n - 1)) * Math.sqrt(i === 0 ? 0.3 : i));
}
/** Przejścia G32 z dosuwem zmodyfikowanym (29°): X = d − 2a, Z startu = Z0 − a · tg 29°, wartości zaokrąglone jak w tabeli */
export function przejsciaG32(d = 36, ap = 0.94, n = 6, z0 = 5) {
  return glebokosci(ap, n).map((a) => {
    const ar = Math.round(a * 100) / 100;
    return { a: ar, x: Math.round((d - 2 * ar) * 100) / 100, z: Math.round((z0 - ar * Math.tan((29 * Math.PI) / 180)) * 1000) / 1000 };
  });
}
/** Posuw osi Z przy gwintowaniu [mm/min] i rozbieg w obrotach */
export const vfGwint = (n: number, P: number, z = 1) => n * P * z;
export const obrotyRozbiegu = (droga: number, P: number, z = 1) => droga / (P * z);

/** Przecinanie: obroty i prędkość przy G96 z limitem, posuw z redukcją o udział r */
export function przecinanie(X: number, vc = 120, limit = 2500, f = 0.1, r = 0.75, xRed = 4) {
  const n = obrotyG96(vc, Math.max(X, 1e-9), limit);
  return { n, vc: vcNa(X, n), f: X > xRed ? f : f * (1 - r) };
}
/** Czas ostatniego odcinka przecinania od X do Xk przy posuwie f i obrotach n [s] i liczba obrotów */
export function czasOdcinka(x0: number, x1: number, f: number, n: number) {
  const obr = (x0 - x1) / 2 / f;
  return { obr, s: (obr / n) * 60 };
}
/** Z programowane przy punkcie odniesienia na lewym albo prawym narożu płytki o szerokości w, dla gotowego czoła na Zc */
export const zPrzecinania = (zc: number, w: number, naroze: "lewe" | "prawe") => (naroze === "lewe" ? zc - w : zc);
