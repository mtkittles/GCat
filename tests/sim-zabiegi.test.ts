import { describe, expect, it } from "vitest";
import { PROGRAMS } from "@/content/programy";
import { parseProgram, playLength } from "@/lib/parser";
import { segSeconds } from "@/lib/parser/stats";
import { cumulative, cumulativeSeconds } from "@/components/simulator/transport";
import { czasPo, drogaPo, ktoryZabieg, naPasku, nazwaZKomentarza, osCzasu, skalaOsi, zabiegi, zPaska, type KartaZabieg } from "@/components/simulator/zabiegi";

const os = (src: string, mode: "mill" | "lathe" = "mill", karta?: KartaZabieg[], dialect: "fanuc" | "sinumerik" = "fanuc") => {
  const p = parseProgram(src, { diameterX: mode === "lathe", dialect }), marks = cumulative(p.segments.map(playLength)), secs = cumulativeSeconds(p.segments, (s) => segSeconds(s, p));
  return osCzasu(zabiegi(p, p.segments, marks, secs, karta), marks, secs);
};

describe("zabiegi programu", () => {
  it("każdy program z galerii ma na osi czasu dokładnie te zabiegi, co w karcie", () => {
    for (const p of PROGRAMS) {
      const o = os(p.src, p.mode, p.ops, p.dialect);
      expect(o.zab.map((z) => `T${z.tool} ${z.nazwa}`), p.slug).toEqual(p.ops!.map((k) => `T${k.t} ${k.op}`));
      expect(o.zab[0].od).toBe(0); expect(o.zab.at(-1)!.do).toBeCloseTo(o.total, 6);
      o.zab.forEach((z, i) => { if (i) expect(z.od).toBe(o.zab[i - 1].do); expect(z.do, `${p.slug} ${z.nazwa}`).toBeGreaterThan(z.od); });
    }
  });
  it("bez karty nazwy biorą się z komentarzy, a podprogram należy do swojego zabiegu", () => {
    const p = PROGRAMS.find((x) => x.slug === "plyta-przylaczeniowa")!, n = os(p.src).zab.map((z) => z.nazwa);
    expect(n).toHaveLength(10);
    expect(n[2]).toBe("KIESZEN 30X20 GL.6 - PODPROGRAM PRZYROSTOWY G91");
    expect(n[3]).toMatch(/^TRZY ROWKI/);
    expect(os(PROGRAMS.find((x) => x.slug === "korpus-pelny")!.src).zab.map((z) => z.nazwa)).toEqual(["PLANOWANIE CZOLA", "KIESZEN 64x24 W 3 PRZEJSCIACH PO 3MM", "FASOLKA ZAOKRAGLONA", "4 OTWORY PRZELOTOWE"]);
  });
  it("bez komentarzy zabieg to narzędzie, a opis detalu nie jest nazwą", () => {
    const z = os("(ZERO: SRODEK)\nT1 M06\nG00 X0 Y0 Z5\nS1000 M03\nG01 Z-1 F100\nX20\nG00 Z5\nT2 M06\nG00 X5 Y5\nG01 Z-3 F50\nG00 Z50\nM30").zab;
    expect(z.map((x) => x.nazwa)).toEqual(["T1", "T2"]);
    expect(os("G21 G90\nS1000 M03\nG00 X0 Y0 Z5\nG01 Z-1 F100\nX20\nM30").zab.map((x) => x.nazwa)).toEqual(["Program"]);
  });
  it("odjazd po komentarzu zostaje przy poprzednim zabiegu", () => {
    const p = PROGRAMS.find((x) => x.slug === "walek-gcat")!, o = os(p.src, "lathe"), i = o.zab.findIndex((z) => z.nazwa === "PODCIECIE POD GWINT");
    expect(o.zab[i].tool).toBe(303);
  });
  it("zmienione narzędzia: karta przestaje obowiązywać", () => {
    expect(os("T1 M06\nS1 M03\nG01 X5 F100\nT3 M06\nG01 X9\nM30", "mill", [{ t: 1, op: "A" }, { t: 2, op: "B" }]).zab.map((z) => z.nazwa)).toEqual(["T1", "T3"]);
  });
  it("nazwy z komentarzy bez kresek, numerów i narzędzia", () => {
    expect(nazwaZKomentarza("--- 3. KIESZEN 30X20 ---")).toBe("KIESZEN 30X20");
    expect(nazwaZKomentarza("T02 FREZ 16 — KIESZEN")).toBe("KIESZEN");
    expect(nazwaZKomentarza("T03 NAWIERTAK")).toBe("NAWIERTAK");
  });
});

describe("skala osi czasu", () => {
  it("szerokość według czasu, krótki zabieg ma najmniejszą szerokość", () => {
    const g = skalaOsi([{ t0: 0, t1: 100 }, { t0: 100, t1: 101 }, { t0: 101, t1: 201 }], 0.04);
    expect(g[2] - g[1]).toBeCloseTo(0.04, 9); expect(g[1]).toBeCloseTo(0.48, 9); expect(g[3]).toBe(1);
    expect(skalaOsi(Array.from({ length: 60 }, (_, i) => ({ t0: i, t1: i + 1 }))).at(-1)).toBe(1);
  });
  it("droga, czas i miejsce na pasku przeliczają się w obie strony", () => {
    const o = os(PROGRAMS.find((x) => x.slug === "korpus-pelny")!.src);
    for (let k = 0; k <= 50; k++) {
      const p = (o.total * k) / 50;
      expect(drogaPo(o, czasPo(o, p))).toBeCloseTo(p, 4);
      expect(zPaska(o, naPasku(o, p))).toBeCloseTo(p, 4);
    }
    expect(naPasku(o, 0)).toBe(0); expect(naPasku(o, o.total)).toBe(1); expect(zPaska(o, 1)).toBe(o.total);
    expect(ktoryZabieg(o, o.zab[2].od)).toBe(2); expect(ktoryZabieg(o, o.total)).toBe(3);
  });
});
