import { adres, bloki, KONTURY, P, Q, type Kontur } from "@/lib/kontur-g71";

/*
  Cykl powtarzania konturu G73 (karta G73 na tokarce): ten sam wałek co na karcie G71, ale z odkuwki. Dane do pierwszego bloku
  wynikają z naddatku odkuwki i liczby przejść. Źródła: FANUC B-64114EN/01, 13.2.3; Haas, G73. Test tests/cykle-g72-g73.test.ts.
*/
export const WALEK: Kontur = { ...KONTURY.stopnie, cykl: { ...KONTURY.stopnie.cykl, F: 0.25 } };
export interface Odkuwka { /** naddatek na stronę */ x: number; /** naddatek na czołach stopni */ z: number }
export const ODKUWKA: Odkuwka = { x: 6, z: 3 }, PRZEJSCIA = 3;
/** Punkt początkowy 1 mm nad najgrubszym miejscem odkuwki, ostatni blok konturu wraca na tę średnicę. */
function nadOdkuwka(k: Kontur, o: Odkuwka): Kontur {
  const x = 2 * (Math.max(30, 24 + o.x) + 1);
  return { ...k, start: { ...k.start, x }, punkty: k.punkty.map((p, i, a) => (i === a.length - 1 ? { ...p, x } : p)) };
}
const okr = (v: number) => +v.toFixed(3);
/** Pierwszy blok: naddatek dzieli się równo na przejścia, a U i W mówią, ile zostaje po pierwszym. */
export function podzial(o: Odkuwka, n: number) { return { ap: okr(o.x / n), az: okr(o.z / n), U: okr(o.x - o.x / n), W: okr(o.z - o.z / n), R: n }; }
export function blokiG73(o: Odkuwka = ODKUWKA, n: number = PRZEJSCIA): [string, string] {
  const d = podzial(o, n), c = WALEK.cykl;
  return [`G73 U${adres(+d.U.toFixed(2))} W${adres(+d.W.toFixed(2))} R${d.R}`, `G73 P${P} Q${Q} U${adres(c.naddX)} W${adres(c.naddZ)} F${c.F}`];
}
const glowa = ["G18 G21 G40 G80 G99", "G54", "T0101 (NOZ R0.8)", "G50 S2500", "G96 S200 M03"];
export function programG73(o: Odkuwka = ODKUWKA, n: number = PRZEJSCIA, kontur: Kontur = WALEK): string {
  const k = nadOdkuwka(kontur, o), dojazd = `G00 X${adres(k.start.x)} Z${adres(k.start.z)}`, G70 = `G70 P${P} Q${Q}`;
  const wyk = k.korekcja ? [`G00 X${adres(k.start.x + 2)} Z${adres(k.start.z + 2)}`, `G42 ${dojazd}`, G70, "G40 G00 X100. Z50."] : [G70, "G00 X100. Z50."];
  return ["(SUROWKA: ODKUWKA FI60, CZOLO SPLANOWANE)", ...glowa, dojazd, ...blokiG73(o, n), ...bloki(k), ...wyk, "M05", "M30"].join("\n");
}
/** Ta sama odkuwka cyklem G71: warstwy po tyle samo na stronę co w G73. */
export function programG71(o: Odkuwka = ODKUWKA, n: number = PRZEJSCIA): string {
  const k = nadOdkuwka(WALEK, o), c = k.cykl;
  return [...glowa, `G00 X${adres(k.start.x)} Z${adres(k.start.z)}`, `G71 U${adres(+podzial(o, n).ap.toFixed(2))} R1.`, `G71 P${P} Q${Q} U${adres(c.naddX)} W${adres(c.naddZ)} F${c.F}`, ...bloki(k), `G70 P${P} Q${Q}`, "G00 X100. Z50.", "M05", "M30"].join("\n");
}
/** Promień odkuwki: gotowy wałek powiększony o naddatek, czoło już splanowane na Z0, kołnierz od strony uchwytu ⌀60. */
export function promienOdkuwki(o: Odkuwka) { return (z: number) => (z > 0 ? 0 : z > -20 + o.z ? 15 + o.x : z > -40 + o.z ? 24 + o.x : Math.max(30, 24 + o.x)); }
