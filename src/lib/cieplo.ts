/*
  Ciepło w strefie skrawania (raport 01–09, 07.L04). Wszystkie temperatury względne: 100% = maksimum przypadku odniesienia.
  Model mapy: ustalone przewodzenie i ruch materiału w przekroju 2D, kąt natarcia 0°, hch = 2,5 h, stałe właściwości.
*/
/* ───────────── rozszerzalność ───────────── */
/** Wymiar w temperaturze T z wymiaru odniesienia w 20 °C; α w 10⁻⁶/K. */
export const wymiarW = (d20: number, T: number, alfa: number) => d20 * (1 + alfa * 1e-6 * (T - 20));
/** Wymiar odniesiony do 20 °C ze zmierzonego w temperaturze T. */
export const wymiar20 = (d: number, T: number, alfa: number) => d / (1 + alfa * 1e-6 * (T - 20));

/* ───────────── mapa nagrzania ───────────── */
export const SIATKA = { nx: 100, ny: 84, dx: 0.02, x0: -1.2, y0: -0.5 };   // mm; wierzchołek ostrza w (0, 0)
export interface Przypadek { /** prędkość [m/min] */ vc: number; /** grubość warstwy [mm] */ h: number; lam: number; cp: number; ro: number; ciecz: boolean }
export const ODNIESIENIE: Przypadek = { vc: 200, h: 0.2, lam: 41.7, cp: 461, ro: 7800, ciecz: false };
/** Przyjęte do modelu: przewodność i rozmiar ostrza z węglika, siła na mm², współczynnik przejmowania ciepła przy cieczy. */
const OSTRZE = { lam: 50 }, KC = 2000, ALFA_CIECZ = 2e4, ALFA_OST = 8;
export type Strefa = 0 | 1 | 2 | 3;       // 0 powietrze, 1 przedmiot, 2 wiór, 3 ostrze
export function strefa(x: number, y: number, h: number): Strefa {
  const hch = 2.5 * h;
  if (x > 0 && y > x * Math.tan((ALFA_OST * Math.PI) / 180)) return 3;
  if (y <= 0) return 1;
  if (x <= 0 && y <= h && y <= -x * (h / hch)) return 1;       // warstwa przed płaszczyzną ścinania
  if (x <= 0 && x >= -hch) return 2;
  return 0;
}
/** Maksimum przypadku odniesienia po pełnym ustaleniu (K w skali modelu) = 100% na mapie; sprawdza to test. */
export const MAX_ODN = 1114;
export interface Pole { T: Float64Array; licz(iter: number): void; udzialy(): { wior: number; przedmiot: number; ostrze: number } }
/** Przyrost temperatury w komórkach siatki (wiersz 0 na dole). Właściwa siła stała, zmienia się tylko to, co w `p`; `start` — pole z poprzedniego przypadku. */
export function poleCiepla(p: Przypadek, start?: Float64Array): Pole {
  const { nx, ny, dx, x0, y0 } = SIATKA, d = dx / 1000, V = p.vc / 60, hch = 2.5 * p.h, r = p.h / hch, T = start ? Float64Array.from(start) : new Float64Array(nx * ny), Z = new Uint8Array(nx * ny), Q = new Float64Array(nx * ny);
  const X = (i: number) => x0 + (i + 0.5) * dx, Y = (j: number) => y0 + (j + 0.5) * dx, I = (i: number, j: number) => j * nx + i;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) Z[I(i, j)] = strefa(X(i), Y(j), p.h);
  // bilans przy γ = 0: Fc · V = ścinanie (80%) + tarcie na natarciu (20%); moc na metr szerokości
  const moc = KC * 1e6 * (p.h / 1000) * V, lc = hch, kolS: number[][] = Array.from({ length: nx }, () => []), kolT: number[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = X(i), y = Y(j), k = I(i, j);
    if (x <= 0 && y > 0 && y <= p.h && Math.abs(y + x * r) <= dx * 0.75) kolS[i].push(k);
    if (y > 0 && y <= lc && i > 0 && X(i) > 0 && X(i - 1) <= 0) kolT.push(k);
  }
  // każda kolumna wióra dostaje tyle samo ciepła, inaczej siatka rysuje w wiórze pasy
  const kol = kolS.filter((a) => a.length);
  for (const a of kol) for (const k of a) Q[k] += (0.8 * moc) / kol.length / a.length;
  for (const k of kolT) { Q[k] += (0.1 * moc) / kolT.length; Q[k - 1] += (0.1 * moc) / kolT.length; }
  const lam = (z: number) => (z === 3 ? OSTRZE.lam : z === 0 ? 0 : p.lam), w = p.ro * p.cp;
  for (let k = 0; k < T.length; k++) if (!Z[k]) T[k] = 0;
  // współczynniki sąsiadów liczone raz: W, E, S, N i suma w mianowniku
  const N = nx * ny, cW = new Float64Array(N), cE = new Float64Array(N), cS = new Float64Array(N), cN = new Float64Array(N), odw = new Float64Array(N), akt: number[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = I(i, j), z = Z[k]; if (!z) continue;
    let a = 0;
    const sas = (ii: number, jj: number, wplyw: number): number => {
      a += wplyw;
      if (ii < 0 || jj < 0 || ii >= nx || jj >= ny) { if (z === 3) a += OSTRZE.lam * 0.25; return 0; }       // dalsza część ostrza odbiera ciepło; materiał wpływa zimny
      const zq = Z[I(ii, jj)];
      if (!zq) { if (p.ciecz) a += ALFA_CIECZ * d; return 0; }
      // na styku wiór–przedmiot przed ostrzem ciepło przechodzi, przedmiot pod przyłożeniem nie dotyka ostrza
      const l1 = lam(z), l2 = lam(zq), g = z === zq || z + zq === 3 || z + zq === 5 ? (2 * l1 * l2) / (l1 + l2) : 0;
      a += g; return g + wplyw;
    };
    const u = z === 1 ? w * V * d : 0, v = z === 2 ? w * V * r * d : 0;
    // wiór przy płaszczyźnie ścinania dostaje materiał z lewej (z warstwy), dalej tylko z dołu
    const zLewej = z === 2 && i > 0 && Z[k - 1] === 1;
    cW[k] = sas(i - 1, j, z === 1 ? u : zLewej ? v : 0); cE[k] = sas(i + 1, j, 0); cS[k] = sas(i, j - 1, z === 2 && !zLewej ? v : 0); cN[k] = sas(i, j + 1, 0);
    if (a > 0) { odw[k] = 1.25 / a; akt.push(k); }
  }
  const A = Int32Array.from(akt), o = (q: number) => (q >= 0 && q < N ? T[q] : 0);
  const licz = (iter: number) => { for (let n = 0; n < iter; n++) for (let m = 0; m < A.length; m++) {
    const k = A[m], b = Q[k] + cW[k] * o(k - 1) + cE[k] * o(k + 1) + cS[k] * o(k - nx) + cN[k] * o(k + nx);
    T[k] = -0.25 * T[k] + b * odw[k];
  } };
  /** Dokąd odpływa ciepło w tym modelu: z wiórem, z przedmiotem i przez ostrze (ułamki mocy). */
  const udzialy = () => {
    let wi = 0, pr = 0;
    for (let i = 0; i < nx; i++) { const k = I(i, ny - 1); if (Z[k] === 2) wi += w * V * r * d * T[k]; }
    for (let j = 0; j < ny; j++) { const k = I(nx - 1, j); if (Z[k] === 1) pr += w * V * d * T[k]; }
    return { wior: wi / moc, przedmiot: pr / moc, ostrze: Math.max(0, 1 - (wi + pr) / moc) };
  };
  return { T, licz, udzialy };
}
/** Punkty odczytu na mapie [mm]; hch = 2,5 h. */
export const PUNKTY = {
  natarcie: (h: number): [number, number] => [0.03, 1.25 * h], krawedz: (): [number, number] => [0.03, 0.05], wior: (h: number): [number, number] => [-1.6 * h, 3.4 * h], przedmiot: (): [number, number] => [0.3, -0.03],
} as const;
export function odczyt(T: Float64Array, [x, y]: [number, number]): number {
  const { nx, dx, x0, y0 } = SIATKA; return T[Math.floor((y - y0) / dx) * nx + Math.floor((x - x0) / dx)];
}

/* ───────────── toczenie ciągłe i frezowanie ───────────── */
function erfc(x: number): number {
  const t = 1 / (1 + 0.5 * x);
  return t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
}
/** Nagrzewanie środka okrągłego pola styku stałym strumieniem; 1 = stan ustalony. `tau` = a²/dyfuzyjność [ms]. */
export function skok(t: number, tau = 18): number {
  if (t <= 0) return 0;
  const u = Math.sqrt(tau / t) / 2, ierfc = Math.exp(-u * u) / Math.sqrt(Math.PI) - u * erfc(u);
  return 2 * Math.sqrt(t / tau) * (1 / Math.sqrt(Math.PI) - ierfc);
}
/** Czas obrotu [ms]. */
export const czasObrotu = (n: number) => 60000 / n;
/** Temperatura względna ostrza po czasie t [ms]: kontakt przez `kat` stopni każdego obrotu, od początku obrotu. */
export function temperaturaZeba(t: number, n: number, kat: number): number {
  const To = czasObrotu(n), tk = (To * kat) / 360; let s = 0;
  for (let i = 0; i * To < t; i++) s += skok(t - i * To) - skok(t - i * To - tk);
  return s;
}
/** Toczenie: skrawanie od 0 do `koniec`, potem stygnięcie. */
export const temperaturaToczenia = (t: number, koniec: number) => skok(t) - skok(t - koniec);

/* ───────────── granice tolerancji ───────────── */
export type Polozenie = "wewnątrz" | "powyżej" | "poniżej";
/** Położenie liczby względem granic, bez niepewności: to nie jest decyzja o zgodności. */
export const polozenie = (d: number, dolna: number, gorna: number): Polozenie => (d > gorna ? "powyżej" : d < dolna ? "poniżej" : "wewnątrz");
/** Dystrybuanta rozkładu normalnego (erfc z dokładnością ok. 1e-7). */
export const fi = (x: number) => { const e = 0.5 * erfc(Math.abs(x) / Math.SQRT2); return x < 0 ? e : 1 - e; };
export const PROG_ISO = 0.95;
export interface Ocena { wynik: "zgodność" | "niezgodność" | "strefa niepewności"; /** prawdopodobieństwo, że wymiar leży w granicach */ pc: number; /** przedział odczytów, przy których zgodność jest wykazana */ strefa: [number, number] | null }
/**
 * Domyślna reguła ISO 14253-1:2017 (4.2, 4.3, 5.2, 5.3): zgodność wykazana, gdy prawdopodobieństwo leżenia w granicach ≥ 95%,
 * niezgodność, gdy prawdopodobieństwo leżenia za jedną z granic ≥ 95%. Rozkład normalny; `U` to niepewność rozszerzona w mm dla `k`.
 */
export function ocenaISO(d: number, dolna: number, gorna: number, U: number, k = 2): Ocena {
  const u = U / k, pcW = (x: number) => fi((gorna - x) / u) - fi((dolna - x) / u), pc = pcW(d), s = (dolna + gorna) / 2;
  let strefa: Ocena["strefa"] = null;
  if (pcW(s) >= PROG_ISO) { let a = s, b = gorna; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (pcW(m) >= PROG_ISO) a = m; else b = m; } strefa = [2 * s - a, a]; }
  const poza = Math.max(1 - fi((gorna - d) / u), fi((dolna - d) / u));
  return { wynik: pc >= PROG_ISO ? "zgodność" : poza >= PROG_ISO ? "niezgodność" : "strefa niepewności", pc, strefa };
}
