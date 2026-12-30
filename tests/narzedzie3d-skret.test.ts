import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { frezGeometria } from "@/components/narzedzie3d/geometria-frez";
import { glowica } from "@/components/narzedzie3d/glowica";
import { fazowy, frez, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "@/components/narzedzie3d/bryly";
import { wiertloPlytkowe } from "@/components/narzedzie3d/plytkowe";

/*
  Narzędzia mają być prawotnące z prawą linią śrubową. Kąt liczony tak, że rośnie w kierunku obrotu M03
  (w prawo, patrząc od wrzeciona, czyli z +y w dół): dla osi +y jest to atan2(z, x).
*/
const T2 = Math.PI * 2;
/** Promień przekroju w funkcji kąta na wysokości y: najdalsze przecięcie ściany bocznej z płaszczyzną. */
function przekroj(g: THREE.BufferGeometry, y: number, n = 720): Float64Array {
  const p = g.getAttribute("position"), ix = g.index, out = new Float64Array(n), ile = ix ? ix.count : p.count, v = [0, 1, 2].map(() => new THREE.Vector3());
  for (let t = 0; t < ile; t += 3) {
    v.forEach((q, k) => q.fromBufferAttribute(p, ix ? ix.getX(t + k) : t + k));
    const s: THREE.Vector3[] = [];
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) if ((v[a].y - y) * (v[b].y - y) < 0) s.push(v[a].clone().lerp(v[b], (y - v[a].y) / (v[b].y - v[a].y)));
    if (s.length < 2) continue;
    let a0 = Math.atan2(s[0].z, s[0].x), a1 = Math.atan2(s[1].z, s[1].x); if (a1 - a0 > Math.PI) a1 -= T2; else if (a0 - a1 > Math.PI) a1 += T2;
    if (a1 < a0) { [a0, a1] = [a1, a0]; s.reverse(); }
    for (let k = Math.ceil((a0 / T2) * n); k <= (a1 / T2) * n; k++) { const f = a1 > a0 ? ((k / n) * T2 - a0) / (a1 - a0) : 0, r = s[0].clone().lerp(s[1], f); out[((k % n) + n) % n] = Math.max(out[((k % n) + n) % n], Math.hypot(r.x, r.z)); }
  }
  return out;
}
/** Krawędź skrawająca: punkt o pełnym promieniu, za którym (w kierunku M03) promień opada w rowek szybciej niż po stronie grzbietu. */
function przodAGrzbiet(r: Float64Array, z: number) {
  const mx = Math.max(...r), d = Math.round((r.length / z) * 0.1); let przod = 0, grzbiet = 0, ile = 0;
  for (let i = 0; i < r.length; i++) if (r[i] > mx * 0.997) { const a = i; let b = i; while (r[(b + 1) % r.length] > mx * 0.997) b++; przod += r[(b + d) % r.length]; grzbiet += r[(a - d + r.length) % r.length]; ile++; i = b; }
  return { przod: przod / ile / mx, grzbiet: grzbiet / ile / mx };
}
/** Przesunięcie przekroju [rad] między dwiema wysokościami (najlepsze dopasowanie w granicach ± pół podziałki). */
function przesuniecie(a: Float64Array, b: Float64Array, z: number) {
  const n = a.length, pol = Math.floor(n / z / 2) - 1; let best = 0, bv = Infinity;
  for (let s = -pol; s <= pol; s++) { let e = 0; for (let i = 0; i < n; i++) e += (a[i] - b[(i + s + n) % n]) ** 2; if (e < bv) { bv = e; best = s; } }
  return (best / n) * T2;
}
const ostrze = (b: Bryla) => b.czesci[0][0];

describe("narzędzia prawotnące: przy M03 krawędź idzie przodem", () => {
  const przypadki: [string, THREE.BufferGeometry, number, number][] = [
    ["frez walcowy", frezGeometria({ d: 10, z: 4, beta: 30, czolo: "plaskie", lc: 22, chwyt: 10 }).geometria, 4, 8],
    ["frez kulisty", ostrze(frez({ d: 10, z: 2, beta: 30, czolo: "kuliste", lc: 18 })), 2, 9],
    ["wiertło", ostrze(wiertlo({ d: 10, kat: 118, lc: 40 })), 2, 12],
    ["nawiertak", ostrze(nawiertak({ rodzaj: "nc", d: 10, kat: 90 })), 2, 9],
    ["rozwiertak", ostrze(rozwiertak({ d: 10, z: 6, lc: 30 })), 6, 12],
    ["frez fazowy", ostrze(fazowy({ d: 10, kat: 90, z: 2 })), 2, 6.2],
    ["frez teowy", ostrze(tarczowy({ rodzaj: "teowy", d: 21, b: 9, z: 6 })), 6, 4.2],
  ];
  for (const [n, g, z, y] of przypadki) it(n, () => { const { przod, grzbiet } = przodAGrzbiet(przekroj(g, y), z); expect(przod).toBeLessThan(grzbiet - 0.01); });
  it("głowica: przed natarciem płytki jest kieszeń wiórowa, za płytką pełny korpus", () => {
    // korpus i wycięcia to osobne części; w przekroju kieszeni liczy się powierzchnia, która jest bliżej osi niż korpus
    for (const kr of [45, 90] as const) {
      const b = glowica({ d: 50, z: 4, kr }), [a, c] = [0, 1].map((i) => przekroj(b.czesci[i][0], 8)), k = (deg: number) => { const i = ((Math.round(deg * 2) % 720) + 720) % 720; return Math.max(a[i], c[i]); };
      for (const pl of [0, 90, 180, 270]) expect(k(pl + 10), `${kr}`).toBeLessThan(k(pl - 25) - 3);
    }
  });
});

describe("prawa linia śrubowa: wyżej położony punkt ostrza jest opóźniony", () => {
  const przypadki: [string, THREE.BufferGeometry, number, number, number, number][] = [
    ["frez", frezGeometria({ d: 10, z: 4, beta: 30, czolo: "plaskie", lc: 22, chwyt: 10 }).geometria, 4, 8, 1, Math.tan(Math.PI / 6) / 5],
    ["wiertło", ostrze(wiertlo({ d: 10, kat: 118, lc: 40 })), 2, 12, 2, Math.tan(Math.PI / 6) / 5],
    ["gwintownik (rowki)", ostrze(gwint({ rodzaj: "gwintownik", d: 10, skok: 1.5, lc: 24, rowki: "srubowe" })), 3, 12.07, 1.5, Math.tan((40 * Math.PI) / 180) / 5],
    ["wiertło z płytkami (rowki)", ostrze(wiertloPlytkowe({ d: 25, ld: 3 })), 2, 30, 6, Math.tan((8 * Math.PI) / 180) / 12.5],
  ];
  for (const [n, g, z, y, dy, naMm] of przypadki) it(n, () => { const [a, b] = [y, y + dy].map((v) => przekroj(g, v).map((r) => (n.startsWith("gwintownik") ? Math.min(r, 3.2) : r))), s = przesuniecie(a, b, z); expect(s).toBeLessThan(0); expect(s / dy).toBeCloseTo(-naMm, 1); });
  it("gwintownik: zwoje gwintu prawego podnoszą się w lewo od kierunku M03", () => {
    // na grzbiecie zęba szczyt zwoju przesuwa się w górę o skok na obrót, gdy kąt maleje
    const g = ostrze(gwint({ rodzaj: "gwintownik", d: 10, skok: 1.5, lc: 24, z: 1, rowki: "proste" })), szczyt = (i: number) => { let b = 0, y0 = 0; for (let k = 0; k <= 60; k++) { const y = 12.003 + (k * 1.5) / 60, r = przekroj(g, y, 360)[i]; if (r > b + 1e-6) { b = r; y0 = y; } } return y0; };
    const r = przekroj(g, 12.4, 360), i = r.findIndex((v, k) => v > 4.2 && r[(k + 90) % 360] > 4.2), a = szczyt(i), b = szczyt((i + 90) % 360); let d = a - b; d -= Math.round(d / 1.5) * 1.5;
    expect(d).toBeGreaterThan(0.2); expect(d).toBeLessThan(0.55); // ćwierć obrotu to 0,375 mm, pierścienie siatki co 0,15 mm
  });
});
