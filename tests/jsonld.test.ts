import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { MARKA, jsonLdMarka, jsonLdTekst, jsonLdWpis } from "../src/lib/jsonld";

describe("JSON-LD marki", () => {
  const dane = jsonLdMarka("https://gcat.pl");
  const [site, org] = dane["@graph"];

  it("WebSite: nazwa GCat, adres strony głównej, język polski", () => {
    expect(site["@type"]).toBe("WebSite");
    expect(site.url).toBe("https://gcat.pl/");
    expect(site.name).toBe("GCat");
    expect(site.alternateName).toContain("gcat.pl");
    expect(site.alternateName).toContain("GCat — G-Code Analysis & Technology");
    expect(site.inLanguage).toBe("pl-PL");
    expect(site.publisher).toEqual({ "@id": org["@id"] });
  });

  it("Organization: logo z pełnym adresem, plik istnieje", () => {
    expect(org["@type"]).toBe("Organization");
    expect(org.url).toBe("https://gcat.pl/");
    expect(org.logo.url).toBe("https://gcat.pl/icon-512.png");
    expect(existsSync(join(process.cwd(), "public", MARKA.logo))).toBe(true);
    expect(org.alternateName).toContain("G-Code Analysis & Technology");
    expect(org.description).toContain("Analiza G-kodu i Technologia");
    for (const p of org.sameAs) expect(p).toMatch(/^https:\/\//);
  });

  it("Article wpisu Labs: adres, data, autor, wydawca = Organization z / ", () => {
    const a = jsonLdWpis({ slug: "test", title: "T", short: "S", data: "2026-12-07", autor: "Łukasz Kot" }, "https://gcat.pl");
    expect(a["@type"]).toBe("Article");
    expect(a.url).toBe("https://gcat.pl/labs/test");
    expect(a.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(a.author[0].name).toBe("Łukasz Kot");
    expect(a.publisher["@id"]).toBe(org["@id"]);
    expect(a.image[0]).toMatch(/^https:\/\/gcat\.pl\//);
  });

  it("tekst skryptu nie zamyka znacznika i jest poprawnym JSON", () => {
    const t = jsonLdTekst({ a: "</script><b>" });
    expect(t).not.toContain("</script>");
    expect(JSON.parse(t)).toEqual({ a: "</script><b>" });
  });
});
