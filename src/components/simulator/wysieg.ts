/*
  Wymiary narzędzia z oprawką bez three.js: z tych samych liczb korzysta bryła w scenie (oprawki3d.ts, narzedzia3d.ts) i kontrola
  kolizji (kolizje.ts). Zgodność z bryłą pilnuje tests/sim-kolizje.test.ts.
  Oprawki: nakrętki ER25 ⌀42 × 21, ER32 ⌀50 × 23, ER40 ⌀63 × 26 (karty Hoffmann Group 309580, 309612, DIN 6499 D), ER16 poglądowo;
  korpus Weldon ⌀25, ⌀35 i ⌀48 dla chwytów 6, 10 i 16 (karty HAIMER 40.300 i 40.301), pozostałe średnice poglądowo;
  kołnierz SK40 ⌀63,55 (te same karty).
*/
import type { Tool } from "./setup";

export const KOLNIERZ = 63.55 / 2;
export const ER = { 16: { D: 32, h: 17.5 }, 25: { D: 42, h: 21 }, 32: { D: 50, h: 23 }, 40: { D: 63, h: 26 } } as const;
/** Wielkość tulejki: górny kraniec zakresu ER16 to 10 mm, ER25 16, ER32 20, dalej ER40 (DIN 6499). */
export const wielkoscER = (dCh: number): keyof typeof ER => (dCh <= 10 ? 16 : dCh <= 16 ? 25 : dCh <= 20 ? 32 : 40);
const WELDON: [number, number][] = [[6, 25], [8, 28], [10, 35], [12, 42], [14, 44], [16, 48], [18, 50], [20, 52], [25, 65], [32, 72], [40, 80]];
export const srednicaWeldon = (dCh: number) => (WELDON.find(([d]) => d >= dCh - 1e-6) ?? WELDON[WELDON.length - 1])[1];
/** Korpus Weldon do czoła kołnierza [mm]. */
export const dlugoscWeldon = (dCh: number) => Math.max(31, dCh * 2.6);
/** Od czoła nakrętki ER do kołnierza stożka [mm]. */
export const ZA_NAKRETKA = 27;

/** Frez walcowy od ⌀12 trzyma Weldon, reszta tulejka ER (dobór jak w lekcji 08.06). */
export const wWeldonie = (t: Pick<Tool, "kind" | "d">) => (t.kind === "endmill" && t.d >= 12) || t.kind === "tslot";

/** Ile narzędzie wystaje z oprawki i jej zarys: kolejne stopnie [wysokość nad wierzchołkiem, promień]. null — brak oprawki do sprawdzenia. */
export function oprawkaNarzedzia(t: Tool): { wys: number; stopnie: [number, number][] } | null {
  const d = Math.max(0.3, t.d), lc = Math.max(2, t.len), stozek = (def: number) => (d / 2) * (1 / Math.tan((Math.min(170, Math.max(30, t.angle || def)) * Math.PI) / 360) - 1 / Math.tan((def * Math.PI) / 360));
  let wys: number, dCh = d;
  switch (t.kind) {
    case "endmill": case "ballnose": case "bullnose": wys = lc + 0.45 * d + Math.max(8, 0.8 * d); break;
    case "drill": wys = lc + 3.6 * d; break;
    case "reamer": wys = lc + 3 * d; dCh = d * 0.95; break;
    case "threadmill": wys = lc + 2.9 * d; break;
    case "chamfer": wys = 3.08 * d + stozek(90); break;
    case "vbit": wys = 3.63 * d + stozek(60); break;
    case "spotdrill": wys = 4.42 * d + stozek(90); break;
    case "tslot": { const rn = 0.21 * d; wys = 2.2 * lc + 4 + Math.max(5 * rn, 20); dCh = 2 * Math.max(rn * 1.4, d * 0.275); break; }
    default: return null; // głowica: trzpień jest węższy od korpusu; gwintownik i noże osobno
  }
  if (wWeldonie(t)) return { wys, stopnie: [[wys, srednicaWeldon(dCh) / 2], [wys + dlugoscWeldon(dCh), KOLNIERZ]] };
  const n = ER[wielkoscER(dCh)];
  return { wys, stopnie: [[wys, n.D / 2], [wys + n.h + ZA_NAKRETKA, KOLNIERZ]] };
}

/** Trzonek wytaczaka rysowany w symulatorze: średnica i wysięg [mm]. */
export const WYTACZAK = { D: 12, L: 36 } as const;
/** Odległość wierzchołka wytaczaka od osi trzonka (poglądowo: D/2 plus zapas na płytkę). */
export const fWytaczaka = (D: number) => D / 2 + Math.max(1.5, 0.2 * D);
