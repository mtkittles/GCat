// @vitest-environment happy-dom
/* Mocowanie narzędzia (raport 01–09, E4c1: karty 08.05 i 08.08): złącza, zbieżność, bicie, ugięcie. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { BicieOstrzy, UgiecieWarianty, Zbieznosc, Zlacza } from "@/components/technologia/interaktywne-narzedzie-mocowanie";
import { BICIE_TRZPIEN, liniaUgiecia, promienieOstrzy, stosunekUgiec, tir, zmianaSrednicy, ZESPOL } from "@/lib/mocowanie";
import { liczba, podSila } from "@/lib/ugiecie";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const btn = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => btn(b, t).click());
const dd = (b: HTMLElement) => [...b.querySelectorAll("dd")].map((x) => x.textContent ?? "");
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });

describe("08.05: złącza i zbieżność", () => {
  it("7:24 to 7 mm średnicy na 24 mm długości, nie promienia", () => {
    expect(zmianaSrednicy(24, 7, 24)).toBe(7);
    expect(zmianaSrednicy(24, 7, 24) / 2).toBe(3.5);
    expect(zmianaSrednicy(32, 1, 10)).toBeCloseTo(3.2, 9);
  });
  it("grafika: każda funkcja każdego złącza ma opis, BIG-PLUS z pytaniem o podwójny styk", () => {
    const b = render(createElement(Zlacza));
    for (const z of ["7:24", "BIG-PLUS", "HSK-A", "Capto"]) for (const f of ["Centrowanie", "Zacisk", "Przenoszenie momentu"]) {
      klik(b, z); klik(b, f);
      expect(b.querySelector(".t83-dna")!.textContent!.length).toBeGreaterThan(30);
    }
    klik(b, "7:24"); klik(b, "Przenoszenie momentu"); expect(b.textContent).toContain("zabieraki");
    klik(b, "Capto"); expect(b.textContent).toContain("kształt wielokąta");
    klik(b, "BIG-PLUS"); klik(b, "Po styku stożka"); expect(b.textContent).toContain("para BIG-PLUS");
  });
  it("grafika zbieżności: pytanie o 7:24", () => {
    const b = render(createElement(Zbieznosc));
    expect(dd(b)[0]).toContain("7,00");
    klik(b, "Kąt 7°"); expect(b.textContent).toMatch(/Nie\./);
    klik(b, "Średnica"); expect(b.textContent).toMatch(/Tak\./);
  });
});

describe("08.08: bicie", () => {
  it("−0,004…+0,006 mm: TIR 10 µm, e = 5 µm w modelu czystego mimośrodu", () => {
    const w = Array.from({ length: 361 }, (_, a) => BICIE_TRZPIEN.w0 + BICIE_TRZPIEN.e * Math.cos((a * Math.PI) / 180));
    expect(Math.min(...w)).toBeCloseTo(-0.004, 9);
    expect(Math.max(...w)).toBeCloseTo(0.006, 9);
    expect(tir(w)).toBeCloseTo(0.01, 9);
  });
  it("promienie czterech ostrzy: R ± e i R + e²/2R, przy innym położeniu bez ±e", () => {
    const p = promienieOstrzy(5, 0.005, 4, 0);
    expect(p[0]).toBeCloseTo(0.005, 9); expect(p[2]).toBeCloseTo(-0.005, 9);
    expect(p[1]).toBeCloseTo(Math.hypot(5, 0.005) - 5, 12);
    const q = promienieOstrzy(5, 0.005, 4, 45);
    expect(Math.max(...q)).toBeLessThan(0.005); expect(Math.min(...q)).toBeGreaterThan(-0.005);
    expect(ZESPOL.frez).toEqual({ D: 10, z: 4 });
  });
  it("grafika: TIR po pełnym obrocie, e = 0 daje zero, frez pokazuje cztery ostrza", () => {
    const b = render(createElement(BicieOstrzy));
    expect(dd(b)[1]).toContain("pełny obrót");
    suwak(b, 180); suwak(b, 360);
    expect(dd(b)[1]).toBe("0,010 mm = 10 µm");
    klik(b, "Ustaw e = 0"); expect(dd(b)[1]).toBe("0,000 mm = 0 µm");
    klik(b, "Przywróć"); klik(b, "Frez");
    expect(dd(b).length).toBe(4); expect(dd(b)[0]).toBe("+5,0 µm");
  });
});

describe("08.08: ugięcie", () => {
  it("linia ugięcia: zero w utwierdzeniu, 1 na końcu, zgodna z kalkulatorem", () => {
    expect(liniaUgiecia(0, 40)).toBe(0);
    expect(liniaUgiecia(40, 40)).toBeCloseTo(1, 12);
    expect(liniaUgiecia(20, 40)).toBeCloseTo((20 ** 2 * (3 * 40 - 20)) / (6 * 1) / (40 ** 3 / 3), 12);
    expect(podSila("uchwyt", 40, 40, 1, 1)).toBeCloseTo(40 ** 3 / 3, 9);
  });
  it("tabela raportu: 2,3704 / 1,1431 / 0,4823 / 1,9531, warianty identyczne 1, 2L → 8, 2D → 0,0625", () => {
    expect(stosunekUgiec(30, 10, 40, 10)).toBeCloseTo(2.3704, 4);
    expect(stosunekUgiec(30, 10, 40, 12)).toBeCloseTo(1.1431, 4);
    expect(stosunekUgiec(40, 10, 40, 12)).toBeCloseTo(0.4823, 4);
    expect(stosunekUgiec(48, 16, 60, 16)).toBeCloseTo(1.9531, 4);
    expect(stosunekUgiec(30, 10, 30, 10)).toBe(1);
    expect(stosunekUgiec(30, 10, 60, 10)).toBe(8);
    expect(stosunekUgiec(30, 10, 30, 20)).toBe(0.0625);
    expect(25 * 0.0625).toBe(1.5625);
  });
  it("grafika: procent względem wariantu 1, skrajne proporcje w zapisie naukowym", () => {
    const b = render(createElement(UgiecieWarianty));
    expect(dd(b)[0]).toBe(`${liczba(stosunekUgiec(30, 10, 40, 12))}×`);
    expect(dd(b)[1]).toContain("wzrost o 14,3%");
    suwak(b, 150, 0); suwak(b, 2, 1); suwak(b, 10, 2); suwak(b, 32, 3);
    expect(dd(b)[0]).toMatch(/10⁻⁹×$/);
    expect(b.textContent).toContain("Skrajne proporcje");
    suwak(b, 40, 0); suwak(b, 12, 1); suwak(b, 40, 2); suwak(b, 12, 3);
    expect(dd(b)[0]).toBe("1,00×"); expect(dd(b)[1]).toContain("0%");
  });
});
