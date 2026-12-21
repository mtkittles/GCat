// @vitest-environment happy-dom
/* Gwinty (raport 01–09, E7b: karty 04.11–04.12): głębokość G84, posuw, wspólny program, tor osi freza i pierwszy kontakt. */
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { PosuwGwintowania, PrzekrojGwintu, TorFrezaGwint } from "@/components/technologia/interaktywne-gwinty";
import { programDo } from "@/content/otworM10";
import { czasPosuwu, obrotyNaObieg, pierwszyKontakt, pierwszyPelny, posuwG84, posuwSrodka, promienToru, punkt, wciecie, zKonca } from "@/lib/gwinty";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

const sims = (plik: string) => [...readFileSync(`content/technologia/narzedzia/${plik}.mdx`, "utf8").matchAll(/<Sim mode="mill"[^>]*>\s*```\n([\s\S]*?)\n\s*```/g)].map((m) => m[1].split("\n").map((l) => l.replace(/^ {2}/, "")).join("\n"));

describe("gwintownik", () => {
  it("Zk: −27,5 dla przelotowego z nakrojem B, −19,5 dla nieprzelotowego z C; pierwszy pełny ząb na spodzie płyty", () => {
    expect(zKonca(20, 5, 1.5)).toBe(-27.5); expect(zKonca(15, 3, 1.5)).toBe(-19.5); expect(pierwszyPelny(-27.5, 5, 1.5)).toBe(-20);
  });
  it("posuw: G94 600 mm/min, G95 1,5 mm/obr, 3,25 s na 32,5 mm", () => {
    expect(posuwG84("G94", 400, 1.5)).toBe(600); expect(posuwG84("G95", 400, 1.5)).toBe(1.5); expect(czasPosuwu(32.5, 400, 1.5)).toBeCloseTo(3.25, 9);
  });
  it("karta pokazuje cały wspólny program, parser bez ostrzeżeń, G84 schodzi do Z−27,5 i wraca do R5", () => {
    expect(sims("gwintownik")).toEqual([programDo("gwintowanie")]);
    const p = parseProgram(programDo("gwintowanie")); expect(validate(p)).toEqual([]);
    const g84 = p.segments.filter((s) => s.st?.tool === 3 && s.kind === "linear");
    expect(Math.min(...g84.map((s) => s.to.z))).toBe(-27.5); expect(g84.at(-1)!.to.z).toBe(5);
  });
});

describe("frez do gwintów", () => {
  it("A = 2, posuw osi 133 przy 4 ostrzach, ok. 100 przy 3; ok. 251 obrotów na obieg", () => {
    expect(promienToru(16, 12)).toBe(2); expect(Math.round(posuwSrodka(0.05 * 4 * 2653, 16, 12))).toBe(133); expect(Math.round(posuwSrodka(0.05 * 3 * 2654, 16, 12))).toBe(100);
    expect(Math.round(obrotyNaObieg(2, 133, 2653))).toBe(251);
  });
  it("tor z karty: pierwszy kontakt na prostej w (30,7071; 29,2929); wariant: na łuku; na końcu prostej wcięcie 0,414", () => {
    const k = pierwszyKontakt("program")!; expect(k.odcinek).toBe("prosta"); expect(k.q.x).toBeCloseTo(30.7071, 3); expect(k.q.y).toBeCloseTo(29.2929, 3);
    expect(wciecie({ x: 31, y: 29 })).toBeCloseTo(0.414, 3); expect(pierwszyKontakt("wariant")!.odcinek).toBe("luk");
    expect(wciecie(punkt("program", 0))).toBeLessThan(0); expect(wciecie(punkt("wariant", 1))).toBeLessThan(0);
  });
  it("parser: obieg G03 przechodzi przez (30,32) Z−14,25, (28,30) Z−13,75, (30,28) Z−13,25; oba programy bez ostrzeżeń", () => {
    const [prog, wariant] = sims("frez-do-gwintow");
    for (const s of [prog, wariant]) expect(validate(parseProgram(s))).toEqual([]);
    const pel = parseProgram(prog).segments.find((s) => s.kind === "arc" && Math.abs(s.to.z + 12.75) < 1e-9 && Math.abs(s.from.z + 14.75) < 1e-9)!;
    expect(pel.kind).toBe("arc");
    if (pel.kind === "arc") { expect([pel.center.x, pel.center.y]).toEqual([30, 30]); expect(pel.cw).toBe(false); }
    for (const [x, y, z, s] of [[30, 32, -14.25, 0.25], [28, 30, -13.75, 0.5], [30, 28, -13.25, 0.75]]) {
      const a = (s * 2 * Math.PI), q = { x: 30 + 2 * Math.cos(a), y: 30 + 2 * Math.sin(a), z: -14.75 + 2 * s };
      expect(q.x).toBeCloseTo(x, 9); expect(q.y).toBeCloseTo(y, 9); expect(q.z).toBeCloseTo(z, 9);
    }
    const w = parseProgram(wariant).segments.filter((s) => s.kind === "arc");
    expect(w.map((s) => [s.from.z, s.to.z])).toEqual([[-15.25, -14.75], [-14.75, -12.75], [-12.75, -12.25]]);
    expect(w.map((s) => s.kind === "arc" && [s.center.x, s.center.y])).toEqual([[31, 30], [30, 30], [31, 30]]);
  });
});

describe("grafiki", () => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  (globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
  const korzenie: Root[] = [];
  afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
  const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return el; };
  const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
  it("przekrój: przelotowy Z−27,5, nieprzelotowy Z−19,5", () => {
    const el = pokaz(createElement(PrzekrojGwintu)); expect(el.textContent).toContain("Z−27,5"); klik(el, "Otwór nieprzelotowy"); expect(el.textContent).toContain("Z−19,5");
  });
  it("posuw: G95 pokazuje F1.5 mm/obr", () => { const el = pokaz(createElement(PosuwGwintowania)); expect(el.textContent).toContain("600 mm/min"); klik(el, "G95, mm/obr"); expect(el.textContent).toContain("1,5 mm/obr"); });
  it("tor: kontakt na prostej, wariant na łuku, przekrój", () => {
    const el = pokaz(createElement(TorFrezaGwint)); expect(el.textContent).toContain("Pierwszy kontakt wypada na prostej"); klik(el, "Wejście półokręgiem"); expect(el.textContent).toContain("na półokręgu wejścia");
    klik(el, "Przekrój"); expect(el.textContent).toContain("oś otworu");
  });
});
