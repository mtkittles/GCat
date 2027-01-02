import { describe, expect, it } from "vitest";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

/* G73 na tokarce (cykl powtarzania konturu) i modalne R w G90, G92, G94. Źródła: FANUC B-64114EN/01, 13.2.3; B-64304EN-1/01, 4.1; Haas, G73. */
const GLOWA = "G18 G21 G40 G80 G99\nG54\nT0101 (NOZ R0.8)\nG97 S1000 M03\n", KON = "\nG00 X100. Z50.\nM05\nM30";
const KONTUR = "N100 G00 X30.\nG01 Z-20. F0.15\nX48.\nZ-40.\nN200 X62.\nG70 P100 Q200";
const tor = (src: string, blok: string) => parseProgram(GLOWA + src + KON, { diameterX: true }).lines.find((l) => l.raw === blok)!.segments
  .map((s) => [s.kind === "rapid" ? "R" : "F", +(s.to.x * 2).toFixed(3), +s.to.z.toFixed(3)]);

describe("G73 na tokarce", () => {
  const G73 = `G00 X62. Z5.\nG73 U4. W2. R3\nG73 P100 Q200 U0.5 W0.1 F0.25\n${KONTUR}`;
  const t = tor(G73, "G73 P100 Q200 U0.5 W0.1 F0.25");
  it("pierwsze przejście jest odsunięte o Δi + Δu/2 i Δk + Δw, środkowe o połowę, ostatnie zostawia naddatek", () => {
    const poczatki = [0, 6, 12].map((i) => t.slice(i, i + 6));
    expect(poczatki[0]).toEqual([["R", 70.5, 7.1], ["R", 38.5, 7.1], ["F", 38.5, -17.9], ["F", 56.5, -17.9], ["F", 56.5, -37.9], ["F", 70.5, -37.9]]);
    expect(poczatki[1]).toEqual([["R", 66.5, 6.1], ["R", 34.5, 6.1], ["F", 34.5, -18.9], ["F", 52.5, -18.9], ["F", 52.5, -38.9], ["F", 66.5, -38.9]]);
    expect(poczatki[2]).toEqual([["R", 62.5, 5.1], ["R", 30.5, 5.1], ["F", 30.5, -19.9], ["F", 48.5, -19.9], ["F", 48.5, -39.9], ["F", 62.5, -39.9]]);
    expect(t.slice(18)).toEqual([["R", 62, 5]]); // powrót do punktu początkowego A
  });
  it("walidator nie bierze go za wiercenie, a na frezarce G73 dalej jest cyklem wiercenia", () => {
    expect(validate(parseProgram(GLOWA + G73 + KON, { diameterX: true }))).toEqual([]);
    const f = parseProgram("G21 G90 G94 G17\nG40 G49 G80\nG54\nT1 M06\nG00 G43 H1 Z50.\nS900 M03\nG00 X10. Y10.\nG99 G73 Z-20. R2. Q5. F90\nG80\nM05\nM30");
    expect(f.lines[7].state.cycle?.code).toBe(73);
  });
  it("brak bloków z P i Q daje błąd", () => {
    const p = parseProgram(GLOWA + "G00 X62. Z5.\nG73 U4. W2. R3\nG73 P100 Q300 U0.5 W0.1 F0.25\n" + KONTUR + KON, { diameterX: true });
    expect(p.lines.flatMap((l) => l.errors).join(" ")).toContain("Nie znaleziono bloków konturu N100–N300");
  });
});

describe("modalne dane G90, G92 i G94", () => {
  it("R z pierwszego bloku działa w następnych, aż do G00", () => {
    const s = "G00 X54. Z2.\nG90 X50. Z-30. R-4. F0.25\nX46.\nG90 X42.\nG00 X54. Z2.\nG90 X38. Z-30. F0.25";
    expect(tor(s, "X46.").slice(0, 2)).toEqual([["R", 38, 2], ["F", 46, -30]]);
    expect(tor(s, "G90 X42.").slice(0, 2)).toEqual([["R", 34, 2], ["F", 42, -30]]);
    expect(tor(s, "G90 X38. Z-30. F0.25").slice(0, 2)).toEqual([["R", 38, 2], ["F", 38, -30]]);
  });
});
