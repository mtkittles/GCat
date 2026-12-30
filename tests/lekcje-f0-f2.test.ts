import { describe, expect, it } from "vitest";
import { f0_3 } from "@/content/nauka/f0-3";
import { f2_2 } from "@/content/nauka/f2-2";
import { f2_3 } from "@/content/nauka/f2-3";
import { POMIAR, pomiar, type Krawedz } from "@/lib/czujnik-krawedzi";
import { MATERIALS } from "@/lib/machining";
import { doProgramu, MATERIALY, OGRANICZENIE } from "@/lib/obroty";

const tekst = (x: unknown) => JSON.stringify(x);

describe("czujnik krawędziowy (F0.3)", () => {
  it("z każdej strony wychodzi ten sam punkt W", () => {
    for (const k of ["lewa", "prawa", "przednia", "tylna"] as Krawedz[]) {
      const p = pomiar(k);
      expect(p.odczyt + p.znak * (POMIAR.d / 2)).toBe(p.krawedz);
      expect(p.krawedz - p.doW).toBe(p.os === "X" ? POMIAR.w.x : POMIAR.w.y);
    }
    expect(pomiar("prawa").odczyt).toBe(-235);
    expect(pomiar("tylna").odczyt).toBe(-205);
  });
  it("odsunięty czujnik jest dalej od przedmiotu", () => {
    expect(pomiar("lewa", 8).odczyt).toBe(-333);
    expect(pomiar("prawa", 8).odczyt).toBe(-227);
  });
  it("grafika i przykład mają te same dane", () => {
    const t = tekst(f0_3.worked);
    expect(f0_3.worked.fig).toBe("f03-edge");
    expect(t).toContain(`X−${-pomiar("lewa").odczyt}`); expect(t).toContain(`Y−${-pomiar("przednia").odczyt}`);
    expect(t).toContain(`⌀${POMIAR.d}, r = ${POMIAR.d / 2} mm`);
    expect(t).toContain("−325 + 5 = −320"); expect(t).toContain("−265 + 5 = −260");
  });
});

describe("prędkość obrotowa (F2.2)", () => {
  it("stal nierdzewna mieści się w ograniczeniu, aluminium nie", () => {
    const a = doProgramu(MATERIALY.nierdzewna, 10), b = doProgramu(MATERIALY.aluminium, 10);
    expect([Math.round(a.n), a.s, a.ograniczone]).toEqual([2546, 2500, false]);
    expect([Math.round(b.n), b.s, b.ograniczone, Math.round(b.vc)]).toEqual([25465, OGRANICZENIE, true, 251]);
  });
  it("przykład podaje te wyniki, a vc mieści się w zakresach kalkulatora", () => {
    const t = tekst(f2_2.worked);
    for (const x of [/2546/, /S2500/, /25\\+,465/, /S8000/, /251/]) expect(t).toMatch(x);
    const inox = MATERIALS.find((m) => m.id === "304")!, al = MATERIALS.find((m) => m.id === "al6061")!;
    expect(t).toContain(`${inox.vcMill[0]}–${inox.vcMill[1]} m/min`); expect(t).toContain(`${al.vcMill[0]}–${al.vcMill[1]} m/min`);
    expect(MATERIALY.nierdzewna).toBeGreaterThanOrEqual(inox.vcMill[0]); expect(MATERIALY.nierdzewna).toBeLessThanOrEqual(inox.vcMill[1]);
    expect(MATERIALY.aluminium).toBeGreaterThanOrEqual(al.vcMill[0]); expect(MATERIALY.aluminium).toBeLessThanOrEqual(al.vcMill[1]);
  });
  it("posuw przykładu F2.3 wynika z tych obrotów i z fz dla tego samego materiału", () => {
    const { s } = doProgramu(MATERIALY.nierdzewna, 10), fz = 0.04, [a, b] = MATERIALS.find((m) => m.id === "304")!.fz;
    expect(fz * 4 * s).toBe(400);
    expect(fz).toBeGreaterThanOrEqual(a); expect(fz).toBeLessThanOrEqual(b);
    expect(tekst(f2_3.worked)).toContain("1.4301");
  });
});
