// @vitest-environment happy-dom
/* Oprawki do narzędzi z chwytem walcowym (raport 01–09, E4c2: karta 08.06): przekroje, dobór, punkty pomiaru bicia. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { DoborOprawki, DwaChwyty, PrzekrojeOprawek, PunktyBicia } from "@/components/technologia/interaktywne-oprawki";
import { dobierz, odleglosc, PRZYPADKI, PUNKTY, TYPY, wZakresie, type Wejscie } from "@/lib/oprawki";
import { ZESPOL } from "@/lib/mocowanie";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const btn = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => btn(b, t).click());
const suwak = (b: HTMLElement, v: number, i = 0) => act(() => { const s = b.querySelectorAll<HTMLInputElement>("input[type=range]")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(s, String(v)); s.dispatchEvent(new Event("input", { bubbles: true })); });
const typy = (w: Wejscie) => dobierz(w).warianty.map((v) => v.typ);

describe("08.06: dobór oprawki", () => {
  it("trzy przypadki z raportu", () => {
    const [wierc, zgr, kiesz] = PRZYPADKI.map(([, , w]) => w);
    expect(typy(wierc)).toEqual(["er", "hydro"]);
    expect(typy(zgr)).toEqual(["weldon", "pmc"]);
    expect(typy(kiesz)).toEqual(["termo", "hydro"]);
    for (const v of dobierz(kiesz).warianty) expect(v.sprawdz.join(" ")).toContain("obrys całej oprawki");
    for (const v of dobierz(zgr).warianty.filter((x) => x.typ !== "weldon")) expect(v.sprawdz.join(" ")).toContain("spłaszczeniem");
  });
  it("najwyżej dwa warianty; brak danych daje pytania zamiast wyniku", () => {
    for (const [, , w] of PRZYPADKI) expect(dobierz(w).warianty.length).toBeLessThanOrEqual(2);
    const r = dobierz({ bicie: "zwykle", dostep: "swobodny", nagrzewnica: true });
    expect(r.warianty).toEqual([]);
    expect(r.pytania).toHaveLength(3);
    expect(r.pytania.join(" ")).toContain("nie z części skrawającej");
  });
  it("bez nagrzewnicy i przy nieznanej tolerancji bez oprawki termokurczliwej; gładki chwyt bez Weldona", () => {
    const base: Wejscie = { op: "wykanczanie", d: 10, chwyt: "gladki-h6", bicie: "male", dostep: "ograniczony", nagrzewnica: false };
    expect(typy(base)).not.toContain("termo");
    expect(typy({ ...base, nagrzewnica: true, chwyt: "gladki-bez" })).not.toContain("termo");
    expect(typy({ ...base, op: "zgrubne", nagrzewnica: true })).not.toContain("weldon");
    expect(dobierz({ ...base, op: "zgrubne" }).odrzucone.map(([t]) => t)).toContain("weldon");
  });
  it("wynik nie podaje obrotów ani momentu dokręcania", () => {
    for (const [, , w] of PRZYPADKI) for (const v of dobierz(w).warianty) expect(v.dlaczego + v.sprawdz.join(" ")).not.toMatch(/obr\/min|N·m|Nm/);
  });
  it("grafika: przypadek wypełnia pola, zmiana pola kasuje przypadek", () => {
    const b = render(createElement(DoborOprawki));
    expect(b.textContent).toContain("Jaką operację");
    klik(b, "Wykańczanie głębokiej kieszeni");
    expect(b.querySelector(".opr-wyn")!.textContent).toContain("1. Termokurczliwa");
    expect(b.textContent).toContain("Wynik nie zatwierdza obrotów");
    klik(b, "Nie ma");
    expect(b.querySelector(".opr-wyn")!.textContent).not.toContain("1. Termokurczliwa");
    expect(b.textContent).toContain("Bez nagrzewnicy");
  });
});

describe("08.06: tulejka ER i przekroje", () => {
  it("zakres z oznaczenia tulejki 12–11: ⌀12,2 poza zakresem", () => {
    expect(wZakresie(12.2)).toBe(false);
    expect(wZakresie(12)).toBe(true);
    expect(wZakresie(11)).toBe(true);
    expect(wZakresie(10.5)).toBe(false);
  });
  it("pięć oprawek, każda z opisem stanu po zaciśnięciu i przed nim", () => {
    const b = render(createElement(PrzekrojeOprawek));
    expect(TYPY).toHaveLength(5);
    for (const [, n] of TYPY) {
      klik(b, n);
      suwak(b, 1); const po = b.querySelector(".t83-dna")!.textContent;
      suwak(b, 0); const przed = b.querySelector(".t83-dna")!.textContent;
      expect(po).not.toBe(przed);
    }
    klik(b, "Termokurczliwa");
    suwak(b, 0); expect(b.textContent).toContain("Po nagrzaniu");
    suwak(b, 1); expect(b.textContent).toContain("Po ostygnięciu");
    klik(b, "Tulejkowa ER");
    expect(b.textContent).toContain("ER25 · 12–11");
    klik(b, "⌀12,2"); expect(b.textContent).toContain("poza zakresem");
    klik(b, "⌀11"); expect(b.textContent).not.toContain("poza zakresem");
  });
  it("otwarcie: oprawka trzyma chwyt, nie część skrawającą", () => {
    const b = render(createElement(DwaChwyty));
    klik(b, "Średnicę i wykonanie chwytu");
    expect(b.textContent).toMatch(/Tak\./);
    expect(b.textContent).toContain("dopuszcza chwyt ze spłaszczeniem");
  });
});

describe("08.06: punkty pomiaru bicia", () => {
  it("trzpień ⌀12 ze wspólnego zespołu: 2,5 × D = 30 mm, 3 × D = 36 mm", () => {
    expect(PUNKTY.D).toBe(ZESPOL.trzpien);
    expect(odleglosc(PUNKTY.a)).toBe(30);
    expect(odleglosc(PUNKTY.b)).toBe(36);
  });
  it("czujnik nie pokazuje wskazania w µm; odpowiedź wymaga metody, przekroju i zespołu", () => {
    const b = render(createElement(PunktyBicia));
    suwak(b, 33);
    expect(b.querySelector("output")!.textContent).toBe("33 mm od czoła");
    expect(b.querySelector("svg")!.textContent).not.toContain("µm");
    klik(b, "Tak, mniejsza");
    expect(b.textContent).toMatch(/Nie\./);
    klik(b, "Nie, trzeba");
    expect(b.textContent).toContain("30 i 36 mm");
  });
});
