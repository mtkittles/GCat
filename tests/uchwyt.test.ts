import { describe, expect, it } from "vitest";
import { obrotyZera, SCHUNK, silaOdsrodkowa, silaPoczatkowa, silaSkuteczna, UDZIAL_MAX } from "@/lib/uchwyt";

/* Raport 08.04 i próba T15: przykład SCHUNK, dwa sposoby zacisku, brak ujemnej siły. */
describe("uchwyt szczękowy: siła zacisku a obroty", () => {
  it("przykład SCHUNK: 42 131 N siły odśrodkowej i 69 947 N siły początkowej", () => {
    expect(silaOdsrodkowa(SCHUNK.sumaM, SCHUNK.n)).toBeCloseTo(42131, -1);
    expect(silaPoczatkowa(SCHUNK.fsp, SCHUNK.sumaM, SCHUNK.n, "zew")).toBeCloseTo(SCHUNK.f0, -1);
    expect(silaOdsrodkowa(SCHUNK.sumaM, SCHUNK.n) / SCHUNK.f0).toBeLessThan(UDZIAL_MAX);
  });
  it("z zewnątrz siła maleje z obrotami, rozprężnie rośnie", () => {
    const f = (n: number, z: "zew" | "wew") => silaSkuteczna(SCHUNK.f0, SCHUNK.sumaM, n, z);
    for (const n of [300, 600, 900, 1200]) { expect(f(n, "zew")).toBeLessThan(f(n - 300, "zew")); expect(f(n, "wew")).toBeGreaterThan(f(n - 300, "wew")); }
    expect(f(0, "zew")).toBe(f(0, "wew"));
  });
  it("siła nie jest ujemna, zero wypada tam, gdzie siła odśrodkowa zrówna się z początkową", () => {
    const n0 = obrotyZera(SCHUNK.f0, SCHUNK.sumaM);
    expect(silaOdsrodkowa(SCHUNK.sumaM, n0)).toBeCloseTo(SCHUNK.f0, 3);
    expect(silaSkuteczna(SCHUNK.f0, SCHUNK.sumaM, n0 + 500, "zew")).toBe(0);
  });
});
