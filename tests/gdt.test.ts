import { describe, expect, it } from "vitest";
import { kolejnoscBaz, odchylkaPozycji, pasMinimalny, premiaMmr } from "@/lib/gdt";

/* Rachunki tolerancji geometrycznych (dział Pomiar i jakość) — te same liczby co w artykule. */
describe("tolerancje geometryczne", () => {
  it("odchyłka pozycji: 0,03 i 0,04 mm dają walec ⌀0,10 mm", () => {
    expect(odchylkaPozycji(0.03, -0.04)).toBeCloseTo(0.1, 9);
    expect(odchylkaPozycji(0.07, 0.07)).toBeCloseTo(0.198, 3);
  });
  it("Ⓜ: premia = otwór minus najmniejszy dopuszczalny otwór, nigdy ujemna", () => {
    expect(premiaMmr(6.06, 6)).toBeCloseTo(0.06, 9);
    expect(premiaMmr(5.99, 6)).toBe(0);
  });
  it("płaskość nie zależy od pochylenia, równoległość tak", () => {
    const prof = (poch: number): [number, number][] => Array.from({ length: 61 }, (_, i) => [i / 60, (poch * i) / 60 + 0.01 * Math.sin((i / 60) * Math.PI * 3)]);
    expect(pasMinimalny(prof(0.06)).w).toBeCloseTo(pasMinimalny(prof(0)).w, 6);
    expect(pasMinimalny([[0, 0], [0.5, 0.03], [1, 0.06]]).w).toBeCloseTo(0, 6);
  });
  it("zamiana bazy drugiej i trzeciej zmienia współrzędne otworu", () => {
    const bc = kolejnoscBaz([12, 40], 80, 50, 0.2, "BC"), cb = kolejnoscBaz([12, 40], 80, 50, 0.2, "CB");
    expect(bc.map((v) => +v.toFixed(2))).toEqual([12.2, 40]);
    expect(cb.map((v) => +v.toFixed(2))).toEqual([12.16, 40.27]);
  });
});
