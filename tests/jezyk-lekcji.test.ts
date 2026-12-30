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
const GOTOWE = ["P"];

/** pola, które nie są zdaniami: adresy, programy, wzorce sprawdzania, identyfikatory */
const POMIN = new Set(["id", "slug", "code", "src", "program", "starter", "solution", "checks", "template", "answers", "answer", "kind", "t", "review", "loc", "url", "f", "fig", "mode", "story", "line", "stock"]);
function teksty(x: unknown, sciezka = ""): [string, string][] {
  if (typeof x === "string") return [[sciezka, x]];
  if (Array.isArray(x)) return x.flatMap((v, i) => teksty(v, `${sciezka}[${i}]`));
  if (x && typeof x === "object") return Object.entries(x).flatMap(([k, v]) => (POMIN.has(k) ? [] : teksty(v, `${sciezka}.${k}`)));
  return [];
}
const czysto = (s: string) => s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/`[^`]*`/g, "KOD").replace(/\*\*/g, "");
const zdania = (s: string) => czysto(s).split(/(?<=[.!?:])\s+(?=[\p{Lu}0-9„])/u);
const slowa = (s: string) => (s.match(/\p{L}+/gu) ?? []).length;

const lekcje = trackList.flatMap((T) => flat(T.key).filter((l) => l.doc && GOTOWE.includes(l.module.id)).map((l) => l.doc as LessonDoc));
const rysunkiLekcji = (d: LessonDoc) => [...flatBlocks(d.theory).flatMap((b) => (b.t === "diagram" ? [b.id] : [])), ...(d.worked.fig ? [d.worked.fig] : []), ...d.pitfalls.flatMap((p) => (p.fig ? [p.fig] : [])), ...d.quiz.flatMap((q) => (q.kind === "choice" && q.fig ? [q.fig] : []))];

const ZLE: [string, RegExp][] = [
  ["myślnik", /\s—\s|\s–\s/],
  ["średnik", /;(\s|$)/],
  ["forma bezosobowa", /(?<!\p{L})(mierzy|wpisuje|dobiera|mocuje|sprawdza|podaje|wybiera|ustawia|stosuje|używa|wykonuje) się(?!\p{L})/iu],
  ["forma z płcią", /\p{L}{2,}(łeś|łaś)(?!\p{L})/iu],
  ["zastrzeżenie w tekście", /poglądow|przyjęt\p{L}* (do|w kursie)/iu],
  ["zwrot z kursu", /w kursie|model\p{L}* kursu|(^|\s)Sytuacja:/iu],
];

describe("język przepisanych modułów", () => {
  it("jest co sprawdzać", () => { expect(lekcje.length).toBeGreaterThanOrEqual(6); });
  it.each(ZLE)("lekcje: bez błędu „%s”", (_, re) => {
    expect(lekcje.flatMap((d) => teksty(d).filter(([, s]) => re.test(czysto(s))).map(([k, s]) => `${d.id}${k}: ${s}`))).toEqual([]);
  });
  it("zdanie ma najwyżej 25 słów", () => {
    expect(lekcje.flatMap((d) => teksty(d).flatMap(([k, s]) => zdania(s).filter((z) => slowa(z) > 25).map((z) => `${d.id}${k} (${slowa(z)}): ${z}`)))).toEqual([]);
  });
  it("rysunki tych lekcji: bez myślnika, średnika i zastrzeżeń w podpisie", () => {
    const zle: string[] = [];
    for (const id of new Set(lekcje.flatMap(rysunkiLekcji))) {
      const el = document.createElement("div"); el.innerHTML = renderToStaticMarkup(createElement(Fragment, null, diagrams[id]()));
      for (const e of el.querySelectorAll("figcaption, .fig-tyt > span, .fig-notes *, .fig-legend span, svg text, .fig-znak-x, .fig-marks li")) {
        const s = e.textContent ?? "";
        for (const [n, re] of ZLE) if (re.test(s)) zle.push(`${id}, ${n}: ${s}`);
      }
    }
    expect(zle).toEqual([]);
  });
});
