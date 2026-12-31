/*
  Najazd po łuku stycznym w pobliżu naroża wewnętrznego (lekcja F4.3). mm.
  Układ: punkt (0, 0) w narożu gotowych ścian, obrabiana ściana leży na Y0, sąsiednia na X0. Kontur biegnie w kierunku X+, kod G41,
  więc środek freza porusza się po łuku o promieniu R − r. Na początku łuku obwód freza sięga do X = d − R, niezależnie od średnicy freza.
*/
export const FREZ = { d: 10, r: 5 } as const;
/** R: promień łuku z programu, d: odległość punktu wejścia od gotowej ściany sąsiedniej, n: naddatek na tej ścianie */
export interface Najazd { R: number; d: number; n: number }
export const NAJAZD: Najazd = { R: 10, d: 14, n: 1 };
export type StanNajazdu = "alarm" | "sciana" | "naddatek" | "styk" | "ok";

export function najazd({ R, d, n }: Najazd) {
  const potrzebna = R + n, odstep = d - potrzebna;
  const stan: StanNajazdu = R <= FREZ.r ? "alarm" : d < R ? "sciana" : odstep < 0 ? "naddatek" : odstep === 0 ? "styk" : "ok";
  return { potrzebna, odstep, stan };
}

/** Środek freza na łuku najazdu, t od 0 (początek łuku) do 1 (punkt wejścia na kontur). */
export function srodek({ R, d }: Pick<Najazd, "R" | "d">, t: number): [number, number] {
  const a = Math.PI + (t * Math.PI) / 2, q = R - FREZ.r;
  return [d + q * Math.cos(a), R + q * Math.sin(a)];
}
