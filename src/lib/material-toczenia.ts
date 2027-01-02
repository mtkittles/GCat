import { parseProgram } from "@/lib/parser";

/*
  Materiał i ruchy noża na rysunkach cykli tokarskich (karty G71, G72, G73, G90/G92/G94). Ruchy bierzemy z parsera, więc grafika
  pokazuje ten sam tor co symulator. Materiał to promień na kolumnach co 0,1 mm, nóż jest punktem. X to średnica, jak w programie.
*/
export interface XZ { x: number; z: number }
export interface Ruch { od: XZ; do: XZ; roboczy: boolean; /** linia programu, która wywołała ruch */ linia: string; /** numer ruchu w tej linii */ nr: number }

/** Ruchy programu po kolei, od pierwszego bloku z `od` do końca ruchów bloku `do`. */
export function ruchy(src: string, od: string, doBloku: string): Ruch[] {
  const p = parseProgram(src, { diameterX: true }), ile = new Map<number, number>(), w: Ruch[] = [];
  const a = p.segments.findIndex((s) => p.lines[s.line].raw.startsWith(od)), b = p.segments.findLastIndex((s) => p.lines[s.line].raw.startsWith(doBloku));
  p.segments.slice(a, b + 1).forEach((s) => {
    const nr = ile.get(s.line) ?? 0; ile.set(s.line, nr + 1);
    w.push({ od: { x: +(s.from.x * 2).toFixed(4), z: +s.from.z.toFixed(4) }, do: { x: +(s.to.x * 2).toFixed(4), z: +s.to.z.toFixed(4) }, roboczy: s.kind !== "rapid", linia: p.lines[s.line].raw, nr });
  });
  return w;
}

const KROK = 0.1;
export interface Material { z0: number; r: Float32Array }
export const kolumna = (m: Material, i: number) => m.z0 + (i + 0.5) * KROK;
/** `surowy(z)`: promień surówki, zero przed czołem */
export function nowyMaterial(z0: number, z1: number, surowy: (z: number) => number): Material {
  const m: Material = { z0, r: new Float32Array(Math.round((z1 - z0) / KROK)) };
  for (let i = 0; i < m.r.length; i++) m.r[i] = surowy(kolumna(m, i));
  return m;
}
/** Usuwa materiał nad torem od `a` do `b` (część `k` drogi). Ruch w stronę osi na stałym Z zabiera też wszystko przed nożem. */
export function usun(m: Material, a: XZ, b: XZ, k = 1): void {
  const x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k;
  if (Math.abs(b.z - a.z) < 1e-6) {
    if (x < a.x) for (let i = Math.max(0, Math.ceil((a.z - m.z0) / KROK - 0.5 - 1e-6)); i < m.r.length; i++) m.r[i] = Math.min(m.r[i], x / 2);
    return;
  }
  const lo = Math.min(a.z, z), hi = Math.max(a.z, z);
  for (let i = Math.max(0, Math.ceil((lo - m.z0) / KROK - 0.5 - 1e-6)); i < m.r.length && kolumna(m, i) <= hi + 1e-6; i++)
    m.r[i] = Math.min(m.r[i], (a.x + ((b.x - a.x) * (kolumna(m, i) - a.z)) / (b.z - a.z)) / 2);
}
const kopia = (m: Material): Material => ({ z0: m.z0, r: m.r.slice() });
/** Materiał przed każdym ruchem i po ostatnim. */
export function stany(start: Material, r: readonly Ruch[]): Material[] {
  const w = [start];
  for (const x of r) { const m = kopia(w[w.length - 1]); usun(m, x.od, x.do); w.push(m); }
  return w;
}
export function wTrakcie(przed: Material, r: Ruch, k: number): Material { const m = kopia(przed); usun(m, r.od, r.do, k); return m; }
/** Zarys materiału jako ścieżka SVG: X(z), Y(promień). Punkty tylko tam, gdzie promień się zmienia. */
export function sciezkaMaterialu(m: Material, X: (z: number) => number, Y: (r: number) => number): string {
  const f = (v: number) => v.toFixed(1);
  let s = `M${f(X(m.z0))} ${f(Y(0))}V${f(Y(m.r[0]))}`, p = m.r[0], koniec = m.z0;
  for (let i = 1; i < m.r.length; i++) if (m.r[i] !== p) { s += `H${f(X(m.z0 + i * KROK))}V${f(Y(m.r[i]))}`; p = m.r[i]; }
  for (let i = m.r.length - 1; i >= 0; i--) if (m.r[i] > 0) { koniec = m.z0 + (i + 1) * KROK; break; }
  return `${s}H${f(X(p > 0 ? m.z0 + m.r.length * KROK : koniec))}V${f(Y(0))}Z`;
}
/** Droga z posuwem w mm (po promieniu) i jej część bez materiału, liczona co 0,2 mm drogi. */
export function drogaPosuwu(start: Material, r: readonly Ruch[]): { razem: number; powietrze: number; odcinki: { od: XZ; do: XZ; wMateriale: boolean }[] } {
  let razem = 0, powietrze = 0; const odcinki: { od: XZ; do: XZ; wMateriale: boolean }[] = [], m = kopia(start);
  for (const x of r) {
    const dl = Math.hypot(x.do.z - x.od.z, (x.do.x - x.od.x) / 2), n = Math.max(1, Math.ceil(dl / 0.2));
    if (x.roboczy && dl > 0) {
      razem += dl;
      for (let j = 0; j < n; j++) {
        const t = (q: number): XZ => ({ x: x.od.x + ((x.do.x - x.od.x) * q) / n, z: x.od.z + ((x.do.z - x.od.z) * q) / n }), s = t(j + 0.5);
        // na stałym Z nóż skrawa materiał tuż przed sobą, czyli po stronie czoła
        const i = Math.floor((s.z - m.z0) / KROK + (Math.abs(x.do.z - x.od.z) < 1e-6 ? 1e-6 : 0)), w = i >= 0 && i < m.r.length && m.r[i] > s.x / 2 + 0.02;
        if (!w) powietrze += dl / n;
        const o = odcinki[odcinki.length - 1];
        if (o && o.wMateriale === w && j > 0) o.do = t(j + 1); else odcinki.push({ od: t(j), do: t(j + 1), wMateriale: w });
      }
    }
    usun(m, x.od, x.do);
  }
  return { razem, powietrze, odcinki };
}
