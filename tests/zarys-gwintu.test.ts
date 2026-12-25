import { describe, expect, it } from "vitest";
import { bruzda, sciezkaZarysu } from "@/lib/zarys-gwintu";

/* Zarys gwintu metrycznego na rysunkach (T7.1, słownik): kąt, wierzchołek i głębokość według ISO 68-1. */
describe("zarys gwintu metrycznego", () => {
  it("M20 × 1,5: h3 = 0,92, rdzeń 18,16, wierzchołek P/8, dno R = H/6", () => {
    const g = bruzda(1.5);
    expect(g.h3).toBeCloseTo(0.6134 * 1.5, 3); expect(20 - 2 * g.h3).toBeCloseTo(18.16, 2);
    expect(1.5 - 2 * g.b).toBeCloseTo(1.5 / 8, 9); expect(g.R).toBeCloseTo((Math.sqrt(3) / 2) * 1.5 / 6, 9);
  });
  it("narysowane boki mają 60°, a łuk dna styka się z nimi i kończy na h3", () => {
    for (const P of [26, 32, 78]) {
      const g = bruzda(P); expect((2 * Math.atan((g.b - g.sx) / g.sg) * 180) / Math.PI).toBeCloseTo(60, 6);
      const m = [...sciezkaZarysu({ P, n: 1, x0: 0, y0: 0 }).matchAll(/L ([\d.]+) ([\d.]+)/g)].map((x) => [Number(x[1]), Number(x[2])]);
      expect((2 * Math.atan((m[1][0] - m[0][0]) / (m[1][1] - m[0][1])) * 180) / Math.PI).toBeCloseTo(60, 0);
      const ys = g.sg - g.sx * Math.tan(Math.PI / 6); expect(ys + g.R).toBeCloseTo(g.h3, 6); // środek łuku na normalnej do boku
    }
  });
});
