// @vitest-environment happy-dom
/* Dział Podstawy i ścieżka „Uczę się od podstaw” (raport 01–09, F2a). */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { glebokosc, SprawdzPodstawy, ToczenieWalka } from "@/components/technologia/interaktywne-podstawy";
import { SCIEZKA } from "@/lib/sciezka";
import { artsObszaru, dzialyObszaru } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });
const klik = (b: HTMLElement, t: string) => act(() => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!.click());

describe("Podstawy: dział i ścieżka", () => {
  it("Podstawy to pierwszy dział Technologii, przed Narzędziami", () => {
    const d = dzialyObszaru("tech").map((x) => x.slug);
    expect(d[0]).toBe("podstawy");
    expect(d.indexOf("podstawy")).toBeLessThan(d.indexOf("narzedzia"));
    expect(d).toHaveLength(9);
  });
  it("każdy krok ścieżki prowadzi do istniejącego, publicznego artykułu", () => {
    const keys = new Set(artsObszaru("tech").map((a) => a.key));
    expect(SCIEZKA).toHaveLength(8);
    for (const k of SCIEZKA) for (const a of k.art) expect(keys.has(a), a).toBe(true);
  });
});

describe("1.1 Czym jest obróbka skrawaniem", () => {
  it("głębokość skrawania z przykładu i pytań", () => {
    expect(glebokosc(32, 30)).toBe(1);
    expect(glebokosc(40, 37)).toBe(1.5);
    expect(glebokosc(30, 30)).toBeNull();
    expect(glebokosc(30, 32)).toBeNull();
  });
  it("model: brak naddatku i średnica większa od pręta dają komunikat zamiast wyniku", () => {
    const b = render(createElement(ToczenieWalka));
    expect(b.textContent).toContain("(32 − 30) / 2 = 1 mm");
    suwak(b, 32, 1);
    expect(b.textContent).toContain("Brak naddatku");
    suwak(b, 34, 1);
    expect(b.textContent).toContain("nie zwiększysz średnicy");
  });
  it("sprawdź się: 1,5 mm i mikroskopijne wióry", () => {
    const b = render(createElement(SprawdzPodstawy));
    klik(b, "1,5 mm");
    expect(b.textContent).toContain("(40 − 37) / 2 = 1,5 mm");
  });
});
