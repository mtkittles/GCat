/*
  Obrót układu G68 (karta G68 G69): położenie punktu po obrocie wokół podanego środka. mm i stopnie, płaszczyzna G17, układ G54.
  Bez X i Y w bloku środkiem jest bieżąca pozycja narzędzia (FANUC B-64304EN-2/01, rozdz. 6.10, s. 225).
*/
export type XY = readonly [number, number];
export interface ObrotG68 { srodek: XY; narz: XY; R: number; jawny: boolean }
/** przykład startowy; ten sam rowek X15.–X35. co w programie karty, z krótkim odcinkiem w Y, żeby było widać zwrot */
export const OBROT_G68: ObrotG68 = { srodek: [0, 0], narz: [10, 20], R: 30, jawny: true };
export const ROWEK_G68: readonly XY[] = [[15, 0], [35, 0], [35, 10]];
/** zakres przeciągania środka i narzędzia: obrócony rowek zostaje wtedy na rysunku */
export const ZAKRES_G68 = { x: [-10, 40], y: [-10, 20], R: [0, 90] } as const;

export const srodekG68 = (o: ObrotG68): XY => (o.jawny ? o.srodek : o.narz);

export function obroc([x, y]: XY, [cx, cy]: XY, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}

/** liczba jako adres w programie Fanuc: „20.”, „12.5”, „-5.” */
export const adres = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));
export const blokG68 = (o: ObrotG68) => (o.jawny ? `G68 X${adres(o.srodek[0])} Y${adres(o.srodek[1])} R${adres(o.R)}` : `G68 R${adres(o.R)}`);
