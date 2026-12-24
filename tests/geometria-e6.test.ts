// @vitest-environment happy-dom
/* Dział Narzędzia (raport 01–09, E6: karty 04.01–04.07): rachunki kontrolne z raportu i grafiki interaktywne. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { betaO, hToczenia, kappaPom, KlinPo, NarozePr, PlaszczyznyPs, psiR } from "@/components/technologia/interaktywne-geometria";
import { CzoloFreza, DoborFrezu, FazaPrzekroj, fazowanie, grzbiet, GrzbietyPrzekroj, OPCJE, podciecie, przejazdRowka, PytanieR2, ROWEK_T, RowekTeowy, srednicaRobocza, ugiecieWzgl, WysiegFreza } from "@/components/technologia/interaktywne-frezy";
import { MODELE_CFG } from "@/components/narzedzie3d/modele";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const btn = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => btn(b, t).click());
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });

describe("04.01 geometria ostrza", () => {
  it("kąty i grubość warstwy z przykładu", () => {
    expect(betaO(7, 6)).toBe(77);
    expect(betaO(7, -6)).toBe(89);
    expect(kappaPom(95, 80)).toBe(5);
    expect(psiR(95)).toBe(-5);
    expect(hToczenia(0.2, 95)).toBeCloseTo(0.1992, 4);
    expect(hToczenia(0.2, 90)).toBeCloseTo(0.2, 6);
    expect(hToczenia(0.2, 45)).toBeCloseTo(0.1414, 4);
  });
  it("grafiki renderują się z suwakami", () => {
    for (const C of [KlinPo, NarozePr, PlaszczyznyPs]) {
      const b = render(createElement(C));
      expect(b.querySelector("svg[role=img]")).not.toBeNull();
      expect(b.querySelectorAll("input[type=range]").length).toBeGreaterThan(0);
    }
  });
});

describe("04.02 rodzaje frezów", () => {
  it("średnica robocza kuli ⌀10 z raportu", () => {
    expect(srednicaRobocza(10, 5, 1)).toBeCloseTo(6, 9);
    expect(srednicaRobocza(10, 5, 5)).toBe(10);
    expect(srednicaRobocza(10, 5, 0)).toBeNull();
  });
  it("„Co chcesz wykonać?”: siedem cech z odnośnikiem do karty, rowek teowy w dwóch etapach", () => {
    expect(OPCJE).toHaveLength(7);
    const b = render(createElement(DoborFrezu));
    for (const o of OPCJE) {
      klik(b, o.cecha);
      expect(b.querySelector<HTMLAnchorElement>("a")!.getAttribute("href")).toBe("/technologia/narzedzia/" + o.karta);
    }
    klik(b, "1 · Rowek prosty");
    expect(b.textContent).toContain("Najpierw frezem palcowym");
    klik(b, "2 · Po podcięciu");
    expect(b.textContent).toContain("Szyjka musi mieć luz");
  });
  it("pytanie R2: promień w rzucie 5 mm", () => {
    const b = render(createElement(PytanieR2));
    klik(b, "Nie, przy pionowej osi");
    expect(b.textContent).toContain("promień 5 mm");
  });
});

describe("04.03 frez palcowy", () => {
  it("wysięg 30 → 45 mm zwiększa ugięcie 3,375 razy", () => {
    expect(ugiecieWzgl(45)).toBeCloseTo(3.375, 9);
    expect(ugiecieWzgl(15)).toBeCloseTo(1 / 8, 9);
    const b = render(createElement(WysiegFreza));
    expect(b.textContent).toContain("3,375");
    klik(b, "30 mm");
    expect(b.textContent).toContain("× 1");
  });
  it("obroty i posuw z pełnym π", () => {
    const n = (150 * 1000) / (Math.PI * 10);
    expect(n).toBeCloseTo(4774.65, 2);
    expect(Math.round(Math.round(n) * 4 * 0.05)).toBe(955);
  });
  it("czoło bez ostrza do osi pokazuje rdzeń", () => {
    const b = render(createElement(CzoloFreza));
    expect(b.textContent).not.toContain("rdzeń materiału, którego");
    klik(b, "Nie dochodzi do osi");
    expect(b.textContent).toContain("zostaje rdzeń");
    expect(b.querySelector(".p-bad")).not.toBeNull();
  });
});

describe("04.04 frez kulisty i z narożem", () => {
  it("tabela kontrolna z raportu", () => {
    expect(srednicaRobocza(12, 1.5, 0.5)).toBeCloseTo(11.236, 3);
    expect(grzbiet(3, 10, 5)).toBeCloseTo(0.2303, 4);
    expect(3 ** 2 / (8 * 5)).toBeCloseTo(0.225, 9);
    const h = 0.01, s = 2 * Math.sqrt(2 * 5 * h - h * h);
    expect(s).toBeCloseTo(0.6321, 4);
    expect(grzbiet(s, 10, 5)).toBeCloseTo(h, 9);
  });
  it("frez z narożem: brak grzbietu, gdy płaskie fragmenty zachodzą; null powyżej D", () => {
    expect(grzbiet(6, 10, 1.5)).toBe(0);
    expect(grzbiet(8, 10, 1.5)!).toBeGreaterThan(0);
    expect(grzbiet(10.5, 10, 5)).toBeNull();
  });
  it("rysunek De: osobne wartości dla obu narzędzi", () => {
    expect(srednicaRobocza(80, 40, 16)).toBeCloseTo(64, 9);
    expect(srednicaRobocza(80, 24, 12)).toBeCloseTo(73.57, 2);
  });
  it("przekrój: pięć przejść i cztery grzbiety, pas przy s > Dₑ", () => {
    const b = render(createElement(GrzbietyPrzekroj));
    expect(b.textContent).toContain("5 przejść zostawia 4 grzbiety");
    expect(b.textContent).toContain("0,2303");
    suwak(b, 7);
    expect(b.textContent).toContain("pas nieobrobionego materiału");
  });
  it("model: „Dane z przykładu” ustawia ⌀12 i rε = 1,5 mm", () => {
    const m = MODELE_CFG["frez-kulisty"];
    expect(m.program?.etykieta).toBe("Dane z przykładu");
    const info = m.info({ ...m.start, ...m.program!.p });
    expect(info.find(([k]) => k === "rε")?.[1]).toBe("1,5 mm");
  });
});

describe("04.06 rowek teowy", () => {
  it("wymiary przykładu", () => {
    expect(podciecie()).toBe(5);
    expect(ROWEK_T.t2Gora - ROWEK_T.t2Dol).toBe(6);
    expect(0 - (ROWEK_T.xStart[1] + 10)).toBe(10);
    expect(ROWEK_T.xKoniec[1] - 10 - ROWEK_T.dlugosc).toBe(10);
  });
  it("kierunki przejazdów jak w programie: drugie przejście T1 wraca do X−10", () => {
    expect(przejazdRowka("1")).toEqual([-10, 110]);
    expect(przejazdRowka("2")).toEqual([110, -10]);
    expect(przejazdRowka("3")).toEqual([-20, 120]);
  });
  it("przekrój przełącza etapy", () => {
    const b = render(createElement(RowekTeowy));
    expect(b.textContent).toContain("podcięcie po 5 mm");
    klik(b, "T1 · Z−7");
    expect(b.textContent).toContain("do Z−7");
  });
  it("model: dane z programu ⌀20 × 6", () => {
    const m = MODELE_CFG["frez-tarczowy-i-teowy"];
    expect(m.info({ ...m.start, ...m.program!.p })[0][1]).toBe("⌀20 × 6 mm");
  });
});

describe("04.07 frez do fazowania", () => {
  it("tabela z raportu", () => {
    expect(fazowanie(1, 2.5, 0)).toEqual({ a: 1.5, dol: 3, srodek: 4, gora: 5 });
    expect(fazowanie(1, 2.5, 2)).toEqual({ a: 2.5, dol: 5, srodek: 6, gora: 7 });
    const n = (100 * 1000) / (Math.PI * 4);
    expect(Math.round(n)).toBe(7958);
    expect(Math.round(7958 * 2 * 0.025)).toBe(398);
  });
  it("przekrój: ścięte czoło przesuwa oś, h ≤ c ostrzega", () => {
    const b = render(createElement(FazaPrzekroj));
    expect(b.textContent).toContain("1,5 mm od ściany");
    klik(b, "Ścięty");
    expect(b.textContent).toContain("2,5 mm od ściany");
    suwak(b, 2, 0); suwak(b, 1.5, 1);
    expect(b.textContent).toContain("czoło dotyka ściany");
  });
  it("model: dane z programu z ostrym wierzchołkiem", () => {
    expect(MODELE_CFG["frez-fazowy"].program?.p.czolo).toBe("ostry");
  });
});
