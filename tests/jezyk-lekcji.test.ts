// @vitest-environment happy-dom
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
vi.mock("next/link", () => ({ default: ({ href, children, ...p }: { href: string; children: React.ReactNode }) => createElement("a", { href, ...p }, children) }));
import { diagrams } from "@/components/diagrams";
import { flatBlocks } from "@/lib/article";
import { flat, trackList } from "@/lib/course";
import type { LessonDoc } from "@/lib/lesson";

/*
  Język lekcji (audyt 2026-12-25, paczka 8, zasady w docs/jezyk.md). Test pilnuje modułów już przepisanych;
  po przepisaniu kolejnego dopisuje się go do GOTOWE.
*/
const GOTOWE = ["P", "F0", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "T0", "T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9"];

/** pola, które nie są zdaniami: adresy, programy, wzorce sprawdzania, identyfikatory, legenda wzoru („symbol — znaczenie; …”) */
const POMIN = new Set(["id", "slug", "code", "src", "program", "starter", "solution", "checks", "template", "answers", "answer", "kind", "t", "review", "loc", "url", "f", "fig", "mode", "story", "line", "stock", "legend"]);
function teksty(x: unknown, sciezka = ""): [string, string][] {
  if (typeof x === "string") return [[sciezka, x]];
  if (Array.isArray(x)) return x.flatMap((v, i) => teksty(v, `${sciezka}[${i}]`));
  // podpis zestawu wzorów ma średniki jako separatory: „Wiertło 118°; Wiertło 135°”
  const wzor = (x as { t?: string } | null)?.t === "wzor", kod = (x as { t?: string } | null)?.t === "code"; // blok kodu: średnik zaczyna komentarz SINUMERIK
  if (x && typeof x === "object") return Object.entries(x).flatMap(([k, v]) => (POMIN.has(k) || (wzor && k === "caption") || (kod && k === "x") ? [] : teksty(v, `${sciezka}.${k}`)));
  return [];
}
const czysto = (s: string) => s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/`[^`]*`/g, "KOD").replace(/\*\*/g, "");
const zdania = (s: string) => czysto(s).split(/(?<=[.!?:])\s+(?=[\p{Lu}0-9„])/u);
const slowa = (s: string) => (s.match(/\p{L}+/gu) ?? []).length;

const lekcje = trackList.flatMap((T) => flat(T.key).filter((l) => l.doc && GOTOWE.includes(l.module.id)).map((l) => l.doc as LessonDoc));
const rysunkiLekcji = (d: LessonDoc) => [...flatBlocks(d.theory).flatMap((b) => (b.t === "diagram" ? [b.id] : [])), ...(d.worked.fig ? [d.worked.fig] : []), ...d.pitfalls.flatMap((p) => (p.fig ? [p.fig] : [])), ...d.quiz.flatMap((q) => (q.kind === "choice" && q.fig ? [q.fig] : []))];

/** Tylko interpunkcja i formy z płcią. Pojedynczych poprawnych słów nie zakazujemy (wytyczne Łukasza 2026-12-30). */
const ZLE: [string, RegExp][] = [
  ["myślnik zamiast czasownika", /\s—\s|\s–\s/],
  ["średnik", /;(\s|$)/],
  ["forma z płcią", /\p{L}{2,}(łeś|łaś)(?!\p{L})/iu],
];
const liczba = (s: string) => Number(s.replace(",", ".").replace("−", "-"));
const pytania = lekcje.flatMap((d) => [...d.quiz, ...d.practice.flatMap((p) => (p.kind === "drill" ? p.questions : []))].map((q) => ({ id: d.id, q })));

describe("język przepisanych modułów", () => {
  it("jest co sprawdzać", () => { expect(lekcje.length).toBeGreaterThanOrEqual(53); });
  it.each(ZLE)("lekcje: bez błędu „%s”", (_, re) => {
    expect(lekcje.flatMap((d) => teksty(d).filter(([, s]) => re.test(czysto(s))).map(([k, s]) => `${d.id}${k}: ${s}`))).toEqual([]);
  });
  it("zdanie ma najwyżej 25 słów, a opis do wyszukiwarki to jedno zdanie lub dwa", () => {
    expect(lekcje.flatMap((d) => teksty(d).filter(([k]) => k !== ".seoOpis").flatMap(([k, s]) => zdania(s).filter((z) => slowa(z) > 25).map((z) => `${d.id}${k} (${slowa(z)}): ${z}`)))).toEqual([]);
  });
  it("rysunki tych lekcji: bez myślnika i średnika, zastrzeżenia w znaczniku, nie w podpisie", () => {
    const zle: string[] = [];
    for (const id of new Set(lekcje.flatMap(rysunkiLekcji))) {
      const el = document.createElement("div"); el.innerHTML = renderToStaticMarkup(createElement(Fragment, null, diagrams[id]()));
      for (const e of el.querySelectorAll("figcaption, .fig-tyt > span, .fig-notes *, .fig-legend span, svg text, .fig-znak-x, .fig-marks li")) {
        const s = e.textContent ?? "";
        for (const [n, re] of ZLE) if (re.test(s)) zle.push(`${id}, ${n}: ${s}`);
        if (e.tagName === "FIGCAPTION" && /poglądow|przyjęt\p{L}* do/iu.test(s)) zle.push(`${id}, zastrzeżenie w podpisie: ${s}`);
      }
    }
    expect(zle).toEqual([]);
  });
  it("pytanie o współrzędną szczęk podaje położenie Z0, a wynik zgadza się z rachunkiem", () => {
    const luka = pytania.filter(({ q }) => q.kind === "gap" && /szczęk/.test(q.q)), szczeki = luka.filter(({ q }) => /płytk/.test(q.q)), pret = luka.filter(({ q }) => /Pręt/.test(q.q));
    expect(szczeki.length).toBeGreaterThan(0); expect(szczeki.length + pret.length).toBe(luka.length);
    for (const { id, q } of pret) expect(q.q, id).toMatch(/Z0/);
    for (const { id, q } of szczeki) {
      if (q.kind !== "gap") continue;
      expect(q.q, id).toContain("Z0 znajduje się na górnej powierzchni płytki");
      const [h, dol] = [/wysokość (\d+) mm/, /dolne (\d+) mm/].map((re) => Number(q.q.match(re)?.[1]));
      expect(liczba(q.answers[0][0]), `${id}: ${q.q}`).toBe(-(h - dol));
    }
  });
  it("pytanie z lewą i prawą stroną podaje układ osi", () => {
    expect(pytania.filter(({ q }) => /stół|stołu/i.test(q.q) && /stron|prawo|lewo/.test(q.q) && !/X\+[^.]*skierowana w prawo, gdy patrzysz od przodu/.test(q.q)).map(({ id, q }) => `${id}: ${q.q}`)).toEqual([]);
  });
  it("rachunki w tekście się zgadzają", () => {
    const zle: string[] = []; let ile = 0;
    for (const d of lekcje) for (const [k, s] of teksty(d)) for (const m of s.matchAll(/(−?\d+(?:,\d+)?) ([+−]) (\d+(?:,\d+)?) = (\d+(?:,\d+)?)/g)) {
      ile++; const [a, b, w] = [m[1], m[3], m[4]].map(liczba);
      if (Math.abs((m[2] === "+" ? a + b : a - b) - w) > 1e-9) zle.push(`${d.id}${k}: ${m[0]}`);
    }
    expect(ile).toBeGreaterThan(10); expect(zle).toEqual([]);
  });
  it("poprawna odpowiedź nie zdradza się długością", () => {
    const wybor = pytania.flatMap(({ id, q }) => (q.kind === "choice" ? [{ id, q }] : []));
    expect(wybor.filter(({ q }) => { const inne = q.options.filter((_, i) => i !== q.answer).map((o) => o.length); return q.options[q.answer].length > 1.6 * Math.max(...inne) || (q.options[q.answer].length < 0.4 * Math.min(...inne)); }).map(({ id, q }) => `${id}: ${q.q}`)).toEqual([]);
  });
  it("ścieżka toczenia mówi, że G43 i G90 z przykładów dotyczą frezarki", () => {
    const t = (id: string) => teksty(lekcje.find((d) => d.id === id)).map(([, s]) => s).join(" ");
    expect(t("TP.2")).toMatch(/Nóż tokarski ma osobne korekcje[^]*T0101, a nie kodem G43/);
    expect(t("TP.1")).toMatch(/systemie A kod G90 ma inne znaczenie/);
    expect(t("FP.2")).not.toContain("T0101");
  });
});
