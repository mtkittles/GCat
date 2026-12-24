/* Gwinty w widoku 3D: miejsce i średnica z toru (raport 01–09, F2c2). Parser i tor bez zmian. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { threadHoles } from "@/components/simulator/gwint3d";
import { defaultSetup, withProgramTools } from "@/components/simulator/setup";
import { PROGRAMS } from "@/content/programy";
import { simTools } from "@/lib/programLibrary";
import { parseProgram, playLength } from "@/lib/parser";

const gwinty = (src: string, postep = 1, tools?: ReturnType<typeof simTools>) => {
  const p = parseProgram(src), L = p.segments.map(playLength), s = defaultSetup("mill");
  const komentarze = Object.fromEntries([...src.matchAll(/T0?(\d+) M0?6 \(([^)]*)\)/g)].map((m) => [Number(m[1]), m[2]]));
  const setup = tools ? { ...s, tools } : withProgramTools(s, Object.keys(komentarze).map(Number), "mill", komentarze);
  return threadHoles(p, L, L.reduce((a, b) => a + b, 0) * postep, setup, "mill");
};
const glowa = "G21 G17 G90 G94 G40 G80 G54\nT1 M06 (FREZ DO GWINTOW FI8 P1.5)\nS1800 M03\nG00 X40. Y25.\nG00 Z1.\nG01 Z-6. F90.\n";

describe("gwint po frezie do gwintów", () => {
  it("jeden gwint na osi obiegu, promień = promień toru + promień freza", () => {
    const g = gwinty(`${glowa}G01 X46. F120.\nG03 I-6. J0. Z-4.5\nG03 I-6. J0. Z-3.\nG03 I-6. J0. Z-1.5\nG01 X40.\nG00 Z15.\nM30`);
    expect(g).toHaveLength(1);
    expect(g[0]).toMatchObject({ pitch: 1.5, top: 0 });
    expect(g[0].x).toBeCloseTo(40, 6); expect(g[0].y).toBeCloseTo(25, 6); expect(g[0].r).toBeCloseTo(10, 6); expect(g[0].bottom).toBeCloseTo(-6, 6);
  });
  it("przed pierwszym obiegiem nie ma gwintu; obieg z dwóch półokręgów też się liczy", () => {
    const p = `${glowa}G01 X46. F120.\nG03 X34. Y25. I-6. J0. Z-5.25\nG03 X46. Y25. I6. J0. Z-4.5\nG01 X40.\nG00 Z15.\nM30`;
    expect(gwinty(p, 0.05)).toEqual([]);
    const g = gwinty(p); expect(g).toHaveLength(1); expect(g[0].r).toBeCloseTo(10, 6);
  });
  it("sam łuk wejścia i obieg od zewnątrz (czop) nie rysują gwintu w otworze", () => {
    expect(gwinty(`${glowa}G01 X46. F120.\nG03 X40. Y31. I-6. J0.\nG00 Z15.\nM30`)).toEqual([]);
    expect(gwinty("G21 G17 G90 G94 G40 G80 G54\nT1 M06 (FREZ DO GWINTOW FI8 P1.5)\nS1800 M03\nG00 X60. Y25.\nG00 Z1.\nG01 Z-6. F90.\nG01 X50. F120.\nG02 I-10. J0. Z-7.5\nG01 X60.\nG00 Z15.\nM30")).toEqual([]);
  });
  it("programy z karty i galerii: M16 × 2 (tor R2, frez ⌀12) i M24 × 2 (tor R4, frez ⌀16)", () => {
    const mdx = readFileSync("content/technologia/narzedzia/frez-do-gwintow.mdx", "utf8");
    const sims = [...mdx.matchAll(/<Sim mode="mill"[^>]*>\s*```\n([\s\S]*?)\n\s*```/g)].map((m) => m[1].replace(/^ {2}/gm, ""));
    expect(sims.length).toBeGreaterThan(1);
    for (const s of sims) { const g = gwinty(s); expect(g).toHaveLength(1); expect(g[0].x).toBeCloseTo(30, 3); expect(g[0].y).toBeCloseTo(30, 3); expect(g[0].r).toBeCloseTo(8, 3); }
    const m24 = PROGRAMS.find((x) => x.slug === "gwint-frezem")!, g = gwinty(m24.src, 1, simTools(m24));
    expect(g).toHaveLength(1); expect(Math.hypot(g[0].x, g[0].y)).toBeLessThan(1e-3); expect(g[0].r).toBeCloseTo(12, 6);
  });
  it("gwintownik bez zmian: oś w punkcie toru, promień narzędzia", () => {
    const g = gwinty("G21 G17 G90 G94 G40 G80 G54\nT3 M06 (GWINTOWNIK M10X1.5)\nS400 M03\nG00 X30. Y20.\nG00 Z5.\nG84 X30. Y20. Z-15. R5. F600.\nG80\nG00 Z50.\nM30");
    expect(g).toHaveLength(1); expect(g[0]).toMatchObject({ x: 30, y: 20, r: 5 });
  });
});
