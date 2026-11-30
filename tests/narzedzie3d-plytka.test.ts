import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { kodModelu, plytka, type KsztaltP } from "@/components/narzedzie3d/plytka";

const KSZT: KsztaltP[] = ["C", "D", "T", "S", "V", "W", "R"];
const pozycje = (g: THREE.BufferGeometry) => { const p = g.getAttribute("position"); return Array.from({ length: p.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i)); };

describe("płytka wymienna (paczka B)", () => {
  it("oznaczenie modelu jak w ISO 1832 (wielkość z długości krawędzi, M0 dla płytki okrągłej)", () => {
    const kody = Object.fromEntries(KSZT.map((k) => [k, kodModelu({ k, re: 0.8, alfa: "N", typ: "G" })]));
    expect(kody).toEqual({ C: "CNMG 120408", D: "DNMG 150408", T: "TNMG 160408", S: "SNMG 120408", V: "VNMG 160408", W: "WNMG 080408", R: "RNMG 1204M0" });
    expect(kodModelu({ k: "C", re: 0.4, alfa: "C", typ: "M" })).toBe("CCMM 120404");
  });

  it.each(KSZT)("%s: okrąg wpisany d na górze, grubość s, spód mniejszy o s · tg α przy płytce pozytywowej", (k) => {
    for (const alfa of ["N", "C"] as const) {
      const b = plytka({ k, re: 0.8, alfa, typ: "A" });
      const d = k === "T" || k === "V" ? 9.525 : 12.7, s = 4.76, przes = alfa === "C" ? s * Math.tan((7 * Math.PI) / 180) : 0;
      const boki = pozycje(b.czesci[1][0]);
      for (const p of boki) expect(Number.isFinite(p.x + p.y + p.z)).toBe(true);
      const promien = (w: number) => Math.min(...boki.filter((p) => Math.abs(p.x - w) < 1e-6).map((p) => Math.hypot(p.y, p.z)));
      // boki styczne do okręgu wpisanego (punkty boku co 1/8 długości — styczność z dokładnością do 0,03 mm)
      expect(Math.abs(promien(s) - d / 2)).toBeLessThan(0.03);
      expect(Math.abs(promien(0) - (d / 2 - przes))).toBeLessThan(0.03);
      const xs = b.czesci.flatMap(([g]) => pozycje(g).map((p) => p.x));
      expect(Math.min(...xs)).toBeGreaterThanOrEqual(-0.5);
      expect(Math.max(...xs)).toBeLessThanOrEqual(s + 0.2);
    }
  });

  it("typy N, A, M, G: otwór i łamacz wióra", () => {
    expect(plytka({ k: "C", re: 0.8, typ: "N" }).czesci).toHaveLength(3);
    expect(plytka({ k: "C", re: 0.8, typ: "A" }).czesci).toHaveLength(4);
    const gora = (typ: "A" | "M" | "G") => Math.min(...pozycje(plytka({ k: "C", re: 0.8, typ }).czesci[0][0]).map((p) => p.x));
    const dol = (typ: "A" | "M" | "G") => Math.max(...pozycje(plytka({ k: "C", re: 0.8, typ }).czesci[2][0]).map((p) => p.x));
    expect(gora("A")).toBeCloseTo(4.76, 5);                  // bez łamacza — płaska góra
    expect(gora("M")).toBeLessThan(4.76 - 0.2);               // rowek łamacza
    expect(dol("M")).toBeCloseTo(0, 5);                       // łamacz z jednej strony — płaski spód
    expect(dol("G")).toBeGreaterThan(0.2);                    // łamacz także na spodzie
  });
});
