import { readdirSync, readFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { glossary } from "@/lib/content";
import { gcodes } from "@/lib/gcodes";
import { hasloToEntry, kodToGcode } from "@/lib/mdx/gcode";
import { kartaMdx } from "@/lib/mdx/kody";
import { loadContent, type Content } from "@/lib/mdx/loader";
import { mdxPrograms } from "@/lib/mdx/programs";
import kotwice from "./fixtures/kotwice.json";

/*
  Karty i słownik z content/ (krok 4): content/kody/*.mdx i content/slownik/*.yaml są jedynym źródłem prawdy.
  • kotwice: nagłówki kart i hasła słownika mają jawne kotwice równe migawce sprzed migracji
    (tests/fixtures/kotwice.json) — zmiana kotwicy psuje linki z zewnątrz i z lekcji, więc wymaga świadomej zmiany migawki;
  • dane strony (content/.generated, npm run tresci) są aktualne względem plików;
  • schematy, markery i <Diagram> waliduje loader (każdy błąd = błąd testu).
*/

let content: Content;
const load = async () => (content ??= await loadContent("content"));

describe("karty i słownik z content/", () => {
  it("cała treść przechodzi walidację (schematy, slugi, kotwice, markery, rysunki)", async () => {
    const c = await load();
    expect(c.kody.length).toBe(56); // G02 i G03 w jednej karcie (W2); +1: G73 na tokarce
    expect(c.slownik.length).toBe(93); // +1 „Punkt referencyjny” (raport o języku, P0), +3 w paczce UE (n, Q, Pc), +3 w UE2 (Tc, wysięg, bicie), +8 w porządku Technologii (HSS, węglik, CVD/PVD, VB, γ, α, Mc, De)
  }, 30_000); // pierwsze wczytanie całej treści (karty, słownik, Technologia, Labs): lokalnie ~4 s, w CI bywa > 5 s

  it("dane strony (content/.generated) = pliki treści, w kolejności `order`", async () => {
    const c = await load();
    expect(gcodes).toEqual(c.kody.map((k) => kodToGcode(k.data, k.meta.headings.length > 0 || k.meta.text.trim() !== "")));
    expect(glossary).toEqual(c.slownik.map((x) => hasloToEntry(x.data)));
    expect(gcodes.filter((g) => g.star).map((g) => g.slug)).toEqual(["g00", "g01", "g02", "g04", "g17-g19", "g20-g21", "g40-g42", "g43-g49", "g54-g59", "g73", "g81-g83", "g82", "g90-g91", "g94-g95", "g98-g99"]);
  });

  it("kotwice nagłówków kart = migawka (jawne {#…} w plikach)", async () => {
    const c = await load();
    const now = Object.fromEntries(c.kody.map((k) => [k.data.slug, k.meta.headings.map((x) => x.id)]));
    expect(now).toEqual(kotwice.kody);
    for (const k of c.kody) {
      const src = readFileSync(k.file, "utf8");
      const explicit = [...src.matchAll(/^#{2,6} .* \\?\{#([^}]+)\}$/gm)].map((m) => m[1]);
      const all = [...src.matchAll(/^#{2,6} /gm)].length;
      expect(explicit.length, k.file).toBe(all);
    }
    expect(Object.values(now).flat().length).toBe(193); // +14: artykuły G73, G82, G98/G99 (grupa Wiercenie); +1: G50 — obroty przy G96 (standard treści); +7: G71, budowanie konturu; +25: G72, G73 na tokarce, G90/G92/G94
  });

  it("kotwice słownika = migawka; plik = <kotwica>.yaml", async () => {
    const c = await load();
    expect(c.slownik.map((x) => x.data.anchor)).toEqual(kotwice.slownik);
    expect(readdirSync("content/slownik").filter((f) => f.endsWith(".yaml")).sort()).toEqual(kotwice.slownik.map((a) => `${a}.yaml`).sort());
  });

  it("programy <Sim>/<Demo>: odczyt dla audit:programy = plugin", async () => {
    const c = await load();
    let n = 0;
    for (const k of c.kody) {
      expect(mdxPrograms(readFileSync(k.file, "utf8")), k.file).toEqual(k.meta.programs);
      n += k.meta.programs.length;
    }
    expect(n).toBe(42); // 36 bloków sim/demo z dawnych artykułów + Sim z G68 (paczka T); W2: G03 w karcie G02 (−5 +1); G71: trzy przykłady zamiast jednego (+2); G72, G73 na tokarce, G90/G92/G94 (+7)
  });

  it("artykuły wszystkich kart renderują się: kotwice h2 = spis treści, bez surowych markerów", async () => {
    let n = 0;
    for (const g of gcodes) {
      const m = await kartaMdx(g.slug);
      expect(!!m, g.slug).toBe(true);
      if (!g.hasArticle) continue;
      const html = renderToStaticMarkup(h("div", null, await m!.render()));
      expect([...html.matchAll(/<h2 id="([^"]+)">/g)].map((x) => x[1]), g.slug).toEqual(kotwice.kody[g.slug as keyof typeof kotwice.kody]);
      expect(html, g.slug).not.toMatch(/\[\[|\]\]|\{#/);
      n++;
    }
    expect(n).toBe(33); // +1: G50 (standard treści — wzór obrotów przy G96); +3: G72, G73 na tokarce, G90/G92/G94
  });
});
