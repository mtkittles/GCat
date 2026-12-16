/*
  Tolerancje kierunku i położenia w 3D (Relacja3D.tsx): odchylenie elementu, ocena, środek pola. Bez three.js, test: tests/relacje3d.test.ts.
  Element (powierzchnia, oś, płaszczyzna środkowa) opisany jedną współrzędną u ∈ [−1, 1]; odchylenia w µm od położenia teoretycznego.
*/
export type RodzajR = "rownoleglosc" | "prostopadlosc" | "nachylenie" | "pozycja" | "wspolosiowosc" | "symetria";
export type ElementR = "plaszczyzna" | "os" | "srodek";
export const GRUPA: Record<RodzajR, "kierunek" | "polozenie"> = {
  rownoleglosc: "kierunek", prostopadlosc: "kierunek", nachylenie: "kierunek", pozycja: "polozenie", wspolosiowosc: "polozenie", symetria: "polozenie",
};
/** e — falistość, p — pochylenie na całej długości, q i qy — przesunięcie (qy tylko oś otworu, prostopadle do q). */
export interface Blad { e: number; p: number; q: number; qy: number }
export const odch = (b: Blad, u: number) => b.q + (b.p * u) / 2 - (b.e / 2) * Math.cos(2 * Math.PI * u);
const PROBKI = Array.from({ length: 201 }, (_, i) => -1 + i / 100);

export interface Wynik { ksztalt: number; kierunek: number; polozenie: number; srodek: number }
/**
 * Ten sam element oceniony trzema tolerancjami. Kształt: pole wolno obrócić i przesunąć (falistość ma trzy szczyty na przemian,
 * więc pochylenie niczego nie zmienia). Kierunek: pole wolno tylko przesunąć. Położenie: pole stoi w miejscu teoretycznym.
 */
export function ocena(b: Blad): Wynik {
  const v = PROBKI.map((u) => odch(b, u)), lo = Math.min(...v), hi = Math.max(...v);
  return { ksztalt: b.e, kierunek: hi - lo, polozenie: 2 * Math.max(...v.map((x) => Math.hypot(x, b.qy))), srodek: (hi + lo) / 2 };
}
export const odchylka = (r: RodzajR, b: Blad) => ocena(b)[GRUPA[r]];
/** Środek pola: przy kierunku pole idzie za elementem, przy położeniu stoi w zerze. */
export const srodekPola = (r: RodzajR, b: Blad) => (GRUPA[r] === "kierunek" ? ocena(b).srodek : 0);

/** Odchyłka zmierzona na długości l przeliczona na długość L tolerowanego elementu. */
export const naDlugosc = (d: number, l: number, L: number) => (d * L) / l;
/** Błąd osi bazy na odległości d od jej początku, gdy drugi przekrój, odległy o l, zmierzono z błędem delta. */
export const bladOsi = (delta: number, l: number, d: number) => (delta * d) / l;
