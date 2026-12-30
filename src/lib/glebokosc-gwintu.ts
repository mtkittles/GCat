import { dnaWejsc, ruchyCyklu } from "./cykl-g83";
import { zKonca } from "./gwinty";
import { stozek } from "./otwory";

/* Głębokość otworu pod gwint M6 × 1 w płytce z kursu (lekcje F5.2 i F5.3): pełny gwint, nakrój, zapas i stożek wiertła. Z0 na powierzchni, mm. */
export const GWINT_M6 = { d: 6, P: 1, wiertlo: 5, grubosc: 20, R: 2, Q: 4 } as const;
export const PRZYKLAD_M6 = { gwint: 12, nakroj: 3, zapas: 2, kat: 135 } as const;
const r1 = (x: number) => Math.round(x * 10) / 10;

export function glebokosci({ gwint, nakroj, zapas, kat }: { gwint: number; nakroj: number; zapas: number; kat: number }) {
  const zGwintownik = zKonca(gwint, nakroj, GWINT_M6.P), zPelna = zGwintownik - zapas, s = stozek(GWINT_M6.wiertlo, kat), zWierzch = r1(zPelna - s);
  const wejscia = dnaWejsc(ruchyCyklu({ kod: 83, start: 10, R: GWINT_M6.R, Z: zWierzch, Q: GWINT_M6.Q, d: 1 })).length;
  return { zGwintownik, zPelna, stozek: s, zWierzch, zostaje: r1(GWINT_M6.grubosc + zWierzch), wejscia };
}
