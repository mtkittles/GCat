/*
  Wiertło pod gwint metryczny (SEO-09): granice średnicy wewnętrznej D1 dla 6H, wiertło pod gwintownik skrawający,
  otwór pod wygniatak i głębokości Z. Długości w mm.
  Dane: D1 min z ISO 724 (D − 1,082532·P), tolerancja D1 dla 6H zależy tylko od skoku (ISO 965; wartości z tablic
  Walter i Ceratizit), wiertła: ISO 2306 i katalogi. Wygniatak: Walter (wiertło) i Ceratizit (zakres otworu).
  Zgodność tabeli ze wzorami sprawdza tests/otwor-gwint.test.ts.
*/
import { zKonca } from "./gwinty";
import { stozek } from "./otwory";

const r3 = (v: number) => Math.round(v * 1000) / 1000;

/** Tolerancja średnicy wewnętrznej w klasie 6H [mm] według skoku. */
export const TD1: Readonly<Record<number, number>> = { 0.5: 0.14, 0.6: 0.16, 0.7: 0.18, 0.75: 0.19, 0.8: 0.2, 1: 0.236, 1.25: 0.265, 1.5: 0.3, 1.75: 0.335, 2: 0.375, 2.5: 0.45, 3: 0.5, 3.5: 0.56, 4: 0.6 };
export const d1Min = (D: number, P: number) => r3(D - 1.082532 * P);
export const d1Max = (D: number, P: number) => r3(d1Min(D, P) + TD1[P]);

export interface Gwint {
  id: string; D: number; P: number; zwykly: boolean;
  /** wiertło pod gwintownik skrawający */
  w: number;
  /** wiertło pod wygniatak: Walter, klasa 6H */
  walter?: number;
  /** wygniatak, Ceratizit: otwór od, do, wiertło */
  cer?: readonly [od: number, do_: number, w: number];
}
type Wiersz = [D: number, P: number, w: number, walter?: number, cer?: readonly [number, number, number]];
const ZWYKLE: Wiersz[] = [
  [3, 0.5, 2.5, 2.8, [2.77, 2.82, 2.8]], [3.5, 0.6, 2.9, 3.25], [4, 0.7, 3.3, 3.7, [3.68, 3.73, 3.7]], [5, 0.8, 4.2, 4.65, [4.63, 4.68, 4.65]],
  [6, 1, 5, 5.55, [5.51, 5.59, 5.6]], [7, 1, 6], [8, 1.25, 6.8, 7.4, [7.39, 7.48, 7.45]], [10, 1.5, 8.5, 9.3, [9.25, 9.35, 9.35]],
  [12, 1.75, 10.2, 11.2, [11.12, 11.25, 11.25]], [14, 2, 12, 13.1, [13, 13.15, 13.1]], [16, 2, 14, 15.1, [15, 15.15, 15.1]],
  [18, 2.5, 15.5, 16.9, [16.72, 16.9, 16.85]], [20, 2.5, 17.5, 18.9, [18.72, 18.9, 18.85]], [22, 2.5, 19.5, 20.9, [20.72, 20.9, 20.85]],
  [24, 3, 21, 22.7, [22.46, 22.7, 22.65]], [27, 3, 24], [30, 3.5, 26.5], [33, 3.5, 29.5], [36, 4, 32], [39, 4, 35],
];
const DROBNE: Wiersz[] = [
  [8, 0.75, 7.2, 7.65], [8, 1, 7, 7.55, [7.51, 7.59, 7.6]], [10, 0.75, 9.2, 9.65], [10, 1, 9, 9.55, [9.51, 9.59, 9.6]], [10, 1.25, 8.8, 9.4],
  [12, 1, 11, 11.55, [11.52, 11.6, 11.6]], [12, 1.25, 10.8, 11.4], [12, 1.5, 10.5, 11.3, [11.26, 11.36, 11.35]],
  [14, 1, 13, 13.55], [14, 1.25, 12.8], [14, 1.5, 12.5, 13.3, [13.26, 13.36, 13.35]], [16, 1, 15, 15.55], [16, 1.5, 14.5, 15.3, [15.26, 15.36, 15.35]],
  [18, 1, 17, 17.55], [18, 1.5, 16.5, 17.3, [17.26, 17.36, 17.35]], [18, 2, 16], [20, 1, 19], [20, 1.5, 18.5, 19.3, [19.26, 19.36, 19.35]], [20, 2, 18],
  [22, 1.5, 20.5, 21.3], [22, 2, 20], [24, 1.5, 22.5], [24, 2, 22], [27, 1.5, 25.5], [27, 2, 25], [30, 1.5, 28.5], [30, 2, 28], [33, 2, 31], [36, 1.5, 34.5], [36, 3, 33], [39, 3, 36],
];
const pl = (v: number) => String(v).replace(".", ",");
const gwint = (zwykly: boolean) => ([D, P, w, walter, cer]: Wiersz): Gwint => ({ id: `M${pl(D)}${zwykly ? "" : ` × ${pl(P)}`}`, D, P, zwykly, w, walter, cer });
export const GWINTY: readonly Gwint[] = [...ZWYKLE.map(gwint(true)), ...DROBNE.map(gwint(false))];
export const gwintPo = (id: string) => GWINTY.find((g) => g.id === id) ?? GWINTY.find((g) => g.id === "M8")!;
/** Pełne oznaczenie do rysunku i podpisu: „M8 × 1,25”. */
export const oznaczenie = (g: Gwint) => `M${pl(g.D)} × ${pl(g.P)}`;

/** Dopuszczalna odchyłka średnicy otworu pod gwint według skoku [mm] (Walter, s. C 76). */
export const odchylka = (P: number) => (P >= 1 ? 0.05 : P >= 0.5 ? 0.03 : P > 0.3 ? 0.02 : 0.01);

export type Narzedzie = "skrawa" | "wygniata";
export interface Zakres { od: number; do_: number; w: number; /** skąd zakres: norma, katalogi albo sama reguła producenta */ skad: "6H" | "ceratizit" | "walter" | "regula" }
/** Skok, powyżej którego Walter nie zaleca wygniatania (s. C 29). */
export const P_MAX_WYG = 3;
/** Zakres otworu i wiertło. Wygniatak bez danych (skok powyżej 3 mm) — null. */
export function zakres(g: Gwint, n: Narzedzie): Zakres | null {
  if (n === "skrawa") return { od: d1Min(g.D, g.P), do_: d1Max(g.D, g.P), w: g.w, skad: "6H" };
  if (g.cer) return { od: g.cer[0], do_: g.cer[1], w: g.walter ?? g.cer[2], skad: "ceratizit" };
  if (g.P > P_MAX_WYG) return null;
  const t = odchylka(g.P), w = g.walter ?? Math.round((g.D - 0.45 * g.P) * 20) / 20;
  return { od: r3(w - t), do_: r3(w + t), w, skad: g.walter ? "walter" : "regula" };
}

export type Ocena = "male" | "ok" | "blisko" | "duze";
/** „blisko”: wiertło jeszcze się mieści, ale otwór większy o dopuszczalną odchyłkę już nie. */
export function ocen(w: number, z: Zakres, P: number): Ocena {
  const e = 1e-9;
  if (w < z.od - e) return "male";
  if (w > z.do_ + e) return "duze";
  return z.skad === "6H" && w + odchylka(P) > z.do_ + e ? "blisko" : "ok";
}
/** Położenie w zakresie: 0 = dolna granica, 1 = górna. */
export const polozenie = (w: number, z: Pick<Zakres, "od" | "do_">) => (w - z.od) / (z.do_ - z.od);
/** Wysokość zwoju względem pełnej 5/8 H (1 = otwór na D1 min). Tylko gwintownik skrawający. */
export const wysokoscZwoju = (D: number, P: number, w: number) => (D - w) / (1.082532 * P);

export interface Glebokosc { /** przelotowy: grubość ścianki, nieprzelotowy: długość pełnego gwintu */ h: number; przelot: boolean; P: number; w: number; phi: number; /** zwoje nakroju */ nz: number; /** luz: wyjście wiertła pod ściankę albo miejsce na wióry pod gwintownikiem */ luz: number }
/** Położenie końca wiertła i gwintownika, Z0 na powierzchni. `pelna`: głębokość otworu o pełnej średnicy. */
export function glebokosci(g: Glebokosc) {
  const zG = zKonca(g.h, g.nz, g.P), s = stozek(g.w, g.phi);
  const pelna = g.przelot ? g.h + g.luz : g.h + g.nz * g.P + g.luz;
  return { zG, stozek: s, pelna, zW: -(pelna + s) };
}
