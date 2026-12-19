// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import { fi, ocenaISO, polozenie } from "@/lib/cieplo";
import { belka, iKolo, iProst, liczba, ostrzezenia, podSila, powiekszenie, zmianaOtworu, type Podparcie } from "@/lib/ugiecie";
import { ugiecieWalka, ugiecieWspornika } from "@/lib/sily";
import Ugiecie from "@/app/kalkulator/ugiecie/Ugiecie";
import Rozszerzalnosc from "@/app/kalkulator/rozszerzalnosc/Rozszerzalnosc";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));      // wzory KaTeX dochodzą z opóźnieniem
const pokaz = (C: React.ComponentType) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(C))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const wynik = (el: HTMLElement, l: string) => [...el.querySelectorAll(".calc-out")].find((o) => o.querySelector(".calc-out-l")!.textContent === l)?.querySelector(".calc-out-v")?.textContent;
const wpisz = (el: HTMLElement, id: string, v: string) => { const i = [...el.querySelectorAll("input")].find((x) => x.getAttribute("aria-label")!.startsWith(id))!; act(() => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); }); };

describe("belka", () => {
  const EI = 210000 * iKolo(20), L = 200, F = 100;
  it("ugięcie pod siłą: linia ugięcia zgadza się z wzorem zamkniętym", () => {
    for (const pod of ["uchwyt", "kiel", "kly"] as Podparcie[]) for (const a of [20, 90, 150, 198]) expect(belka(pod, a, a, L, F, EI) / podSila(pod, a, L, F, EI)).toBeCloseTo(1, 9);
  });
  it("warunki brzegowe: zero w uchwycie i na kle, w uchwycie także zerowe pochylenie", () => {
    for (const pod of ["uchwyt", "kiel", "kly"] as Podparcie[]) { expect(belka(pod, 0, 120, L, F, EI)).toBeCloseTo(0, 12); if (pod !== "uchwyt") expect(belka(pod, L, 120, L, F, EI)).toBeCloseTo(0, 12); }
    for (const pod of ["uchwyt", "kiel"] as Podparcie[]) expect(belka(pod, 1e-3, 120, L, F, EI) / 1e-3).toBeLessThan(1e-7);
    expect(belka("kly", 1e-3, 120, L, F, EI) / 1e-3).toBeGreaterThan(1e-5);
  });
  it("kieł usztywnia: w środku uchwyt z kłem < kły < wspornik, na końcu zero", () => {
    const m = (p: Podparcie) => podSila(p, 100, L, F, EI); expect(m("kiel")).toBeLessThan(m("kly")); expect(m("kly")).toBeLessThan(podSila("uchwyt", 200, L, F, EI)); expect(podSila("kiel", L, L, F, EI)).toBe(0);
    expect(m("kly")).toBeCloseTo((F * L ** 3) / (48 * EI), 12); expect(m("kiel")).toBeCloseTo((7 * F * L ** 3) / (768 * EI), 12);
  });
  it("zgodność z lekcją o siłach: 20,7 µm i kształt baryłki", () => {
    expect(podSila("uchwyt", 40, 40, 100, 210000 * iKolo(10)) * 1000).toBeCloseTo(20.7, 1); expect(podSila("uchwyt", 40, 40, 100, 210000 * iKolo(10))).toBeCloseTo(ugiecieWspornika(100, 40, 10, 210000), 12);
    for (const x of [20, 70, 100]) expect(podSila("kly", x, L, F, EI) / podSila("kly", 100, L, F, EI)).toBeCloseTo(ugiecieWalka(x, L), 9);
  });
  it("wysięg × 2 = × 8, średnica × 2 = × 0,0625, grubość ścianki × 2 = × 0,125", () => {
    const w = (L: number, d: number) => podSila("uchwyt", L, L, 100, 210000 * iKolo(d)); expect(w(80, 10) / w(40, 10)).toBeCloseTo(8); expect(w(40, 20) / w(40, 10)).toBeCloseTo(0.0625); expect(iProst(50, 3) / iProst(50, 6)).toBeCloseTo(0.125);
    expect(liczba(w(10, 32) / w(150, 2))).toBe("4,52 · 10⁻⁹");
  });
  it("wytaczak: Fp zmniejsza otwór prawie o 2δ, Fc zmienia średnicę tylko trochę", () => {
    expect(zmianaOtworu(30, 0.01, 0)).toBeCloseTo(-0.02, 12); const t = zmianaOtworu(30, 0, 0.01); expect(t).toBeGreaterThan(0); expect(t).toBeLessThan(1e-5);
  });
  it("rysunek i ostrzeżenia", () => {
    expect(powiekszenie(0.02, 2.4)).toBe(500); expect(powiekszenie(0, 1)).toBe(1); expect(powiekszenie(100, 5)).toBe(1);
    expect(ostrzezenia(50, 20, 0.001)).toHaveLength(1); expect(ostrzezenia(100, 20, 0.001)).toHaveLength(0); expect(ostrzezenia(100, 20, 0.001, true)).toHaveLength(1); expect(ostrzezenia(200, 20, 25)).toHaveLength(1); expect(ostrzezenia(200, 20, 0.1)).toHaveLength(0);
    expect([liczba(20.7), liczba(0.0625), liczba(8), liczba(-1.5), liczba(0)]).toEqual(["20,7", "0,0625", "8,00", "−1,50", "0"]);
  });
});

describe("kalkulator ugięcia", () => {
  it("błąd średnicy wałka to dwa ugięcia, wałek z kłem liczy się innym wzorem", () => {
    const el = pokaz(Ugiecie); expect(wynik(el, "Ugięcie pod siłą")).toBe("20,2 µm"); expect(wynik(el, "Średnica większa o")).toBe("40,4 µm");
    klik(el, "wałek z kłem"); expect(el.textContent).toContain("Powstaje baryłka"); klik(el, "Największy błąd"); expect(wynik(el, "Średnica większa o")).toBe(wynik(el, "Największy błąd średnicy"));
  });
  it("ścianka i frez: wpływ na wymiar to jedno ugięcie, zwrot siły zmienia opis", () => {
    const el = pokaz(Ugiecie); klik(el, "cienka ścianka"); expect(wynik(el, "Ścianka grubsza o")).toBe(wynik(el, "Ugięcie pod siłą"));
    klik(el, "frez"); expect(wynik(el, "Naddatek na ściance")).toBeTruthy(); klik(el, "siła wciąga frez w ściankę"); expect(wynik(el, "Podcięcie ścianki")).toBeTruthy();
  });
  it("wariant: podwojony wysięg daje 8,00×, błędny wpis chowa wynik", () => {
    const el = pokaz(Ugiecie); klik(el, "frez"); klik(el, "Zapamiętaj jako wariant 1"); expect(el.textContent).toContain("1,00×"); wpisz(el, "Wysięg", "80"); expect(el.textContent).toContain("8,00×");
    wpisz(el, "Wysięg", "0"); expect(wynik(el, "Ugięcie pod siłą")).toBe("— µm");
  });
});

describe("kalkulator rozszerzalności", () => {
  it("położenie względem granic bez niepewności", () => { expect([10, 10.2, 9.8, 10.1].map((d) => polozenie(d, 9.9, 10.1))).toEqual(["wewnątrz", "powyżej", "poniżej", "wewnątrz"]); });
  it("ISO 14253-1:2017: próg 95%, pas 1,65 · u przy szerokiej tolerancji", () => {
    expect(fi(0)).toBeCloseTo(0.5, 6); expect(fi(1.644854)).toBeCloseTo(0.95, 5); expect(fi(-1.959964)).toBeCloseTo(0.025, 5);
    const u = 0.005, o = (d: number) => ocenaISO(d, 9.9, 10.1, 2 * u);
    expect(o(10).strefa![1]).toBeCloseTo(10.1 - 1.6449 * u, 5); expect(o(10).strefa![0]).toBeCloseTo(9.9 + 1.6449 * u, 5);
    expect([10.0917, 10.0919, 10.1, 10.1081, 10.1083, 9.8917].map((d) => o(d).wynik)).toEqual(["zgodność", "strefa niepewności", "strefa niepewności", "strefa niepewności", "niezgodność", "niezgodność"]);
    expect(o(10.1).pc).toBeCloseTo(0.5, 6);
  });
  it("wąska tolerancja: przy szerokości 3,92 · u zostaje sam środek, przy węższej nic", () => {
    const s = ocenaISO(10, 10 - 1.961, 10 + 1.961, 2).strefa!; expect(s[1] - s[0]).toBeLessThan(0.2); expect(ocenaISO(10, 10 - 1.95, 10 + 1.95, 2)).toMatchObject({ wynik: "strefa niepewności", strefa: null });
    const w = ocenaISO(10, 7, 13, 2).strefa!; expect(13 - w[1]).toBeGreaterThan(1.6449); expect(13 - w[1]).toBeLessThan(1.96);
  });
  it("odczyt 100,010 mm w 45 °C: w 20 °C poniżej granicy, bez wyroku o zgodności", () => {
    const el = pokaz(Rozszerzalnosc); expect(wynik(el, "Wymiar w 20 °C")).toBe("99,9813 mm"); expect(el.textContent).toContain("poniżej dolnej granicy"); expect(el.textContent).toContain("a nie decyzja o zgodności");
    wpisz(el, "Niepewność", "5"); expect(el.textContent).toContain("strefie niepewności"); wpisz(el, "Niepewność", "2"); expect(el.textContent).toContain("niezgodność jest wykazana"); wpisz(el, "Niepewność", "50"); expect(el.textContent).toContain("Zgodności nie wykaże żaden wynik");
  });
  it("test raportu w drugą stronę: 100 mm w 20 °C to 100,0288 mm w 45 °C (+28,75 µm)", () => {
    const el = pokaz(Rozszerzalnosc); klik(el, "mam wymiar w 20 °C"); wpisz(el, "Średnica", "100"); expect(wynik(el, "Wymiar w 45 °C")).toBe("100,0288 mm"); expect(wynik(el, "Zmiana od 20 °C")).toMatch(/^\+28,[78] µm$/);
    wpisz(el, "Temperatura", "20"); expect(wynik(el, "Zmiana od 20 °C")).toBe("0 µm");
  });
  it("wynik już przeliczony przez przyrząd nie jest poprawiany drugi raz", () => {
    const el = pokaz(Rozszerzalnosc); klik(el, "przyrząd już przeliczył na 20 °C"); expect(wynik(el, "Wymiar w 20 °C")).toBe("100,0100 mm"); expect(el.textContent).toContain("Druga poprawka");
  });
});
