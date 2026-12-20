// @vitest-environment happy-dom
/* Drgania (raport 01–09, 07.L09): częstotliwości, dwie fale, granica stabilności sprawdzona równaniem i symulacją w czasie. */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { HarmonicsLab, RegenerativeLab, SpectrumQuiz, StabilityMap, TapTest } from "@/components/technologia/interaktywne-drgania";
import { apGraniczne, granica, grubosc, minimum, najblizsza, naHarmonicznej, obrotowa, obrotyK, ostrzy, podatnosc, PRZYKLAD, wahanie } from "@/lib/drgania";

describe("częstotliwości freza", () => {
  it("5000 obr/min, z = 4: 83,33, 333,33 i trzecia harmoniczna 1000 Hz; 4800: 960 Hz", () => {
    expect(obrotowa(5000)).toBeCloseTo(83.33, 2); expect(ostrzy(5000, 4)).toBeCloseTo(333.33, 2);
    expect(najblizsza(5000, 4, 1000)).toMatchObject({ k: 3 }); expect(najblizsza(5000, 4, 1000).odstep).toBeCloseTo(0, 6);
    expect(najblizsza(4800, 4, 1000).f).toBeCloseTo(960, 6);
    expect([1, 2, 3].map((k) => obrotyK(1000, 4, k))).toEqual([15000, 7500, 5000]);
  });
  it("ćwiczenie: przy 5500 obr/min pik 1030 Hz nie jest wielokrotnością obrotów, a 1100 Hz jest; przy 5000 pik 1000 Hz jest", () => {
    expect(naHarmonicznej(1030, 5500)).toBe(false); expect(naHarmonicznej(1100, 5500)).toBe(true); expect(naHarmonicznej(1000, 5000)).toBe(true);
  });
});

describe("dwie fale", () => {
  it("w fazie grubość stała, przy 1,6 rad od 0,064 do 0,136 mm", () => {
    const k = Array.from({ length: 721 }, (_, i) => (i * Math.PI) / 360), h = (f: number) => k.map((x) => grubosc(0.1, 0.025, f, x));
    h(0).forEach((x) => expect(x).toBeCloseTo(0.1, 12));
    expect(Math.min(...h(1.6))).toBeCloseTo(0.1 - wahanie(0.025, 1.6), 5); expect(Math.max(...h(1.6))).toBeCloseTo(0.1359, 4);
  });
});

describe("granica stabilności", () => {
  const z = PRZYKLAD.zeta;
  it("spełnia równanie charakterystyczne 1 + b·G·(1 − e^(−iωτ)) = 0", () => {
    for (const u of [0.22, 0.28, 0.3333, 0.3667, 0.45, 0.7, 1, 1.3]) {
      const { lim, r } = granica(u, z), g = podatnosc(r, z), a = (2 * Math.PI * r) / u, re = 1 - Math.cos(a), im = Math.sin(a);
      expect(1 + lim * (g.re * re - g.im * im)).toBeCloseTo(0, 5); expect(lim * (g.re * im + g.im * re)).toBeCloseTo(0, 5);
      expect(lim).toBeGreaterThanOrEqual(minimum(z) - 1e-9);
    }
  });
  it("symulacja w czasie: 10% poniżej granicy zaburzenie gaśnie, 10% powyżej rośnie", () => {
    const wzrost = (u: number, b: number) => {
      const T = (2 * Math.PI) / u, N = Math.round(T / 0.01), dt = T / N, x = [1e-3]; let v = 0;
      for (let i = 0; i < N * Math.ceil(700 / T); i++) { const a = b * ((x[i - N] ?? 0) - x[i]) - 2 * z * v - x[i]; v += a * dt; x.push(x[i] + v * dt); }
      const m = (a: number, c: number) => Math.max(...x.slice(Math.floor(a * x.length), Math.floor(c * x.length)).map(Math.abs));
      return m(0.85, 1) / m(0.4, 0.55);
    };
    for (const u of [0.3333, 0.3667, 0.7]) { const { lim } = granica(u, z); expect(wzrost(u, lim * 0.9)).toBeLessThan(1); expect(wzrost(u, lim * 1.1)).toBeGreaterThan(1); }
  });
  it("punkty A i B: przy 2,5 mm 5000 obr/min pod granicą, 5500 nad nią", () => {
    expect(apGraniczne(5000).ap).toBeGreaterThan(2.5); expect(apGraniczne(5500).ap).toBeLessThan(2.5); expect(apGraniczne(5500).f).toBeCloseTo(1029, -1);
  });
});

describe("grafiki", () => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  (globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
  const korzenie: Root[] = [];
  afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
  const pokaz = (e: React.ReactElement) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(e)); return el; };
  const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
  it("przełącznik fazy wyrównuje grubość, a podpis zależy od obróbki", () => {
    const el = pokaz(createElement(RegenerativeLab)); expect(el.textContent).toContain("0,136 mm"); expect(el.textContent).toContain("poprzedni obrót");
    klik(el, "Zgodne w fazie"); expect(el.textContent).not.toContain("0,136"); klik(el, "Frezowanie"); expect(el.textContent).toContain("poprzednie ostrze");
  });
  it("harmoniczne: 5000 i 4800 bez oceny stabilności, k = 1 i 2 poza zakresem", () => {
    const el = pokaz(createElement(HarmonicsLab)); expect(el.textContent).toContain("Prędkość obrotowa do weryfikacji"); expect(el.textContent!.match(/poza zakresem/g)).toHaveLength(2);
    klik(el, "4800 obr/min"); expect(el.textContent).toContain("960 Hz"); expect(el.textContent).not.toMatch(/stabiln/);
  });
  it("mapa: pod granicą przypomina o drganiach wymuszonych", () => {
    const el = pokaz(createElement(StabilityMap)); expect(el.textContent).toContain("3. harmoniczna ostrzy leży przy fr"); klik(el, "Punkt B"); expect(el.textContent).toContain("powyżej granicy");
  });
  it("test młotkowy i ćwiczenie reagują na przyciski", () => {
    const el = pokaz(createElement(TapTest)); klik(el, "Uderz młotkiem"); expect(el.textContent).toContain("Sama FRF nie jest jeszcze mapą");
    const q = pokaz(createElement(SpectrumQuiz)); klik(q, "5000 obr/min"); expect(q.textContent).toContain("Nie, to próba 5500"); klik(q, "5500 obr/min"); expect(q.textContent).toContain("Tak.");
  });
});
