/*
  Geometria dwóch przykładów z Technologii (raport 01–09, C2b), wspólna dla rysunków i testów:
  położenie głowicy względem płyty (karta 04.05) i wyjście wiertła z płyty (karta 06.07).
*/

export interface PolozenieGlowicy {
  /** zapas głowicy ponad krawędź wejścia (Y = b) i wyjścia (Y = 0); ujemny = niepokryty pas [mm] */
  zapasWej: number; zapasWyj: number;
  /** kąt od kierunku posuwu [rad], przy którym ostrze wchodzi i wychodzi z materiału */
  fiWej: number; fiWyj: number;
  /** grubość warstwy na wejściu i wyjściu jako ułamek największej (w osi posuwu) */
  hWej: number; hWyj: number;
  /** szerokość niepokrytego pasa [mm] */
  pas: number;
}
/** Głowica d [mm] z osią na Y = y, płyta od Y0 do Y = b, posuw +X, obroty M03: ostrze wchodzi od strony Y = b. */
export function polozenieGlowicy(d: number, y: number, b: number): PolozenieGlowicy {
  const r = d / 2, kat = (q: number) => (q >= r ? Math.PI / 2 : Math.asin(q / r));
  const zapasWej = y + r - b, zapasWyj = r - y, fiWej = kat(b - y), fiWyj = kat(y);
  return { zapasWej, zapasWyj, fiWej, fiWyj, hWej: Math.cos(fiWej), hWyj: Math.cos(fiWyj), pas: Math.max(0, -zapasWej) + Math.max(0, -zapasWyj) };
}

/** Wysokość stożka wiertła [mm]: średnica d, kąt wierzchołkowy phi [°]. */
export const stozek = (d: number, phi: number) => d / 2 / Math.tan((phi * Math.PI) / 360);
/** Wyjście z płyty grubości t przy dnie Z = z (ujemne): ile wystaje wierzchołek i ile pełna średnica [mm]. */
export function wyjscieWiertla(z: number, t: number, d: number, phi: number) {
  const h = stozek(d, phi), wierzcholek = -z - t;
  return { stozek: h, wierzcholek, pelna: wierzcholek - h };
}
