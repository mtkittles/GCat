/*
  Głębokość konturu a szczęki imadła (lekcja P.3). Uproszczony model: porównuje tylko czoło freza z górną powierzchnią szczęk,
  bez oprawki, kształtu szczęk i dokładności ustawienia. Z0 na górnej powierzchni płytki, wymiary w mm.
*/
/** Przykład z lekcji: płytka 80 × 50 × 20, szczęki obejmują dolne 14 mm, frez ⌀12. */
export const PLYTKA = { x: 80, y: 50, h: 20, wSzczekach: 14, frez: 12 } as const;

/** Współrzędna Z górnej powierzchni szczęk. */
export const zSzczek = (h: number, wSzczekach: number) => -(h - wSzczekach);

export type StanSzczek = "odstep" | "styk" | "kolizja";
/** Odstęp czoła freza od szczęki na odcinku toru nad nią: dodatni odstęp, 0 styk, ujemny zagłębienie. */
export function nadSzczeka(glebokosc: number, h: number = PLYTKA.h, wSzczekach: number = PLYTKA.wSzczekach): { stan: StanSzczek; odstep: number } {
  const odstep = Math.round((-glebokosc - zSzczek(h, wSzczekach)) * 1000) / 1000;
  return { stan: odstep > 0 ? "odstep" : odstep === 0 ? "styk" : "kolizja", odstep };
}
