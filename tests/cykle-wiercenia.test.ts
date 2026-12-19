import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REF_UMOWNY, parseProgram, type Segment } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { dnaWejsc, drogaZ, ruchyCyklu, type CyklZ } from "@/lib/cykl-g83";
import { opisRef } from "@/components/simulator/odczyt";

/*
  Raport 01–09, paczka B2 (próba T04, karty 04.08, 04.11, 04.14, 06.07).
  FANUC B-64304EN-2/01, rozdz. 5.1: krok G83 od R, powrót G84/G85/G89 posuwem do R, postój G82/G89;
  B-64304EN/03, rozdz. 6.1: G28 przez punkt pośredni, tylko osie z bloku.
*/
const GLOWA = "G21 G90 G94 G17 G54\nG43 H1 Z50.\nS1000 M03\nG00 X30. Y20.\nG00 Z10.\n";
const cykl = (blok: string) => { const p = parseProgram(`${GLOWA}${blok}\nG80`); return p.segments.filter((s) => s.line === 5); };
const osZ = (s: readonly Segment[]) => s.map((x) => [x.kind === "rapid" ? "rap" : x.kind === "linear" ? "cut" : x.kind, x.from.z, x.to.z]);
const model = (c: Partial<CyklZ>) => ruchyCyklu({ kod: 83, start: 10, R: 2, Z: -34, Q: 10, d: 1, ...c });

describe("T04: liczba wejść G83 od R2 do Z−34", () => {
  it.each([[5, 8], [10, 4], [34, 2], [36, 1], [9, 4], [12, 3]])("Q%d → %d wejść, bez pustego wejścia na końcu", (Q, n) => {
    const s = cykl(`G99 G83 Z-34. R2. Q${Q}. F477`);
    expect(s.filter((x) => x.kind === "linear")).toHaveLength(n);
    expect(dnaWejsc(model({ Q }))).toHaveLength(n);
    for (const x of s) if (x.kind === "linear") expect(x.from.z - x.to.z).toBeGreaterThan(1);
  });
  it("rysunek w artykule i parser mają ten sam tor, także w G81 i G73", () => {
    for (const Q of [3, 5, 9, 10, 12, 20, 34, 36]) expect(model({ Q }).map((m) => [m.k, m.z0, m.z1]), `Q${Q}`).toEqual(osZ(cykl(`G99 G83 Z-34. R2. Q${Q}. F477`)));
    expect(model({ kod: 81 }).map((m) => [m.k, m.z0, m.z1])).toEqual(osZ(cykl("G99 G81 Z-34. R2. F477")));
    expect(model({ kod: 73 }).map((m) => [m.k, m.z0, m.z1])).toEqual(osZ(cykl("G99 G73 Z-34. R2. Q10. F477")));
  });
  it("dna i drogi z rachunku w artykule", () => {
    expect(dnaWejsc(model({}))).toEqual([-8, -18, -28, -34]);
    for (const [Q, cut, rap, s] of [[5, 43, 317, 7.3], [10, 39, 161, 5.86], [20, 37, 83, 5.14], [34, 37, 111, 5.31]]) {
      const r = model({ Q });
      expect([drogaZ(r, "cut"), drogaZ(r, "rap")], `Q${Q}`).toEqual([cut, rap]);
      expect((cut / 478 + rap / 10000) * 60).toBeCloseTo(s, 2);
    }
    const g81 = model({ kod: 81 });
    expect([drogaZ(g81, "cut"), drogaZ(g81, "rap")]).toEqual([36, 44]);
    const mdx = readFileSync("content/technologia/obliczenia/dobor-parametrow-wiercenia.mdx", "utf8");
    expect(mdx).toContain("Z−8, Z−18, Z−28 i Z−34"); expect(mdx).toContain("\\frac{161}{10\\,000}");
  });
  it("wiertło kręte: Z−23, Q4 kończy się krokiem 1 mm", () => {
    expect(dnaWejsc(model({ Z: -23, Q: 4 }))).toEqual([-2, -6, -10, -14, -18, -22, -23]);
  });
});

describe("powrót z dna", () => {
  it.each(["G84", "G85", "G89"])("%s z G98: posuw do R, dalej ruch szybki", (g) => {
    expect(osZ(cykl(`G98 ${g} Z-20. R5. F600`))).toEqual([["rap", 10, 5], ["cut", 5, -20], ["cut", -20, 5], ["rap", 5, 10]]);
    expect(osZ(cykl(`G99 ${g} Z-20. R5. F600`))).toEqual([["rap", 10, 5], ["cut", 5, -20], ["cut", -20, 5]]);
  });
  it("G81 i G86 wracają ruchem szybkim od razu na poziom początkowy", () => {
    for (const g of ["G81", "G86"]) expect(osZ(cykl(`G98 ${g} Z-20. R5. F600`)).at(-1)).toEqual(["rap", -20, 10]);
  });
  it("G82 i G89 z P stoją na dnie, a postój liczy się raz", () => {
    for (const g of ["G82", "G89"]) {
      const s = cykl(`G99 ${g} Z-20. R5. P500 F600`), i = s.findIndex((x) => x.kind === "dwell");
      expect(s[i]).toMatchObject({ seconds: 0.5, to: { z: -20 } });
      const bez = parseProgram(`${GLOWA}G99 ${g} Z-20. R5. F600\nG80`).seconds;
      expect(parseProgram(`${GLOWA}G99 ${g} Z-20. R5. P500 F600\nG80`).seconds - bez).toBeCloseTo(0.5, 6);
    }
  });
});

describe("G28: umowny punkt referencyjny", () => {
  const konce = (src: string, lathe = false) => parseProgram(src, { diameterX: lathe }).segments.map((s) => [s.to.x, s.to.y, s.to.z]);
  it("G91 G28 Z0: sama oś Z, następny ruch zaczyna się stamtąd", () => {
    const p = parseProgram(`${GLOWA}G91 G28 Z0.\nG90 G00 X0. Y0.\nM30`), [r, dalej] = p.segments.slice(-2);
    expect(r).toMatchObject({ ref: true, from: { x: 30, y: 20, z: 10 }, to: { x: 30, y: 20, z: REF_UMOWNY.mill.z } });
    expect(dalej.from).toEqual(r.to);
    expect(opisRef(r)).toBe("punkt ref. umowny"); expect(opisRef(dalej)).toBeNull();
    expect(p.lines[5].description).toBe("Wymiarowanie przyrostowe (G91) · Powrót do punktu referencyjnego (G28) · oś Z, położenie umowne — prawdziwe zależy od maszyny");
  });
  it("G90 G28 Z0 schodzi najpierw do punktu pośredniego", () => {
    expect(konce(`${GLOWA}G90 G28 Z0.`).slice(-2)).toEqual([[30, 20, 0], [30, 20, REF_UMOWNY.mill.z]]);
  });
  it("tokarka: U0, potem W0; kolejność osi widać na torze", () => {
    const { x, z } = REF_UMOWNY.lathe;
    expect(konce("G18 G21 G99\nG00 X50. Z2.\nG28 U0.\nG28 W0.\nG00 X40. Z2.", true)).toEqual([[x, 0, 2], [x, 0, z], [20, 0, 2]]);
  });
  it("narzędzie nie cofa się, gdy stoi dalej niż punkt umowny, a współrzędne programu uwzględniają G55", () => {
    expect(konce("G21 G90 G17\nG00 X0. Y0. Z300.\nG91 G28 Z0.").at(-1)).toEqual([0, 0, 300]);
    const st = parseProgram("G10 L2 P2 X100. Y0. Z0.\nG21 G90 G17 G55\nG00 X0. Y0. Z5.\nG91 G28 Z0.\nG90 G00 X10.").final!;
    expect(st.pos).toMatchObject({ x: 110, z: REF_UMOWNY.mill.z }); expect(st.prog.x).toBe(10);
  });
  it("G29 wraca przez punkt pośredni", () => {
    expect(konce("G21 G90 G17\nG00 X0. Y0. Z5.\nG28 Z50.\nG29 X40. Y0. Z5.").slice(-3)).toEqual([[0, 0, REF_UMOWNY.mill.z], [0, 0, 50], [40, 0, 5]]);
  });
  it("punkt umowny nie rozpycha kadru i nie daje ostrzeżeń", () => {
    const p = parseProgram(`${GLOWA}G91 G28 X0. Y0. Z0.\nG90\nM05\nM30`);
    expect(p.bounds.max).toEqual({ x: 30, y: 20, z: 50 });
    expect(validate(p).filter((v) => v.line === 5)).toEqual([]);
  });
});
