import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { wiertloPlytkowe, wytaczadlo, zakresyWiertla } from "@/components/narzedzie3d/plytkowe";
import type { Bryla } from "@/components/narzedzie3d/bryly";

/* C2: modele wiertła z płytkami i wytaczadła — geometria płytek i budżet trójkątów (< 60 tys.). */
const trojkaty = (b: Bryla) => b.czesci.reduce((n, [g]) => n + (g.index ? g.index.count : g.getAttribute("position").count) / 3, 0);
const punkty = (b: Bryla, f: (i: number) => boolean) => {
  const out: THREE.Vector3[] = [];
  b.czesci.forEach(([g], i) => { if (!f(i)) return; const p = g.getAttribute("position"); for (let k = 0; k < p.count; k++) out.push(new THREE.Vector3().fromBufferAttribute(p, k)); });
  return out;
};

describe("wiertło z płytkami", () => {
  it.each([16, 20, 25])("⌀%i: płytki na y = 0, obwodowa do D/2, środkowa za osią, zakładka zakresów", (d) => {
    const b = wiertloPlytkowe({ d, ld: 4 });
    const pl = b.czesci.map(([, m], i) => (m === "plytka" ? i : -1)).filter((i) => i >= 0);
    expect(pl.length).toBe(2);
    const wszystkie = punkty(b, () => true);
    expect(Math.min(...wszystkie.map((v) => v.y))).toBeCloseTo(0, 1);
    const obw = punkty(b, (i) => i === pl[0]), srod = punkty(b, (i) => i === pl[1]);
    expect(Math.max(...obw.map((v) => Math.hypot(v.x, v.z)))).toBeCloseTo(d / 2, 1);
    expect(Math.max(...srod.map((v) => v.x))).toBeGreaterThan(0);           // płytka środkowa sięga za oś
    expect(zakresyWiertla(d).zakladka).toBeGreaterThan(0);
    expect(trojkaty(b)).toBeLessThan(60000);
  });
});

describe("wytaczadło", () => {
  it.each([["zgrubna", 2], ["dokladna", 1]] as const)("%s: %i płytki z narożem na średnicy D i najniżej", (rodzaj, n) => {
    for (const d of [40, 63, 80]) {
      const b = wytaczadlo({ rodzaj, d });
      const pl = b.czesci.map(([, m], i) => (m === "plytka" ? i : -1)).filter((i) => i >= 0);
      expect(pl.length).toBe(n);
      const p = punkty(b, (i) => pl.includes(i));
      expect(Math.max(...p.map((v) => Math.hypot(v.x, v.z)))).toBeCloseTo(d / 2, 0);
      expect(Math.min(...punkty(b, () => true).map((v) => v.y))).toBeGreaterThan(-0.5);
      expect(trojkaty(b)).toBeLessThan(60000);
    }
  });
});
