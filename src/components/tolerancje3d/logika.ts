/*
  Pola tolerancji w 3D (Tolerancja3D.tsx): kształty błędu, ocena i droga końcówki pomiarowej. Bez three.js, test: tests/tolerancje3d.test.ts.
  Każda funkcja błędu ma rozstęp 1 (od −0,5 do 0,5) i jest dobrana tak, żeby pole ustawione w osi elementu było polem
  najmniejszym. Dzięki temu odchyłka kształtu = e, bez dopasowywania w locie.
  a — kąt wokół osi [obroty 0…1] (wałek) albo oś X płyty [−1, 1]; b — wzdłuż osi [−1, 1] albo oś Y płyty.
*/
export type Rodzaj = "prostoliniowosc" | "plaskosc" | "okraglosc" | "walcowosc";
export type Element = "tworzaca" | "os";
export interface KsztaltB { id: string; n: string; f: (a: number, b: number) => number }
const T2 = 2 * Math.PI;
const luk = (b: number) => 0.5 - b * b, fala = (b: number) => -0.5 * Math.cos(T2 * b);
export const KSZTALTY: Record<Rodzaj, KsztaltB[]> = {
  prostoliniowosc: [{ id: "luk", n: "Łuk", f: (_, b) => luk(b) }, { id: "fala", n: "Fala", f: (_, b) => fala(b) }],
  plaskosc: [
    { id: "wypukla", n: "Wypukła", f: (a, b) => 0.5 - (a * a + b * b) / 2 },
    { id: "wklesla", n: "Wklęsła", f: (a, b) => (a * a + b * b) / 2 - 0.5 },
    { id: "skrecona", n: "Skręcona", f: (a, b) => (a * b) / 2 },
    { id: "fala", n: "Falista", f: (a) => fala(a) },
  ],
  okraglosc: [
    { id: "owal", n: "Owal", f: (a) => 0.5 * Math.cos(T2 * 2 * a) },
    { id: "trojkat", n: "Trzy łuki", f: (a) => 0.5 * Math.cos(T2 * (3 * a - 0.25)) },
    { id: "piec", n: "Pięć łuków", f: (a) => 0.5 * Math.cos(T2 * (5 * a - 0.25)) },
  ],
  walcowosc: [
    { id: "stozek", n: "Stożek", f: (_, b) => b / 2 },
    { id: "barylka", n: "Baryłka", f: (_, b) => luk(b) },
    { id: "siodlo", n: "Siodło", f: (_, b) => -luk(b) },
    { id: "wygiecie", n: "Wygięcie", f: (a, b) => Math.cos(T2 * a) * luk(b) },
    { id: "trojkat", n: "Trzy łuki", f: (a) => 0.5 * Math.cos(T2 * (3 * a - 0.25)) },
  ],
};
export const ksztalt = (r: Rodzaj, id: string) => KSZTALTY[r].find((k) => k.id === id) ?? KSZTALTY[r][0];
/** Część zgodna, gdy odchyłka nie przekracza tolerancji. */
export const zgodna = (e: number, t: number) => e <= t;
/** Czy punkt leży poza polem (d — odchylenie w µm od środka pola). */
export const poza = (d: number, t: number) => Math.abs(d) > t / 2 + 1e-6;

/** Droga końcówki pomiarowej, s ∈ [0, 1] → (a, b). */
export function droga(r: Rodzaj, s: number, przekroj = 0): [number, number] {
  if (r === "prostoliniowosc") return [0.25, 2 * s - 1];
  if (r === "okraglosc") return [s, przekroj];
  if (r === "walcowosc") return [(s * 5) % 1, 1.8 * s - 0.9];
  const n = 5, i = Math.min(n - 1, Math.floor(s * n)), u = s * n - i; // pięć przejazdów tam i z powrotem
  return [(i % 2 ? 1 - 2 * u : 2 * u - 1) * 0.94, (-1 + (2 * i) / (n - 1)) * 0.9];
}

/* ───────────── wałek o trzech łukach: średnica stała, okrągłość nie (grafika TrojkatPulapka) ───────────── */
/** Funkcja podparcia: odległość stycznej o normalnej θ [rad] od środka; dla nieparzystej liczby łuków h(θ) + h(θ+π) = 2R. */
export const podparcie = (R: number, a: number, n: number, th: number) => R + a * Math.cos(n * th);
export function zarys(R: number, a: number, n: number, th: number): [number, number] {
  const h = podparcie(R, a, n, th), d = -a * n * Math.sin(n * th);
  return [h * Math.cos(th) - d * Math.sin(th), h * Math.sin(th) + d * Math.cos(th)];
}
/** Wskazania przy obrocie części o φ: mikrometr [średnica], czujnik nad pryzmą o kącie α, czujnik nad stołem obrotowym. */
export const mikrometr = (R: number, a: number, n: number, fi: number) => podparcie(R, a, n, Math.PI / 2 - fi) + podparcie(R, a, n, -Math.PI / 2 - fi);
export function wPryzmie(R: number, a: number, n: number, fi: number, alfa = Math.PI / 3) {
  const p = Math.PI / 2 - alfa / 2, h1 = podparcie(R, a, n, -Math.PI / 2 - p - fi), h2 = podparcie(R, a, n, -Math.PI / 2 + p - fi);
  const y = (h1 + h2) / (2 * Math.sin(alfa / 2)), x = (h1 - h2) / (2 * Math.cos(alfa / 2));
  return { x, y, top: y + podparcie(R, a, n, Math.PI / 2 - fi) };
}
export const naStole = (R: number, a: number, n: number, fi: number) => podparcie(R, a, n, Math.PI / 2 - fi);
