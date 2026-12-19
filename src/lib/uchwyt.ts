/*
  Siła zacisku uchwytu szczękowego a obroty (instrukcja SCHUNK ROTA-G według VDI 3106).
  Model liczy tylko siłę odśrodkową szczęk. Nie ocenia, czy mocowanie jest bezpieczne.
*/

/** sposób zacisku: z zewnątrz (szczęki cisną do osi) albo rozprężnie w otworze (od osi) */
export type Zacisk = "zew" | "wew";

/** siła odśrodkowa wszystkich szczęk [N]; suma M w kg·m (masa razy promień środka masy), n w obr/min */
export const silaOdsrodkowa = (sumaM: number, n: number) => sumaM * ((Math.PI * n) / 30) ** 2;

/** skuteczna siła zacisku [N] z ustalonej siły początkowej; przy zacisku z zewnątrz nie schodzi poniżej zera */
export const silaSkuteczna = (f0: number, sumaM: number, n: number, z: Zacisk) =>
  z === "zew" ? Math.max(0, f0 - silaOdsrodkowa(sumaM, n)) : f0 + silaOdsrodkowa(sumaM, n);

/** obroty, przy których siła odśrodkowa zrówna się z siłą początkową [obr/min] */
export const obrotyZera = (f0: number, sumaM: number) => (30 / Math.PI) * Math.sqrt(f0 / sumaM);

/** potrzebna siła początkowa [N]: Ssp · (Fsp ± Fc) */
export const silaPoczatkowa = (fsp: number, sumaM: number, n: number, z: Zacisk, ssp = 1.5) =>
  ssp * (fsp + (z === "zew" ? 1 : -1) * silaOdsrodkowa(sumaM, n));

/** największy udział siły odśrodkowej w sile początkowej podany przez SCHUNK za DIN EN 1550 */
export const UDZIAL_MAX = 0.67;

/** przykład SCHUNK: ΣMc 2,668 kg·m, 1200 obr/min, Fsp 4500 N, siła początkowa 69 947 N */
export const SCHUNK = { sumaM: 2.668, n: 1200, fsp: 4500, f0: 69947 } as const;
