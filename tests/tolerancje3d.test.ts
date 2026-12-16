import { describe, expect, it } from "vitest";
import { droga, KSZTALTY, mikrometr, naStole, poza, wPryzmie, zarys, zgodna, type Rodzaj } from "@/components/tolerancje3d/logika";

const siatka = (n: number, lo: number, hi: number) => Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
const rozstep = (v: number[]) => Math.max(...v) - Math.min(...v);

describe("kształty błędu", () => {
  it("rozstęp każdego kształtu wynosi 1, więc odchyłka = e", () => {
    for (const r of Object.keys(KSZTALTY) as Rodzaj[]) for (const k of KSZTALTY[r]) {
      const v = siatka(120, r === "plaskosc" ? -1 : 0, 1).flatMap((a) => siatka(60, -1, 1).map((b) => k.f(a, b)));
      expect(rozstep(v), `${r}/${k.id}`).toBeCloseTo(1, 2);
      expect(Math.max(...v), `${r}/${k.id}`).toBeCloseTo(0.5, 2);
    }
  });
  it("płaskość i prostoliniowość: pochylenie pola niczego nie poprawia (strefa najmniejsza)", () => {
    for (const k of KSZTALTY.plaskosc) for (const p of [-0.2, 0, 0.2]) for (const q of [-0.2, 0, 0.2])
      expect(rozstep(siatka(40, -1, 1).flatMap((a) => siatka(40, -1, 1).map((b) => k.f(a, b) - p * a - q * b))), k.id).toBeGreaterThanOrEqual(1 - 1e-9);
    for (const k of KSZTALTY.prostoliniowosc) for (const p of [-0.2, -0.05, 0.05, 0.2]) expect(rozstep(siatka(80, -1, 1).map((b) => k.f(0, b) - p * b)), k.id).toBeGreaterThanOrEqual(1 - 1e-9);
  });
  it("okrągłość: przesunięcie środka okręgów niczego nie poprawia", () => {
    for (const k of KSZTALTY.okraglosc) for (const x of [-0.2, 0.2]) for (const y of [-0.2, 0, 0.2])
      expect(rozstep(siatka(360, 0, 1).map((a) => k.f(a, 0) - x * Math.cos(2 * Math.PI * a) - y * Math.sin(2 * Math.PI * a))), k.id).toBeGreaterThan(1);
  });
  it("ocena: granica należy do pola", () => { expect([zgodna(50, 50), zgodna(55, 50), poza(25, 50), poza(26, 50)]).toEqual([true, false, false, true]); });
  it("droga końcówki nie wychodzi poza element", () => {
    for (const r of Object.keys(KSZTALTY) as Rodzaj[]) for (const s of siatka(50, 0, 1)) { const [a, b] = droga(r, s); expect(Math.abs(a)).toBeLessThanOrEqual(1); expect(Math.abs(b)).toBeLessThanOrEqual(1); }
  });
});

describe("wałek o trzech łukach", () => {
  const R = 10, a = 0.025, fi = siatka(360, 0, 2 * Math.PI);
  it("mikrometr pokazuje stałą średnicę, a okrągłość wynosi 2a", () => {
    expect(rozstep(fi.map((f) => mikrometr(R, a, 3, f)))).toBeLessThan(1e-9);
    expect(rozstep(fi.map((f) => Math.hypot(...zarys(R, a, 3, f))))).toBeCloseTo(0.05, 6);
    expect(rozstep(fi.map((f) => naStole(R, a, 3, f)))).toBeCloseTo(0.05, 6);
  });
  it("pryzma 60° powiększa błąd trzech łuków trzy razy; owal mikrometr widzi podwójnie", () => {
    expect(rozstep(fi.map((f) => wPryzmie(R, a, 3, f).top))).toBeCloseTo(0.15, 6);
    expect(rozstep(fi.map((f) => mikrometr(R, a, 2, f)))).toBeCloseTo(0.1, 6);
  });
  it("owal w pryzmie 60° nie rusza czujnika", () => { expect(rozstep(fi.map((f) => wPryzmie(R, a, 2, f).top))).toBeLessThan(1e-9); });
});
