import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getSchema, type JSONContent } from "@tiptap/core";
import { Node as PMNode } from "@tiptap/pm/model";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { docToMdx, mdxToDoc } from "@/lib/edytor/mdx";
import { gcatExtensions } from "@/lib/edytor/schema";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { liveSources } from "@/lib/mdx/live";
import { GATUNKI, GRUPY, PRZEWODNIK, WIECEJ, ZAKLADKI, gatunkiW, przewodnikHref } from "@/lib/materialy";

/* Porządki działu Materiały (2026-11-29, decyzje Łukasza): przewodnik = „mam materiał, co wybrać”, artykuły objaśniają
   pojęcia; gatunki grup tylko w src/lib/materialy.ts; inne artykuły wstawiają fragment <Widget id="materialy" grupa zakladka />. */
const schema = getSchema(gcatExtensions());
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources };
const TECH = "content/technologia";
const artykuly = readdirSync(TECH, { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(join(TECH, d.name)).filter((f) => f.endsWith(".mdx")).map((f) => ({ path: `/technologia/${d.name}/${f.replace(/\.mdx$/, "")}`, file: join(TECH, d.name, f) })));
/** treść bez frontmattera (źródła mogą nazywać gatunki w opisie „co potwierdza”) */
const body = (file: string) => readFileSync(file, "utf8").split(/^---$/m).slice(2).join("---");

describe("podział ról: przewodnik po materiałach a artykuły", () => {
  it("zbiór gatunków pochodzi z danych przewodnika; S15 i H10 (numery ISO 513) poza kontrolą", () => {
    expect(GATUNKI).toEqual(expect.arrayContaining(["GC4415", "IC8250", "CB7115", "IB05H", "CD10", "S30T"]));
    expect(GATUNKI).not.toContain("S15");
    expect(GATUNKI.length).toBeGreaterThan(30);
    expect(gatunkiW("P10, S15 i H10 to grupy zastosowań; gatunek GC4415 i IC806")).toEqual(["GC4415", "IC806"]);
  });

  it("nazwy gatunków stoją tylko w przewodniku", () => {
    for (const a of artykuly) if (a.path !== PRZEWODNIK) expect(gatunkiW(body(a.file)), a.path).toEqual([]);
  });

  it("„Więcej w Technologii” prowadzi do istniejących artykułów", () => {
    for (const t of ZAKLADKI) {
      expect(WIECEJ[t.k].length, t.k).toBeGreaterThan(0);
      for (const w of WIECEJ[t.k]) expect(existsSync(`content${w.href}.mdx`), w.href).toBe(true);
    }
    expect(existsSync(`content${PRZEWODNIK}.mdx`)).toBe(true);
    expect(przewodnikHref("M", "problemy")).toBe(`${PRZEWODNIK}?g=m&t=problemy`);
  });

  it("artykuły objaśniające linkują do przewodnika", () => {
    for (const k of ["plytki-iso/grupy-materialowe-iso-513", "plytki-iso/gatunki-i-powloki", "plytki-iso/lamacze-wiora", "proces/zuzycie-ostrza", "materialy/materialy-narzedziowe"])
      expect(body(`${TECH}/${k}.mdx`), k).toContain(`](${PRZEWODNIK}`);
  });
});

describe("<Widget id=\"materialy\" grupa zakladka /> — fragment przewodnika", () => {
  it("zapis edytora bajt w bajt, atrybuty w bloku widget", () => {
    const src = `Tekst.\n\n<Widget id="materialy" grupa="m" zakladka="narzedzie" />\n`;
    const p = mdxToDoc(src);
    const doc = PMNode.fromJSON(schema, p.doc).toJSON() as JSONContent;
    expect(doc.content!.map((n) => n.type)).toEqual(["paragraph", "widget"]);
    expect(doc.content![1].attrs).toMatchObject({ id: "materialy", grupa: "m", zakladka: "narzedzie" });
    for (const o of p.origins.values()) o.canon = undefined;
    expect(docToMdx(doc, p)).toBe(src);
    // pełny przewodnik i kalkulator bez nowych atrybutów
    const full = `<Widget id="materialy" />\n`;
    const q = mdxToDoc(full);
    for (const o of q.origins.values()) o.canon = undefined;
    expect(docToMdx(PMNode.fromJSON(schema, q.doc).toJSON() as JSONContent, q)).toBe(full);
  });

  it("strona: jedna zakładka bez paska zakładek, odnośnik do przewodnika z tą grupą", async () => {
    for (const g of GRUPY) for (const t of ZAKLADKI) {
      const html = renderToStaticMarkup(await renderContent(await compileContent(`<Widget id="materialy" grupa="${g.toLowerCase()}" zakladka="${t.k}" />`, opts), mdxComponents));
      expect(html, `${g} ${t.k}`).not.toContain('role="tablist"');
      expect(html).not.toContain('id="wybor"');
      expect(html).toContain(`href="${przewodnikHref(g, t.k).replace(/&/g, "&amp;")}"`);
      expect(html).toContain("mt-more");
    }
    const full = renderToStaticMarkup(await renderContent(await compileContent(`<Widget id="materialy" />`, opts), mdxComponents));
    expect(full).toContain('role="tablist"');
    expect(full).toContain('id="wybor"');
  });

  it("kompilacja odrzuca złą grupę, złą zakładkę, sam jeden atrybut i fragment przy innym widżecie", async () => {
    await expect(compileContent(`<Widget id="materialy" grupa="x" zakladka="opis" />`, opts)).rejects.toThrow(/grupa="x"/);
    await expect(compileContent(`<Widget id="materialy" grupa="p" zakladka="tabela" />`, opts)).rejects.toThrow(/zakladka="tabela"/);
    await expect(compileContent(`<Widget id="materialy" grupa="p" />`, opts)).rejects.toThrow(/obu atrybutów/);
    await expect(compileContent(`<Widget id="rij" grupa="p" zakladka="opis" />`, opts)).rejects.toThrow(/tylko przy id="materialy"/);
    await expect(compileContent(`<Widget />`, opts)).rejects.toThrow(/wymaga id/);
  });
});
