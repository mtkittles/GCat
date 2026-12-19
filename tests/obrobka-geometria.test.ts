import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { dnaWejsc, drogaZ, ruchyCyklu } from "@/lib/cykl-g83";
import { polozenieGlowicy, wyjscieWiertla } from "@/lib/obrobka-geometria";
import { parseProgram } from "@/lib/parser";
import { computeStats, segSeconds } from "@/lib/parser/stats";

/* Raport 01–09, paczka C2b: karty 06.07, 06.08 i 04.05. Tabele w artykułach porównane z rachunkiem i parserem. */

const T = "content/technologia";
const wiersze = (plik: string, caption: string) => {
  const s = readFileSync(plik, "utf8"), a = s.indexOf(`<Table caption="${caption}`);
  return s.slice(a, s.indexOf("</Table>", a)).split("\n").filter((l) => l.trim().startsWith("|")).slice(2).map((l) => l.split("|").slice(1, -1).map((x) => x.trim()));
};
const sim = (plik: string, opts = {}) => parseProgram(/<Sim [\s\S]*?```\n([\s\S]*?)```/.exec(readFileSync(plik, "utf8"))![1].replace(/^ {2}/gm, ""), opts);
const pl = (x: number, d = 1) => x.toFixed(d).replace(".", ",");

describe("wiercenie (06.07)", () => {
  it("tabela czasów cykli zgadza się z modelem G81 i G83", () => {
    const w = wiersze(`${T}/obliczenia/dobor-parametrow-wiercenia.mdx`, "Od Z10");
    expect(w).toHaveLength(4);
    for (const [cykl, wej, posuw, szybki, czas] of w) {
      const Q = Number(/Q(\d+)/.exec(cykl)?.[1] ?? 10), r = ruchyCyklu({ kod: cykl === "G81" ? 81 : 83, start: 10, R: 2, Z: -34, Q, d: 1 });
      const c = drogaZ(r, "cut"), s = drogaZ(r, "rap");
      expect([wej, posuw, szybki, czas]).toEqual([String(dnaWejsc(r).length), `${c} mm`, `${s} mm`, `${pl((c / 477 + s / 10000) * 60)} s`]);
    }
  });
  it("stożek 140° i wyjście pełnej średnicy przy Z−34", () => {
    const w = wyjscieWiertla(-34, 30, 12, 140);
    expect([w.stozek, w.wierzcholek, w.pelna].map((x) => Number(x.toFixed(3)))).toEqual([2.184, 4, 1.816]);
    expect(wyjscieWiertla(-31, 30, 12, 140).pelna).toBeLessThan(0);
    expect(wyjscieWiertla(-34, 30, 12, 118).stozek).toBeCloseTo(3.605, 3);
  });
});

describe("toczenie (06.08)", () => {
  it("obroty i czasy przejść z tabeli wychodzą z programu", () => {
    const plik = `${T}/obliczenia/dobor-parametrow-toczenia.mdx`, p = sim(plik, { diameterX: true });
    const g01 = p.segments.filter((s) => s.kind === "linear"), wzd = g01.filter((s) => s.from.x === s.to.x);
    const w = wiersze(plik, "Przejścia z programu");
    expect(w).toHaveLength(wzd.length);
    w.forEach(([d, vc, fn, n, czas], i) => {
      const D = Number(d.slice(1));
      expect(wzd[i].from.x * 2).toBe(D);
      const obr = (1000 * Number(vc)) / (Math.PI * D);
      expect(n).toBe(String(Math.round(obr)));
      expect(czas).toBe(`${pl(segSeconds(wzd[i], p))} s`);
      expect(segSeconds(wzd[i], p)).toBeCloseTo((60 * 52) / (Number(fn.replace(",", ".")) * obr), 6);
    });
    const suma = (x: typeof g01) => x.reduce((a, s) => a + segSeconds(s, p), 0), tekst = readFileSync(plik, "utf8");
    expect(tekst).toContain(`trwają ${pl(suma(wzd))} s`);
    expect(tekst).toContain(`zajmują ${pl(suma(g01))} s`);
    expect(tekst).toContain(`symulatorze ${pl(computeStats(p).seconds)} s`);
  });
});

describe("głowica (04.05)", () => {
  it("oś Y35: 15 i 5 mm zapasu, grubszy wiór na wejściu; granica przesunięcia 10 mm", () => {
    const a = polozenieGlowicy(80, 35, 60);
    expect([a.zapasWej, a.zapasWyj, a.pas]).toEqual([15, 5, 0]);
    expect(a.hWej).toBeGreaterThan(a.hWyj);
    const s = polozenieGlowicy(80, 30, 60);
    expect(s.hWej).toBeCloseTo(s.hWyj, 12);
    expect([20, 40].map((y) => polozenieGlowicy(80, y, 60).pas)).toEqual([0, 0]);
    expect([19, 41, 45].map((y) => polozenieGlowicy(80, y, 60).pas)).toEqual([1, 1, 5]);
  });
  it("program: posuw w plus X po Y35, łuk kończy się styczną +X", () => {
    const p = sim(`${T}/narzedzia/glowica-frezowa.mdx`), ost = p.segments.filter((s) => s.kind === "linear").at(-1)!;
    expect([ost.from.x, ost.from.y, ost.to.x, ost.to.y]).toEqual([-10, 35, 150, 35]);
    const l = p.segments.find((s) => s.kind === "arc") as unknown as { center: { x: number; y: number } };
    expect(l.center.x).toBeCloseTo(-10, 9);
    expect(l.center.y).toBeCloseTo(-5, 9);
  });
});
