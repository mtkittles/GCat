/*
  Lekcja 1.3.2 Frezowanie (raport 01–09, F2c2): geometria pracy freza ⌀10 z programów O3202–O3206.
  Widok od +Z, obroty M03 (zgodnie z ruchem wskazówek zegara), płyta nad krawędzią Y0. Kąt a liczony od najwyższego
  punktu obwodu w stronę posuwu freza.
*/
export const FREZ = { D: 10, Y: -3, ap: 3 };
export const PLYTA = { x: 80, y: 50, z: 12 };
export type Kierunek = "wsp" | "prz";

/** Szerokość skrawania, gdy oś freza leży na współrzędnej y przy krawędzi Y0. */
export const szerokosc = (y: number, D = FREZ.D) => Math.min(D, Math.max(0, y + D / 2));
/** Kąt łuku styku przy obróbce boku [rad]. */
export const katStyku = (ae: number, D = FREZ.D) => Math.acos(1 - (2 * ae) / D);
/** Grubość warstwy pod kątem a dla posuwu na ostrze f. */
export const grubosc = (a: number, f: number) => f * Math.sin(Math.max(0, a));

/** Kąt ostrza w chwili u = 0…1: współbieżnie od brzegu płyty do najwyższego punktu, przeciwbieżnie odwrotnie. */
export function katOstrza(k: Kierunek, u: number, zapas = 0.14): number {
  const A = katStyku(szerokosc(FREZ.Y)), v = -zapas + u * (A + 2 * zapas);
  return k === "wsp" ? A - v : v;
}
/** Środek freza na osi X w chwili u: O3204 od X90 do X−10, O3205 od X−10 do X90. */
export const srodekX = (k: Kierunek, u: number) => (k === "wsp" ? 90 - 100 * u : -10 + 100 * u);

/** Dolna krawędź materiału [mm] w położeniu x, gdy frez wjechał ze strony startu do środka c. */
export function krawedz(k: Kierunek, x: number, c: number): number {
  const R = FREZ.D / 2, za = k === "wsp" ? x >= c : x <= c;
  if (za) return R + FREZ.Y;
  const d = Math.abs(x - c);
  return d < R ? Math.max(0, FREZ.Y + Math.sqrt(R * R - d * d)) : 0;
}

/** Które krawędzie pracują, gdy oś freza leży na y, a czoło na z. */
export function praca(y: number, z: number) {
  const ae = szerokosc(y), R = FREZ.D / 2, tnie = ae > 0;
  const sciany = tnie ? (y - R > 0 ? 2 : 1) : 0, dno = tnie && z > -PLYTA.z;
  return { ae, sciany, dno, ile: sciany + (dno ? 1 : 0) };
}
