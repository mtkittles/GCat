/*
  Warstwy cyklu G71 na wałku z kursu (lekcja T5.1): gdzie leżą przejścia zgrubne i ile materiału zdejmuje pierwsze.
  Cykl odlicza warstwy od punktu początkowego, a nie od powierzchni pręta. Kształt przejść jak w parserze symulatora
  (tests/lekcje-t4-t9.test.ts porównuje oba rachunki). Promienie i długości w mm, X w programie to średnica.
*/
export type Pkt = [number, number];
/** kontur N10–N20 z programu wałka: [z, promień], łuki R1 i R0,5 zastąpione odcinkami */
export const KONTUR: readonly Pkt[] = [[2, 7], [-1, 10], [-20, 10], [-20, 14], [-21, 15], [-39, 15], [-40, 16], [-40, 17.5], [-40.5, 18], [-55, 18], [-55, 21]];
export const WALEK = { pret: 20, naddX: 0.2, naddZ: 0.1, zStart: 2, wycofanie: 0.5 } as const;

export interface Warstwa { /** promień przejścia */ r: number; /** koniec przejścia w Z */ z: number; /** materiał zdjęty na stronę */ ap: number }

const kontur = KONTUR.map(([z, r]): Pkt => [z + WALEK.naddZ, r + WALEK.naddX]);
/** Z, w którym przejście na promieniu r dochodzi do konturu z naddatkiem */
export function koniecPrzejscia(r: number): number {
  for (let i = 1; i < kontur.length; i++) {
    const [z0, r0] = kontur[i - 1], [z1, r1] = kontur[i];
    if (r1 > r + 1e-9 && r0 <= r + 1e-9) return z0 + ((z1 - z0) * (r - r0)) / (r1 - r0);
  }
  return kontur[kontur.length - 1][0];
}

/** Przejścia zgrubne dla głębokości U (na stronę) i średnicy punktu początkowego. */
export function warstwy(U: number, startX: number): Warstwa[] {
  const w: Warstwa[] = [];
  for (let r = startX / 2 - U, nad: number = WALEK.pret; r > kontur[0][1] + 1e-9; r -= U) {
    w.push({ r, z: koniecPrzejscia(r), ap: Math.max(0, nad - Math.min(nad, r)) });
    nad = Math.min(nad, r);
  }
  return w;
}
export type Ocena = "powietrze" | "mniejsza" | "zadana" | "przeciazona";
/** Pierwsza warstwa, która dotyka materiału, w porównaniu z głębokością U z programu. */
export function ocena(U: number, startX: number): { ap: number; ocena: Ocena } {
  const w = warstwy(U, startX), ap = w[0]?.ap ?? 0;
  return { ap, ocena: ap < 1e-9 ? "powietrze" : ap > U + 1e-9 ? "przeciazona" : ap < U - 1e-9 ? "mniejsza" : "zadana" };
}
