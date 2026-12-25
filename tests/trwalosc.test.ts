// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import { KOSZTY, KRAWEDZIE, ksztalt, limitCzesci, naCzesc, optimum, pelne, predkosc, PROBY, STALE, staleZProb, trwalosc, wZakresie } from "@/lib/trwalosc";
import { CostPanels, EdgeScatter, PartsPerEdge, TaylorLab } from "@/components/technologia/interaktywne-trwalosc";
import Trwalosc from "@/app/kalkulator/trwalosc/Trwalosc";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = (C: React.ComponentType) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(C))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const wpisz = (i: HTMLInputElement, v: string) => act(() => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
const pole = (el: HTMLElement, n: string) => [...el.querySelectorAll("input")].find((i) => i.getAttribute("aria-label")!.startsWith(n))!;
const wynik = (el: HTMLElement, l: string) => [...el.querySelectorAll(".calc-out")].find((o) => o.querySelector(".calc-out-l")!.textContent === l)?.querySelector(".calc-out-v")?.textContent;

describe("model Taylora (07.L08)", () => {
  it("m = 0,243529, C = 414,829 i odtworzenie obu prób", () => { expect(STALE.m).toBeCloseTo(0.243529, 6); expect(STALE.C).toBeCloseTo(414.829, 2); for (const p of PROBY) { expect(trwalosc(STALE, p.v)).toBeCloseTo(p.T, 9); expect(predkosc(STALE, p.T)).toBeCloseTo(p.v, 9); } });
  it("nachylenie log v od log T wynosi −m", () => expect((Math.log10(predkosc(STALE, 100)) - Math.log10(predkosc(STALE, 1))) / 2).toBeCloseTo(-STALE.m, 12));
  it("Te 18,64 min i 203,47 m/min, Tw 6,21 min i 265,88 m/min", () => { const o = optimum(STALE, KOSZTY); expect(o.Te).toBeCloseTo(18.64, 2); expect(o.ve).toBeCloseTo(203.47, 2); expect(o.Tw).toBeCloseTo(6.21, 2); expect(o.vw).toBeCloseTo(265.88, 2); expect(wZakresie(o.ve, ...PROBY)).toBe(true); expect(wZakresie(o.vw, ...PROBY)).toBe(false); });
  it("wzory trafiają w minimum kosztu i czasu policzonych wprost", () => { const o = optimum(STALE, KOSZTY), min = (f: (v: number) => number) => { let b = 100; for (let v = 100; v < 400; v += 0.05) if (f(v) < f(b)) b = v; return b; }; expect(min((v) => naCzesc(STALE, KOSZTY, v).koszt)).toBeCloseTo(o.ve, 0); expect(min((v) => naCzesc(STALE, KOSZTY, v).czas)).toBeCloseTo(o.vw, 0); });
  it("odpowiedź na pytanie z początku: 200 m/min taniej, 250 m/min szybciej", () => { const a = naCzesc(STALE, KOSZTY, 200), b = naCzesc(STALE, KOSZTY, 250); expect([a.koszt, a.czas, b.koszt, b.czas].map((x) => +x.toFixed(2))).toEqual([5.85, 1.65, 6.3, 1.5]); });
  it("pełne części: 12 przy 18,64 min, 13 przy 20 min, 6 przy 8 min i 1,2 min", () => { expect(pelne(18.64, 1.5)).toBe(12); expect(pelne(20, 1.5)).toBe(13); expect(pelne(8, 1.2)).toBe(6); expect(pelne(18, 1.5)).toBe(12); });
  it("blokada danych bez sensu", () => { const p = (a: number, b: number, c: number, d: number) => { const s = staleZProb({ v: a, T: b }, { v: c, T: d }); return s.ok ? "ok" : s.powod; }; expect(p(0, 20, 250, 8)).toBe("niedodatnie"); expect(p(200, 20, 250, 20)).toBe("czasy"); expect(p(200, 20, 200, 8)).toBe("predkosci"); expect(p(200, 8, 250, 20)).toBe("wykladnik"); expect(p(200, 20, 250, 19)).toBe("wykladnik"); });
  it("rozrzut: limit ze średniej przekraczają trzy krawędzie, limit najsłabszej żadna; kształt krzywej trafia w kryterium", () => { expect(pelne(KRAWEDZIE.reduce((a, b) => a + b, 0) / 8, 1.5)).toBe(12); expect(limitCzesci(12, 1.5).po).toBe(3); expect(limitCzesci(10, 1.5).po).toBe(0); expect(ksztalt(1)).toBeCloseTo(1); expect(ksztalt(0)).toBe(0); });
});

describe("grafiki", () => {
  it("części: zmiana czasu części liczy obie prędkości", () => { const el = pokaz(PartsPerEdge); expect(el.textContent).toContain("13 pełnych części"); expect(el.textContent).toContain("6 pełnych części"); wpisz(el.querySelector("input")!, "6"); expect(el.textContent).toContain("3 pełne części"); expect(el.textContent).toContain("1 pełna część"); });
  it("Taylor: między próbami bez ostrzeżenia, dalej ekstrapolacja", () => { const el = pokaz(TaylorLab), i = el.querySelector("input")!; wpisz(i, "200"); expect(el.querySelector(".ws-wynik")!.textContent).toContain("20,0 min"); expect(el.textContent).not.toContain("Ekstrapolacja"); wpisz(i, "260"); expect(el.textContent).toContain("Ekstrapolacja"); expect(el.textContent).toContain("−0,244"); });
  it("koszt: droższa krawędź przesuwa najniższy koszt ku mniejszej prędkości", () => { const el = pokaz(CostPanels), naj = () => Number(/Najtaniejok\. (\d+)/.exec(el.textContent!)![1]); expect(naj()).toBe(203); expect(el.textContent).toContain("266 m/min, T ≈ 6,2 min, poza zakresem prób"); wpisz(el.querySelectorAll("input")[1], "40"); expect(naj()).toBeLessThan(203); });
  it("rozrzut: limity", () => { const el = pokaz(EdgeScatter); expect(el.textContent).toContain("3 z 8"); klik(el, "najsłabsza z ośmiu: 10"); expect(el.textContent).toContain("0 z 8"); expect(el.textContent).toContain("następna może być słabsza"); });
});

describe("kalkulator trwałości", () => {
  it("przykład, ostrzeżenie o ekstrapolacji i blokady", () => {
    const el = pokaz(Trwalosc); expect(wynik(el, "Wykładnik m")).toBe("0,2435 "); expect(wynik(el, "Najniższy koszt przy")).toBe("203 m/min"); expect(el.textContent).toContain("największej wydajności (266)"); expect([...el.querySelectorAll("tbody tr")].map((r) => r.lastElementChild!.textContent)).toEqual(["12", "5", "9"]);
    wpisz(pole(el, "Próba 2: trwałość"), "20"); expect(el.textContent).toContain("tę samą trwałość"); expect(wynik(el, "Najniższy koszt przy")).toBeUndefined(); wpisz(pole(el, "Próba 2: trwałość"), "30"); expect(el.textContent).toContain("poza zakres od 0 do 1"); klik(el, "Przywróć przykład"); expect(wynik(el, "Najniższy koszt przy")).toBe("203 m/min");
    expect(wynik(el, "Koszt krawędzi")).toBe("12,00 zł"); expect(wynik(el, "Przy nominalnej liczbie")).toBe("9,00 zł"); wpisz(pole(el, "Krawędzie wykorzystane"), "2,4"); expect(wynik(el, "Koszt krawędzi")).toBe("15,00 zł"); wpisz(pole(el, "Krawędzie wykorzystane"), "5"); expect(el.textContent).toContain("nie może być więcej niż w płytce"); expect(wynik(el, "Koszt krawędzi")).toBeUndefined(); klik(el, "Przywróć przykład");
    klik(el, "znam m i C"); expect(el.textContent).toContain("Nie podano zakresu prób"); expect(el.textContent).not.toContain("Ekstrapolacja.");
  });
});
