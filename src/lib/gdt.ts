/*
  Rachunki do grafik o tolerancjach geometrycznych (dział Pomiar i jakość). Czyste funkcje, test: tests/gdt.test.ts.
  Wymiary w milimetrach.
*/
type Pt = [number, number];

/** Odchyłka pozycji jako średnica walca, w którego środku leży położenie teoretyczne: 2·√(Δx² + Δy²). */
export const odchylkaPozycji = (dx: number, dy: number) => 2 * Math.hypot(dx, dy);

/** Powiększenie tolerancji otworu przy Ⓜ: o ile otwór jest większy od wymiaru maksimum materiału (najmniejszego otworu). */
export const premiaMmr = (d: number, mms: number) => Math.max(0, d - mms);

/** Najwęższy pas między dwiema równoległymi prostymi zawierający profil (płaskość w przekroju). Pochylenia są małe, więc szerokość liczona w pionie. */
export function pasMinimalny(p: Pt[]): { a: number; lo: number; hi: number; w: number } {
  const pas = (a: number) => {
    let lo = Infinity, hi = -Infinity;
    for (const [x, y] of p) { const r = y - a * x; if (r < lo) lo = r; if (r > hi) hi = r; }
    return { a, lo, hi, w: hi - lo };
  };
  // szerokość pasa jest wypukłą funkcją pochylenia: podział na trzy
  let l = -1, r = 1;
  for (let i = 0; i < 80; i++) { const m1 = l + (r - l) / 3, m2 = r - (r - l) / 3; if (pas(m1).w < pas(m2).w) r = m2; else l = m1; }
  return pas((l + r) / 2);
}

/**
 * Współrzędne otworu płytki W × H z lewym bokiem odchylonym o `e` na zewnątrz na wysokości H.
 * "BC": dolny bok B ustala kierunek, lewy bok C dotyka punktem; "CB": odwrotnie.
 */
export function kolejnoscBaz([x, y]: Pt, W: number, H: number, e: number, o: "BC" | "CB"): Pt {
  const naroza: Pt[] = [[0, 0], [W, 0], [W, H], [-e, H]];
  const f = o === "BC" ? 0 : Math.atan(e / H);
  // obrót zgodny z ruchem wskazówek o f: lewy bok staje pionowo
  const R = ([a, b]: Pt): Pt => [a * Math.cos(f) + b * Math.sin(f), -a * Math.sin(f) + b * Math.cos(f)];
  const q = naroza.map(R), h = R([x, y]);
  return [h[0] - Math.min(...q.map((n) => n[0])), h[1] - Math.min(...q.map((n) => n[1]))];
}
