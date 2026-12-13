/*
  Geometria płytki wymiennej w płaszczyźnie (bez three.js) — wspólna dla modelu 3D (`narzedzie3d/plytka.ts`)
  i rysunków 2D (`components/fig-narzedzia.tsx`, paczka C audytu Technologii 2026-12-08).
  Kształt jako wielokąt opisany na okręgu wpisanym d (ISO 1832): kąty naroży z KSZTALTY (`lib/iso1832.ts`),
  W jako 80°/160°, naroża zaokrąglone rε. Naroże skrawające (0) na osi +u.
*/
import { KSZTALTY } from "@/lib/iso1832";

export type KsztaltP = "C" | "D" | "S" | "T" | "V" | "W" | "R";
const rad = (d: number) => (d * Math.PI) / 180;

/** kąty wewnętrzne naroży (stopnie), zaczynając od naroża skrawającego */
export function katyNaroza(k: KsztaltP): number[] {
  const e = KSZTALTY[k][1];
  if (k === "T") return [60, 60, 60];
  if (k === "S") return [90, 90, 90, 90];
  if (k === "W") return [80, 160, 80, 160, 80, 160];
  return [e, 180 - e, e, 180 - e];            // romby C, D, V
}
/** okrąg wpisany d [mm] w modelu: 12,7 dla C, D, S, W, R; 9,525 dla T i V (jak w przykładach artykułu i noz.ts) */
export const okragWpisany = (k: KsztaltP) => (k === "T" || k === "V" ? 9.525 : 12.7);

/**
  Wielokąt opisany na okręgu o promieniu r. Normalne zewnętrzne boków: φ₋₁ = −ext₀/2, φ₀ = ext₀/2, φj = φj−1 + extj
  (ext = 180° − kąt naroża); naroże j leży na kierunku (φj−1 + φj)/2 w odległości r / sin(θj/2). Naroże 0 na osi +u.
*/
export function normalne(katy: number[]) {
  const ext = katy.map((t) => rad(180 - t)), phi: number[] = [ext[0] / 2];
  for (let j = 1; j < katy.length; j++) phi.push(phi[j - 1] + ext[j]);
  const przed = (j: number) => (j === 0 ? -ext[0] / 2 : phi[j - 1]);   // normalna boku przed narożem j
  return { phi, przed };
}
export function wielokat(r: number, katy: number[]) {
  const { phi, przed } = normalne(katy), n = katy.length;
  const w = katy.map((t, j): [number, number] => { const a = (przed(j) + phi[j]) / 2, d = r / Math.sin(rad(t) / 2); return [Math.cos(a) * d, Math.sin(a) * d]; });
  return { w, dl: w.map((p, i) => Math.hypot(w[(i + 1) % n][0] - p[0], w[(i + 1) % n][1] - p[1])) };
}

/**
  Obrys płytki w odsunięciu o do środka = wielokąt opisany na okręgu r − o z narożami ρ = max(rε − o, 0,02).
  Środek naroża j: (r − o − ρ) / sin(θj/2) na dwusiecznej; łuk od normalnej boku przed narożem do normalnej boku za nim.
  Ta sama liczba punktów dla każdego o — pierścienie siatki łączą się punkt w punkt. Kierunek przeciwny do wskazówek.
*/
export function obrys(k: KsztaltP, d: number, re: number, o: number, NA = 12, NB = 8): [number, number][] {
  if (k === "R") {
    const n = 96, r = d / 2 - o;
    return Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r]);
  }
  const katy = katyNaroza(k), { phi, przed } = normalne(katy), n = katy.length;
  const R = d / 2 - o, rho = Math.max(re - o, 0.02), pts: [number, number][] = [];
  const srodek = (j: number): [number, number] => { const a = (przed(j) + phi[j]) / 2, c = (R - rho) / Math.sin(rad(katy[j]) / 2); return [Math.cos(a) * c, Math.sin(a) * c]; };
  for (let j = 0; j < n; j++) {
    const [cx, cy] = srodek(j), a1 = przed(j), a2 = phi[j];
    for (let i = 0; i < NA; i++) { const a = a1 + ((a2 - a1) * i) / (NA - 1); pts.push([cx + Math.cos(a) * rho, cy + Math.sin(a) * rho]); }
    const [nx, ny] = srodek((j + 1) % n), e: [number, number] = [nx + Math.cos(phi[j]) * rho, ny + Math.sin(phi[j]) * rho], [sx, sy] = pts[pts.length - 1];
    for (let i = 1; i < NB; i++) pts.push([sx + ((e[0] - sx) * i) / NB, sy + ((e[1] - sy) * i) / NB]);
  }
  return pts;
}

/**
  Obrys płytki do rysunku 2D: naroże skrawające w punkcie teoretycznym (ostrym) `tip`, dwusieczna naroża
  skierowana do środka płytki pod kątem `kier` (stopnie, jak w rysunkach: 0° = w prawo, 90° = w górę).
  `s` — skala [px/mm]. Zwraca punkty w układzie rysunku (y w dół).
*/
export function obrysPlytki(k: KsztaltP, o: { tip: [number, number]; kier: number; s: number; d?: number; re?: number }): [number, number][] {
  const d = o.d ?? okragWpisany(k), re = o.re ?? 0.8;
  const pts = obrys(k, d, re, 0);
  // teoretyczne naroże 0: dla R — punkt okręgu na +u
  const u0 = k === "R" ? d / 2 : d / 2 / Math.sin(rad(katyNaroza(k)[0]) / 2);
  // obrót: kierunek −u (od naroża do środka) → kier
  const phi = rad(o.kier) - Math.PI, c = Math.cos(phi), sn = Math.sin(phi);
  return pts.map(([u, v]) => {
    const x = (u - u0) * o.s, y = v * o.s;
    return [o.tip[0] + x * c - y * sn, o.tip[1] - (x * sn + y * c)];
  });
}

/** Środek okręgu wpisanego płytki na rysunku — od naroża teoretycznego `tip` wzdłuż dwusiecznej `kier`. */
export function srodekPlytki(k: KsztaltP, tip: [number, number], kier: number, s: number, d?: number): [number, number] {
  const dd = d ?? okragWpisany(k);
  const u0 = k === "R" ? dd / 2 : dd / 2 / Math.sin(rad(katyNaroza(k)[0]) / 2);
  return [tip[0] + Math.cos(rad(kier)) * u0 * s, tip[1] - Math.sin(rad(kier)) * u0 * s];
}

/** Ścieżka SVG z punktów (zamknięta). */
export const sciezka = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
