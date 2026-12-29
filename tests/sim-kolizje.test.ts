import { describe, expect, it } from "vitest";
import { programBySlug } from "@/content/programy";
import { simTools } from "@/lib/programLibrary";
import { parseProgram, playLength } from "@/lib/parser";
import { kontrola } from "../scripts/lib/kontrola-kolizji";
import { defaultSetup, makeTool, MILL_TOOLS, type Stock, type Tool } from "@/components/simulator/setup";
import { kolizjeOdRazu } from "@/components/simulator/kolizje";
import { narzedzie3d } from "@/components/simulator/narzedzia3d";
import { oprawkaNarzedzia } from "@/components/simulator/wysieg";

const PLYTA = { x: 100, y: 60, z: 40, ox: 0, oy: 0, oz: 40 };
const frez = (src: string, tools?: Record<number, Tool>, stock: Partial<Stock> | undefined = PLYTA) => kontrola(parseProgram(src), { src, mode: "mill", stock, tools: tools ?? { 1: { ...makeTool("endmill"), d: 10 } } });
const tok = (src: string, tools?: Record<number, Tool>, stock: Partial<Stock> | undefined = { d: 40, len: 60 }) => kontrola(parseProgram(src, { diameterX: true }), { src, mode: "lathe", stock, tools: tools ?? { 101: makeTool("turning") } });
const G = "G90 G17 G54\nT1 M06\nS2000 M03\nG00 X20 Y30\nG00 Z5\n";

describe("kolizje: frezarka", () => {
  it("G00 przez pełny materiał to błąd z miejscem pierwszego styku", () => {
    const k = frez(`${G}G01 Z-3 F100\nG00 X80\nG00 Z50\nM30`);
    expect(k).toHaveLength(1);
    expect(k[0]).toMatchObject({ line: 6, level: "error", rodzaj: "material", stop: true });
    // frez ⌀10 stoi w zrobionym przez siebie otworze, więc wchodzi w ściankę zaraz po ruszeniu
    expect(k[0].a.x).toBeGreaterThan(20); expect(k[0].a.x).toBeLessThan(23); expect(k[0].do).toBeGreaterThan(k[0].od + 50);
  });
  it("G00 w gotowym rowku jest dozwolony, a w pionie w pełny materiał nie", () => {
    expect(frez(`${G}G01 Z-3 F100\nG01 X80 F300\nG00 X20\nG00 Z50\nM30`)).toEqual([]);
    const k = frez(`${G}G00 Z-4\nG01 X80 F300\nG00 Z50\nM30`);
    expect(k.map((x) => [x.line, x.rodzaj])).toEqual([[5, "material"]]);
    expect(k[0].a.z).toBeLessThan(0); expect(k[0].a.z).toBeGreaterThan(-1.5);
  });
  it("szybki ruch obok detalu na głębokości nie jest kolizją", () => {
    expect(frez(`${G}G00 Y-20\nG00 Z-10\nG00 X90\nG00 Z50\nM30`)).toEqual([]);
  });
  it("położenie startowe jest nieznane: pierwszy dojazd od zera leżącego w detalu nie jest kolizją", () => {
    const src = "G90 G54\nT1 M06\nS2000 M03\nG00 X20 Y0\nG00 Z30\nG01 Z18 F100\nG00 Z50\nM30";
    expect(frez(src, undefined, { x: 100, y: 60, z: 40, ox: 50, oy: 30, oz: 20 })).toEqual([]);
  });
  it("oprawka: głębiej niż wysięg to uwaga, która zatrzymuje raz", () => {
    const t = { 1: { ...makeTool("endmill"), d: 10, len: 12 } }, op = oprawkaNarzedzia(t[1])!;
    expect(op.wys).toBeCloseTo(24.5, 6);
    const k = frez(`${G}G01 Z-10 F100\nG01 X40\nG01 Z-20\nG01 X60\nG01 Z-30\nG01 X70\nG01 X80\nG00 Z50\nM30`, t).filter((x) => x.rodzaj === "oprawka");
    expect(k[0]).toMatchObject({ level: "warn", stop: true, line: 9 });
    expect(k[0].a.z).toBeCloseTo(-24.6, 1);
    expect(k.slice(1).every((x) => !x.stop)).toBe(true);
  });
  it("długość ostrza: praca głębiej niż ostrze to uwaga bez zatrzymania", () => {
    const k = frez(`${G}G01 Z-15 F100\nG01 X80\nG00 Z50\nM30`, { 1: { ...makeTool("endmill"), d: 10, len: 12 } });
    expect(k.map((x) => [x.rodzaj, x.level, x.stop])).toEqual([["ostrze", "warn", false], ["ostrze", "warn", false]]);
    expect(k[1].msg).toMatch(/T01 pracuje na głębokości 15 mm, a ostrze ma 12 mm/);
    // warstwami: materiał nad ostrzem już zebrany
    expect(frez(`${G}G01 Z-10 F100\nG01 X80\nG01 X20\nG01 Z-15\nG01 X80\nG00 Z50\nM30`, { 1: { ...makeTool("endmill"), d: 10, len: 12 } })).toEqual([]);
  });
  it("półfabrykat zgadywany z toru: przy brzegu cisza, w środku detalu alarm", () => {
    const rama = "G01 X0 Y0 F500\nG01 X100\nG01 Y60\nG01 X0\nG01 Y0\n";
    const wokol = `G90 G54\nT1 M06\nS1 M03\nG00 X-20 Y-20\nG00 Z5\nG00 Z-3\n${rama}G00 X-20 Y-20\nG00 Z50\nM30`;
    const p = parseProgram(wokol), s = defaultSetup("mill");
    expect(kolizjeOdRazu({ program: p, segments: p.segments, lengths: p.segments.map(playLength), setup: s, mode: "mill" })).toEqual([]);
    const zle = parseProgram(wokol.replace("G00 X-20 Y-20\nG00 Z50", "G00 X50 Y30\nG00 Z50"));
    expect(kolizjeOdRazu({ program: zle, segments: zle.segments, lengths: zle.segments.map(playLength), setup: s, mode: "mill" }).map((x) => x.line)).toEqual([11]);
  });
  it("wysięg i oprawka liczone bez bryły zgadzają się z rysowanym narzędziem", () => {
    for (const k of MILL_TOOLS) for (const d of [4, 10, 16]) for (const len of [12, 40]) {
      const t = { ...makeTool(k), d, ...(k === "tslot" ? {} : { len }) }, op = oprawkaNarzedzia(t); if (!op) continue;
      if (k === "drill" && len < d) continue; // wiertło rysuje co najmniej cały stożek
      expect(Math.abs(op.wys - narzedzie3d(t, "mill").wys), `${k} ${d} ${len}`).toBeLessThan(0.02 * d + 0.05);
    }
  });
});

describe("kolizje: tokarka", () => {
  const T = "G18 G90\nT0101\nG97 S800 M03\nG00 X44 Z2\n";
  it("G00 przez pręt to błąd, a po toczeniu ta sama droga jest wolna", () => {
    const k = tok(`${T}G00 X30\nG00 Z-20\nG00 X44\nG01 X43 F0.2\nG00 Z5\nM30`);
    expect(k[0]).toMatchObject({ line: 5, level: "error", rodzaj: "material", stop: true }); expect(k[0].a.z).toBeCloseTo(0, 0);
    expect(tok(`${T}G01 X30 F0.2\nG01 Z-20\nG00 X44\nG00 Z2\nG00 X31\nG00 Z-15\nG00 X44\nM30`).filter((x) => x.rodzaj === "material")).toEqual([]);
  });
  it("uderzenie w szczęki ma miejsce na drodze programu i zatrzymuje raz", () => {
    const k = tok(`${T}G01 X38 F0.2\nG01 Z-65\nG00 X44\nG00 Z2\nM30`).filter((x) => x.rodzaj === "oprzyrzad");
    expect(k.map((x) => x.line)).toEqual([5, 6, 7]); expect(k.map((x) => x.stop)).toEqual([true, false, false]);
    expect(k[0].a.z).toBeLessThan(-59); expect(k[0].a.z).toBeGreaterThan(-65);
  });
  it("trzonek wytaczaka w za małym otworze to uwaga", () => {
    const t = { 101: { ...makeTool("drill"), d: 12 }, 202: makeTool("boring") };
    const src = "G18 G90\nT0101\nG97 S800 M03\nG00 X0 Z2\nG01 Z-30 F0.1\nG00 Z5\nT0202\nG00 X13 Z2\nG01 Z-15 F0.1\nG00 X11\nG00 Z5\nM30";
    const k = tok(src, t); expect(k[0]).toMatchObject({ rodzaj: "oprawka", level: "warn" });
    expect(tok(src.replace("X13 Z2", "X21 Z2").replace("X11", "X19"), { 101: { ...makeTool("drill"), d: 20 }, 202: makeTool("boring") })).toEqual([]);
  });
});

describe("kolizje: 4. oś i 5 osi", () => {
  it("za nisko w czasie dojazdu nad wałkiem i za szybki obrót stołu", () => {
    const w = programBySlug("walek-4-os")!, nz = { mode: w.mode, stock: w.stock, tools: simTools(w) };
    expect(kontrola(parseProgram(w.src), { src: w.src, ...nz })).toEqual([]);
    const zle = w.src.replace("G00 X56. A0", "G00 Z-2.\nG00 X56. A0");
    expect(kontrola(parseProgram(zle), { src: zle, ...nz }).some((x) => x.rodzaj === "material")).toBe(true);
    const k = programBySlug("kostka-os-a")!, bezOdjazdu = k.src.replace(/G00 Z40\. \(ODJAZD PRZED OBROTEM\)/, "G00 Z19.");
    expect(bezOdjazdu).not.toBe(k.src);
    const r = kontrola(parseProgram(bezOdjazdu), { src: bezOdjazdu, mode: k.mode, stock: k.stock, tools: simTools(k) });
    expect(r.some((x) => x.rodzaj === "material" && x.level === "error")).toBe(true);
  });
});
