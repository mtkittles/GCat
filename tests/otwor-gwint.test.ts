// @vitest-environment happy-dom
/* Kalkulator „Wiertło pod gwint” (SEO-09): tabela zgodna ze wzorami i katalogami, ocena wiertła, głębokości, blok G-kodu. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => createElement("a", { href }, children) }));
vi.mock("@number-flow/react", () => ({ default: ({ value }: { value: number }) => createElement("span", null, String(value)) }));
import OtworGwint from "@/app/kalkulator/otwor-pod-gwint/OtworGwint";
import { THREADS } from "@/lib/machining";
import { d1Max, d1Min, glebokosci, GWINTY, gwintPo, ocen, odchylka, P_MAX_WYG, polozenie, TD1, zakres } from "@/lib/otwor-gwint";
import { DANE } from "@/content/otworM10";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = () => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(OtworGwint))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const wpisz = (i: HTMLInputElement, v: string) => act(() => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(i, v); i.dispatchEvent(new Event("input", { bubbles: true })); });
const pole = (el: HTMLElement, n: string) => [...el.querySelectorAll<HTMLInputElement>(".calc-inp input")].find((i) => i.getAttribute("aria-label")!.startsWith(n))!;
const wynik = (el: HTMLElement, l: string) => [...el.querySelectorAll(".calc-out")].find((o) => o.querySelector(".calc-out-l")!.textContent === l)?.querySelector(".calc-out-v")?.textContent?.trim();

/* wartości wprost z tablic (Walter C 77–78, Ceratizit s. 101, wyciąg DIN 13 firmy Bossard) */
const TABLICE: Record<string, [number, number]> = {
  M3: [2.459, 2.599], "M3,5": [2.85, 3.01], M4: [3.242, 3.422], M5: [4.134, 4.334], M6: [4.917, 5.153], M7: [5.917, 6.153], M8: [6.647, 6.912], M10: [8.376, 8.676], M12: [10.106, 10.441], M14: [11.835, 12.21], M16: [13.835, 14.21], M18: [15.294, 15.744], M20: [17.294, 17.744], M22: [19.294, 19.744], M24: [20.752, 21.252], M27: [23.752, 24.252], M30: [26.211, 26.771], M33: [29.211, 29.771], M36: [31.67, 32.27], M39: [34.67, 35.27],
  "M8 × 0,75": [7.188, 7.378], "M8 × 1": [6.917, 7.153], "M10 × 0,75": [9.188, 9.378], "M10 × 1": [8.917, 9.153], "M10 × 1,25": [8.647, 8.912], "M12 × 1": [10.917, 11.153], "M12 × 1,25": [10.647, 10.912], "M12 × 1,5": [10.376, 10.676], "M14 × 1": [12.917, 13.153], "M14 × 1,25": [12.647, 12.912], "M14 × 1,5": [12.376, 12.676], "M16 × 1": [14.917, 15.153], "M16 × 1,5": [14.376, 14.676], "M18 × 1": [16.917, 17.153], "M18 × 1,5": [16.376, 16.676], "M18 × 2": [15.835, 16.21], "M20 × 1": [18.917, 19.153], "M20 × 1,5": [18.376, 18.676], "M20 × 2": [17.835, 18.21], "M22 × 1,5": [20.376, 20.676], "M22 × 2": [19.835, 20.21], "M24 × 1,5": [22.376, 22.676], "M24 × 2": [21.835, 22.21], "M27 × 1,5": [25.376, 25.676], "M27 × 2": [24.835, 25.21], "M30 × 1,5": [28.376, 28.676], "M30 × 2": [27.835, 28.21], "M33 × 2": [30.835, 31.21], "M36 × 1,5": [34.376, 34.676], "M36 × 3": [32.752, 33.252], "M39 × 3": [35.752, 36.252],
};

describe("tabela gwintów", () => {
  it("granice D1 ze wzoru i tolerancji zgadzają się z tablicami dla każdego gwintu", () => {
    expect(GWINTY.map((g) => g.id).sort()).toEqual(Object.keys(TABLICE).sort());
    for (const g of GWINTY) { expect(TD1[g.P], g.id).toBeDefined(); expect(d1Min(g.D, g.P), g.id).toBeCloseTo(TABLICE[g.id][0], 2); expect(Math.abs(d1Min(g.D, g.P) - TABLICE[g.id][0]), g.id).toBeLessThan(0.0011); expect(Math.abs(d1Max(g.D, g.P) - TABLICE[g.id][1]), g.id).toBeLessThan(0.0011); }
  });
  it("wiertło mieści się w 6H, blisko reguły D − P; zgodne z /kalkulator i wpisem Labs", () => {
    for (const g of GWINTY) { const z = zakres(g, "skrawa")!; expect(ocen(g.w, z, g.P), g.id).not.toBe("male"); expect(ocen(g.w, z, g.P), g.id).not.toBe("duze"); expect(Math.abs(g.w - (g.D - g.P)), g.id).toBeLessThanOrEqual(0.0501); }
    for (const t of THREADS) expect(gwintPo(t.name).w, t.name).toBe(t.drill);
    const labs = readFileSync("content/labs/wiertlo-pod-gwint.mdx", "utf8");
    for (const m of labs.matchAll(/^ {2}\| (M\d+(?: × [\d,]+)?) +\|(.+)\|$/gm)) { const k = m[2].split("|").map((x) => x.trim()), g = GWINTY.find((x) => x.id === m[1])!; expect(g, m[1]).toBeDefined(); expect(k, m[1]).toContain(String(g.w).replace(".", ",") + (Number.isInteger(g.w) ? ",0" : "")); }
  });
  it("wygniatak: Walter mieści się w zakresie Ceratizit i trzyma się reguły D − 0,45 P", () => {
    let n = 0;
    for (const g of GWINTY) {
      if (g.walter) expect(Math.abs(g.walter - (g.D - 0.45 * g.P)), g.id).toBeLessThanOrEqual(0.06);
      if (g.walter && g.cer) { n++; expect(g.walter, g.id).toBeGreaterThanOrEqual(g.cer[0]); expect(g.walter, g.id).toBeLessThanOrEqual(g.cer[1]); }
      const z = zakres(g, "wygniata"); expect(z === null, g.id).toBe(g.P > P_MAX_WYG); if (z) { expect(z.w).toBeGreaterThan(g.w); expect(ocen(z.w, z, g.P), g.id).toBe("ok"); }
    }
    expect(n).toBeGreaterThan(15);
  });
});

describe("ocena i głębokości", () => {
  it("M8: 6,6 za małe o 0,047, 6,8 na 58%, 6,9 blisko granicy, 7,0 za duże o 0,088", () => {
    const z = zakres(gwintPo("M8"), "skrawa")!; expect([6.6, 6.8, 6.9, 7].map((w) => ocen(w, z, 1.25))).toEqual(["male", "ok", "blisko", "duze"]);
    expect(z.od - 6.6).toBeCloseTo(0.047, 3); expect(7 - z.do_).toBeCloseTo(0.088, 3); expect(Math.round(100 * polozenie(6.8, z))).toBe(58);
  });
  it("odchyłka otworu według skoku", () => expect([0.25, 0.4, 0.5, 0.8, 1, 3].map(odchylka)).toEqual([0.01, 0.02, 0.03, 0.03, 0.05, 0.05]));
  it("przelotowy jak we wpisie Labs: Z−18,5 i Z−21,25", () => { const q = glebokosci({ h: 15, przelot: true, P: 1.25, w: 6.8, phi: 118, nz: 5, luz: 1.457 }); expect(q.zW).toBeCloseTo(-18.5, 2); expect(q.zG).toBe(-21.25); });
  it("wspólny program M10: gwintownik do Z−27,5; nieprzelotowy jak w karcie gwintownika: 19,5 i pełna średnica 22", () => {
    expect(glebokosci({ h: DANE.plyta[2], przelot: true, P: 1.5, w: DANE.D, phi: DANE.phiW, nz: 5, luz: 1.45 }).zG).toBe(-27.5);
    const q = glebokosci({ h: 15, przelot: false, P: 1.5, w: 8.5, phi: 140, nz: 3, luz: 2.5 }); expect(q.zG).toBe(-19.5); expect(q.pelna).toBe(22);
  });
});

describe("strona", () => {
  it("przykład, zmiana gwintu i narzędzia, blok G-kodu", () => {
    const el = pokaz(); expect(wynik(el, "Wiertło")).toBe("⌀6,8 mm"); expect(el.textContent).toContain("⌀6,8 pasuje"); expect(el.querySelector(".calc-code")!.textContent).toContain("Z-21.25 R5. F625");
    klik(el, "M10 × 1,5"); expect(wynik(el, "Wiertło")).toBe("⌀8,5 mm"); expect(pole(el, "Wiertło, które masz").value).toBe("8,5"); expect(el.querySelector(".calc-code")!.textContent).toContain("(GWINTOWNIK M10X1.5)");
    wpisz(pole(el, "Wiertło, które masz"), "8,7"); expect(el.textContent).toContain("⌀8,7 jest za duże o 0,024 mm");
    klik(el, "wygniatak"); expect(wynik(el, "Wiertło pod wygniatak")).toBe("⌀9,3 mm"); expect(wynik(el, "Otwór od")).toBe("9,25 mm"); expect(el.textContent).toContain("Walter ⌀9,3, Ceratizit ⌀9,35"); expect(el.querySelector(".calc-code")!.textContent).toContain("(WYGNIATAK M10X1.5)");
    klik(el, "M36 × 4"); expect(wynik(el, "Wiertło pod wygniatak")).toBe("brak danych"); expect(el.textContent).toContain("Zapytaj producenta narzędzia");
    klik(el, "M27 × 3"); expect(el.textContent).toContain("nie podają tego rozmiaru. Wartość z reguły");
  });
  it("nieprzelotowy zmienia nakrój na C, błędny wpis gasi wynik, powrót do przykładu naprawia pole", () => {
    const el = pokaz(); klik(el, "nieprzelotowy"); expect(wynik(el, "Koniec gwintownika")).toBe("Z−18,75"); wpisz(pole(el, "Długość pełnego gwintu"), ""); expect(el.querySelector(".calc-stale")).not.toBeNull(); expect(wynik(el, "Koniec wiertła")).toBe("—");
    klik(el, "Przywróć przykład"); expect(el.querySelector(".calc-stale")).toBeNull(); expect(pole(el, "Grubość ścianki").value).toBe("15");
  });
  it("po błędnym wpisie wybór gwintu wstawia jego wiertło do pola", () => {
    const el = pokaz(), i = pole(el, "Wiertło, które masz"); act(() => { i.dispatchEvent(new FocusEvent("focusin", { bubbles: true })); }); wpisz(i, ""); act(() => { i.dispatchEvent(new FocusEvent("focusout", { bubbles: true })); }); expect(el.querySelector(".is-invalid")).not.toBeNull();
    klik(el, "M12 × 1,75"); expect(pole(el, "Wiertło, które masz").value).toBe("10,2"); expect(el.querySelector(".is-invalid")).toBeNull(); expect(el.querySelector(".calc-stale")).toBeNull();
  });
});
