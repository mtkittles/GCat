import { obrotyDla } from "./otwory";

/* Prędkość obrotowa do programu (lekcja F2.2): wynik ze wzoru, zaokrąglenie w dół do pełnych setek i ograniczenie. */
export const OGRANICZENIE = 8000;
/** Materiały z przykładu; vc z zakresów ISCAR (źródła w lekcji: 60–110 i 800–900 m/min). */
export const MATERIALY = { nierdzewna: 80, aluminium: 800 } as const;
export type MaterialPrzykladu = keyof typeof MATERIALY;

export const predkosc = (n: number, D: number) => (Math.PI * D * n) / 1000;
export function doProgramu(vc: number, D: number, limit = OGRANICZENIE): { n: number; s: number; vc: number; ograniczone: boolean } {
  const n = obrotyDla(vc, D), ograniczone = n > limit, s = ograniczone ? limit : Math.floor(n / 100) * 100;
  return { n, s, vc: predkosc(s, D), ograniczone };
}
