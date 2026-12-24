// @vitest-environment happy-dom
/* Mocowanie przedmiotu (raport 01–09, E4a: karty 08.01–08.03 i katalog działu): wspólna kostka, rachunki, grafiki, grupy. */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { KostkaPrzesuniecie, PrzejazdImadlo, Przyleganie, Rzuty321, WalekOpor, Zadzior, Zamocowania } from "@/components/technologia/interaktywne-przedmiot";
import TechDzialList from "@/components/technologia/TechDzialList";
import { bladRozstawu, BLOK, piny, X_KONTROLA } from "@/components/bazowanie3d/logika";
import { ELEMENTY, KOSTKA, odczyt, PRZEBIEGI_IMADLO, przesuniecieZadzior, rozstep, WARUNEK_IMADLO, wymiarOtworu, wystaje, zgodne } from "@/lib/mocowanie";
import { doListy, artsOf, dzialBySlug } from "@/lib/technologia";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const render = (el: ReactElement) => { const box = document.createElement("div"); document.body.append(box); const root = createRoot(box); act(() => root.render(el)); return box; };
const btn = (b: HTMLElement, t: string) => [...b.querySelectorAll<HTMLElement>("button")].find((x) => x.textContent?.startsWith(t))!;
const klik = (b: HTMLElement, t: string) => act(() => btn(b, t).click());
const dd = (b: HTMLElement) => [...b.querySelectorAll("dd")].map((x) => x.textContent ?? "");
const pb = (k: string) => PRZEBIEGI_IMADLO.find((x) => x.k === k)!;

describe("wspólna kostka 08.01–08.03", () => {
  it("ten sam przedmiot w zagadce, w modelu 3-2-1 i w imadle", () => {
    expect([KOSTKA.dl, KOSTKA.szer, KOSTKA.wys]).toEqual([BLOK.L, BLOK.B, BLOK.H]);
    expect(X_KONTROLA).toBe(80);
    const b1 = piny("321").find((p) => p.nr === 4)!, b2 = piny("321").find((p) => p.nr === 5)!;
    expect(b1.p[0] + BLOK.L / 2).toBe(20);
    expect(b2.p[0] - b1.p[0]).toBe(60);
    expect(piny("blisko").find((p) => p.nr === 5)!.p[0] - b1.p[0]).toBe(12);
  });
  it("08.01: przesunięcie przy stałym zerze daje 21 / 20 / 19 mm", () => {
    expect([-1, 0, 1].map(wymiarOtworu)).toEqual([21, 20, 19]);
    expect(wystaje(40)).toBe(80);
    expect(wystaje(34)).toBe(86);
  });
  it("08.02: zadzior 0,05 mm, x = 80 mm: 0,333 i 0,067 mm, ten sam wynik w modelu 3D", () => {
    expect(przesuniecieZadzior(0.05, 80, 12)).toBeCloseTo(0.3333, 4);
    expect(przesuniecieZadzior(0.05, 80, 60)).toBeCloseTo(0.0667, 4);
    expect(przesuniecieZadzior(0.05, 80, 12) / przesuniecieZadzior(0.05, 80, 60)).toBeCloseTo(5, 9);
    expect(bladRozstawu(0.05, 12).przes).toBeCloseTo(przesuniecieZadzior(0.05, 80, 12), 9);
  });
  it("08.03: przebiegi mają wskazania i ekstrema w punktach z raportu", () => {
    expect([0, 50, 100].map((s) => odczyt(pb("A"), s))).toEqual([0, 0.02, 0.04]);
    expect([0, 50, 100].map((s) => odczyt(pb("B"), s))).toEqual([0, 0.03, 0]);
    expect([0, 50, 100].map((s) => odczyt(pb("C"), s))).toEqual([-0.005, 0.005, 0]);
    expect(rozstep(pb("A")).r).toBeCloseTo(0.04, 9);
    expect(rozstep(pb("B")).r).toBeCloseTo(0.03, 9);
    expect(rozstep(pb("C")).r).toBeCloseTo(0.01, 9);
    expect(PRZEBIEGI_IMADLO.filter((p) => rozstep(p).r <= WARUNEK_IMADLO).map((p) => p.k)).toEqual(["C"]);
  });
  it("funkcje elementów: kilka funkcji jednego elementu, kolejność wyboru bez znaczenia", () => {
    const pod = ELEMENTY.kostka.find((e) => e.k === "podkladki")!, sz = ELEMENTY.walek.find((e) => e.k === "szczeki")!;
    expect(zgodne(["podpiera", "ustala"], pod)).toBe(true);
    expect(zgodne(["ustala"], pod)).toBe(false);
    expect(zgodne(["dociska", "ustala"], sz)).toBe(true);
    expect(ELEMENTY.kostka.filter((e) => e.f.includes("dociska")).map((e) => e.k)).toEqual(["ruchoma"]);
  });
});

describe("grafiki 08.01–08.03", () => {
  it("zamocowania: wybór funkcji, sprawdzenie i przełączenie układu", () => {
    const b = render(createElement(Zamocowania));
    klik(b, "4 · Podkładki"); klik(b, "Ustala"); klik(b, "Podpiera"); klik(b, "Sprawdź");
    expect(b.querySelector(".mz-wyj")!.textContent).toMatch(/^Tak\./);
    klik(b, "Wałek w uchwycie");
    expect(b.textContent).toContain("Kieł konika");
    klik(b, "3 · Kieł"); klik(b, "Dociska"); klik(b, "Sprawdź");
    expect(b.querySelector(".mz-wyj")!.textContent).toContain("W tym układzie: podpiera");
  });
  it("kostka przesunięta: wymiar i pytanie", () => {
    const b = render(createElement(KostkaPrzesuniecie));
    expect(dd(b)[1]).toMatch(/^19 mm/);
    klik(b, "1 mm w lewo"); expect(dd(b)[1]).toMatch(/^21 mm/);
    klik(b, "Dosunięta do oporu"); expect(dd(b)[1]).toMatch(/^20 mm/);
    klik(b, "19 mm"); expect(b.querySelector(".mz-pyt .mz-wyj")!.textContent).toMatch(/^Tak\./);
    klik(b, "21 mm"); expect(b.querySelector(".mz-pyt .mz-wyj")!.textContent).toMatch(/^Nie\./);
  });
  it("wałek: bez oporu wysunięcie zależy od sztuki, z oporem 80 mm", () => {
    const b = render(createElement(WalekOpor));
    expect(dd(b)[1]).toBe("86 mm");
    klik(b, "Z oporem"); expect(dd(b)[1]).toBe("80 mm");
    klik(b, "Nie"); expect(b.textContent).toContain("położenie wzdłuż niej");
  });
  it("rzuty 3-2-1: licznik 6 → 3 → 1 → 0 i docisk bez obietnicy siły", () => {
    const b = render(createElement(Rzuty321));
    const n = () => b.querySelector("dd b")!.textContent;
    const seq = ["Bez styków", "A ·", "B ·", "C ·", "Docisk"].map((t) => { klik(b, t); return n(); });
    expect(seq).toEqual(["6", "3", "1", "0", "0"]);
    expect(b.textContent).toContain("nie potwierdza jeszcze, że siła mocowania wystarczy");
  });
  it("zadzior: czyste oparcie daje zero, rozstaw z suwaka zmienia Δ", () => {
    const b = render(createElement(Zadzior));
    expect(dd(b)[1]).toBe("0,067 mm");
    const s = b.querySelector<HTMLInputElement>("input[type=range]")!;
    act(() => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!; set.call(s, "12"); s.dispatchEvent(new Event("input", { bubbles: true })); });
    expect(dd(b)[1]).toBe("0,333 mm");
    klik(b, "Czyste"); expect(dd(b)[1]).toBe("0,000 mm");
  });
  it("przejazd czujnikiem: ocena dopiero po całej drodze", () => {
    const b = render(createElement(PrzejazdImadlo));
    expect(dd(b)[1]).toContain("przejedź całą drogę");
    const s = b.querySelector<HTMLInputElement>("input[type=range]")!;
    act(() => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!; set.call(s, "100"); s.dispatchEvent(new Event("input", { bubbles: true })); });
    expect(dd(b)[1]).toBe("0,030 mm na 100 mm");
    klik(b, "Przebieg C"); expect(b.textContent).toContain("Spełnia warunek ćwiczenia");
  });
  it("przyleganie: stan uniesiony opisany słowami", () => {
    const b = render(createElement(Przyleganie));
    klik(b, "Uniesiona"); expect(b.textContent).toContain("szczelina");
  });
});

describe("katalog działu Mocowanie", () => {
  const d = dzialBySlug("mocowanie")!;
  it("dwie grupy obejmują wszystkie artykuły działu, przedmiot przed narzędziem", () => {
    expect(d.grupy.map((g) => g.tytul)).toEqual(["Mocowanie przedmiotu", "Mocowanie narzędzia"]);
    const wGrupach = d.grupy.flatMap((g) => g.artykuly);
    expect(artsOf("mocowanie").map((a) => a.key).every((k) => wGrupach.includes(k))).toBe(true);
    expect(artsOf("mocowanie")[0].key).toBe("mocowanie/ustalanie-mocowanie-i-podparcie");
  });
  it("śródtytuły chowają puste grupy po filtrze", () => {
    const b = render(createElement(TechDzialList, { arts: artsOf("mocowanie").map(doListy), thumbs: {}, grupy: d.grupy }));
    const h = () => [...b.querySelectorAll("h2")].map((x) => x.textContent);
    expect(h()).toEqual(["Mocowanie przedmiotu", "Mocowanie narzędzia"]);
    act(() => { const s = b.querySelectorAll("select")[0]; s.value = "toczenie"; s.dispatchEvent(new Event("change", { bubbles: true })); });
    for (const t of h()) expect(["Mocowanie przedmiotu", "Mocowanie narzędzia"]).toContain(t);
    expect(b.querySelectorAll(".tech-grupa").length).toBe(h().length);
    expect([...b.querySelectorAll(".tech-grupa")].every((g) => g.querySelectorAll("li").length > 0)).toBe(true);
  });
});
