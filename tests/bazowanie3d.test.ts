import { describe, expect, it } from "vitest";
import { bladRozstawu, DOF, opis, piny, przestalone, wolne, zablokowane } from "@/components/bazowanie3d/logika";

describe("model ustalania 3-2-1", () => {
  it("każda kolejna podpora odbiera jeden, inny stopień swobody", () => {
    for (let k = 0; k <= 6; k++) expect(zablokowane("321", k).size).toBe(k);
    expect(wolne("321", 6)).toEqual([]);
    expect(wolne("321", 0)).toEqual(DOF);
    expect(przestalone("321", 6).size).toBe(0);
  });
  it("podpory bazy A leżą w płaszczyźnie spodu, a podpora 3 poza linią 1–2", () => {
    const [p1, p2, p3] = piny("321");
    expect([p1.p[2], p2.p[2], p3.p[2]]).toEqual([0, 0, 0]);
    expect(p1.p[1]).toBe(p2.p[1]);
    expect(p3.p[1]).not.toBe(p1.p[1]);
  });
  it("przestalenie: czwarta podpora pod spodem odbiera stopień już odebrany", () => {
    expect(piny("przestalenie").filter((p) => p.baza === "A")).toHaveLength(4);
    expect([...przestalone("przestalenie", 0)]).toEqual(["Rx"]);
    expect(zablokowane("przestalenie", 0).size).toBe(6);
  });
  it("błąd od rozstawu oparć: 0,05 mm przy 12 i 60 mm", () => {
    expect(bladRozstawu(0.05, 12).przes).toBeCloseTo(0.333, 3);
    expect(bladRozstawu(0.05, 60).przes).toBeCloseTo(0.0667, 3);
    expect(bladRozstawu(0.05, 12).kat).toBeCloseTo(0.2387, 3);
    expect(opis("blisko", 6)).toContain("0,33 mm");
  });
});
