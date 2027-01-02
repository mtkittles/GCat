// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import CyklProsty from "@/components/karta/CyklProsty";
import StozekR from "@/components/karta/StozekR";
import { czoloBezRozbiegu, PROSTE, programProsty, rStozka, STOZEK, type KluczProsty } from "@/lib/cykle-proste";
import { ruchy } from "@/lib/material-toczenia";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

/* Karta G90 G92 G94 (tokarka): jeden blok to cztery ruchy, R stożka od punktu początkowego. */
const karta = readFileSync("content/kody/g90-g94-t.mdx", "utf8"), czysta = karta.replace(/^ +/gm, "");
const KL = Object.keys(PROSTE) as KluczProsty[], cykl = (k: KluczProsty) => { const p = PROSTE[k]; return ruchy(programProsty(p), p.bloki[0], p.bloki[p.bloki.length - 1]); };

describe("G90, G92, G94", () => {
  it.each(KL)("%s: każdy blok to cztery ruchy i powrót do punktu początkowego, program bez uwag", (k) => {
    const p = PROSTE[k], r = cykl(k); expect(r.length).toBe(4 * p.bloki.length);
    p.bloki.forEach((_, i) => { expect(r[4 * i].od).toEqual(p.start); expect(r[4 * i + 3].do).toEqual(p.start); expect(r.slice(4 * i, 4 * i + 4).map((x) => x.roboczy)).toEqual([false, true, k !== "gwint", false]); });
    expect(validate(parseProgram(programProsty(p), { diameterX: true }))).toEqual([]);
  });
  it("zapis bez cyklu z tabeli daje ten sam tor", () => {
    const g = "G18 G21 G40 G80 G99\nG54\nT0101\nG97 S800 M03\nG00 X62. Z2.\n", tor = (s: string) => parseProgram(g + s, { diameterX: true }).segments.slice(1).map((x) => [+(x.to.x * 2).toFixed(3), x.to.z, x.kind]);
    expect(tor("G90 X56. Z-40. F0.25")).toEqual(tor("G00 X56.\nG01 Z-40. F0.25\nX62.\nG00 Z2.")); expect(tor("G90 U-6. W-42. F0.25")).toEqual(tor("G90 X56. Z-40. F0.25"));
  });
  it("R stożka: rachunek z karty i średnica na czole po ostatnim przejściu", () => {
    expect([rStozka(2), rStozka(8), rStozka(8, { d0: 48, d1: 40, l: 20 })]).toEqual([-4.4, -5.6, 5.6]); expect(czoloBezRozbiegu(2)).toBeCloseTo(40.727, 3); expect(karta).toContain("⌀40,73"); expect(karta).toContain("−4 · 22 : 20 = −4,4 mm");
    const s = cykl("stozek")[9], x0 = s.od.x + ((s.do.x - s.od.x) * (0 - s.od.z)) / (s.do.z - s.od.z); expect(x0).toBeCloseTo(STOZEK.d0, 2); expect(s.do).toEqual({ x: STOZEK.d1, z: -STOZEK.l });
  });
  it("gwint M30 × 1,5 ma rozkład głębokości jak M20 × 1,5 w lekcji T7.2", () => {
    const t72 = readFileSync("src/content/nauka/t7-2.ts", "utf8"), x = PROSTE.gwint.bloki.map((b) => +b.match(/X([\d.]+)/)![1]); expect(x).toEqual([29.55, 29.18, 28.84, 28.57, 28.35, 28.16]);
    for (const v of x) expect(t72).toContain(`X${+(v - 10).toFixed(2)}`);
  });
  it("programy stożka i gwintu z biblioteki są na karcie", () => { for (const k of ["stozek", "gwint"] as const) expect(czysta.includes(programProsty(PROSTE[k])), k).toBe(true); });
});

describe("grafiki", () => {
  const rysuj = (C: typeof CyklProsty) => { const el = document.createElement("div"); document.body.append(el); act(() => createRoot(el).render(createElement(C))); return el; };
  const klik = (b: Element) => act(() => (b as HTMLElement).click()), radio = (el: Element, t: string) => [...el.querySelectorAll("[role=radio]")].find((b) => b.textContent === t)!;
  it("wybór cyklu i bloku zmienia opis czterech ruchów", () => {
    const el = rysuj(CyklProsty), dd = () => [...el.querySelectorAll("dd")].map((x) => x.textContent); expect(dd()).toEqual(["na X56", "do Z−40", "na X62", "na Z2"]);
    klik(radio(el, "G94, czoło")); klik(el.querySelectorAll(".kg-prog button")[1]); expect(dd()).toEqual(["na Z−4", "do X24", "na Z2", "na X62"]);
    klik(radio(el, "G92, gwint")); expect(el.textContent).toContain("szybkie wyjście"); expect(el.querySelectorAll(".kg-prog button").length).toBe(6);
  });
  it("stożek: blok i średnica na czole zależą od sposobu liczenia R", () => {
    const el = rysuj(StozekR); expect(el.textContent).toContain("G90 X48. Z-20. R-4.4 F0.25"); klik(radio(el, "tylko z rysunku")); expect(el.textContent).toContain("⌀40,73 zamiast ⌀40"); klik(radio(el, "maleje")); expect(el.textContent).toContain("G90 X40. Z-20. R4. F0.25");
  });
});
