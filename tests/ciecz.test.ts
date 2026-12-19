// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import { dolewka, mieszanina, OBJAWY, poDolaniu, poStratach, zOdczytu } from "@/lib/ciecz";
import { DrillCooling, FluidSymptoms, MillCooling, RefractometerRead, TankBalance } from "@/components/technologia/interaktywne-ciecz";
import ChlodzenieToczenie from "@/components/ciecz/Toczenie3D";
import Ciecz from "@/app/kalkulator/ciecz/Ciecz";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const ustaw = (i: HTMLInputElement, v: string) => act(() => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
const wynik = (el: HTMLElement, l: string) => [...el.querySelectorAll(".calc-out")].find((o) => o.querySelector(".calc-out-l")!.textContent === l)?.querySelector(".calc-out-v")?.textContent;

describe("bilans cieczy", () => {
  it("T12: 200 l i 6% to 12 l koncentratu i 188 l wody", () => { const m = mieszanina(200, 6); expect(m.koncentrat).toBeCloseTo(12); expect(m.woda).toBeCloseTo(188); });
  it("odczyt 4 °Bx × 1,5 = 6%", () => expect(zOdczytu(4, 1.5)).toBe(6));
  it("dolewka z raportu: 160 l przy 5% do 200 l i 6% to 40 l o stężeniu 10%", () => {
    const d = dolewka(160, 5, 200, 6); expect(d).toMatchObject({ ok: true, V: 40 }); if (d.ok) { expect(d.c).toBeCloseTo(10); expect(d.koncentrat).toBeCloseTo(4); expect(d.woda).toBeCloseTo(36); expect(poDolaniu(160, 5, d.V, d.c)).toBeCloseTo(6); }
    expect(poDolaniu(160, 5, 40, 2.5)).toBeCloseTo(4.5);
  });
  it("brak receptury: pełny zbiornik, za wysokie stężenie, ponad 100%", () => {
    expect(dolewka(200, 5, 200, 6)).toEqual({ ok: false, powod: "poziom" }); expect(dolewka(160, 9, 200, 6)).toEqual({ ok: false, powod: "zaWysokie" }); expect(dolewka(199, 1, 200, 6)).toEqual({ ok: false, powod: "ponad100" });
  });
  it("parowanie podnosi stężenie, wynoszenie z wiórami go nie zmienia", () => {
    expect(poStratach(200, 6, 40, 0).c).toBeCloseTo(7.5); expect(poStratach(200, 6, 0, 40).c).toBeCloseTo(6);
    const a = dolewka(160, 7.5, 200, 6), b = dolewka(160, 6, 200, 6); expect(a.ok && a.c).toBeCloseTo(0); expect(b.ok && b.c).toBeCloseTo(6);
  });
});

describe("grafiki", () => {
  it("wiercenie: ciecz z zewnątrz zawodzi dopiero poniżej 3 × D, przez wiertło nie", () => {
    const el = pokaz(createElement(DrillCooling)), g = el.querySelector("input")!; klik(el, "z zewnątrz"); ustaw(g, "3"); expect(el.textContent).not.toContain("Wióry zalegają"); ustaw(g, "3.5"); expect(el.textContent).toContain("Wióry zalegają"); klik(el, "przez wiertło"); expect(el.textContent).not.toContain("Wióry zalegają");
  });
  it("refraktometr: rozmyta granica nie daje wyniku, ćwiczenie ukrywa odczyt", () => {
    const el = pokaz(createElement(RefractometerRead)), w = () => el.querySelector(".ws-wynik")!.textContent; expect(w()).toContain("6,00%"); klik(el, "Rozmyta granica"); expect(w()).not.toContain("%"); klik(el, "Ćwicz odczyt"); expect(w()).not.toContain("°Bx ×"); klik(el, "Pokaż wynik"); expect(w()).toContain("9,75%");
  });
  it("dolewka: rodzaj strat zmienia wynik", () => { const el = pokaz(createElement(TankBalance)), w = () => el.querySelector(".ws-wynik")!.textContent; expect(w()).toContain("0,00%"); klik(el, "Tylko z wiórami"); expect(w()).toContain("40 l o stężeniu 6,00%"); });
  it("frezowanie i toczenie: każdy sposób ma opis", () => {
    const f = pokaz(createElement(MillCooling)); for (const n of ["na sucho", "zalewanie", "przez narzędzie", "mgła olejowa, MQL"]) { klik(f, n); expect(f.querySelectorAll("dd")).toHaveLength(3); }
    const t = pokaz(createElement(ChlodzenieToczenie, { zastepczy: null })); klik(t, "pod płytką"); expect(t.textContent).toContain("Chłodzi powierzchnię przyłożenia"); klik(t, "oba strumienie"); expect(t.textContent).toContain("dwoma kanałami");
  });
  it("objawy: przyczyny, kontrole i brakujące dane, bez doboru środka", () => {
    for (const o of OBJAWY) { expect(o.przyczyny.length).toBeGreaterThan(1); expect(o.sprawdz.length).toBeGreaterThan(1); expect(JSON.stringify(o)).not.toMatch(/biocyd|dodaj/i); } expect(pokaz(createElement(FluidSymptoms)).textContent).toContain("siarkowodór");
  });
});

describe("kalkulator cieczy", () => {
  it("trzy tryby liczą osobno, niemożliwa dolewka nie daje receptury", () => {
    const el = pokaz(createElement(Ciecz)); expect(wynik(el, "Koncentrat")).toBe("12,0 l"); klik(el, "stężenie z odczytu"); expect(wynik(el, "Stężenie robocze")).toBe("6,00 %");
    klik(el, "dolewka"); expect(wynik(el, "Stężenie dolewki")).toBe("10,0 %"); expect(wynik(el, "Koncentrat")).toBe("4,00 l"); expect(el.textContent).toContain("4,50%");
    ustaw([...el.querySelectorAll("input")].find((i) => i.getAttribute("aria-label")!.startsWith("Poziom docelowy"))!, "150"); expect(wynik(el, "Koncentrat")).toBeUndefined(); expect(el.textContent).toContain("Poziom docelowy musi być wyższy");
  });
});
