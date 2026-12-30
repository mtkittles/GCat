/*
  Pomiar krawędzi walcowym czujnikiem krawędziowym (lekcja F0.3): odczyt maszynowy osi czujnika, współrzędna krawędzi i punktu W.
  Dane przykładu: płytka 80 × 50, W w lewym przednim narożniku, G54 X−320 Y−260, czujnik ⌀10.
*/
export const POMIAR = { w: { x: -320, y: -260 }, dl: 80, szer: 50, d: 10 } as const;

export type Krawedz = "lewa" | "prawa" | "przednia" | "tylna";
export interface WynikPomiaru {
  os: "X" | "Y";
  /** 1: promień dodajesz (czujnik po ujemnej stronie krawędzi), −1: odejmujesz */
  znak: 1 | -1;
  /** odczyt maszynowy osi czujnika przy danym odstępie od krawędzi */
  odczyt: number;
  krawedz: number;
  /** wymiar od punktu W do krawędzi, który trzeba jeszcze odjąć (0 dla lewej i przedniej) */
  doW: number;
  w: number;
}
/** Wynik dla czujnika odsuniętego o `odstep` mm od krawędzi (0: styk). */
export function pomiar(k: Krawedz, odstep = 0): WynikPomiaru {
  const os = k === "lewa" || k === "prawa" ? "X" : "Y", dalsza = k === "prawa" || k === "tylna";
  const w = os === "X" ? POMIAR.w.x : POMIAR.w.y, doW = dalsza ? (os === "X" ? POMIAR.dl : POMIAR.szer) : 0;
  const krawedz = w + doW, znak = dalsza ? -1 : 1;
  return { os, znak, krawedz, doW, w, odczyt: krawedz - znak * (POMIAR.d / 2 + odstep) };
}
