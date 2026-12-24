// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "@/app/sitemap";
import HasloPage, { generateMetadata, generateStaticParams } from "@/app/slownik/[haslo]/page";
import { lookup } from "@/components/ui/Term";
import { glossary } from "@/lib/content";
import { hasloHref, hasloSlug } from "@/lib/glossaryIndex";
import { hasloBySlug, powiazania } from "@/lib/hasla";
import { peek } from "@/lib/searchIndex";

const strona = async (haslo: string) => renderToStaticMarkup(await HasloPage({ params: Promise.resolve({ haslo }) }));

describe("strony haseł słownika", () => {
  it("adres bez polskich znaków, każdy inny, zawsze trafia do swojego hasła", () => {
    const s = glossary.map((g) => hasloSlug(g.anchor));
    expect(new Set(s).size).toBe(glossary.length);
    for (const x of s) expect(x).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const g of glossary) expect(hasloBySlug(hasloSlug(g.anchor))).toBe(g);
    expect(hasloHref("ae-szerokość-skrawania")).toBe("/slownik/ae-szerokosc-skrawania");
    expect(hasloSlug("ł-ąćęńóśźż-")).toBe("l-acenoszz");
    expect(generateStaticParams().length).toBe(glossary.length);
  });
  it("mapa witryny, dymki i wyszukiwarka prowadzą na stronę hasła", () => {
    const m = sitemap().map((x) => new URL(x.url).pathname);
    for (const g of glossary) { expect(m).toContain(hasloHref(g.anchor)); expect(peek(hasloHref(g.anchor))?.title).toBe(g.term); }
    expect(lookup("bicie narzędzia")?.href).toBe("/slownik/bicie-narzedzia");
  });
  it("definicja, wzory, źródła i dane strukturalne są w HTML", async () => {
    for (const g of glossary) {
      const h = await strona(hasloSlug(g.anchor)), b = document.createElement("div"); b.innerHTML = h;
      expect(b.querySelectorAll("h1").length, g.term).toBe(1);
      expect(b.querySelector(".ph-lead")!.textContent).toBe(g.def);
      expect(b.querySelectorAll(".gl-expr").length).toBe(g.formulas?.length ?? 0);
      expect(!!b.querySelector(".gl-fig"), g.term).toBe(!!(g.diagram || g.rysunek));
      expect(!!b.querySelector(".ls-src")).toBe(!!g.sources?.length);
      const ld = [...b.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent!));
      expect(ld.map((x) => x["@type"])).toEqual(["DefinedTerm", "BreadcrumbList"]);
      expect(ld[0].url.endsWith(hasloHref(g.anchor))).toBe(true);
      const ids = [...b.querySelectorAll("[id]")].map((x) => x.id); expect(new Set(ids).size, g.term).toBe(ids.length);
    }
  });
  it("powiązania pochodzą z danych i nie wskazują samego hasła", () => {
    for (const g of glossary) { const p = powiazania(g); expect(p.inne).not.toContain(g); expect(p.inne.length).toBeLessThanOrEqual(6); expect(existsSync(`content/slownik/${g.anchor}.yaml`)).toBe(true); }
    const v = powiazania(glossary.find((g) => g.anchor === "bicie-narzędzia")!);
    expect(v.arts.length).toBeGreaterThan(0);
    expect(v.kody.map((k) => k.slug)).toEqual(["g43-g49"]);
  });
  it("metadane: adres kanoniczny na stronę hasła, tytuł do 60 znaków", async () => {
    for (const g of glossary) { const m = await generateMetadata({ params: Promise.resolve({ haslo: hasloSlug(g.anchor) }) }); expect(m.alternates?.canonical).toBe(hasloHref(g.anchor)); expect(String(m.title).length, String(m.title)).toBeLessThanOrEqual(60); }
  });
});
