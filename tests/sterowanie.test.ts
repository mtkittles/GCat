// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { readdirSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...p }, children) }));
import { Fig } from "@/components/fig";
import { Odtworz, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { czyPrzypiac } from "@/components/okno-rysunku";
import { parsujZmienne } from "@/lib/wyrazenie";
import { useState } from "react";

/* Jeden zestaw sterowania (audyt 2026-12-25, paczka 2): te same suwaki, nazwy przycisków, pasek i kolory we wszystkich grafikach. */
const pliki = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? pliki(`${d}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${d}/${e.name}`] : []));
const SRC = [...pliki("src/components"), ...pliki("src/app")].filter((f) => !/\/(rys|edytor|rysownik)\//.test(f)).map((f) => [f, readFileSync(f, "utf8")] as const);
const gdzie = (re: RegExp, poza: string[] = []) => SRC.filter(([f, s]) => !poza.some((p) => f.endsWith(p)) && re.test(s)).map(([f]) => f);

beforeAll(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });
const pokaz = (el: React.ReactElement) => { const b = document.createElement("div"); document.body.append(b); act(() => createRoot(b).render(el)); return b; };
const guzik = (b: HTMLElement, t: string) => [...b.querySelectorAll("button")].find((x) => x.textContent === t || x.getAttribute("aria-label") === t)!;

describe("jeden zestaw w kodzie", () => {
  it("suwak jest jeden; osobno tylko pasek postępu symulatora", () => {
    expect(gdzie(/type="range"/)).toEqual(["src/components/simulator/Simulator.tsx", "src/components/sterowanie.tsx"]);
  });
  it("przyciski mają jedną nazwę", () => {
    expect(gdzie(/>\s*(Wróć do przykładu|Od początku|Od nowa|Ustaw widok|Reset|Pauza|Odtwórz ruch|Zatrzymaj ruch)\s*</)).toEqual([]);
    expect(gdzie(/"(Mierz|Zatrzymaj pomiar|Odtwórz ruch|Zatrzymaj ruch|Wstrzymaj|Pauza|Jeszcze raz)"/)).toEqual([]);
  });
  it("każda grafika 3D ma ten sam pasek co rysunki", () => {
    const bez = SRC.filter(([, s]) => /<figure className="n3d/.test(s) && !s.includes("<PasekRysunku")).map(([f]) => f);
    expect(bez).toEqual([]);
    expect(gdzie(/className="fig-head"/)).toEqual(["src/components/PasekRysunku.tsx"]);
  });
  it("sterowanie stoi pod rysunkiem, nie obok na pół szerokości", () => expect(gdzie(/fig-obok/)).toEqual([]));
  it("kolory G00, G01 i G02/G03 oznaczają w legendach tylko ruch", () => {
    const RODZAJ = new Set(["rap", "cut", "arc", "con", "bad", "dim", "acc", "cons", "stock", "tool", "allow", "alt", "walek", "noz", "plyta", "frez"]);
    const RUCH = /ruch|posuw|tor\b|G0|G3[23]|G76|rowek|rampa|przejście|szybk|obrót|helis|składowa|ciecz|chłodziw|przechodnia/i;
    const zle = SRC.flatMap(([f, s]) => [...s.matchAll(/\["(?:cut|arc|rap)", (?:"([^"]*)"|`([^`]*)`)/g)].map((m) => [f, m[1] ?? m[2]] as const).filter(([, o]) => !RODZAJ.has(o) && !RUCH.test(o)));
    expect(zle).toEqual([]);
  });
  it("wzory z suwakami w treści mają nazwy wielkości", () => {
    const mdx = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? mdx(`${d}/${e.name}`) : e.name.endsWith(".mdx") ? [`${d}/${e.name}`] : []));
    const bez = mdx("content").flatMap((f) => [...readFileSync(f, "utf8").matchAll(/<WzorSuwaki [^>]*?zmienne="([^"]*)"/g)].flatMap((m) => parsujZmienne(m[1]).filter((x) => !x.opis).map((x) => `${f}: ${x.nazwa}`)));
    expect(bez).toEqual([]);
  });
});

describe("telefon: rysunek i sterowanie na jednym ekranie", () => {
  it("rysunek zostaje u góry tylko wtedy, gdy sterowanie nie mieści się pod nim", () => {
    expect(czyPrzypiac(295, 987, 780)).toBe(true); // bicie: pięć suwaków, wykres i przyciski
    expect(czyPrzypiac(200, 420, 780)).toBe(false); // wszystko widać naraz
    expect(czyPrzypiac(420, 900, 780)).toBe(false); // za wysoki: pod nim nie byłoby miejsca na suwaki
    expect(czyPrzypiac(0, 900, 780)).toBe(false);
  });
  it("suwak na telefonie zajmuje jeden niski rząd", () => {
    const css = readFileSync("src/app/sterowanie.css", "utf8");
    expect(css).toMatch(/\.ws-row:not\(\.rz-pole\) \{ grid-template-columns: 2\.75rem minmax\(0, 1fr\) auto 2\.75rem/);
  });
});

describe("suwak", () => {
  function Proba({ min = 0, max = 0.3, step = 0.01, start = 0.1 }) { const [v, setV] = useState(start); return createElement(Suwak, { id: "s", n: "Posuw na ostrze", sym: "f_z", min, max, step, v, set: setV, txt: String(v) }); }
  it("nazwa, symbol z indeksem i wartość nad suwakiem", () => {
    const b = pokaz(createElement(Proba));
    expect(b.querySelector("label")!.textContent).toBe("Posuw na ostrze fz"); expect(b.querySelector("label sub")!.textContent).toBe("z"); expect(b.querySelector("output")!.textContent).toBe("0.1");
  });
  it("− i + zmieniają o jeden krok, bez błędu zaokrąglenia, i stają na końcach", () => {
    const b = pokaz(createElement(Proba, { start: 0.28 })), plus = guzik(b, "Zwiększ: Posuw na ostrze"), minus = guzik(b, "Zmniejsz: Posuw na ostrze"), w = () => b.querySelector("output")!.textContent;
    act(() => plus.click()); expect(w()).toBe("0.29"); act(() => plus.click()); expect(w()).toBe("0.3"); expect(plus.getAttribute("aria-disabled")).toBe("true"); act(() => plus.click()); expect(w()).toBe("0.3");
    act(() => minus.click()); expect(w()).toBe("0.29");
  });
  it("krok liczony od początku zakresu także przy ujemnym zakresie", () => {
    const b = pokaz(createElement(Proba, { min: -0.16, max: 0.16, step: 0.01, start: -0.04 })); act(() => guzik(b, "Zwiększ: Posuw na ostrze").click()); expect(b.querySelector("output")!.textContent).toBe("-0.03");
  });
});

describe("ruch, przykład i powiększenie", () => {
  const G = zPrzykladem(function G() {
    const [v, setV] = useState(5), [ref, , play, setPlay] = useClock();
    // eslint-disable-next-line react/no-children-prop -- Fig przyjmuje funkcję rysującą
    return createElement(Fig, { id: "t", title: "Próba", notes: createElement("div", { className: "fig-ws" }, createElement(Suwak, { id: "g", n: "Wysięg", sym: "L", min: 0, max: 10, step: 1, v, set: setV, txt: `${v} mm` }), createElement(Odtworz, { play, set: setPlay }), createElement(Przywroc)), children: () => createElement("g", { ref }) });
  });
  it("grafika nie rusza sama; „Odtwórz” zmienia się w „Zatrzymaj”", () => {
    const b = pokaz(createElement(G)); expect(guzik(b, "Zatrzymaj")).toBeUndefined(); act(() => guzik(b, "Odtwórz").click()); expect(guzik(b, "Zatrzymaj")).toBeTruthy();
  });
  it("„Przywróć przykład” czeka na zmianę, a potem wraca do wartości startowych", () => {
    const b = pokaz(createElement(G)), w = () => b.querySelector("output")!.textContent; expect(guzik(b, "Przywróć przykład").getAttribute("aria-disabled")).toBe("true");
    act(() => guzik(b, "Zwiększ: Wysięg").click()); expect(w()).toBe("6 mm"); expect(guzik(b, "Przywróć przykład").getAttribute("aria-disabled")).toBe("false");
    act(() => guzik(b, "Przywróć przykład").click()); expect(w()).toBe("5 mm"); expect(guzik(b, "Przywróć przykład").getAttribute("aria-disabled")).toBe("true");
  });
  it("„Powiększ” powiększa ten sam element, stan zostaje, Esc zamyka", () => {
    const b = pokaz(createElement(G)); act(() => guzik(b, "Zwiększ: Wysięg").click()); act(() => guzik(b, "Powiększ rysunek: Próba").click());
    const o = document.querySelector("[data-pelny]")!; expect(o.querySelector("output")!.textContent).toBe("6 mm"); expect(o.getAttribute("role")).toBe("dialog"); expect(document.querySelectorAll("svg marker[id='t-a-cut']").length).toBeLessThan(4);
    act(() => guzik(b, "Przywróć przykład").click()); expect(document.querySelector("[data-pelny]")).toBe(o); expect(o.querySelector("output")!.textContent).toBe("5 mm");
    act(() => { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); }); expect(document.querySelector("[data-pelny]")).toBeNull(); expect(document.documentElement.hasAttribute("data-rys-pelny")).toBe(false);
  });
});
