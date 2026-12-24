/*
  Roczny koszt cieczy obróbkowej (raport 01–09, 07.L06B, moduł 4): pierwsze napełnienie, dolewki, wymiany z utylizacją i obsługa.
  Pierwsze napełnienie wchodzi tylko do pierwszego roku. Postój maszyny jest poza rachunkiem (RR-105 zalicza go do skutków pracy cieczy, nie do jej kosztu).
*/
export interface DaneKosztow {
  /** pojemność [l], stężenie robocze [%], koncentrat [zł/l], woda [zł/m³] */
  V: number; c: number; pk: number; pw: number;
  /** dolewka [l/tydzień] o stężeniu cd [%], tygodnie pracy w roku */
  d: number; cd: number; tyg: number;
  /** wymiany w roku, utylizacja [zł/l], czas jednej wymiany [h] */
  n: number; ut: number; hw: number;
  /** kontrola i dolewki [h/tydzień], stawka [zł/h] */
  hk: number; st: number;
}
/** Dane przyjęte do rachunku, nie ceny rynkowe. */
export const PRZYKLAD_KOSZTOW: DaneKosztow = { V: 200, c: 6, pk: 25, pw: 15, d: 40, cd: 3, tyg: 48, n: 2, ut: 1.5, hw: 4, hk: 0.5, st: 60 };

/** Koszt litrów mieszaniny o danym stężeniu: koncentrat i woda. */
export const kosztMieszaniny = (l: number, c: number, pk: number, pw: number) => (l * c * pk) / 100 + (l * (1 - c / 100) * pw) / 1000;
export function koszty(x: DaneKosztow) {
  const napelnienie = kosztMieszaniny(x.V, x.c, x.pk, x.pw), dolewki = kosztMieszaniny(x.d * x.tyg, x.cd, x.pk, x.pw);
  const utylizacja = x.V * x.ut, praca = x.hw * x.st, wymiana = napelnienie + utylizacja + praca, obsluga = x.hk * x.tyg * x.st;
  const kolejny = dolewki + x.n * wymiana + obsluga;
  return { napelnienie, dolewki, utylizacja, praca, wymiana, obsluga, kolejny, pierwszy: kolejny + napelnienie, litryDolewek: x.d * x.tyg };
}
