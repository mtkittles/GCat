// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { CYKLI, drogaCyklu, ETAPY, etap, miSrednie, narostOdPredkosci, profil, przyleganie, tau, wielkosc } from "@/lib/narost";
import { AdhesionAtlas, BueCycle, ZorevModel } from "@/components/technologia/interaktywne-narost";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const pokaz = (C: React.ComponentType) => { const el = document.createElement("div"); document.body.append(el); act(() => createRoot(el).render(createElement(C))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());

describe("cykl narostu", () => {
  it("pięć etapów po kolei, w każdym cyklu od nowa", () => {
    expect(ETAPY).toHaveLength(5);
    for (const k of [0, 3]) expect([0.05, 0.2, 0.45, 0.75, 0.95].map((u) => etap("niestabilny", k + u))).toEqual([0, 1, 2, 3, 4]);
  });
  it("narost rośnie, odpada i profil wraca do linii", () => {
    expect(wielkosc("niestabilny", 0.75)).toBeCloseTo(1); expect(wielkosc("niestabilny", 0.99)).toBe(0); expect(profil("niestabilny", 1.05)).toBe(0);
    expect(profil("niestabilny", 0.97)).toBeLessThan(0); expect(profil("niestabilny", 0.75)).toBeGreaterThan(0);
  });
  it("stabilny rośnie raz i się nie odrywa, bez narostu profil jest płaski", () => {
    for (let c = 1; c < CYKLI; c += 0.1) { expect(etap("stabilny", c)).toBe(3); expect(Math.abs(wielkosc("stabilny", c) - 1)).toBeLessThan(0.06); expect(profil("brak", c)).toBe(0); }
  });
  it("droga na cykl: 20 m/min i 20 oderwań na sekundę to 16,7 mm", () => expect(drogaCyklu(20, 20)).toBeCloseTo(16.667, 2));
  it("krok przechodzi przez etapy i zatrzymuje animację", () => {
    const el = pokaz(BueCycle), st = () => el.querySelector(".ncy-st")!.textContent!, w: string[] = [];
    for (let i = 0; i < 5; i++) { klik(el, "Krok"); w.push(st().slice(0, 1)); }
    expect(w).toEqual(["4", "5", "1", "2", "3"]); expect(el.textContent).toContain("16,7 mm drogi i 50 ms");
  });
});

describe("prędkość i tarcie", () => {
  it("narost ma jeden szczyt i zanika przy dużej prędkości", () => {
    const y = Array.from({ length: 101 }, (_, i) => narostOdPredkosci(i / 100)), m = y.indexOf(Math.max(...y));
    expect(m).toBe(26); for (let i = 1; i <= 100; i++) expect(i <= m ? y[i] >= y[i - 1] : y[i] < y[i - 1]).toBe(true); expect(y[100]).toBeLessThan(0.02);
  });
  it("Zorev: naprężenie styczne nie przekracza wytrzymałości, granica strefy jest ciągła", () => {
    const x = przyleganie(4, 0.6); expect(x).toBeCloseTo(1 - Math.sqrt(1 / 2.4), 6); expect(tau(x / 2, 4, 0.6)).toBe(1); expect(tau(x + 0.2, 4, 0.6)).toBeLessThan(1);
    const N = 20000; let T = 0; for (let i = 0; i < N; i++) T += tau((i + 0.5) / N, 4, 0.6) / N; expect(miSrednie(4, 0.6)).toBeCloseTo(T / (4 / 3), 4); expect(miSrednie(4, 0.6)).toBeLessThan(0.6);
  });
  it("mały nacisk: samo tarcie Coulomba", () => { expect(przyleganie(1, 0.6)).toBe(0); expect(miSrednie(1, 0.6)).toBeCloseTo(0.6); expect(pokaz(ZorevModel).textContent).toContain("przyleganie: 35%"); });
  it("atlas odróżnia przyrost materiału od ubytku", () => { const el = pokaz(AdhesionAtlas); expect(el.textContent).toContain("Dodatkowy materiał obrabiany na ostrzu."); klik(el, "wykruszenie"); expect(el.textContent).toContain("Ubytek materiału ostrza."); for (const d of ["Cecha", "Wygląd", "Możliwe przyczyny", "Co zrobić"]) expect([...el.querySelectorAll("dt")].filter((x) => x.textContent === d)).toHaveLength(2); });
});
