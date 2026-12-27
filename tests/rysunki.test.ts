// @vitest-environment happy-dom
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...p }, children) }));
import { diagrams } from "@/components/diagrams";
import szer from "./fixtures/inter-szerokosci.json";

/*
  Kontrola wszystkich rysunków rejestru (audyt 2026-12-25, paczka 1): napis mieści się w polu, napisy na siebie nie nachodzą,
  żaden kształt nie zostaje z domyślnym czarnym wypełnieniem SVG. Szerokości znaków Inter zmierzone w przeglądarce (fixture),
  krój maszynowy ma stałe 0,6 em, tylko ⌀ jest z kroju znaków. Stan początkowy grafik interaktywnych; położenia po ruchu sprawdza przegląd stron.
*/
const CSS = readdirSync("src/app").filter((f) => f.endsWith(".css")).map((f) => readFileSync(`src/app/${f}`, "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
/** klasy, którym arkusz ustawia wypełnienie */
const Z_WYPELNIENIEM = new Set([...CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /(^|[;\s])fill\s*:/.test(m[2])).flatMap((m) => [...m[1].matchAll(/\.([\w-]+)/g)].map((x) => x[1])));

type M = [number, number, number, number, number, number];
const razy = (a: M, b: M): M => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function macierz(s: string | null): M {
  let m: M = [1, 0, 0, 1, 0, 0];
  for (const [, n, arg] of (s ?? "").matchAll(/(\w+)\(([^)]*)\)/g)) {
    const a = arg.split(/[\s,]+/).filter(Boolean).map(parseFloat);
    if (n === "translateX") m = razy(m, [1, 0, 0, 1, a[0], 0]);
    else if (n === "translate") m = razy(m, [1, 0, 0, 1, a[0], a[1] ?? 0]);
    else if (n === "scale") m = razy(m, [a[0], 0, 0, a[1] ?? a[0], 0, 0]);
    else if (n === "matrix") m = razy(m, a as M);
    else if (n === "rotate") { const r = (a[0] * Math.PI) / 180, c = Math.cos(r), d = Math.sin(r), x = a[1] ?? 0, y = a[2] ?? 0; m = razy(razy(razy(m, [1, 0, 0, 1, x, y]), [c, d, -d, c, 0, 0]), [1, 0, 0, 1, -x, -y]); }
  }
  return m;
}
const klasy = (e: Element) => (e.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);
const bok = (e: Element, stop: Element) => { const l: Element[] = []; for (let x: Element | null = e; x && x !== stop; x = x.parentElement) l.unshift(x); return l; };

/** rozmiar i krój jak w globals.css (.fig svg text, .t-*), wartości style i fontSize mają pierwszeństwo */
function pismo(t: Element) {
  const k = klasy(t); let px = 11, mono = false;
  if (k.includes("t-mono")) { px = 11; mono = true; }
  if (k.includes("t-big")) px = 14;
  if (k.includes("t-sm")) px = 11;
  if (k.includes("t-ax")) px = 11.5;
  if (k.includes("t-tick")) { px = 11; mono = true; }
  if (k.includes("step-n")) { px = 11; mono = true; }
  if (t.closest(".rz-ark")) px = 11; // arkusz rzutów ma własny rozmiar (narzedzie3d.css)
  const w = /font-size:\s*([\d.]+)px/.exec(t.getAttribute("style") ?? "")?.[1] ?? t.getAttribute("font-size"); if (w) px = parseFloat(w);
  return { px, mono, gruby: k.some((x) => x === "t-b" || x === "t-ax" || x === "step-n") };
}
const W = szer as Record<"400" | "700", Record<string, number>>;
const dlugosc = (s: string, p: ReturnType<typeof pismo>) => [...s].reduce((a, z) => a + (p.mono ? (z === "⌀" ? W[400][z] : 60) : W[p.gruby ? 700 : 400][z] ?? 60), 0) * (p.px / 100);

type Ramka = { t: string; x0: number; x1: number; y0: number; y1: number };
function napisy(svg: Element): Ramka[] {
  return [...svg.querySelectorAll("text")].flatMap((t) => {
    const s = (t.textContent ?? "").trim(), przodkowie = bok(t, svg); if (!s || przodkowie.some((e) => e.tagName === "defs" || e.getAttribute("opacity") === "0" || /visibility:\s*hidden|display:\s*none|opacity:\s*0(;|$)/.test(e.getAttribute("style") ?? ""))) return [];
    const p = pismo(t), d = dlugosc(s, p), x = parseFloat(t.getAttribute("x") ?? "0"), y = parseFloat(t.getAttribute("y") ?? "0"), a = t.getAttribute("text-anchor") ?? "start", l = a === "middle" ? x - d / 2 : a === "end" ? x - d : x;
    const m = przodkowie.reduce((acc, e) => razy(acc, macierz(e.getAttribute("transform") ?? /transform:\s*([^;]+)/.exec(e.getAttribute("style") ?? "")?.[1] ?? null)), [1, 0, 0, 1, 0, 0] as M);
    const r = [[l, y - 0.74 * p.px], [l + d, y - 0.74 * p.px], [l, y + 0.2 * p.px], [l + d, y + 0.2 * p.px]].map(([u, v]) => [m[0] * u + m[2] * v + m[4], m[1] * u + m[3] * v + m[5]]);
    return [{ t: s, x0: Math.min(...r.map((q) => q[0])), x1: Math.max(...r.map((q) => q[0])), y0: Math.min(...r.map((q) => q[1])), y1: Math.max(...r.map((q) => q[1])) }];
  });
}

const rysunki = Object.entries(diagrams).map(([k, f]) => { const el = document.createElement("div"); el.innerHTML = renderToStaticMarkup(createElement(Fragment, null, f())); return { k, svg: [...el.querySelectorAll("svg[viewBox]")].filter((s) => s.getAttribute("role") === "img") }; });

describe("rysunki rejestru", () => {
  it("najmniejszy napis ma 11 px na telefonie o szerokości 390 px (rysunek zajmuje całą szerokość ekranu)", () => {
    // rozmiary przyjęte w pismo() muszą się zgadzać z arkuszem
    const css = (sel: string) => parseFloat(new RegExp(`${sel.replace(/[.]/g, "\\.")} \\{[^}]*?(?:font-size: |font: [^;]*?)([\\d.]+)px`).exec(CSS)?.[1] ?? "0");
    expect([".fig svg text", ".fig svg .t-sm", ".fig svg .t-tick", ".fig svg .t-ax", ".rz-ark text", ".t3d-wyk text"].map(css)).toEqual([11, 11, 11, 11.5, 11, 11]);
    expect(css(".fig.fig-szer svg text")).toBe(12.5);
    const zle = new Set<string>();
    for (const { k, svg } of rysunki) for (const s of svg) {
      const w = parseFloat(s.getAttribute("viewBox")!.split(/\s+/)[2]), szer = !!s.closest(".fig-szer");
      if (!s.closest(".fig")) continue;
      for (const t of s.querySelectorAll("text")) { const px = Math.max(pismo(t).px, szer ? 12.5 : 0) * (390 / w); if ((t.textContent ?? "").trim() && px < 10.95 && !t.closest("[data-gdt]")) zle.add(`${k}: „${t.textContent}” ${px.toFixed(1)} px`); }
    }
    expect([...zle]).toEqual([]);
  });

  it("jest co sprawdzać", () => { expect(rysunki.length).toBeGreaterThan(300); expect(rysunki.reduce((a, r) => a + r.svg.reduce((b, s) => b + napisy(s).length, 0), 0)).toBeGreaterThan(3000); });

  it("napisy mieszczą się w polu rysunku", () => {
    const zle: string[] = [];
    for (const { k, svg } of rysunki) for (const s of svg) { const [x, y, w, h] = s.getAttribute("viewBox")!.split(/\s+/).map(Number); for (const n of napisy(s)) if (n.x0 < x - 0.5 || n.x1 > x + w + 0.5 || n.y0 < y - 0.5 || n.y1 > y + h + 0.5) zle.push(`${k}: „${n.t}”`); }
    expect(zle).toEqual([]);
  });

  it("napisy nie nachodzą na siebie", () => {
    const zle: string[] = [];
    for (const { k, svg } of rysunki) for (const s of svg) napisy(s).forEach((a, i, l) => { for (const b of l.slice(i + 1)) { const ix = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), iy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (ix > 2 && iy > Math.min(a.y1 - a.y0, b.y1 - b.y0) * 0.1) zle.push(`${k}: „${a.t}” i „${b.t}”`); } });
    expect(zle).toEqual([]);
  });

  it("żaden kształt nie jest czarną plamą z domyślnego wypełnienia", () => {
    expect(Z_WYPELNIENIEM.has("p-con")).toBe(true);
    const zle = new Set<string>();
    for (const { k, svg } of rysunki) for (const s of svg) for (const e of s.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")) {
      const p = bok(e, s); if (p.some((x) => ["defs", "marker", "pattern", "mask", "clipPath"].includes(x.tagName))) continue;
      if (!p.some((x) => x.getAttribute("fill") || /(^|;)\s*fill\s*:/.test(x.getAttribute("style") ?? "") || klasy(x).some((c) => Z_WYPELNIENIEM.has(c)))) zle.add(`${k}: <${e.tagName} class="${e.getAttribute("class") ?? ""}">`);
    }
    expect([...zle]).toEqual([]);
  });

  it("rysunki nie używają koloru ciemnego panelu (w jasnym motywie dawał czarne pola)", () => {
    const pliki = ["src/components", "src/components/lesson", "src/components/technologia", "src/components/rys"].flatMap((d) => readdirSync(d).filter((f) => f.endsWith(".tsx") && /^(fig|figs|interaktywne|schematy|PartState|render|symbols|TableMotion|G43Side)/.test(f)).map((f) => `${d}/${f}`));
    expect(pliki.length).toBeGreaterThan(60); expect(pliki.filter((f) => readFileSync(f, "utf8").includes("var(--panel)"))).toEqual([]);
    expect([...CSS.matchAll(/([^{}]*\.(?:tm-(?:panels|part|w\b|table)|g43s|jog-(?!read)|oj-(?!read)|lj-(?!read)|css-)[^{}]*)\{([^{}]*)\}/g)].filter((m) => m[2].includes("var(--panel)")).map((m) => m[1].trim())).toEqual([]);
  });
});
