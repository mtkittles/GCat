// @vitest-environment happy-dom
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...p }, children) }));
import { Code, Fig, T } from "@/components/fig";
import { grafiki } from "@/components/edytor/grafiki";
import { ustawRobocze } from "@/lib/opisy";
import { bladOpisu, bledyOpisow, rejestr } from "@/lib/opisy-reguly";
import { klucz } from "@/lib/opisy-zapis";
import { sprawdzOpisy } from "@/lib/edytor/walidacja";

/*
  Opisy rysunków do edycji (audyt, paczka 3): każdy tekst grafiki da się zmienić, a bez zmian rysunek wychodzi znak w znak ten sam.
  Rejestr rysunków (src/lib/opisy-rejestr.json) zapisuje `npm run opisy` po dodaniu albo zmianie rysunku.
*/
const html = (n: React.ReactNode) => renderToStaticMarkup(createElement(Fragment, null, n));
const dom = (h: string) => { const d = document.createElement("div"); d.innerHTML = h; return d; };
const LITERA = /\p{L}/u;
afterEach(() => ustawRobocze(null));

const grafikaHtml = new Map(Object.entries(grafiki).map(([k, f]) => [k, html(f())]));
const figury = [...grafikaHtml].flatMap(([k, h]) => [...dom(h).querySelectorAll("[data-opisy]")].map((e) => ({ k, id: e.getAttribute("data-opisy")!, t: e.querySelector(".fig-tyt")?.textContent ?? "" })));

describe("rejestr rysunków", () => {
  it("jest aktualny (po zmianie: npm run opisy)", () => {
    const teraz: Record<string, { k: string; t: string }> = {};
    for (const f of figury) teraz[f.id] ??= { k: f.k, t: f.t };
    const tekst = `{\n${Object.keys(teraz).sort().map((id) => `${JSON.stringify(id)}: ${JSON.stringify(teraz[id])}`).join(",\n")}\n}\n`;
    if (process.env.ZAPISZ_OPISY) writeFileSync("src/lib/opisy-rejestr.json", tekst);
    else expect(readFileSync("src/lib/opisy-rejestr.json", "utf8")).toBe(tekst);
    expect(Object.keys(teraz).length).toBeGreaterThan(460);
  });
  it("id rysunku jest jedno: inny tytuł pod tym samym id oznacza dwa rysunki w jednym pliku", () => {
    const zle = figury.filter((f) => figury.some((g) => g.id === f.id && g.t !== f.t)).map((f) => `${f.id}: ${f.t}`);
    expect(zle).toEqual([]);
    for (const f of figury) expect(f.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });
});

describe("podmiana opisów", () => {
  it("bez zmian grafika jest taka sama, a każdy jej tekst trafia na listę pól", () => {
    const rozne: string[] = [], poza = new Set<string>(); let pol = 0;
    for (const id of new Set(figury.map((f) => f.id))) {
      const k = figury.find((f) => f.id === id)!.k, h0 = grafikaHtml.get(k)!;
      ustawRobocze(id); const h1 = html(grafiki[k]()); ustawRobocze(null);
      if (h1.replace(/ data-opis(?:-bylo|-czesci)?="[^"]*"/g, "") !== h0) rozne.push(id);
      const fig = dom(h1).querySelector(`[data-opisy="${id}"]`)!; pol += fig.querySelectorAll("[data-opis]").length;
      for (const x of fig.querySelectorAll("*")) if ([...x.childNodes].some((n) => n.nodeType === 3 && LITERA.test(n.textContent!)) && !x.closest("[data-opis], style, defs, .katex, .ia-play, .cofnij, [data-opisy] [data-opisy]")) poza.add(`${id}: ${x.textContent!.slice(0, 40)}`);
    }
    expect(rozne).toEqual([]); expect([...poza]).toEqual([]); expect(pol).toBeGreaterThan(7000);
  }, 60_000);

  const h = createElement;
  const Przyklad = () => h(Fig, {
    id: "proba", title: "Posuw na ostrze", w: 100, h: 50, legend: ["cut", ["acc", "krawędź"]],
    caption: h(Fragment, null, "Przy ", h("b", null, "fz"), " = 0,1 mm ", h(Code, { k: "cut" } as Parameters<typeof Code>[0], "G01"), " trwa dłużej."),
     
    children: () => h(T, { x: 10, y: 20 } as Parameters<typeof T>[0], "posuw ", 0.2, " mm"),
  });
  it("zmienia tytuł, napis, legendę i podpis, a liczby bierze z rysunku", () => {
    ustawRobocze("proba", [{ bylo: "Posuw na ostrze", jest: "Posuw freza" }, { bylo: "posuw 0.9 mm", jest: "przesuw 0.9 mm" }, { bylo: "krawędź", jest: "ostrze" }, { bylo: "Przy **fz** = 0,1 mm `G01` trwa dłużej.", jest: "Ruch `G01` przy **fz** = 0,1 mm trwa dłużej." }], false);
    const d = dom(html(createElement(Przyklad)));
    expect(d.querySelector(".fig-tyt")!.textContent).toBe("Posuw freza"); expect(d.querySelector(".fz svg")!.getAttribute("aria-label")).toBe("Posuw freza");
    expect(d.querySelector("svg text")!.textContent).toBe("przesuw 0.2 mm"); expect(d.querySelector(".fig-legend")!.textContent).toContain("ostrze");
    expect(d.querySelector(".fig-cap")!.innerHTML).toBe('Ruch <code class="fig-code-line cl-cut">G01</code> przy <b>fz</b> = 0,1&nbsp;mm trwa dłużej.');
  });
  it("w całym rejestrze zmieniony tekst trafia na rysunek", () => {
    const zle: string[] = [];
    for (const id of ["vc96", "bicie-3d-promieniowe", "tpw", "model-gwintownik"]) {
      const k = rejestr[id].k; ustawRobocze(id); const pola = [...dom(html(grafiki[k]())).querySelectorAll(`[data-opisy="${id}"] [data-opis]`)].map((e) => e.getAttribute("data-opis-bylo")!);
      ustawRobocze(id, pola.map((p) => ({ bylo: p, jest: `${p} ¤` })), false); const fig = dom(html(grafiki[k]())).querySelector(`[data-opisy="${id}"]`)!;
      for (const p of pola) if (!/[*`{]/.test(p) && !fig.textContent!.replace(/\s+/g, " ").includes(`${p} ¤`)) zle.push(`${id}: ${p}`);
    }
    expect(zle).toEqual([]);
  });
});

describe("kontrola tekstu", () => {
  it("liczby, znaczniki i pusty opis", () => {
    expect(bladOpisu({ bylo: "posuw 0,2 mm", jest: "przesuw 0,2 mm" })).toBeNull();
    expect(bladOpisu({ bylo: "posuw 0,2 mm", jest: "posuw 0,3 mm" })).toContain("Liczby zostają");
    expect(bladOpisu({ bylo: "Prędkość {1}", jest: "Prędkość" })).toContain("{1}");
    expect(bladOpisu({ bylo: "krawędź", jest: "  " })).toContain("pusty");
    expect(bladOpisu({ bylo: "a", jest: "<b>a</b>" })).toContain("<");
    expect(klucz("vc = 120 m/min  {1}")).toBe("vc = # m/min {1}");
  });
  it("plik: nazwa, znany rysunek i powtórzenia, ta sama kontrola w API", () => {
    expect(bledyOpisow({ id: "vc96", teksty: [] }, "vc96")).toEqual([]);
    expect(bledyOpisow({ id: "nie-ma", teksty: [{ bylo: "a 1", jest: "b 1" }, { bylo: "a 2", jest: "c 2" }] }, "x").length).toBe(3);
    expect(sprawdzOpisy("content/opisy/vc96.yaml", "id: vc96\ntytul: x\nteksty:\n  - bylo: a\n    jest: b\n")).toEqual([]);
    expect(sprawdzOpisy("content/opisy/vc96.yaml", "id: vc96\ntytul: x\nteksty:\n  - bylo: a 1\n    jest: b 2\n")).toHaveLength(1);
  });
  it("zmienione opisy pasują do tekstów z kodu (tekst w kodzie mógł się zmienić)", () => {
    const sieroty: string[] = [];
    for (const f of readdirSync("content/opisy").filter((x) => x.endsWith(".yaml"))) {
      const id = f.slice(0, -5), zapisane = [...readFileSync(`content/opisy/${f}`, "utf8").matchAll(/^\s*- bylo: (.+)$/gm)].length;
      if (zapisane && !(id in rejestr)) sieroty.push(id);
    }
    expect(sieroty).toEqual([]);
  });
});
