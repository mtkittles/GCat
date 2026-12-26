import { readFileSync, readdirSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { diagrams } from "@/components/diagrams";
import { sources } from "@/content/nauka/sources";
import { NARZEDZIA, czolo2d, przekrojOstrzy, rzutBoczny } from "@/lib/frezy2d";

/*
  Narzędzia obrotowe na rysunkach (audyt, paczka 4b): kształt liczony z wymiarów typu, wymiary ze źródłem,
  żadnych frezów z prostokąta, płyta w widoku bez kreskowania.
*/
const max = (p: readonly (readonly [number, number])[]) => Math.max(...p.map(([x]) => Math.abs(x)));

describe("rzut narzędzia z boku", () => {
  it("frez walcowy: pełna średnica przy czole i u góry, rowki w zarysie", () => {
    const r = rzutBoczny({ d: 10, z: 4, beta: 38, lc: 22 });
    const przy = (y0: number) => r.obrys.filter(([, y]) => Math.abs(y - y0) < 1e-6);
    expect(max(przy(0))).toBeCloseTo(5, 6);
    expect(max(przy(22))).toBeCloseTo(5, 6);
    expect(max(r.obrys)).toBeCloseTo(5, 6);
    for (const p of r.rowki) for (const [x, y] of p) { expect(Math.abs(x)).toBeLessThanOrEqual(5 + 1e-6); expect(y).toBeGreaterThanOrEqual(-1e-6); expect(y).toBeLessThanOrEqual(22 + 1e-6); }
  });
  it("krawędź na osi ma pochylenie równe kątowi linii śrubowej i wznosi się w prawo (narzędzie prawe)", () => {
    for (const beta of [20, 30, 38]) {
      const r = rzutBoczny({ d: 10, z: 4, beta, lc: 40 }); let n = 0;
      for (const k of r.krawedzie) for (let i = 1; i < k.length; i++) {
        const [x0, y0] = k[i - 1], [x1, y1] = k[i]; if (x0 * x1 > 0 || x0 === x1) continue;
        n++; expect(x1).toBeGreaterThan(x0);
        expect(Math.abs((Math.atan((x1 - x0) / (y1 - y0)) * 180) / Math.PI - beta)).toBeLessThan(0.6);
      }
      expect(n).toBeGreaterThan(1);
    }
  });
  it("czoło: kula, naroże i stożek mają wymagany promień", () => {
    const kula = czolo2d({ d: 10, czolo: "kuliste" }); expect(kula.h).toBe(5); expect(kula.r(1)).toBeCloseTo(3, 6);
    const nar = czolo2d({ d: 10, czolo: "naroze", re: 2 }); expect(nar.r(0)).toBeCloseTo(3, 6); expect(nar.r(2)).toBeCloseTo(5, 6);
    const w = czolo2d({ d: 10, czolo: "stozek", kat: 118 }); expect(w.h).toBeCloseTo(5 / Math.tan((59 * Math.PI) / 180), 6); expect(w.r(w.h)).toBeCloseTo(5, 6);
    expect(czolo2d({ d: 10, czolo: "stozek", kat: 90, dt: 2 }).h).toBeCloseTo(4, 6);
  });
  it("obrót o podziałkę daje ten sam rysunek, także przy wielu obrotach", () => {
    const p = { d: 10, z: 2, beta: 30, lc: 40, czolo: "stozek", kat: 118 } as const, bez = JSON.stringify(rzutBoczny(p));
    expect(JSON.stringify(rzutBoczny({ ...p, obrot: -180 * 26 }))).toBe(bez);
    expect(rzutBoczny({ ...p, obrot: -4444 }).rowki.length).toBeGreaterThan(1);
  });
  it("widok z góry: tyle krawędzi, ile ostrzy, wszystkie na średnicy skrawania", () => {
    for (const z of [2, 3, 4, 6]) { const o = przekrojOstrzy(10, z); expect(o.ostrza).toHaveLength(z); for (const [x, y] of o.ostrza) expect(Math.hypot(x, y)).toBeCloseTo(5, 6); }
  });
});

describe("wymiary typów", () => {
  it("każdy typ ma źródło z listy i zgodne długości", () => {
    for (const [k, n] of Object.entries(NARZEDZIA)) {
      expect(n.zrodla.length, k).toBeGreaterThan(0);
      for (const id of n.zrodla) expect(sources[id], `${k}: ${id}`).toBeDefined();
      if ("lc" in n && "L" in n) expect(n.lc, k).toBeLessThan(n.L);
    }
  });
  it("karty narzędzi podają źródła wymiarów z rysunków", () => {
    const karty: Record<string, (keyof typeof NARZEDZIA)[]> = { "frez-trzpieniowy-walcowy": ["frezZasieg"], "frez-kulisty-i-z-narozem": ["kulisty"], "frez-fazowy": ["fazowy"], "frez-tarczowy-i-teowy": ["tarczowy", "teowy"], "wiertlo-krete": ["wiertlo10"], nawiertak: ["nawiertak", "nakielkowy"], gwintownik: ["gwintownikM10"], rozwiertak: ["rozwiertak"], wytaczadlo: ["wytaczadlo"], "glowica-frezowa": ["glowica"] };
    for (const [slug, typy] of Object.entries(karty)) { const t = readFileSync(`content/technologia/narzedzia/${slug}.mdx`, "utf8"); for (const typ of typy) for (const id of NARZEDZIA[typ].zrodla) expect(t, `${slug}: ${id}`).toContain(`- id: ${id}\n`); }
  });
});

describe("rysunki", () => {
  const pliki = ["src/components", "src/components/lesson", "src/components/technologia", "src/components/zadania"].flatMap((d) => readdirSync(d).filter((f) => /^(figs|interaktywne|schematy)[\w-]*\.tsx$/.test(f)).map((f) => `${d}/${f}`));
  it("lekcje, karty i zadania nie rysują narzędzi prostokątem ani dawną sylwetką", () => {
    for (const f of pliki.filter((p) => !p.includes("/technologia/"))) expect(readFileSync(f, "utf8"), f).not.toMatch(/className="cutter"/);
  });
  it("legenda zgadza się z rysunkiem: kreskowanie tylko tam, gdzie jest przekrój", () => {
    let n = 0; const puste: string[] = []; // obrys przerywany w legendzie, a narzędzie na rysunku szare
    const wyjatki = new Set(["tech-atlas-metod"]); // legenda wspólna dla siedemnastu schematów
    for (const [k, el] of Object.entries(diagrams)) {
      const h = renderToStaticMarkup(el()), leg = (x: string) => h.includes(`lg lg-${x}"`), svg = h.slice(h.indexOf("<svg")).replace(/<i class="lg [^>]*>/g, "");
      if (!h.includes("<svg") || wyjatki.has(k)) continue;
      n++;
      if (leg("stock") && /przedmiot|materiał|przekrój/.test(h.slice(h.indexOf("lg lg-stock")).slice(0, 60))) expect(/fill="url\(#[^)"]*h\)"/.test(svg), `${k}: „materiał” bez kreskowania`).toBe(true);
      if (leg("tool") && !/class="[^"]*\btool\b/.test(svg)) puste.push(k);
      if (leg("plyta")) expect(/class="[^"]*\bplyta\b/.test(svg), `${k}: „przedmiot (widok)” bez płyty`).toBe(true);
    }
    expect(puste).toEqual([]);
    expect(n).toBeGreaterThan(480);
  }, 60000);
});
