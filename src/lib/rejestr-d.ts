/*
  Rejestr D a wymiar płytki (lekcja F4.2). Kontur gotowy 80 × 50, naroża R10, półfabrykat 84 × 54.
  Sterowanie odsuwa środek freza o D, a frez usuwa materiał do swojego promienia r. Krawędź po obróbce leży więc
  D − r od konturu (dodatnio: na zewnątrz). Wszystko w mm.
*/
export const PLYTKA_D = { x: 80, y: 50, r: 10, naddatek: 2 } as const;
export const przesuniecie = (D: number, r: number) => D - r;
/** Wymiar zewnętrzny po obróbce, nie większy niż półfabrykat. */
export const wymiar = (nominal: number, D: number, r: number) => Math.min(nominal + 2 * PLYTKA_D.naddatek, nominal + 2 * przesuniecie(D, r));
export type StanD = "ok" | "za-duzy" | "za-maly" | "mija";
export function stanD(D: number, r: number, tol = 0): StanD {
  const e = przesuniecie(D, r);
  if (e >= PLYTKA_D.naddatek - 1e-9) return "mija";
  return Math.abs(2 * e) <= tol + 1e-9 ? "ok" : e > 0 ? "za-duzy" : "za-maly";
}
/** Korekta wymiaru: geometria 5,000 w rejestrze, a frez zostawia krawędź tak, jakby miał promień 4,98 (zużycie i ugięcie). */
export const KOREKTA = { geometria: 5, rzeczywisty: 4.98, tolerancja: 0.02 } as const;
export const poKorekcie = (nominal: number, zuzycie: number) => nominal + 2 * przesuniecie(KOREKTA.geometria + zuzycie, KOREKTA.rzeczywisty);
