// @vitest-environment happy-dom
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import Frezowanie3D from "@/components/sily/Frezowanie3D";
import Toczenie3D from "@/components/sily/Toczenie3D";
import { wektoryToczenia } from "@/components/sily/wektory";
import { FeedVsDepth, ForceSignal, KrSplit, MerchantCircle, Overhang, ShaftBarrel } from "@/components/technologia/interaktywne-sily";
import { AL_GRADISEK, katyPracy, kienzle, kolo, przebieg, rozklad, silyFrezu, ugiecieWalka, ugiecieWspornika, wypadkowa, type UstFrez } from "@/lib/sily";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= class { observe() {} disconnect() {} unobserve() {} };

/* Raport 01–09, paczka E1b (07.L03): zwroty składowych, suma wektorów, frezowanie, ugięcie, koło Merchanta. */
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const guzik = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLButtonElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => guzik(b, t).click());
const U: UstFrez = { z: 2, ae: 4, ap: 2, fz: 0.1, wsp: true };

describe("toczenie", () => {
  it("300, 400 i 0 N dają 500 N", () => { expect(wypadkowa(300, 400, 0)).toBe(500); });
  it("na nożu: Fc w dół, Ff przeciw posuwowi, Fp od osi; na przedmiocie przeciwnie i z tą samą wartością", () => {
    const s = { fc: 1, ff: 0.4, fp: 0.2 }, n = wektoryToczenia({ ...s, przedmiot: false }), p = wektoryToczenia({ ...s, przedmiot: true });
    expect(n.c[1]).toBeLessThan(0); expect(n.f[0]).toBeGreaterThan(0); expect(n.p[2]).toBeGreaterThan(0);
    for (const k of ["c", "f", "p", "r"] as const) n[k].forEach((x, i) => expect(p[k][i]).toBeCloseTo(-x, 10));
    expect(Math.hypot(...n.r)).toBeCloseTo(Math.hypot(Math.hypot(...n.c), Math.hypot(...n.f), Math.hypot(...n.p)), 10);
  });
  it("składowe na nożu są wzajemnie prostopadłe", () => {
    const n = wektoryToczenia({ fc: 1, ff: 0.4, fp: 0.2, przedmiot: false }), il = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
    expect([il(n.c, n.f), il(n.c, n.p), il(n.f, n.p)].map(Math.abs)).toEqual([0, 0, 0]);
  });
  it("widok: przełącznik strony zmienia opis, rachunek kontrolny pokazuje 500 N", () => {
    const b = render(createElement(Toczenie3D));
    expect(b.querySelector(".si-konw")!.textContent).toContain("na narzędzie"); klik(b, "siły na przedmiot"); expect(b.querySelector(".si-konw")!.textContent).toContain("Siły działające na przedmiot"); expect(b.textContent).toContain("do osi wałka"); expect(b.textContent).toContain("Fc′");
    klik(b, "rachunek"); expect(b.textContent).toContain("500 N");
  });
});

describe("frezowanie", () => {
  it("kąt pracy: współbieżnie kończy na 180°, przeciwbieżnie zaczyna od 0°", () => {
    expect(katyPracy({ ae: 4, wsp: true })).toEqual([90, 180]); const [a, b] = katyPracy({ ae: 4, wsp: false }); expect([a, Math.round(b)]).toEqual([0, 90]);
  });
  it("siła styczna zęba zgadza się z wzorem dla cienkiego plastra", () => {
    const ap = 0.001, f = silyFrezu({ ...U, z: 1, ap, wsp: false }, 60, 1), h = 0.1 * Math.sin((60 * Math.PI) / 180);
    expect(f.zeby[0].ft).toBeCloseTo((AL_GRADISEK.kte + AL_GRADISEK.ktc * h) * ap, 4);
  });
  it("współbieżnie frez przez cały czas odpycha przedmiot, przeciwbieżnie siła normalna zmienia zwrot", () => {
    for (const ae of [1, 2, 4, 6]) expect(przebieg({ ...U, ae }).every((f) => f[1] >= -1e-9), `ae ${ae}`).toBe(true);
    const y = przebieg({ ...U, wsp: false }).map((f) => f[1]); expect(Math.min(...y)).toBeLessThan(-1); expect(Math.max(...y)).toBeGreaterThan(1);
  });
  it("Fa na frez zawsze w dół (prawe cięcie, prawa helisa)", () => {
    for (const wsp of [true, false]) expect(przebieg({ ...U, wsp }).every((f) => f[2] <= 0)).toBe(true);
  });
  it("suma to suma wektorów zębów, a przebieg powtarza się co podziałkę", () => {
    const f = silyFrezu({ ...U, z: 4 }, 100); for (const i of [0, 1, 2]) expect(f.suma[i]).toBeCloseTo(f.zeby.reduce((s, z) => s + z.sila[i], 0), 10);
    const g = silyFrezu({ ...U, z: 4 }, 190); f.suma.forEach((x, i) => expect(g.suma[i]).toBeCloseTo(x, 8));
  });
  it("widok: „Wejście zęba” zatrzymuje ruch na kącie wejścia, zwroty na przedmiocie są przeciwne", () => {
    const b = render(createElement(Frezowanie3D)), fy = () => Number(b.querySelectorAll(".si-leg b")[1].textContent!.replace(" N", "").replace("−", "-"));
    klik(b, "Wejście zęba"); expect(b.querySelector("output")!.textContent).toBe("100°");
    const x = fy(); expect(x).toBeGreaterThan(0); klik(b, "na przedmiot"); expect(fy()).toBe(-x);
  });
});

describe("parametry, ugięcie, modele", () => {
  it("Kienzle: głębokość × 2 podwaja siłę, posuw × 2 daje 2^0,71", () => {
    const a = kienzle(1500, 0.29, 2, 0.2); expect(a).toBeCloseTo(957, 0); expect(kienzle(1500, 0.29, 4, 0.2) / a).toBeCloseTo(2, 10); expect(kienzle(1500, 0.29, 2, 0.4) / a).toBeCloseTo(1.636, 3);
    const b = render(createElement(FeedVsDepth)); klik(b, "Posuw"); expect(b.textContent).toContain("× 1,64"); klik(b, "Głębokość"); expect(b.textContent).toContain("× 2,00");
  });
  it("kąt przystawienia: 90° tylko wzdłuż posuwu, 45° po równo", () => {
    expect(rozklad(100, 90).odpor).toBeCloseTo(0, 10); expect(rozklad(100, 45).posuw).toBeCloseTo(rozklad(100, 45).odpor, 10);
    const b = render(createElement(KrSplit)); expect(b.textContent).toContain("100%"); klik(b, "frezowanie"); expect(b.textContent).toContain("wzdłuż osi");
  });
  it("wspornik: 20,7 µm w przykładzie, wysięg × 2 to 8 razy, średnica × 2 to 1/16", () => {
    const y = ugiecieWspornika(100, 40, 10, 210000); expect(y).toBeCloseTo(0.0207, 4); expect(ugiecieWspornika(100, 80, 10, 210000) / y).toBeCloseTo(8, 8); expect(ugiecieWspornika(100, 40, 20, 210000) / y).toBeCloseTo(1 / 16, 8);
    const b = render(createElement(Overhang)); klik(b, "Wysięg"); expect(b.textContent).toContain("× 8,00"); klik(b, "Średnica"); expect(b.textContent).toContain("× 0,06");
  });
  it("wałek w kłach: zero przy podporach, najwięcej pośrodku", () => {
    expect(ugiecieWalka(0, 1)).toBe(0); expect(ugiecieWalka(0.5, 1)).toBe(1); expect(ugiecieWalka(0.2, 1)).toBeCloseTo(ugiecieWalka(0.8, 1), 10);
    const d = render(createElement(ShaftBarrel)).innerHTML; expect(d).not.toContain("NaN");
  });
  it("koło Merchanta: każda para ma tę samą wypadkową, μ = tg β", () => {
    for (const g of [-5, 10, 20]) for (const f of [15, 23, 40]) { const k = kolo(400, 200, g, f); expect(Math.hypot(k.f, k.n)).toBeCloseTo(k.r, 8); expect(Math.hypot(k.fs, k.fn)).toBeCloseTo(k.r, 8); expect(Math.tan((k.beta * Math.PI) / 180)).toBeCloseTo(k.f / k.n, 8); }
    const k = kolo(400, 200, 10, 23); expect(k.f).toBeCloseTo(266.4, 1); expect(k.n).toBeCloseTo(359.2, 1);
    const b = render(createElement(MerchantCircle)); klik(b, "F i N"); expect(b.textContent).toContain("266 N");
  });
  it("siłomierz: rzadkie próbkowanie zaniża szczyty części zębów, opis mówi, że dane są wyliczone", () => {
    const b = render(createElement(ForceSignal)), szczyt = () => b.querySelectorAll(".ws-wynik b")[1].textContent!;
    const [gesto] = [Number.parseInt(szczyt())]; klik(b, "500 Hz"); expect(Number.parseInt(szczyt())).toBeLessThan(0.9 * gesto); expect(b.textContent).toContain("nie zmierzone");
  });
});
