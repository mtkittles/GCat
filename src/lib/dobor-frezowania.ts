/*
  Przykład lekcji „Dobór parametrów frezowania” (raport 01–09, G2): jeden frez, jeden przejazd i skutek limitu obrotów.
  Dane przyjęte do nauki przeliczeń, nie zalecenie. Rachunki wspólne dla grafiki, programu i testu.
*/
export const DOBOR = { d: 20, z: 4, vc: 150, fz: 0.05, ap: 2, ae: 10, l: 100, limit: 2000 } as const;

export interface Nastawy {
  /** S i F w programie, zaokrąglone do całych */
  s: number; f: number;
  /** prędkość skrawania [m/min] i posuw na ostrze [mm], które z nich naprawdę wychodzą */
  vc: number; fz: number;
  /** wydajność [cm³/min], czas 100 mm w materiale [s], objętość [cm³] */
  q: number; t: number; v: number;
}
/** S z Vc, ucięte do `limit`; F z fz albo podane z góry (`f`), gdy zostaje stara wartość. */
export function nastawy({ limit = Infinity, f }: { limit?: number; f?: number } = {}): Nastawy {
  const { d, z, vc, fz, ap, ae, l } = DOBOR;
  const s = Math.min(limit, Math.round((1000 * vc) / (Math.PI * d))), F = f ?? Math.round(fz * z * s);
  return { s, f: F, vc: (Math.PI * d * s) / 1000, fz: F / (z * s), q: (ap * ae * F) / 1000, t: (l / F) * 60, v: (ap * ae * l) / 1000 };
}
