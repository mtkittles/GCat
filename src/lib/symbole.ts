/*
  Symbole we wzorach pisanych zwykłym tekstem (słownik, fiszki): `D_otw` i `vc` pokazujemy z indeksem dolnym.
  Zapis w całym serwisie (paczka 6a): w zdaniach `vc`, `vf`, we wzorach KaTeX `v_c`, `v_f`, średnica zawsze ⌀ (U+2300).
*/
const ZNANE = ["vfm", "vc", "vf", "fz", "fn", "ap", "ae", "hm", "hex", "kc1", "kc", "mc", "Mc", "Pc", "Tc", "De", "Dc", "Rt", "rε", "κr"];
const WZOR = new RegExp(`(?<![\\p{L}\\p{N}_])(?:(\\p{L})_([\\p{L}\\p{N}]+)|(${ZNANE.join("|")}))(?![\\p{L}\\p{N}_])`, "gu");

export type Kawalek = string | { b: string; i: string };

/** Tekst podzielony na zwykłe kawałki i symbole z indeksem: „vc · f” → [{ b: "v", i: "c" }, " · f"]. */
export function rozbijSymbole(t: string): Kawalek[] {
  const out: Kawalek[] = [];
  let od = 0;
  for (const m of t.matchAll(WZOR)) {
    if (m.index > od) out.push(t.slice(od, m.index));
    out.push(m[1] ? { b: m[1], i: m[2] } : { b: m[3][0], i: m[3].slice(1) });
    od = m.index + m[0].length;
  }
  if (od < t.length) out.push(t.slice(od));
  return out;
}
