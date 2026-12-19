/*
  Ruchy w Z cykli G81, G83 i G73 od poziomu startu do powrotu na R (G99) — wspólne dla rysunku
  w artykule o wierceniu i testów; zgodność z torem parsera pilnuje tests/cykle-wiercenia.test.ts.
  Krok Q liczy się od płaszczyzny R (raport 01–09, karta 06.07).
*/
export interface RuchZ { k: "cut" | "rap"; z0: number; z1: number }
export interface CyklZ { kod: 81 | 83 | 73; start: number; R: number; Z: number; Q: number; d: number }

export function ruchyCyklu({ kod, start, R, Z, Q, d }: CyklZ): RuchZ[] {
  const out: RuchZ[] = [];
  let z = start;
  const go = (k: RuchZ["k"], z1: number) => { if (z1 !== z) { out.push({ k, z0: z, z1 }); z = z1; } };
  go("rap", R);
  if (kod === 81) go("cut", Z);
  else for (let dno = R; dno > Z + 1e-9;) {
    if (dno !== R) { if (kod === 83) go("rap", R); go("rap", dno + d); }
    dno = Math.max(Z, dno - Q);
    go("cut", dno);
  }
  go("rap", R);
  return out;
}

/** Dna kolejnych wejść. */
export const dnaWejsc = (r: readonly RuchZ[]) => r.filter((m) => m.k === "cut").map((m) => m.z1);
/** Droga danego rodzaju [mm]. */
export const drogaZ = (r: readonly RuchZ[], k: RuchZ["k"]) => r.reduce((a, m) => a + (m.k === k ? Math.abs(m.z1 - m.z0) : 0), 0);
