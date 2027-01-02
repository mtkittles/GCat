// @vitest-environment happy-dom
import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import AdresyG71 from "@/components/karta/AdresyG71";
import KonturG71 from "@/components/karta/KonturG71";
import { bloki, KONTURY, program, przebieg, warstwy, type KluczKonturu } from "@/lib/kontur-g71";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

/* Karta G71 G70 i lekcja T5.1: punkty z rysunku, bloki konturu i program muszą mówić to samo co symulator. */
const KLUCZE = Object.keys(KONTURY) as KluczKonturu[];
const linie = (k: KluczKonturu) => parseProgram(program(KONTURY[k]), { diameterX: true }).lines;
const sred = (v: number) => +(v * 2).toFixed(2);

describe("kontur dla G71 i G70", () => {
  it.each(KLUCZE)("%s: każdy blok kończy się w swoim punkcie, a pierwszy i ostatni mają numery z P i Q", (k) => {
    const b = bloki(KONTURY[k]), l = linie(k), od = l.findIndex((x) => x.raw.startsWith("N100 "));
    expect(b[0]).toMatch(/^N100 G00 X[\d.]+$/); expect(b[b.length - 1]).toMatch(/^N200 X[\d.]+$/);
    KONTURY[k].punkty.forEach((p, i) => {
      const s = l[od + i].segments.at(-1)!;
      // naddatku tu nie ma: bloki konturu wykonuje dopiero G70
      if (!KONTURY[k].korekcja) { expect(sred(s.to.x), b[i]).toBeCloseTo(p.x, 2); expect(s.to.z, b[i]).toBeCloseTo(p.z, 2); }
    });
    expect(validate(parseProgram(program(KONTURY[k]), { diameterX: true }))).toEqual([]);
  });
  it("typ I: pierwszy blok tylko w X, średnica zmienia się w jedną stronę, Z nie wraca", () => {
    for (const k of KLUCZE) {
      const { punkty: p, otwor, start } = KONTURY[k], zn = otwor ? -1 : 1;
      expect(p[0].z).toBe(start.z); expect(p[p.length - 1].x).toBe(start.x);
      for (let i = 1; i < p.length; i++) { expect((p[i].x - p[i - 1].x) * zn, k).toBeGreaterThanOrEqual(0); expect(p[i].z, k).toBeLessThanOrEqual(p[i - 1].z); }
      expect(Math.sign(KONTURY[k].cykl.naddX)).toBe(zn);
    }
  });
  it("łuki R3: średnica zmienia się o 6 mm, Z o 3 mm", () => {
    KONTURY.promienie.punkty.forEach((p, i, a) => { if (p.luk) { expect(p.x - a[i - 1].x).toBe(2 * p.luk.r); expect(a[i - 1].z - p.z).toBe(p.luk.r); } });
  });
  it("faza zaczyna się na przedłużeniu: 2 mm w Z to 4 mm na średnicy", () => {
    const [a, b] = KONTURY.faza.punkty; expect(b.x - a.x).toBe(2 * (a.z - b.z));
  });
  it("przejścia i ruch na grafice są takie jak w symulatorze", () => {
    const g71 = linie("stopnie").find((l) => l.raw.startsWith("G71 P"))!, w = warstwy(KONTURY.stopnie);
    const zSym = g71.segments.filter((s) => s.kind === "linear" && Math.abs(s.from.x - s.to.x) < 1e-6).slice(0, 7).map((s) => [sred(s.to.x), +s.to.z.toFixed(2)]);
    expect(w.map((x) => [x.x, +x.z.toFixed(2)])).toEqual(zSym); expect(w.map((x) => x.x)).toEqual([58, 54, 50, 46, 42, 38, 34]);
    const ruchy = przebieg(KONTURY.stopnie).filter((r) => r.faza !== "wykonczenie").map((r) => [r.do.x, +r.do.z.toFixed(2), r.roboczy]);
    expect(ruchy).toEqual(g71.segments.map((s) => [sred(s.to.x), +s.to.z.toFixed(2), s.kind === "linear"]));
  });
});

describe("grafiki", () => {
  const rysuj = (C: typeof AdresyG71) => { const el = document.createElement("div"); document.body.append(el); act(() => createRoot(el).render(createElement(C))); return el; };
  const klik = (b: Element) => act(() => (b as HTMLElement).click());
  it("dotknięty adres zaznacza się w każdym bloku, w którym występuje", () => {
    const el = rysuj(AdresyG71), wcisniete = () => [...el.querySelectorAll(".kg-prog [aria-pressed=true]")].map((b) => b.textContent);
    expect(wcisniete()).toEqual(["P100", "N100", "P100"]);
    klik(el.querySelector('[aria-label="Q200 w bloku drugim G71"]')!); expect(wcisniete()).toEqual(["Q200", "N200", "Q200"]);
    klik(el.querySelector('[aria-label="U0.5 w bloku drugim G71"]')!); expect(wcisniete()).toEqual(["U0.5"]); expect(el.textContent).toContain("0,25 mm na stronę");
  });
  it("kontur: wybór przykładu i bloku zmienia zapis, opis i wymiary", () => {
    const el = rysuj(KonturG71); expect(el.querySelectorAll(".kg-prog li").length).toBe(5);
    klik([...el.querySelectorAll("[role=radio]")].find((b) => b.textContent === "Promienie")!); expect(el.querySelectorAll(".kg-prog li").length).toBe(7);
    klik(el.querySelectorAll(".kg-prog button")[2]); expect(el.querySelector(".kg-prog .is-on code")!.textContent).toBe("G02 X36. Z-20. R3."); expect(el.querySelector("svg[role=img]")!.textContent).toContain("⌀36");
  });
});
