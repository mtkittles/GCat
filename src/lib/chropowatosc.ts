/*
  Chropowatość (dział Pomiar i jakość): filtr Gaussa, parametry profilu, profile i powierzchnie przykładowe.
  Wysokości w µm, długości w mm. Czyste funkcje, test: tests/chropowatosc.test.ts.
*/
/** Stała filtru Gaussa ISO 16610-21: √(ln 2 / π); przenoszenie fali o długości λc wynosi 50%. */
export const ALFA = Math.sqrt(Math.LN2 / Math.PI);
export const waga = (x: number, lc: number) => Math.exp(-Math.PI * (x / (ALFA * lc)) ** 2) / (ALFA * lc);

/** Linia średnia (część długofalowa): średnia ważona w oknie ±λc, na brzegach wagi przeliczone do sumy 1. */
export function liniaSrednia(z: number[], dx: number, lc: number): number[] {
  const n = Math.round(lc / dx), w = Array.from({ length: n + 1 }, (_, i) => waga(i * dx, lc));
  return z.map((_, i) => { let s = 0, q = 0; for (let k = -n; k <= n; k++) { const j = i + k; if (j < 0 || j >= z.length) continue; const g = w[Math.abs(k)]; s += g * z[j]; q += g; } return s / q; });
}

export interface Param { Ra: number; Rq: number; Rz: number; Rt: number; Rp: number; Rv: number; Rsk: number; Rku: number; RSm: number }
/** Granice odcinków: nsc równych części. */
export const odcinki = (n: number, nsc = 5) => Array.from({ length: nsc }, (_, i): [number, number] => [Math.round((i * (n - 1)) / nsc), Math.round(((i + 1) * (n - 1)) / nsc)]);
/** Parametry z profilu chropowatości (już po filtrze). Rz, Rp i Rv to średnie z odcinków, reszta z całego odcinka pomiarowego. */
export function parametry(zr: number[], dx: number, nsc = 5): Param {
  const m = zr.reduce((s, v) => s + v, 0) / zr.length, z = zr.map((v) => v - m), sr = (f: (v: number) => number) => z.reduce((s, v) => s + f(v), 0) / z.length;
  const Rq = Math.sqrt(sr((v) => v * v)), o = odcinki(z.length, nsc).map(([a, b]) => { const c = z.slice(a, b + 1); return [Math.max(...c), -Math.min(...c)]; });
  const Rp = o.reduce((s, v) => s + v[0], 0) / nsc, Rv = o.reduce((s, v) => s + v[1], 0) / nsc, Rz = Rp + Rv;
  return { Ra: sr(Math.abs), Rq, Rz, Rp, Rv, Rt: Math.max(...o.map((v) => v[0])) + Math.max(...o.map((v) => v[1])), Rsk: Rq ? sr((v) => v ** 3) / Rq ** 3 : 0, Rku: Rq ? sr((v) => v ** 4) / Rq ** 4 : 0, RSm: rsm(z, dx, Rz, nsc) };
}
/** Granice elementów profilu: przejścia w górę przez linię średnią; pomija wzniesienia i wgłębienia niższe niż 10% Rz. */
export function elementy(z: number[], Rz: number): number[] {
  const prog = 0.1 * Rz, out: number[] = []; let stan = 0, kand = -1;
  for (let i = 1; i < z.length; i++) {
    if (z[i - 1] < 0 && z[i] >= 0) kand = i;
    if (z[i] > prog && stan !== 1) { if (stan === -1 && kand > 0) out.push(kand); stan = 1; }
    if (z[i] < -prog && stan !== -1) stan = -1;
  }
  return out;
}
function rsm(z: number[], dx: number, Rz: number, nsc: number) { const e = elementy(z, Rz); return e.length > 1 ? ((e[e.length - 1] - e[0]) * dx) / (e.length - 1) : (z.length * dx) / nsc; }

/* ───────────── profile przykładowe: odcinek pomiarowy 4 mm, każdy przeskalowany do tego samego Ra ───────────── */
export const DX = 0.002, LE = 4, N = Math.round(LE / DX) + 1, RA0 = 0.8;
export function los(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Szum o zadanej długości korelacji: średnia ruchoma białego szumu, dwa przejścia. */
function szum(n: number, k: number, seed: number) {
  const r = los(seed); let z = Array.from({ length: n + 4 * k }, () => r() + r() + r() - 1.5);
  for (let p = 0; p < 2; p++) { const q = [0]; for (const v of z) q.push(q[q.length - 1] + v); z = Array.from({ length: z.length - k }, (_, i) => (q[i + k] - q[i]) / k); }
  return z.slice(0, n);
}
export type RodzajPow = "toczona" | "szlifowana" | "gladzona" | "szczyty";
export const NAZWY: Record<RodzajPow, string> = { toczona: "Toczona", szlifowana: "Szlifowana", gladzona: "Gładzona", szczyty: "Ostre szczyty" };
function skala(z: number[], ra = RA0) { const m = z.reduce((s, v) => s + v, 0) / z.length, c = z.map((v) => v - m), r = c.reduce((s, v) => s + Math.abs(v), 0) / c.length; return c.map((v) => (v * ra) / r); }
const CACHE = new Map<RodzajPow, number[]>();
export function profil(r: RodzajPow): number[] {
  const j = CACHE.get(r); if (j) return j;
  const x = (i: number) => i * DX; let z: number[];
  if (r === "toczona") { const f = 0.2, s = szum(N, 8, 3); z = s.map((v, i) => ((x(i) % f) - f / 2) ** 2 * 625 + v * 1.1); }
  else if (r === "szlifowana") z = szum(N, 9, 11);
  else { // powierzchnia gładka z rzadkimi głębokimi rowkami; „ostre szczyty” to jej odbicie
    const s = szum(N, 8, 21), q = los(5), w = Array.from({ length: 30 }, () => [q() * LE, 1.2 + 3 * q(), 0.006 + 0.008 * q()]);
    z = s.map((v, i) => v * 1.5 - w.reduce((a, [c, h, b]) => a + h * Math.exp(-(((x(i) - c) / b) ** 2)), 0)); if (r === "szczyty") z = z.map((v) => -v);
  }
  const o = skala(z); CACHE.set(r, o); return o;
}
/** Dodaje pojedynczą rysę o głębokości h µm w miejscu x0 mm. */
export const zRysa = (z: number[], h: number, x0 = 2.86, b = 0.012) => (h ? z.map((v, i) => v - h * Math.exp(-(((i * DX - x0) / b) ** 2))) : z);
/** Rozkład rzędnych: udział punktów w równych przedziałach wysokości. */
export function rozklad(z: number[], lo: number, hi: number, n: number) { const h = Array(n).fill(0) as number[]; for (const v of z) h[Math.min(n - 1, Math.max(0, Math.floor(((v - lo) / (hi - lo)) * n)))]++; return h.map((v) => v / z.length); }

/* ───────────── profil do pokazu filtru: frezowanie, ślad co 1 mm, falistość co 6 mm, drobne nierówności ───────────── */
export const FDX = 0.01, FL = 12.5;
export const profilFiltr: number[] = (() => { const s = szum(Math.round(FL / FDX) + 1, 5, 8); return s.map((v, i) => { const x = i * FDX, u = (x % 1) - 0.5; return 3.2 * Math.sin((2 * Math.PI * (x + 0.8)) / 6) + (u * u * 14 - 1.17) + v * 1.6; }); })();

/* ───────────── powierzchnie 3D: wysokość w punkcie (x, y) mm, ślady obróbki wzdłuż Y ───────────── */
export type Tekstura = "toczona" | "frezowana" | "szlifowana" | "gladzona";
export const TX = 1.6, TY = 1.2;
const T1 = szum(4000, 14, 31), T2s = szum(4000, 14, 37), RYSY = (() => { const q = los(9); return Array.from({ length: 34 }, (_, i) => [q() * 2.6 - 1.3, (i % 2 ? 1 : -1) * (0.5 + 0.08 * q()), 0.8 + 1.8 * q(), 0.012 + 0.01 * q()]); })();
const pr = (t: number[], v: number) => { const i = Math.max(0, Math.min(t.length - 2, v)), k = Math.floor(i); return t[k] + (t[k + 1] - t[k]) * (i - k); };
export function wysokosc(t: Tekstura, x: number, y: number): number {
  if (t === "toczona") { const u = ((((x + 3) % 0.16) + 0.16) % 0.16) - 0.08; return u * u * 900 - 1.9 + 4 * pr(T1, 1500 + x * 420); }
  if (t === "frezowana") { const d = Math.hypot(x + 2.1, y * 1.15), u = (d % 0.17) - 0.085; return u * u * 760 - 1.8 + 4 * pr(T2s, 300 + d * 420); }
  if (t === "szlifowana") return 19 * pr(T1, 1500 + (x + 0.008 * Math.sin(y * 2.1 + x * 3)) * 620) + 3 * pr(T2s, 1500 + y * 260 + x * 900);
  return 5 * pr(T1, 1500 + x * 500) + 0.6 - RYSY.reduce((s, [c, a, h, b]) => { const d = ((x - c - y * a) / b) ** 2; return d > 9 ? s : s + h * Math.exp(-d); }, 0);
}
/** Ślad igły przez środek próbki pod kątem do śladów obróbki: 90° = w poprzek. */
export function slad(t: Tekstura, kat: number, n = 400): { x: number; y: number; z: number; s: number }[] {
  const a = (kat * Math.PI) / 180, c = Math.sin(a), b = Math.cos(a), L = Math.min(c > 1e-6 ? (0.94 * TX) / c : 9, b > 1e-6 ? (0.94 * TY) / b : 9);
  return Array.from({ length: n + 1 }, (_, i) => { const s = (i / n - 0.5) * L, x = s * c, y = s * b; return { x, y, s: s + L / 2, z: wysokosc(t, x, y) }; });
}
export const raSladu = (p: { z: number }[]) => { const m = p.reduce((s, q) => s + q.z, 0) / p.length; return p.reduce((s, q) => s + Math.abs(q.z - m), 0) / p.length; };
