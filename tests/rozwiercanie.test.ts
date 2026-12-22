// @vitest-environment happy-dom
/* Rozwiertak i wytaczadło (raport 01–09, E7c: karty 04.13–04.14): granice H7, naddatek przy przesuniętej osi, przejście przez płytę,
   czas G85, etapy G76, nastawa skali, program rozwiertaka przez parser i walidator. */
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { CyklRozwiercania, EtapyG76, NastawaSkali, PomiarH7, WarstwaNaddatku } from "@/components/technologia/interaktywne-rozwiercanie";
import { pelnaDo } from "@/lib/otwory";
import { czasPosuwu, etapyG76, granicaH7, naddatek, naddatekHartner, nastawa, obroty, ruchyWytaczania, sprawdzian, vc, warstwa, warstwaZakres, wzgledemGranic } from "@/lib/rozwiercanie";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: unknown }) => createElement("a", { href, ...p }, children as never) }));

const sims = (plik: string) => [...readFileSync(`content/technologia/narzedzia/${plik}.mdx`, "utf8").matchAll(/<Sim mode="mill"[^>]*>\s*```\n([\s\S]*?)\n\s*```/g)].map((m) => m[1].split("\n").map((l) => l.replace(/^ {2}/, "")).join("\n"));

describe("rozwiertak: wymaganie i naddatek", () => {
  it("Ø10 H7 = 10,000–10,015 (przedział powyżej 6 do 10), Ø30 H7 = 30,000–30,021", () => {
    expect(granicaH7(10)).toEqual({ min: 10, max: 10.015, it: 15 }); expect(granicaH7(30).max).toBe(30.021); expect(granicaH7(6).it).toBe(12);
  });
  it("odczyty 10,006 i 10,012 w granicach, 10,018 ponad górną o 3 µm; sprawdzian: nieprzechodni wchodzi tylko w trzeci", () => {
    const g = granicaH7(10);
    expect([10.006, 10.012].map((d) => wzgledemGranic(d, g).stan)).toEqual(["w", "w"]); expect(wzgledemGranic(10.018, g)).toEqual({ stan: "ponad", um: 3 });
    expect([10.006, 10.012, 10.018].map((d) => sprawdzian(d, g).wynik)).toEqual(["dobry", "dobry", "za duży"]); expect(sprawdzian(9.999, g).wynik).toBe("za mały");
  });
  it("naddatek: 9,8 → 0,2 / 0,1; zmierzone 9,86 → 0,14 / 0,07; przy e = 0,10 warstwa znika; Hartner Ø10 = 0,2", () => {
    expect(naddatek(10, 9.8)).toEqual({ a: 0.2, a2: 0.1 }); expect(naddatek(10, 9.86)).toEqual({ a: 0.14, a2: 0.07 });
    expect(warstwaZakres(10, 9.8, 0.1).min).toBe(0); expect(naddatekHartner(10)).toEqual({ do: 10, od: 0.2, dla: 0.2 }); expect(naddatekHartner(20)!.od).toBe(0.3);
    expect(warstwa(10, 9.8, 0.1, 0)).toBeCloseTo(0, 9); expect(warstwa(10, 9.8, 0.1, Math.PI)).toBeCloseTo(0.2, 9);
  });
  it("wytaczadło: 29,6 → 30 daje 0,20 na stronę; e 0,15 → 0,05…0,35; e 0,25 → brakuje 0,05", () => {
    expect(naddatek(30, 29.6).a2).toBe(0.2); expect(warstwaZakres(30, 29.6, 0.15)).toEqual({ min: 0.05, max: 0.35 }); expect(warstwaZakres(30, 29.6, 0.25).min).toBe(-0.05);
  });
});

describe("rozwiertak: przejście przez płytę, prędkości i czas", () => {
  it("Ø9,8 do Z−23: przy 140° pełna Ø 1,217 mm pod płytą, przy 118° tylko 0,056 mm", () => {
    expect(-20 - pelnaDo(-23, 9.8, 140)).toBeCloseTo(1.217, 3); expect(-20 - pelnaDo(-23, 9.8, 118)).toBeCloseTo(0.056, 3);
  });
  it("vc 30,79 i 15,71 m/min; dokładnie połowa vc → 490 obr/min", () => {
    expect(vc(9.8, 1000)).toBeCloseTo(30.79, 2); expect(vc(10, 500)).toBeCloseTo(15.71, 2); expect(obroty(vc(9.8, 1000) / 2, 10)).toBeCloseTo(490, 9);
  });
  it("G85 od R2 do Z−22: 2 × 24 mm, 28,8 s; G81 25 mm 15 s; razem 43,8 s; G86 na posuwie tylko w dół", () => {
    const g85 = ruchyWytaczania(85, 10, 2, -22, false);
    expect(czasPosuwu(g85, 100)).toBeCloseTo(28.8, 9); expect(g85.at(-1)!.z1).toBe(2); expect(ruchyWytaczania(85, 10, 2, -22, true).at(-1)!.z1).toBe(10);
    expect(czasPosuwu(ruchyWytaczania(86, 10, 2, -22, false), 100)).toBeCloseTo(14.4, 9); expect((25 / 100) * 60 + 28.8).toBeCloseTo(43.8, 9);
  });
  it("karta pokazuje program: parser bez ostrzeżeń, wiertło do Z−23, rozwiertak do Z−22 i powrót do R2, M09 przed wymianą, M08 po S500", () => {
    const [prog] = sims("rozwiertak"); expect(prog).toBeDefined();
    const p = parseProgram(prog); expect(validate(p)).toEqual([]);
    const t1 = p.segments.filter((s) => s.st?.tool === 1), t2 = p.segments.filter((s) => s.st?.tool === 2);
    expect(Math.min(...t1.map((s) => s.to.z))).toBe(-23); expect(Math.min(...t2.map((s) => s.to.z))).toBe(-22);
    expect(prog).toMatch(/M09\nM05\nT2 M06/); expect(prog).toMatch(/S500 M03\nM08/);
  });
});

describe("wytaczadło: G76 i nastawa", () => {
  it("etapy G76: posuw R2 → Z−25 (27 mm), odsunięcie 0,2, powrót G98 do Z20, na koniec oś w środku", () => {
    const e = etapyG76(20, 2, -25, 0.2, true);
    expect(e.map((x) => x.typ)).toEqual(["szybko", "posuw", "orientacja", "odsuniecie", "szybko", "odsuniecie"]);
    expect(e[1].z0 - e[1].z1).toBe(27); expect(e[3].x1).toBe(0.2); expect(e[4].z1).toBe(20); expect(e.at(-1)!.x1).toBe(0);
    expect(etapyG76(20, 2, -25, 0.2, false)[4].z1).toBe(2);
  });
  it("n = 1591,55 obr/min dla Ø30 i vc 150; vf = 127,36 przy S1592 i 0,08", () => {
    expect(obroty(150, 30)).toBeCloseTo(1591.55, 2); expect(0.08 * 1592).toBeCloseTo(127.36, 9);
  });
  it("skala: działka 0,005 promieniowo i 0,010 na średnicy, obrót 0,25 / 0,50", () => {
    expect(nastawa(1)).toEqual({ dr: 0.005, dD: 0.01 }); expect(nastawa(50)).toEqual({ dr: 0.25, dD: 0.5 }); expect(nastawa(2).dD).toBe(0.02);
  });
});

describe("grafiki interaktywne", () => {
  let root: Root | null = null, el: HTMLDivElement | null = null;
  beforeAll(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  });
  afterEach(() => { act(() => root?.unmount()); el?.remove(); root = null; el = null; });
  const render = (n: React.ReactElement) => { el = document.createElement("div"); document.body.append(el); root = createRoot(el); act(() => root!.render(n)); return el; };
  const klik = (e: HTMLElement, txt: string) => { const b = [...e.querySelectorAll("button")].find((x) => x.textContent === txt)!; act(() => b.click()); };

  it("warstwa wytaczadła: przesunięcie 0,25 pokazuje brak materiału", () => {
    const e = render(createElement(WarstwaNaddatku, { wariant: "wytaczadlo" }));
    expect(e.textContent).toContain("0,200 mm na stronę"); klik(e, "Przesunięta o 0,25"); expect(e.textContent).toContain("brakuje 0,050 mm");
  });
  it("warstwa rozwiertaka: pole zmierzonej średnicy liczy a i a/2", () => {
    const e = render(createElement(WarstwaNaddatku, { wariant: "rozwiertak" })), inp = e.querySelector("input:not([type=range])") as HTMLInputElement;
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    act(() => { set.call(inp, "9.86"); inp.dispatchEvent(new Event("input", { bubbles: true })); });
    expect(e.textContent).toContain("0,140 mm"); expect(e.textContent).toContain("0,070 mm na stronę");
  });
  it("pomiar: sprawdzian i średnicówka", () => {
    const e = render(createElement(PomiarH7)); expect(e.textContent).toContain("ponad górną granicą o 3 µm");
    klik(e, "Sprawdzian"); expect(e.textContent).toContain("wchodzi — otwór za duży");
  });
  it("G85/G86 i G98: czas i koniec", () => {
    const e = render(createElement(CyklRozwiercania)); expect(e.textContent).toContain("28,8 s");
    klik(e, "G86"); expect(e.textContent).toContain("14,4 s"); klik(e, "G98 do Z10"); expect(e.textContent).toContain("Z10");
  });
  it("G76: zły kierunek opisuje kolizję; nastawa: 2 działki to cel", () => {
    const e = render(createElement(EtapyG76)); klik(e, "Q w ściankę"); expect(e.textContent).toContain("wbija ostrze w ściankę");
    act(() => root!.unmount()); el!.remove();
    const n = render(createElement(NastawaSkali)); klik(n, "+1 działka"); klik(n, "+1 działka"); expect(n.textContent).toContain("+0,020 mm"); expect(n.textContent).toContain("Tak: 2 działki");
  });
});
