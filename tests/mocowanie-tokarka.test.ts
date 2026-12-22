// @vitest-environment happy-dom
/* Mocowanie na tokarce (raport 01–09, E4b: karty 08.04 i 08.07): tuleja z E8, wałek z 08.01, czujnik, wysięg wytaczaka. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { PodparcieWalka, PrzelozenieBicie, WysiegWytaczaka, WysokoscOstrza } from "@/components/technologia/interaktywne-tokarka-mocowanie";
import { BICIE, odlegloscOdOsi, ugiecieWzgledne, wariantWyt, wskazanieBicia, wysiegMin, ZAD_WYT } from "@/lib/mocowanie";
import { podSila } from "@/lib/ugiecie";
import { DANE } from "@/content/tulejaM36";
import { artsOf, dzialBySlug } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const btn = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => btn(b, t).click());
const dd = (b: HTMLElement) => [...b.querySelectorAll("dd")].map((x) => x.textContent ?? "");
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });

describe("08.04: bicie po przełożeniu tulei", () => {
  it("skrajne wskazania −0,008 i +0,012 mm, rozstęp 20 µm = 2e", () => {
    const w = Array.from({ length: 361 }, (_, a) => wskazanieBicia((a * Math.PI) / 180));
    expect(Math.min(...w)).toBeCloseTo(-0.008, 9);
    expect(Math.max(...w)).toBeCloseTo(0.012, 9);
    expect(Math.max(...w) - Math.min(...w)).toBeCloseTo(2 * BICIE.e, 9);
  });
  it("tuleja z E8: otwór ⌀26, zacisk na ⌀38", () => {
    expect([DANE.korpus, DANE.otwor.d, DANE.wysieg, -DANE.otwor.z]).toEqual([38, 26, 60, ZAD_WYT.H]);
  });
  it("grafika: rozstęp dopiero po pełnym obrocie, pytanie o powtarzalność", () => {
    const b = render(createElement(PrzelozenieBicie));
    expect(dd(b)[2]).toContain("pełny obrót");
    suwak(b, 180); suwak(b, 360);
    expect(dd(b)[2]).toBe("0,020 mm = 20 µm");
    klik(b, "Nie"); expect(b.textContent).toContain("seria ponownych zamocowań");
  });
});

describe("08.04: podparcie wałka ⌀40 wysuniętego 80 mm", () => {
  it("względne ugięcie zgodne z kalkulatorem ugięcia (ugiecie.ts)", () => {
    for (const a of [20, 40, 60, 80]) {
      expect(ugiecieWzgledne("brak", a, 80)).toBeCloseTo(podSila("uchwyt", a, 80, 1, 1) / podSila("uchwyt", 80, 80, 1, 1), 9);
      expect(ugiecieWzgledne("kiel", a, 80)).toBeCloseTo(podSila("kiel", a, 80, 1, 1) / podSila("uchwyt", 80, 80, 1, 1), 9);
    }
    expect(ugiecieWzgledne("brak", 80, 80)).toBe(1);
    expect(ugiecieWzgledne("kiel", 80, 80)).toBe(0);
    expect(ugiecieWzgledne("podtrzymka", 40, 80)).toBe(ugiecieWzgledne("kiel", 40, 80));
  });
  it("grafika: z kłem ugięcie pod nożem mniejsze niż bez podparcia", () => {
    const b = render(createElement(PodparcieWalka));
    const bez = parseFloat(dd(b)[0].replace(",", "."));
    klik(b, "Kieł konika");
    const kiel = parseFloat(dd(b)[0].replace(",", "."));
    expect(kiel).toBeLessThan(bez);
    expect(b.textContent).toContain("Kieł zajmuje czoło");
  });
});

describe("08.07: wysokość ostrza i wysięg wytaczaka", () => {
  it("tor do X−1.6 przechodzi przez oś tylko przy Δh = 0", () => {
    expect(odlegloscOdOsi(0)).toBe(0);
    expect(odlegloscOdOsi(0.2)).toBe(0.2);
    expect(odlegloscOdOsi(0.2, 2)).toBeGreaterThan(0.2);
  });
  it("warianty A i B: 35/64 i 47/52 mm, suma stała, L = 34 za krótki", () => {
    expect(wysiegMin()).toBe(35);
    expect(wariantWyt(0)).toMatchObject({ L: 35, Lz: 64, zasieg: true, zamocowanie: true });
    expect(wariantWyt(12)).toMatchObject({ L: 47, Lz: 52, zasieg: true, zamocowanie: false });
    expect(wariantWyt(-1).zasieg).toBe(false);
    for (const p of [-4, 0, 5, 12, 16]) expect(wariantWyt(p).L + wariantWyt(p).Lz).toBe(ZAD_WYT.suma);
    expect(wariantWyt(0).ld).toBeCloseTo(2.1875, 9);
  });
  it("grafika wysięgu: wynik słowami, powrót do A przywraca 35 i 64", () => {
    const b = render(createElement(WysiegWytaczaka));
    klik(b, "Wariant B"); expect(dd(b)[2]).toContain("za krótki odcinek");
    suwak(b, -1); expect(dd(b)[2]).toContain("Za krótki wysięg");
    klik(b, "Wariant A"); expect(dd(b)[0]).toContain("35 mm"); expect(dd(b)[1]).toBe("64 mm");
  });
  it("grafika wysokości: bez prognozy średnicy występu", () => {
    const b = render(createElement(WysokoscOstrza));
    expect(b.textContent).toContain("środek czoła zostaje nieobrobiony");
    expect(b.textContent).not.toMatch(/występ o średnicy|⌀0,4/);
    klik(b, "Na osi"); expect(b.textContent).toContain("tor przechodzi przez oś");
  });
  it("lekcja 08.07 w grupie narzędzia, przed bicie i wysięg", () => {
    const g = dzialBySlug("mocowanie")!.grupy[1].artykuly;
    expect(g.indexOf("mocowanie/mocowanie-noza-i-wytaczaka")).toBe(g.indexOf("mocowanie/bicie-i-wysieg") - 1);
    expect(artsOf("mocowanie").map((a) => a.slug)).toContain("mocowanie-noza-i-wytaczaka");
  });
});
