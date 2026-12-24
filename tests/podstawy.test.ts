// @vitest-environment happy-dom
/* Dział Podstawy i ścieżka „Uczę się od podstaw” (raport 01–09, F2a i F2b1). */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { glebokosc, SprawdzPodstawy, ToczenieWalka } from "@/components/technologia/interaktywne-podstawy";
import { AtlasMetod, CoUsuwaMaterial } from "@/components/technologia/interaktywne-atlas";
import { MECHANIZMY, SCHEMATY } from "@/components/technologia/schematy-metod";
import { figCtx } from "@/components/fig";
import { dziura, GALEZIE, GWINT, METODY, PRZECIAGACZ, rGwintu, rPrzeciagniety, rZeba, suw, wGalezi } from "@/lib/metody";
import { renderToStaticMarkup } from "react-dom/server";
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

describe("1.2 Atlas metod obróbki ubytkowej", () => {
  it("piętnaście metod skrawania oraz EDM i ECM w trzech gałęziach", () => {
    expect(GALEZIE.map((g) => wGalezi(g.id).length)).toEqual([11, 4, 2]);
    expect(new Set(METODY.map((m) => m.id)).size).toBe(17);
    expect(Object.keys(SCHEMATY).sort()).toEqual(METODY.map((m) => m.id).sort());
  });
  it("odnośnik mają tylko metody z istniejącą kartą narzędzia", () => {
    const keys = new Set(artsObszaru("tech").map((a) => a.key)), z = METODY.filter((m) => m.karta);
    expect(z.map((m) => m.id)).toEqual(["toczenie", "frezowanie", "wiercenie", "rozwiercanie", "wytaczanie", "gwintowanie"]);
    for (const m of z) expect(keys.has(m.karta!), m.karta).toBe(true);
  });
  it("każdy schemat i powiększenie rysuje się bez NaN w całym przebiegu, strefa pracy w polu rysunku", () => {
    const c = figCtx("t");
    for (const id of Object.keys(SCHEMATY)) for (let i = 0; i <= 40; i++) {
      const s = SCHEMATY[id](i / 40, c, "t");
      expect(renderToStaticMarkup(createElement("svg", null, s.g, s.l)), `${id} ${i}`).not.toMatch(/NaN|undefined|Infinity/);
      expect(s.z[0] >= 0 && s.z[0] <= 360 && s.z[1] >= 0 && s.z[1] <= 220, `${id} ${i}: ${s.z}`).toBe(true);
    }
    for (const id of Object.keys(MECHANIZMY)) for (let i = 0; i <= 40; i++) expect(renderToStaticMarkup(createElement("svg", null, MECHANIZMY[id](i / 40, c)))).not.toMatch(/NaN|undefined|Infinity/);
  });
  it("otwór: dno ślepe do przebicia, powiercanie zostawia otwór wstępny pod wiertłem", () => {
    expect(dziura(20, 12, 90, 96, 190)).toEqual([[0, 96]]);
    expect(dziura(20, 12, 150, 96, 190)).toEqual([[20, 96], [20, 138], [0, 150]]);
    expect(dziura(20, 12, 210, 96, 190)).toEqual([[20, 96], [20, 190]]);
    const p = dziura(26, 15.6, 150, 96, 190, 13);
    expect(p[p.length - 1]).toEqual([13, 190]);
    expect(p.every(([r]) => r >= 13 && r <= 26)).toBe(true);
  });
  it("przeciąganie: otwór rośnie po każdym zębie i kończy na wymiarze ostatniego", () => {
    expect(rPrzeciagniety(200, 190)).toBe(PRZECIAGACZ.r0);
    expect(rPrzeciagniety(200, 200)).toBe(rZeba(0));
    expect(rPrzeciagniety(200, 200 + PRZECIAGACZ.podzialka)).toBe(rZeba(1));
    expect(rPrzeciagniety(200, 2000)).toBe(rZeba(PRZECIAGACZ.zeby - 1));
  });
  it("gwintownik schodzi o skok na obrót: gotowy zarys nie przesuwa się względem ścianki", () => {
    for (let y = 100; y < 130; y++) { expect(rGwintu(y, 200)).toBeCloseTo(rGwintu(y + GWINT.P, 200 + GWINT.P), 9); expect(rGwintu(y, 200)).toBeCloseTo(rGwintu(y, 260), 9); }
  });
  it("suw: roboczy, powrotny, dopiero potem posuw", () => {
    expect(suw(0, 6)).toMatchObject({ nr: 0, roboczy: true, s: 0, posuw: 0 });
    for (let i = 0; i < 600; i++) { const q = suw(i / 600, 6); if (q.posuw > 0) expect([q.roboczy, q.s]).toEqual([false, 0]); }
    expect(suw(1, 6).nr).toBe(5);
  });
  it("atlas: wybór metody z innej gałęzi, odnośnik i powiększenie bez napisów", () => {
    const b = render(createElement(AtlasMetod));
    expect(b.querySelector("a.met-link")?.getAttribute("href")).toBe("/technologia/narzedzia/noz-tokarski-zewnetrzny");
    klik(b, "SkrawanieObróbka ścierna");
    klik(b, "Honowanie");
    expect(b.textContent).toContain("ruch głowicy tam i z powrotem");
    expect(b.querySelector("a.met-link")).toBeNull();
    expect(b.querySelector("svg[role=img]")!.textContent).toContain("ruch główny");
    klik(b, "Powiększ strefę");
    expect(b.querySelector("svg[role=img]")!.textContent).not.toContain("ruch główny");
  });
  it("co usuwa materiał: cztery metody, suwak zatrzymuje ruch", () => {
    const b = render(createElement(CoUsuwaMaterial));
    act(() => [...b.querySelectorAll<HTMLElement>("[role=radio]")].find((x) => x.textContent === "ECM")!.click());
    expect(b.textContent).toContain("Obróbka elektrochemiczna");
    suwak(b, 20);
    expect(b.querySelector("output")!.textContent).toBe("20%");
    expect(b.textContent).toContain("Odtwórz ruch");
  });
});
