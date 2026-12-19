/* Kierunki sił przy toczeniu wzdłużnym w układzie sceny (bez three.js, używa ich też rysunek zastępczy). */
type V = [number, number, number];
export const DL = 60;
/** Na nóż: Fc w dół, Ff przeciw posuwowi (w prawo), Fp od osi wałka (do widza); na przedmiot: te same wartości, przeciwne zwroty. Wartość 1 = DL. */
export function wektoryToczenia(u: { fc: number; ff: number; fp: number; przedmiot: boolean }): { c: V; f: V; p: V; r: V } {
  const s = (u.przedmiot ? -1 : 1) * DL, z = (x: number) => (x === 0 ? 0 : x);
  const c: V = [0, z(-s * u.fc), 0], f: V = [z(s * u.ff), 0, 0], p: V = [0, 0, z(s * u.fp)];
  return { c, f, p, r: [f[0], c[1], p[2]] };
}
