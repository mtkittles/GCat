/*
  Naroże odniesienia noża do rowków (lekcja T6.1). Program podcięcia ma dwa wcięcia, drugie 1 mm bliżej uchwytu.
  Z w programie to położenie naroża, na którym nóż zmierzono, więc miejsce rowka zależy od pomiaru. Wymiary w mm.
*/
export type NarozeNoza = "lewe" | "prawe";
export const PODCIECIE = { zl: -20, zp: -16, dno: 8.5, czop: 10, stopien: 15, noz: 3, krok: 1, z1: -19 } as const;

/** zakres Z jednego wcięcia: [lewa krawędź, prawa krawędź] */
export const wciecie = (z: number, n: NarozeNoza, b: number = PODCIECIE.noz): [number, number] => (n === "lewe" ? [z, z + b] : [z - b, z]);

export interface Rowek { od: number; do: number; /** przesunięcie względem rysunku: ujemne w stronę uchwytu */ przesuniecie: number; skutek: "dobrze" | "stopien" | "czop" }
/** Rowek z dwóch wcięć: pierwsze w `z1`, drugie o krok dalej w stronę uchwytu. */
export function rowek(z1: number, n: NarozeNoza): Rowek {
  const od = wciecie(z1 - PODCIECIE.krok, n)[0], kon = wciecie(z1, n)[1], przesuniecie = od - PODCIECIE.zl;
  return { od, do: kon, przesuniecie, skutek: przesuniecie === 0 ? "dobrze" : przesuniecie < 0 ? "stopien" : "czop" };
}
/** Z pierwszego wcięcia, przy którym rowek zgadza się z rysunkiem */
export const poprawneZ = (n: NarozeNoza) => (n === "lewe" ? PODCIECIE.zl + PODCIECIE.krok : PODCIECIE.zp);
