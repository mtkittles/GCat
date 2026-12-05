import { describe, expect, it } from "vitest";
import { checkExercise } from "@/lib/checker";
import { exerciseBySlug } from "@/lib/content";

/* Pakiet G: protokół toru — miejsca odchyłek i blok odpowiedzialny za brak fragmentu. */
const ex = exerciseBySlug("pierwszy-ruch")!;
const spec = { mode: ex.mode, reference: ex.reference, tolerance: ex.tolerance, requireCodes: ex.requireCodes, maxCutLength: ex.maxCutLength };
const lineOf = (src: string, text: string) => src.split("\n").findIndex((l) => l.trim() === text);

describe("checkExercise — geometria odchyłek", () => {
  it("Y45 zamiast Y50: brak od X80 Y45 do X0 Y45, odchyłka 5 mm, winny blok G01 Y45.", () => {
    const r = checkExercise(ex.starter, spec);
    const g = r.geo!;
    expect(r.passed).toBe(false);
    expect(g.miss.dev).toBeCloseTo(5, 2);
    expect(g.miss.from).toMatchObject({ x: 80, y: 45 });
    expect(g.miss.to).toMatchObject({ x: 0, y: 45 });
    expect(g.miss.line).toBe(lineOf(ex.starter, "G01 Y45."));
    expect(g.out.dev).toBeCloseTo(5, 2);
    expect(g.miss.runs).toHaveLength(1);
    expect(g.lines).toContain(lineOf(ex.starter, "G01 Y45."));
  });

  it("poprawny program: bez odchyłek i bez fragmentów do podświetlenia", () => {
    const r = checkExercise(ex.starter.replace("G01 Y45.", "G01 Y50."), spec);
    expect(r.passed).toBe(true);
    expect(r.geo!.miss.runs).toHaveLength(0);
    expect(r.geo!.out.runs).toHaveLength(0);
    expect(r.geo!.lines).toEqual([]);
  });

  it("tor poza wymaganym (X85 zamiast X80): punkt największej odchyłki w X85 Y0, blok G01 X85. F400", () => {
    const src = ex.starter.replace("G01 X80. F400", "G01 X85. F400");
    const g = checkExercise(src, spec).geo!;
    expect(g.out.dev).toBeCloseTo(5, 2);
    expect(g.out.at).toMatchObject({ x: 85, y: 0 });
    expect(g.out.line).toBe(lineOf(src, "G01 X85. F400"));
  });

  it("program bez ruchu roboczego: brak geometrii (protokół pokazuje brakujący krok)", () => {
    const src = ex.starter.split("\n").filter((l) => !l.startsWith("G01")).join("\n");
    const r = checkExercise(src, spec);
    expect(r.geo).toBeUndefined();
    expect(r.passed).toBe(false);
  });
});
