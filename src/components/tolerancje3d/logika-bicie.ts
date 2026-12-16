/*
  Bicie w 3D (Bicie3D.tsx): odchylenie powierzchni liczone od osi bazy, µm. Test: tests/bicie-profil.test.ts.
  Promieniowe: m — mimośród, o — owal (rozstęp promienia), z — zbieżność (zmiana promienia na całej długości).
  Osiowe: m — pochylenie czoła (różnica wysokości na średnicy), o — fala na obwodzie, z — wklęsłość środka względem brzegu.
*/
export type RodzajBicia = "promieniowe" | "osiowe";
export interface BladB { m: number; o: number; z: number }
const T2 = 2 * Math.PI;
/** Składowe: z położenia osi (jedna fala na obrót), z kształtu przekroju (dwie fale), ze zmiany wzdłuż elementu. */
export function skladowe(r: RodzajBicia, b: BladB, th: number, w: number): [number, number, number] {
  return r === "promieniowe"
    ? [b.m * Math.cos(th), (b.o / 2) * Math.cos(2 * th + 1), (b.z / 2) * w]
    : [(b.m / 2) * w * Math.cos(th), (b.o / 2) * w * Math.cos(2 * th + 1), b.z * w * w];
}
/** w: położenie wzdłuż elementu — oś wałka [−1, 1] albo promień czoła [WMIN, 1]. */
export const WMIN = 0.3;
export const odchB = (r: RodzajBicia, b: BladB, th: number, w: number) => skladowe(r, b, th, w).reduce((s, v) => s + v, 0);
const KATY = Array.from({ length: 360 }, (_, i) => (i / 360) * T2);
export const zakres = (r: RodzajBicia) => (r === "promieniowe" ? [-1, 1] : [WMIN, 1]);
const pas = (v: number[]) => { const lo = Math.min(...v), hi = Math.max(...v); return { w: hi - lo, mid: (hi + lo) / 2 }; };
/** Bicie w jednym przekroju: różnica największego i najmniejszego wskazania w jednym obrocie. */
export const bicie = (r: RodzajBicia, b: BladB, w: number) => pas(KATY.map((t) => odchB(r, b, t, w)));
/** Bicie całkowite: różnica wskazań z całej powierzchni bez zerowania czujnika. */
export function bicieCalkowite(r: RodzajBicia, b: BladB) {
  const [a, c] = zakres(r);
  return pas(Array.from({ length: 21 }, (_, i) => a + ((c - a) * i) / 20).flatMap((w) => KATY.map((t) => odchB(r, b, t, w))));
}
