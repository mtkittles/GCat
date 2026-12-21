// @vitest-environment happy-dom
/* Otwory (raport 01–09, E7a: karty 04.08–04.10): geometria stożków, wspólny program, styk nawiertaka, przesunięcie wiertła z płytkami. */
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { CykleWiercenia, FazaPoWierceniu, GlebokoscWiertla, KatyNawiertaka, PredkoscPlytek, PrzesuniecieWiertla } from "@/components/technologia/interaktywne-otwory";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { dNawiercenia, faza, glebokoscStyku, obrotyDla, pelnaDo, przesuniecie, stozek, styk, vNaPromieniu, zDlaPelnej } from "@/lib/otwory";
import { programDo } from "@/content/otworM10";

const sim = (plik: string) => { const m = readFileSync(`content/technologia/narzedzia/${plik}.mdx`, "utf8").match(/<Sim mode="mill"[^>]*>\s*```\n([\s\S]*?)\n\s*```/); return m![1].split("\n").map((l) => l.replace(/^ {2}/, "")).join("\n"); };

describe("wiertło kręte: liczby z raportu", () => {
  it("stożek ⌀8,5: 1,547 mm przy 140°, 2,554 mm przy 118°; pełna średnica przy Z−23 do Z−21,453", () => {
    expect(stozek(8.5, 140)).toBeCloseTo(1.547, 3); expect(stozek(8.5, 118)).toBeCloseTo(2.554, 3);
    expect(pelnaDo(-23, 8.5, 140)).toBeCloseTo(-21.453, 3); expect(zDlaPelnej(15, 8.5, 140)).toBeCloseTo(-16.547, 3);
  });
  it("S2996 i F449", () => { expect(obrotyDla(80, 8.5)).toBeCloseTo(2995.86, 2); expect(Math.round(2996 * 0.15)).toBe(449); });
});

describe("wspólny program otworu pod M10", () => {
  it("karty pokazują program do swojej operacji, bez zmian względem wzoru", () => {
    expect(sim("wiertlo-krete")).toBe(programDo("wiercenie")); expect(sim("nawiertak")).toBe(programDo("nawiercanie"));
  });
  it("parser: wejścia G83 kończą się na −2, −6, −10, −14, −18, −22, −23; walidator bez ostrzeżeń", () => {
    const p = parseProgram(programDo("wiercenie"));
    const g83 = p.segments.filter((s) => s.kind === "linear" && s.to.z < -1.5).map((s) => s.to.z);
    expect(g83).toEqual([-2, -6, -10, -14, -18, -22, -23]);
    expect(validate(p)).toEqual([]);
  });
});

describe("nawiertak", () => {
  it("142° na 1 mm daje ⌀5,81; faza 0,5 na ⌀8,5: ⌀9,5 i Z−4,75", () => {
    expect(dNawiercenia(1, 142)).toBeCloseTo(5.808, 3); expect(faza(8.5, 0.5).d).toBeCloseTo(9.5, 9); expect(faza(8.5, 0.5).z).toBeCloseTo(-4.75, 9);
  });
  it("pierwszy styk: czubek, cała tworząca, brzeg wąskiego wgłębienia, naroża szerokiego", () => {
    expect(styk(142, 140, 5.8, 8.5).gdzie).toBe("czubek"); expect(styk(140, 140, 5.8, 8.5).gdzie).toBe("tworzaca");
    expect(styk(120, 140, dNawiercenia(1, 120), 8.5)).toMatchObject({ gdzie: "brzeg" }); expect(styk(120, 140, dNawiercenia(4, 120), 8.5)).toMatchObject({ gdzie: "naroza", r: 4.25 });
  });
  it("głębokość styku: czubek dochodzi do dna, przy ostrzejszym wgłębieniu zatrzymuje się wyżej", () => {
    expect(glebokoscStyku(1, 142, 140, 8.5)).toBeCloseTo(1, 9);
    const z = 1, a = dNawiercenia(z, 120) / 2; expect(glebokoscStyku(z, 120, 140, 8.5)).toBeCloseTo(a / Math.tan((70 * Math.PI) / 180), 9);
  });
});

describe("wiertło z płytkami", () => {
  it("e = 0,2 i X0.4; 150 m/min na ⌀20 przy S2387, ok. 153 na ⌀20,4; zero w osi", () => {
    expect(przesuniecie(20, 20.4).e).toBeCloseTo(0.2, 9); expect(przesuniecie(20, 20.4).X).toBeCloseTo(0.4, 9);
    expect(vNaPromieniu(10, 2387)).toBeCloseTo(150, 0); expect(vNaPromieniu(10.2, 2387)).toBeCloseTo(152.98, 1); expect(vNaPromieniu(0, 2387)).toBe(0);
  });
});

describe("grafiki", () => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  (globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
  const korzenie: Root[] = [];
  afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
  const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return el; };
  const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
  it("głębokość: 140° i 118°, otwór nieprzelotowy", () => {
    const el = pokaz(createElement(GlebokoscWiertla)); expect(el.textContent).toContain("Z−21,45"); klik(el, "118°"); expect(el.textContent).toContain("Z−20,45");
    klik(el, "Nieprzelotowy, 15 mm pełnej ⌀"); expect(el.textContent).toContain("Z−17,55");
  });
  it("cykle: G83 z Q4 ma 7 wejść, G82 mówi o kształcie dna", () => {
    const el = pokaz(createElement(CykleWiercenia)); expect(el.textContent).toContain("7 wejść"); expect(el.textContent).toContain("Ostatnie ma 1 mm");
    klik(el, "G82"); expect(el.textContent).toContain("wiertło stożkowe zostawia stożek");
  });
  it("przesunięcie, prędkość, kąty i faza", () => {
    const p = pokaz(createElement(PrzesuniecieWiertla)); expect(p.textContent).toContain("X0.4"); klik(p, "Wycentrowane"); expect(p.textContent).toContain("X0");
    expect(pokaz(createElement(PredkoscPlytek)).textContent).toContain("150,0 m/min");
    const k = pokaz(createElement(KatyNawiertaka)); expect(k.textContent).toContain("Wiertło zaczyna skrawać w osi"); klik(k, "120° (φn < φw)"); expect(k.textContent).toContain("brzegu");
    expect(pokaz(createElement(FazaPoWierceniu)).textContent).toContain("Z−4,75");
  });
});
