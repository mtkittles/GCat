// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { cofniecie, czasDoProgu, GRANICE, maksimum, minSek, PROBA, PROG, przyrost, SERIA, srednia, srednica, STREFY, szerokosc, tempo } from "@/lib/zuzycie";
import { WearAtlas, WearDimension, WearMeasure, WearMicroscope, WearSeries, WearTest } from "@/components/technologia/interaktywne-zuzycie";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
(globalThis as Record<string, unknown>).IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
const korzenie: Root[] = [];
afterEach(() => act(() => korzenie.splice(0).forEach((r) => r.unmount())));
const pokaz = (C: React.ComponentType) => { const el = document.createElement("div"), r = createRoot(el); document.body.append(el); korzenie.push(r); act(() => r.render(createElement(C))); return el; };
const klik = (el: HTMLElement, n: string) => act(() => [...el.querySelectorAll("button")].find((b) => b.textContent === n)!.click());
const ustaw = (el: HTMLElement, i: number, v: string) => act(() => { const x = el.querySelectorAll("input")[i]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(x, v); x.dispatchEvent(new Event("input", { bubbles: true })); });

describe("czas do progu (T13)", () => {
  it("pięć pomiarów: 20,75 min z interpolacji między 17. a 22. minutą", () => { const w = czasDoProgu(PROBA, PROG); expect(w.typ).toBe("miedzy"); if (w.typ === "miedzy") { expect(w.t).toBeCloseTo(20.75); expect([w.a.t, w.b.t]).toEqual([17, 22]); } expect(minSek(20.75)).toBe("20 min 45 s"); expect(minSek(24)).toBe("24 min"); });
  it("bez ostatniego pomiaru nie ma wyniku, także z dwóch pomiarów nie powstaje 24 min", () => { expect(czasDoProgu(PROBA.slice(0, 4), PROG)).toEqual({ typ: "brak" }); expect(czasDoProgu([PROBA[0], PROBA[2]], PROG)).toEqual({ typ: "brak" }); expect(czasDoProgu([], PROG)).toEqual({ typ: "brak" }); });
  it("trafienie w próg zwraca czas pomiaru, przekroczenie w pierwszym pomiarze nie udaje wyniku", () => { expect(czasDoProgu(PROBA, 0.24)).toEqual({ typ: "dokladnie", t: 17 }); expect(czasDoProgu(PROBA.slice(4), PROG)).toEqual({ typ: "wczesniej", t: 22 }); });
  it("odczyty dwóch krawędzi nie łączą się w jedną krzywą", () => expect(czasDoProgu([...PROBA.slice(0, 3), { t: 17, vb: 0.07, krawedz: 2 }, { t: 22, vb: 0.31, krawedz: 2 }], PROG)).toEqual({ typ: "krawedzie" }));
  it("średnie tempo między 2. a 12. minutą to 0,01 mm/min", () => expect(tempo(PROBA[0], PROBA[2])).toBeCloseTo(0.01));
});

describe("pasmo i wymiar", () => {
  it("równe pasmo ocenia średnia, w nierównym średnia jest poniżej 0,30, a maksimum ponad 0,60", () => {
    expect(srednia("rowne")).toBeCloseTo(0.24, 2); expect(maksimum("rowne") - srednia("rowne")).toBeLessThan(0.03); expect(srednia("nierowne")).toBeLessThan(0.3); expect(maksimum("nierowne")).toBeGreaterThan(0.6);
    expect(maksimum("karb", STREFY.N)).toBeGreaterThan(2 * maksimum("karb")); for (let x = 0; x <= 3.2; x += 0.01) expect(szerokosc("karb", x)).toBeLessThan(0.8);
  });
  it("cofnięcie 0,03153 mm: wałek ⌀40,063, otwór ⌀39,937", () => { expect(cofniecie(0.3, 6)).toBeCloseTo(0.03153, 5); expect(srednica(40, 0.3, 6, "walek")).toBeCloseTo(40.063, 3); expect(srednica(40, 0.3, 6, "otwor")).toBeCloseTo(39.937, 3); });
  it("seria: trend przyspiesza przed wyjściem z tolerancji", () => { const i = SERIA.findIndex((d) => d > GRANICE.gorna); expect(i).toBe(10); expect(przyrost(SERIA.slice(0, 10))).toBeGreaterThan(2 * przyrost(SERIA.slice(0, 6))); });
});

describe("grafiki", () => {
  it("atlas: osiem postaci, ćwiczenie nie zdradza nazwy przed odpowiedzią", () => {
    const el = pokaz(WearAtlas); expect(el.querySelectorAll('[role="radiogroup"]')[1].children).toHaveLength(8); klik(el, "rozpoznaj postać"); expect(el.querySelector("dl")).toBeNull(); klik(el, "krater"); expect(el.textContent).toContain("To nie krater"); klik(el, "karb"); expect(el.querySelector("dl")!.textContent).toContain("karb");
    klik(el, "Następna"); expect(el.querySelector("dl")).toBeNull(); klik(el, "wykruszenie"); expect(el.querySelector("dl")!.textContent).toContain("ząbki piły");
  });
  it("wskaźniki: osiem, każdy z opisem i jednym wymiarem", () => { const el = pokaz(WearMeasure); for (const n of ["VBB", "VBBmax", "VBC", "VBN", "KT", "KM", "KB", "KF"]) { klik(el, n); expect(el.querySelector("dt")!.textContent).toBe(n); expect([...el.querySelectorAll("svg text")].filter((x) => x.textContent === n)).toHaveLength(1); } });
  it("mikroskop: piksele i milimetry zgadzają się po powiększeniu, bez skali nie ma wyniku", () => {
    const el = pokaz(WearMicroscope), w = () => el.querySelector(".cm-wyn")!.textContent!; ustaw(el, 0, "0.24"); expect(w()).toBe("24 px ÷ 100 px/mm = 0,24 mm"); klik(el, "Sprawdź pomiar"); expect(el.textContent).toContain("nie jest osiągnięta"); klik(el, "Powiększ 2×"); expect(w()).toBe("48 px ÷ 200 px/mm = 0,24 mm");
    klik(el, "nierówne"); ustaw(el, 0, "0.26"); klik(el, "Sprawdź pomiar"); expect(el.textContent).toContain("średnia zaniża stan krawędzi"); klik(el, "maksimum w B"); klik(el, "Sprawdź pomiar"); expect(el.textContent).toContain("Linia jest za wysoko"); ustaw(el, 0, "0.64"); klik(el, "Sprawdź pomiar"); expect(el.textContent).toContain("jest przekroczona");
    klik(el, "Ukryj skalę"); expect(w()).not.toMatch(/\d mm/); expect([...el.querySelectorAll("button")].find((b) => b.textContent === "Sprawdź pomiar")!.disabled).toBe(true);
  });
  it("próba: ukryty ostatni pomiar daje komunikat, prognoza jest podpisana jako ekstrapolacja", () => {
    const el = pokaz(WearTest), w = () => el.querySelector(".ws-wynik")!.textContent; expect(w()).toContain("20 min 45 s"); expect(el.textContent).not.toContain("24 min"); klik(el, "Pokaż prognozę z dwóch pomiarów"); expect(el.textContent).toContain("Ekstrapolacja, nie wynik."); expect(el.textContent).toContain("3 min 15 s wcześniej");
    klik(el, "22"); expect(w()).toBe("Nie zarejestrowano osiągnięcia progu."); klik(el, "Przywróć przykład"); ustaw(el, 0, "0.24"); expect(w()).toContain("17 min");
  });
  it("wymiar: wałek ponad, otwór poniżej granicy", () => { const el = pokaz(WearDimension); expect(el.textContent).toContain("⌀40,063 mm, 0,038 mm ponad"); expect(el.textContent).toContain("⌀39,937 mm, 0,038 mm poniżej"); ustaw(el, 0, "0.1"); expect(el.textContent).toContain("w polu tolerancji"); });
  it("seria: reakcja za wcześnie, w porę i za późno", () => {
    const el = pokaz(WearSeries), dalej = (n: number) => { for (let i = 0; i < n; i++) klik(el, "Następna sztuka"); }, stop = () => { klik(el, "Zatrzymaj i sprawdź krawędź"); return el.querySelector(".t83-dna")!.textContent; };
    expect(stop()).toContain("Wcześnie."); klik(el, "Zacznij od nowa"); dalej(8); expect(stop()).toContain("Dobry moment."); klik(el, "Zacznij od nowa"); dalej(10); expect(stop()).toContain("Za późno. Sztuka 11");
  });
});
