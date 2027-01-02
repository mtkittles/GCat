import { adres } from "@/lib/kontur-g71";

/*
  Proste cykle tokarskie G90, G92 i G94 w systemie A (karta „G90 G92 G94 (tokarka)”): jeden blok to cztery ruchy.
  Programy do grafik i do symulatora oraz rachunek R dla stożka. Źródło: FANUC B-64304EN-1/01, rozdz. 4.1, s. 38–58.
  Zgodność z parserem: tests/cykle-proste.test.ts.
*/
export type KluczProsty = "wzdluz" | "stozek" | "czolo" | "gwint";
export interface Prosty { nazwa: string; kod: "G90" | "G94" | "G92"; /** średnica pręta */ pret: number; /** bloki przed cyklem, tu rowek wybiegowy */ przed?: string[]; narzedzie: string; obroty: string[]; start: { x: number; z: number }; bloki: string[]; /** co się zmienia w kolejnych blokach */ modalne: string }
/** Stożek: ⌀40 na czole, ⌀48 na Z−20, czyli 4 mm na promieniu na długości 20 mm */
export const STOZEK = { d0: 40, d1: 48, l: 20 };
/** R = promień na początku przejścia minus promień na końcu. Przejście zaczyna się na Z punktu początkowego, przed czołem. */
export const rStozka = (zs: number, s = STOZEK) => +(((s.d0 - s.d1) / 2) * ((s.l + zs) / s.l)).toFixed(3);
/** Średnica na czole, gdy do bloku wpisano R liczone tylko z rysunku, bez rozbiegu */
export const czoloBezRozbiegu = (zs: number, s = STOZEK) => s.d1 + 2 * ((s.d0 - s.d1) / 2) * (s.l / (s.l + zs));

/* Przejścia gwintu M30 × 1,5 mają ten sam rozkład głębokości co M20 × 1,5 w lekcji T7.2 (sześć przejść według Sandvik Coromant). */
const TOCZENIE = ["G50 S2500", "G96 S200 M03"];
export const PROSTE: Record<KluczProsty, Prosty> = {
  wzdluz: { nazwa: "G90, walec", kod: "G90", pret: 60, narzedzie: "T0101 (NOZ R0.8)", obroty: TOCZENIE, start: { x: 62, z: 2 }, bloki: ["G90 X56. Z-40. F0.25", "X52.", "X48."], modalne: "W następnych blokach wystarczy nowa średnica X. Z−40 i posuw zostają." },
  stozek: { nazwa: "G90, stożek", kod: "G90", pret: 50, narzedzie: "T0101 (NOZ R0.8)", obroty: TOCZENIE, start: { x: 56, z: 2 }, bloki: [`G90 X54. Z-20. R${adres(rStozka(2))} F0.25`, "X50.", "X48."], modalne: "R także zostaje w następnych blokach, więc każde przejście ma tę samą pochyłość." },
  czolo: { nazwa: "G94, czoło", kod: "G94", pret: 60, narzedzie: "T0101 (NOZ R0.8)", obroty: TOCZENIE, start: { x: 62, z: 2 }, bloki: ["G94 X24. Z-2. F0.2", "Z-4.", "Z-6."], modalne: "W następnych blokach wystarczy nowe Z. Średnica X24 i posuw zostają." },
  gwint: { nazwa: "G92, gwint", kod: "G92", pret: 30, przed: ["T0303 (NOZ DO ROWKOW 3MM)", "G97 S600 M03", "G00 X34. Z-25.", "G01 X26. F0.08", "G00 X34.", "Z-23.", "G01 X26.", "G00 X34."], narzedzie: "T0404 (NOZ DO GWINTU 60 ST.)", obroty: ["G97 S800 M03"], start: { x: 34, z: 5 }, bloki: ["G92 X29.55 Z-22. F1.5", "X29.18", "X28.84", "X28.57", "X28.35", "X28.16"], modalne: "Każdy blok to następne przejście gwintu. Podajesz tylko coraz mniejszą średnicę." },
};
export const startProsty = (p: Prosty) => `G00 X${adres(p.start.x)} Z${adres(p.start.z)}`;
export const programProsty = (p: Prosty) => [`(SUROWKA: PRET FI${p.pret})`, "G18 G21 G40 G80 G99", "G54", ...(p.przed ?? []), p.narzedzie, ...p.obroty, startProsty(p), ...p.bloki, "G00 X100. Z50.", "M05", "M30"].join("\n");
