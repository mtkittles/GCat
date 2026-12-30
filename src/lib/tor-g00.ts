/*
  Tor ruchu szybkiego w widoku z boku (lekcja F3.1). Liczby z programu płytki: frez ⌀10 nad X40 Z50 ma znaleźć się
  w X−20, na głębokości Z−5. Osie poruszają się niezależnie, każda ze swoją prędkością, albo razem po prostej
  (FANUC: parametr 1401#1 LRP). Pominięty ruch w osi Y, rozpędzanie i oprawka. Długości w mm, prędkości w m/min.
*/
export const G00 = { start: { x: 40, z: 50 }, cel: { x: -20, z: -5 }, zNad: 5, lewyBok: -2, frez: 10 } as const;
export type Sposob = "jeden" | "osobne";
export type Punkt = { x: number; z: number; k?: "rap" | "cut" };

const czas = (droga: number, v: number) => droga / ((v * 1000) / 60);
/** Czas ruchu każdej osi w jednym bloku [s]. */
export const czasOsi = (vx: number, vz: number) => ({ x: czas(G00.start.x - G00.cel.x, vx), z: czas(G00.start.z - G00.cel.z, vz) });

export function torG00(sposob: Sposob, poProstej: boolean, vx: number, vz: number): Punkt[] {
  const { start, cel, zNad } = G00;
  if (sposob === "osobne") return [{ ...start }, { x: cel.x, z: start.z, k: "rap" }, { x: cel.x, z: zNad, k: "rap" }, { ...cel, k: "cut" }];
  const t = czasOsi(vx, vz), T = Math.min(t.x, t.z);
  if (poProstej || Math.abs(t.x - t.z) < 1e-9) return [{ ...start }, { ...cel, k: "rap" }];
  const u = (k: "x" | "z") => start[k] + (cel[k] - start[k]) * (T / t[k]);
  return [{ ...start }, { x: u("x"), z: u("z"), k: "rap" }, { ...cel, k: "rap" }];
}

/**
 * Miejsce, w którym czoło freza osiąga powierzchnię Z0: nad półfabrykatem to kolizja, obok niego zostaje odstęp boczny.
 */
export function przyPowierzchni(tor: readonly Punkt[]): { x: number; kolizja: boolean; odstep: number } {
  for (let i = 1; i < tor.length; i++) {
    const a = tor[i - 1], b = tor[i];
    if (a.z >= 0 && b.z < 0) {
      const x = a.x + ((b.x - a.x) * a.z) / (a.z - b.z), odstep = G00.lewyBok - (x + G00.frez / 2);
      return { x, kolizja: odstep < -1e-9, odstep };
    }
  }
  throw new Error("tor nie schodzi poniżej Z0");
}
