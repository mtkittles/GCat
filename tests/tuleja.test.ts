// @vitest-environment happy-dom
/* Tuleja z pręta ⌀40 (raport 01–09, E8a: karty 04.15–04.16): wspólny program, rachunki, grafiki. */
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { DosuwGwintu, PrzecinanieTulei, PrzekrojOtworu, SynchronizacjaG32, TorZewnetrzny } from "@/components/technologia/interaktywne-tuleja";
import { PRZEJSCIA_G32, programDo, programG32 } from "@/content/tulejaM36";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { czasOdcinka, d2Metr, granicaLimitu, hTeor, katWzniosu, obrotyG96, obrotyRozbiegu, poziomyG71, przecinanie, przejsciaG32, przeswit, rKonturu, tabelaWytaczania, vcNa, vfGwint, wiertlo, zPrzecinania } from "@/lib/tuleja";

const sims = (plik: string) => [...readFileSync(`content/technologia/narzedzia/${plik}.mdx`, "utf8").matchAll(/<Sim mode="lathe"[^>]*>\s*```\n([\s\S]*?)\n\s*```/g)]
  .map((m) => m[1].split("\n").map((l) => l.replace(/^ {2}/, "")).join("\n"));
const sim = (plik: string) => sims(plik)[0];
const lathe = (src: string) => parseProgram(src, { diameterX: true });

describe("wspólny program tulei", () => {
  it("karty pokazują program do swojej operacji", () => {
    expect(sim("noz-tokarski-zewnetrzny")).toBe(programDo("zewnetrzne"));
    expect(sim("noz-tokarski-wewnetrzny")).toBe(programDo("wytaczanie"));
    expect(sim("przecinak")).toBe(programDo("przeciecie"));
    expect(sims("noz-do-gwintow")).toEqual([programG32(), programDo("gwint")]);
  });
  it("parser i walidator bez uwag", () => {
    for (const src of [programDo("zewnetrzne"), programDo("wytaczanie"), programDo("przeciecie"), programG32()]) {
      const p = lathe(src);
      expect(p.lines.flatMap((l) => l.errors)).toEqual([]); expect(validate(p)).toEqual([]);
    }
  });
  it("G42 włącza ruch niezerowej długości z wolnej przestrzeni, G40 po G70", () => {
    const src = programDo("zewnetrzne"), linie = src.split("\n"), i42 = linie.indexOf("G42 G00 X42. Z2.");
    expect(linie[i42 - 1]).toBe("G00 X50. Z5."); expect(linie[i42 + 1]).toBe("G70 P10 Q20"); expect(linie[i42 + 2]).toMatch(/^G40 /);
    const blokiPQ = src.slice(src.indexOf("N10"), src.indexOf("N20")); expect(blokiPQ).not.toMatch(/G4[012]/);
  });
  it("planowanie kończy się 0,8 mm za osią (X−1,6), wiertło do Z−35, wytaczak do Z−30 z odsunięciem 0,5 na stronę", () => {
    const src = programDo("wytaczanie");
    expect(src).toContain("G01 X-1.6 F0.15"); expect(src).toContain("G01 Z-35. F0.1"); expect((src.match(/G01 Z-30\./g) ?? []).length).toBe(3);
    expect(src).toMatch(/G01 X22\.\nG00 Z2\./);
  });
});

describe("E8b: rowek, gwint, przecięcie", () => {
  it("G76 i G32 kończą każde przejście na Z−21,5 w rowku, dno ⌀34,12", () => {
    for (const src of [programDo("gwint"), programG32()]) {
      const g = lathe(src).segments.filter((x) => x.kind === "linear" && x.to.z === -21.5 && x.from.z > 4);
      expect(g.length).toBe(6); expect(Math.min(...g.map((x) => x.to.x)) * 2).toBeCloseTo(34.12, 6);
    }
  });
  it("przejścia G32: X = 36 − 2a, Z = 5 − a · tg 29°, zgodne z programem", () => {
    expect(przejsciaG32().map((p) => [p.x, p.z])).toEqual(PRZEJSCIA_G32.map(([x, z]) => [x, z]));
    expect(programG32()).not.toMatch(/G00 X3\d\.\d+ Z/);
  });
  it("rowek Z−20…Z−23 ⌀33 lewym narożem na Z−23; przecięcie Z−43 + 3 = Z−40", () => {
    const src = programDo("przeciecie");
    expect(src).toMatch(/G00 Z-23\.\nG00 X40\.\nG01 X33\. F0\.05/); expect(src).toMatch(/G00 Z-43\.\nG01 X4\. F0\.1\nG01 X1\. F0\.025/);
    expect(zPrzecinania(-40, 3, "lewe")).toBe(-43); expect(zPrzecinania(-40, 3, "prawe")).toBe(-40);
  });
  it("przecinanie: 955 / 2500 / 2500 obr/min, 120 / 31,42 / 7,85 m/min, 60 obrotów w 1,44 s", () => {
    expect([40, 4, 1].map((x) => Math.round(przecinanie(x).n))).toEqual([955, 2500, 2500]);
    expect(przecinanie(4).vc).toBeCloseTo(31.42, 2); expect(przecinanie(1).vc).toBeCloseTo(7.85, 2); expect(przecinanie(4).f).toBe(0.025);
    expect(obrotyG96(120, 4, Infinity)).toBeCloseTo(9549.3, 1); expect(granicaLimitu(120, 2500)).toBeCloseTo(15.28, 2);
    expect(czasOdcinka(4, 1, 0.025, 2500)).toEqual({ obr: 60, s: 1.44 });
  });
  it("gwint: d2 35,026, φ 0,78°, ISCAR 2,48°, vf 1200 i 2400, rozbieg 3,33 obr.", () => {
    expect(d2Metr(36, 1.5)).toBeCloseTo(35.026, 3); expect(katWzniosu(1.5, d2Metr(36, 1.5))).toBeCloseTo(0.78, 2); expect(katWzniosu(2.5, 18.376)).toBeCloseTo(2.48, 2);
    expect(vfGwint(800, 1.5)).toBe(1200); expect(vfGwint(800, 1.5, 2)).toBe(2400); expect(obrotyRozbiegu(5, 1.5)).toBeCloseTo(3.33, 2);
  });
});

describe("rachunki", () => {
  it("obroty G96 S200 na ⌀40/⌀38/⌀36, limit poniżej ⌀21,22, h = 3,52 µm", () => {
    expect([40, 38, 36].map((d) => Math.round(obrotyG96(200, d, 3000)))).toEqual([1592, 1675, 1768]);
    expect(granicaLimitu(200, 3000)).toBeCloseTo(21.22, 2); expect(hTeor(0.15, 0.8)).toBeCloseTo(3.516, 3);
  });
  it("faza X30 Z2 → X36 Z−1: na Z0 średnica 34, czyli 1 mm promieniowo i 1 mm osiowo", () => {
    expect(rKonturu(0) * 2).toBeCloseTo(34, 9); expect(rKonturu(-1) * 2).toBeCloseTo(36, 9);
  });
  it("G71: poziomy co 2 mm od X42 do konturu z naddatkiem 0,2/0,1", () => {
    expect(poziomyG71()).toEqual([{ r: 19, z: -23.7 }, { r: 17, z: 0.3 }]);
  });
  it("wiertło ⌀20 do Z−35: 140° → pełne do Z−31,36; 118° → Z−28,99 i ⌀16,64 na Z−30 (ap 3,18)", () => {
    expect(wiertlo(20, 140, -35).pelnaDo).toBeCloseTo(-31.36, 2);
    const w = wiertlo(20, 118, -35); expect(w.pelnaDo).toBeCloseTo(-28.99, 2); expect(w.srednicaNa(-30)).toBeCloseTo(16.64, 2);
    expect(11.5 - w.srednicaNa(-30) / 2).toBeCloseTo(3.18, 2); expect(vcNa(20, 1200)).toBeCloseTo(75.4, 1);
  });
  it("tabela wytaczania: 2491/2238/2204 obr/min, vf 374/336/176, limit poniżej ⌀22,92", () => {
    const t = tabelaWytaczania();
    expect(t.map((r) => Math.round(r.n))).toEqual([2491, 2238, 2204]); expect(t.map((r) => Math.round(r.vf))).toEqual([374, 336, 176]);
    expect(t.map((r) => r.ap)).toEqual([1.5, 1.3, 0.2]); expect(granicaLimitu(180, 2500)).toBeCloseTo(22.92, 2);
  });
  it("A16R-SDUCR 07 w ⌀20: prześwit 2,5 mm na ⌀23, 2 mm po odsunięciu", () => {
    expect(przeswit(23, 20).przeciwna).toBeCloseTo(2.5, 9); expect(przeswit(22, 20).przeciwna).toBeCloseTo(2, 9);
  });
});

describe("grafiki", () => {
  let root: Root | null = null, el: HTMLDivElement | null = null;
  beforeAll(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  });
  afterEach(() => { act(() => root?.unmount()); el?.remove(); root = null; el = null; });
  const render = (n: React.ReactElement) => { el = document.createElement("div"); document.body.append(el); root = createRoot(el); act(() => root!.render(n)); return el; };
  const klik = (e: HTMLElement, txt: string) => { const b = [...e.querySelectorAll("button")].find((x) => x.textContent === txt)!; act(() => b.click()); };

  it("tor: pytanie o koniec planowania, X w średnicy i promieniu, G42 w etapie G70", () => {
    const e = render(createElement(TorZewnetrzny));
    expect(e.textContent).toContain("⌀−1,60 · R −0,80"); klik(e, "0,8 mm za osią"); expect(e.textContent).toContain("Tak. X podaje średnicę");
    klik(e, "4. G70"); expect(e.textContent).toContain("G42, środek naroża");
  });
  it("przecinanie, G32 i dosuw: odczyty", () => {
    const e = render(createElement(PrzecinanieTulei)); expect(e.textContent).toContain("Z−43"); expect(e.textContent).toContain("⌀1,00 · R 0,50");
    klik(e, "Prawe naroże"); expect(e.textContent).toContain("Z−40");
    act(() => root!.unmount()); el!.remove();
    const g = render(createElement(SynchronizacjaG32)); expect(g.textContent).toContain("1200 mm/min"); klik(g, "2 (skok 3)"); expect(g.textContent).toContain("2400 mm/min");
    act(() => root!.unmount()); el!.remove();
    const d = render(createElement(DosuwGwintu)); expect(d.textContent).toContain("0,94 mm"); klik(d, "2"); expect(d.textContent).toContain("0,19 mm");
  });
  it("przekrój: 118° pokazuje miejscowe ap 3,18 mm", () => {
    const e = render(createElement(PrzekrojOtworu)); expect(e.textContent).toContain("Z−31,36");
    klik(e, "118°"); expect(e.textContent).toContain("3,18 mm"); klik(e, "⌀26"); expect(e.textContent).toContain("X26,0 → X25,0");
  });
});
