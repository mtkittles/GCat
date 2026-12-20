/*
  Drgania przy skrawaniu (raport 01–09, 07.L09): częstotliwości wzbudzenia freza, warstwa skrawana przy drganiach regeneracyjnych
  i granica stabilności w uproszczonym modelu (jeden kierunek, jedna postać drgań, stała liczba ostrzy w materiale, bez tłumienia procesowego).
  Zwrot osi: h(t) = h₀ + x(t − τ) − x(t), siła ~ ap · h (Altintas i in. 2020, wzór 1 i 12). Częstotliwości w Hz, obroty w obr/min.
*/
export const obrotowa = (n: number) => n / 60;
export const ostrzy = (n: number, z: number) => (n * z) / 60;
/** Obroty, przy których k-ta harmoniczna przejścia ostrzy trafia w częstotliwość rezonansową. Równa podziałka. */
export const obrotyK = (fr: number, z: number, k: number) => (60 * fr) / (z * k);
/** Harmoniczna przejścia ostrzy najbliższa fr i odstęp od niej [Hz]. */
export function najblizsza(n: number, z: number, fr: number) {
  const f = ostrzy(n, z), k = Math.max(1, Math.round(fr / f));
  return { k, f: k * f, odstep: k * f - fr };
}
/** Czy częstotliwość jest wielokrotnością częstotliwości obrotowej (tolerancja w Hz). */
export const naHarmonicznej = (f: number, n: number, tol = 2) => { const o = obrotowa(n); return Math.abs(f - Math.round(f / o) * o) <= tol; };

/* ───────────── warstwa skrawana: dwie fale ───────────── */
/** Grubość warstwy dla fali o amplitudzie a, gdy bieżące przejście wyprzedza poprzednie o kąt faza [rad]. Oś x skierowana od materiału. */
export const grubosc = (h0: number, a: number, faza: number, kat: number) => h0 + a * (Math.sin(kat) - Math.sin(kat + faza));
export const wahanie = (a: number, faza: number) => 2 * a * Math.abs(Math.sin(faza / 2));

/* ───────────── granica stabilności ───────────── */
/** Podatność układu o jednym stopniu swobody względem statycznej; r = f / fr. */
export function podatnosc(r: number, zeta: number) {
  const a = 1 - r * r, b = 2 * zeta * r, m = a * a + b * b;
  return { re: a / m, im: -b / m };
}
export const modul = (r: number, zeta: number) => { const g = podatnosc(r, zeta); return Math.hypot(g.re, g.im); };
/** Ułamek fali między przejściami ε/2π na granicy stabilności. */
const ulamek = (r: number, zeta: number) => { const g = podatnosc(r, zeta); return 1 - Math.atan(g.re / g.im) / Math.PI; };
/** Najmniejsza granica (w jednostkach sztywność / opór skrawania). */
export const minimum = (zeta: number) => 2 * zeta * (1 + zeta);
/** Granica przy obrotach u = n·z / (60·fr) i częstotliwość drgań względem fr. */
export function granica(u: number, zeta: number) {
  let lim = Infinity, rr = 1;
  for (let N = Math.max(0, Math.floor(1 / u) - 1); N < Math.floor(1 / u) + 4; N++) {
    if (u <= 1 / (N + 1)) continue;
    let lo = 1 + 1e-9, hi = 60;
    for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2; if (r / (N + ulamek(r, zeta)) < u) lo = r; else hi = r; }
    const b = -1 / (2 * podatnosc(lo, zeta).re);
    if (b > 0 && b < lim) { lim = b; rr = lo; }
  }
  return { lim, r: rr };
}

/* ───────────── dane przykładu (przyjęte do rachunku) ───────────── */
export const PRZYKLAD = { fr: 1000, z: 4, zeta: 0.04, nMax: 6000, apMin: 1.5, d: 10, fz: 0.05 };
/** Granica głębokości [mm] dla przykładu: najmniejszą wartość przyjęto, kształt liczy model. */
export function apGraniczne(n: number, p = PRZYKLAD) {
  const g = granica((n * p.z) / (60 * p.fr), p.zeta);
  return { ap: (p.apMin * g.lim) / minimum(p.zeta), f: g.r * p.fr };
}
