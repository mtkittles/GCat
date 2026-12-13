import { describe, expect, it } from "vitest";
import { katyNaroza, obrys, obrysPlytki, srodekPlytki, type KsztaltP } from "@/lib/plytka2d";

/* Biblioteka rysunków 2D (paczka C): obrys płytki z geometrii modelu 3D, naroże i kierunek na rysunku. */
const ksztalty: KsztaltP[] = ["C", "D", "S", "T", "V", "W"];
const deg = (r: number) => (r * 180) / Math.PI;

describe("plytka2d", () => {
  it("ostry obrys (rε → 0): kąty naroży jak w ISO 1832", () => {
    for (const k of ksztalty) {
      const kat = katyNaroza(k);
      const pts = obrys(k, 12.7, 0, 0, 2, 2);
      // co NA + NB − 1 = 3 punkty zaczyna się naroże j; kąt między bokami przy narożu
      const n = kat.length, per = pts.length / n;
      for (let j = 0; j < n; j++) {
        const c = pts[j * per], prev = pts[(j * per - 1 + pts.length) % pts.length], next = pts[j * per + 2];
        const a = Math.atan2(prev[1] - c[1], prev[0] - c[0]), b = Math.atan2(next[1] - c[1], next[0] - c[0]);
        let d = Math.abs(deg(a - b)); if (d > 180) d = 360 - d;
        expect(d, `${k} naroże ${j}`).toBeCloseTo(kat[j], 0);
      }
    }
  });
  it("naroże w punkcie tip, środek płytki w kierunku kier", () => {
    for (const k of ksztalty) for (const kier of [0, -45, 120]) {
      const tip: [number, number] = [100, 50];
      const pts = obrysPlytki(k, { tip, kier, s: 3, re: 0.01 });
      const min = Math.min(...pts.map(([x, y]) => Math.hypot(x - tip[0], y - tip[1])));
      expect(min, k).toBeLessThan(0.2);
      const [cx, cy] = srodekPlytki(k, tip, kier, 3);
      expect(deg(Math.atan2(-(cy - tip[1]), cx - tip[0]))).toBeCloseTo(kier, 5);
    }
  });
});
