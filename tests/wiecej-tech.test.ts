import { describe, expect, it } from "vitest";
import { artykuly, techForKod, techForLekcja } from "@/lib/technologia";
import { gcodes } from "@/lib/gcodes";

/* Odnośniki zwrotne „Więcej w Technologii”: karta kodu i lekcja dostają artykuły, które je wskazują. */
describe("Więcej w Technologii", () => {
  it("karta G84 prowadzi do gwintownika", () => {
    expect(techForKod("g84").map((a) => a.href)).toContain("/technologia/narzedzia/gwintownik");
  });
  it("lekcja F5.1 prowadzi do doboru parametrów wiercenia", () => {
    expect(techForLekcja("F5.1").map((a) => a.href)).toContain("/technologia/obliczenia/dobor-parametrow-wiercenia");
  });
  it("bez artykułów Pro i bez duplikatów", () => {
    const pro = new Set(artykuly.filter((a) => a.plan === "pro").map((a) => `/technologia/${a.dzial}/${a.slug}`));
    for (const g of gcodes) {
      const l = techForKod(g.slug).map((a) => a.href);
      expect(new Set(l).size).toBe(l.length);
      expect(l.some((h) => pro.has(h))).toBe(false);
    }
  });
  it("każdy kod z powiazane.kody istnieje (odnośnik zwrotny trafia na kartę)", () => {
    const slugs = new Set(gcodes.map((g) => g.slug));
    for (const a of artykuly) for (const k of a.powiazane.kody) expect(slugs.has(k), `${a.key} → ${k}`).toBe(true);
  });
});
