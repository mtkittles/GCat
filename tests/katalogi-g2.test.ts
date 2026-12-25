// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createElement, Fragment, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TechDzialList from "@/components/technologia/TechDzialList";
import { diagrams } from "@/components/diagrams";
import { PODSTAWY_FREZOWANIE, PODSTAWY_TOCZENIE } from "@/content/programy/podstawy";
import { DOBOR, nastawy } from "@/lib/dobor-frezowania";
import { mdxPrograms } from "@/lib/mdx/programs";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { artByKey, artsOf, artykuly, doListy, dzialBySlug } from "@/lib/technologia";

/* Katalogi działów Narzędzia i Obliczenia oraz lekcja „Dobór parametrów frezowania” (raport 01–09, źródła 04 i 06; paczka G2). */
const dom = (e: ReactElement) => { const x = document.createElement("div"); x.innerHTML = renderToStaticMarkup(e); return x; };
const krotko = (s: string) => dzialBySlug(s)!.sciezki.map((x) => [x.napis, x.kroki.map((k) => k.artykul.split("/")[1])]);

describe("katalogi Narzędzia i Obliczenia", () => {
  it("ścieżki w kolejności z raportu, każdy krok to istniejący artykuł, programy z lekcji Podstaw", () => {
    expect(krotko("narzedzia")).toEqual([
      ["Toczę", ["noz-tokarski-zewnetrzny", "geometria-ostrza", "noz-tokarski-wewnetrzny", "przecinak", "noz-do-gwintow"]],
      ["Frezuję", ["rodzaje-frezow", "frez-trzpieniowy-walcowy", "geometria-ostrza", "glowica-frezowa", "frez-fazowy"]],
    ]);
    const wspolne = ["czas-maszynowy", "wydajnosc-skrawania", "moc-i-moment"];
    expect(krotko("obliczenia")).toEqual([
      ["Toczę", ["predkosc-skrawania", "posuw", ...wspolne, "dobor-parametrow-toczenia"]],
      ["Frezuję", ["predkosc-skrawania", "posuw", "grubosc-wiora", ...wspolne, "dobor-parametrow-frezowania"]],
    ]);
    const nr = new Map([...PODSTAWY_TOCZENIE, ...PODSTAWY_FREZOWANIE].map((p) => [p.slug, p.src.slice(0, 5)]));
    expect(dzialBySlug("narzedzia")!.sciezki.map((s) => s.programy.map((p) => nr.get(p.slug)))).toEqual([["O3102", "O3105"], ["O3201", "O3206"]]);
    for (const d of ["narzedzia", "obliczenia"]) for (const s of dzialBySlug(d)!.sciezki) for (const k of s.kroki) expect(artByKey(k.artykul), k.artykul).toBeTruthy();
  });

  it("18 narzędzi w pięciu grupach, każde raz; filtr nazywa obrabiarkę, etykieta modelu z treści", () => {
    const d = dzialBySlug("narzedzia")!, arts = artsOf("narzedzia"), w = d.grupy.flatMap((g) => g.artykuly);
    expect([d.grupy.length, w.length]).toEqual([5, 18]);
    expect([...w].sort()).toEqual(arts.map((a) => a.key).sort());
    const b = dom(createElement(TechDzialList, { arts: arts.map(doListy), thumbs: {}, grupy: d.grupy, filtr: d.filtr }));
    expect([...b.querySelectorAll("h2")].map((h) => h.textContent)).toEqual(d.grupy.map((g) => g.tytul));
    expect([...b.querySelectorAll("select")[0].options].map((o) => o.textContent)).toEqual(["wszystkie (18)", "na frezarce (14)", "na tokarce (7)", "wiercenie otworów (6)"]);
    expect([...b.querySelectorAll(".tech-k")].filter((x) => x.textContent!.includes("model 3D"))).toHaveLength(arts.filter((a) => a.model3d).length);
    expect(arts.filter((a) => !a.model3d).map((a) => a.slug)).toEqual(["geometria-ostrza", "rodzaje-frezow"]);
    expect(b.querySelectorAll("#szkic")).toHaveLength(1);
  });

  it("każdy artykuł Technologii i Pomiaru ma własną miniaturę bez drobnego tekstu (audyt 2026-12-25, paczka 3b)", () => {
    // artykuł dodany później w edytorze może na początek pokazywać swój pierwszy rysunek, więc komplet sprawdzamy dla artykułów z dnia paczki
    const ids = artykuly.filter((a) => a.dodano <= "2026-12-25" || a.thumb?.id.startsWith("tech-mini-")).map((a) => a.thumb!.id);
    expect(ids.length).toBeGreaterThanOrEqual(87); expect(new Set(ids).size).toBe(ids.length);
    const drobne: string[] = [];
    for (const id of ids) {
      expect(diagrams[id], id).toBeTruthy(); expect(id).toMatch(/^tech-mini-/);
      const el = dom(createElement(Fragment, null, diagrams[id]())), svg = el.querySelector("svg[viewBox='0 0 320 180']"); expect(svg, id).toBeTruthy();
      for (const t of svg!.querySelectorAll("text")) { const px = parseFloat(t.getAttribute("style")?.match(/font-size:\s*([\d.]+)px/)?.[1] ?? "0") || (t.classList.contains("t-big") ? 14 : 11); if (px < 14) drobne.push(`${id}: „${t.textContent}”`); }
    }
    expect(drobne).toEqual([]);
  });
});

describe("Dobór parametrów frezowania", () => {
  const bez = nastawy(), lim = nastawy({ limit: DOBOR.limit }), stare = nastawy({ limit: DOBOR.limit, f: bez.f });
  it("rachunki z raportu: S2387, limit 2000 obr/min, skutek pozostawienia F", () => {
    expect([bez.s, bez.f, lim.s, lim.f]).toEqual([2387, 477, 2000, 400]);
    expect(lim.vc).toBeCloseTo(125.66, 2);
    expect(stare.fz).toBeCloseTo(0.0596, 4);
    expect(Math.round((stare.fz / DOBOR.fz - 1) * 100)).toBe(19);
    expect([lim.q, lim.t, lim.v]).toEqual([8, 15, 2]);
    for (const n of [bez, lim, stare]) expect((n.q * n.t) / 60).toBeCloseTo(n.v, 9); // objętość dwiema drogami
    expect(DOBOR.ae).toBeGreaterThanOrEqual(DOBOR.d / 2); // bez pocieniania wióra
  });
  it("program: dwie warstwy tym samym odcinkiem, S i F z rachunku, czasy z opisu", () => {
    const [p] = mdxPrograms(readFileSync("content/technologia/obliczenia/dobor-parametrow-frezowania.mdx", "utf8")), r = parseProgram(p.src);
    expect(validate(r)).toEqual([]);
    const stan = new Map(r.lines.map((l) => [l.index, l.state])), x = r.segments.filter((m) => m.kind === "linear" && Math.abs(m.to.x - m.from.x) > 1);
    expect(x.map((m) => [m.from.x, m.to.x, m.to.y, m.to.z, stan.get(m.line)!.feed, stan.get(m.line)!.spindle])).toEqual([[115, -15, 0, -2, bez.f, bez.s], [115, -15, 0, -4, lim.f, lim.s]]);
    expect(x.map((m) => ((130 / stan.get(m.line)!.feed!) * 60).toFixed(1))).toEqual(["16.4", "19.5"]);
  });
});
