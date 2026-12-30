import { describe, expect, it } from "vitest";
import { podstawy } from "@/content/nauka/podstawy";
import { nadSzczeka, PLYTKA, zSzczek } from "@/lib/szczeki";

describe("głębokość konturu a szczęki imadła (P.3)", () => {
  it("poniżej 6 mm odstęp, przy 6 mm styk, głębiej kolizja", () => {
    expect(zSzczek(PLYTKA.h, PLYTKA.wSzczekach)).toBe(-6);
    expect(nadSzczeka(5)).toEqual({ stan: "odstep", odstep: 1 });
    expect(nadSzczeka(5.5)).toEqual({ stan: "odstep", odstep: 0.5 });
    expect(nadSzczeka(6)).toEqual({ stan: "styk", odstep: 0 });
    expect(nadSzczeka(8)).toEqual({ stan: "kolizja", odstep: -2 });
  });
  it("grafika ma dane przykładu z lekcji, w obu ścieżkach", () => {
    for (const k of ["F", "T"] as const) {
      const w = podstawy(k)[2].worked, t = JSON.stringify(w);
      expect(w.fig).toBe("p3-glebokosc");
      expect(t).toContain(`${PLYTKA.x} × ${PLYTKA.y} × ${PLYTKA.h} mm`);
      expect(t).toContain(`${PLYTKA.h} − ${PLYTKA.wSzczekach} = ${PLYTKA.h - PLYTKA.wSzczekach} mm`);
      expect(t).toContain(`⌀${PLYTKA.frez} mm`);
    }
  });
});
