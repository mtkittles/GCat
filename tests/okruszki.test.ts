import { describe, expect, it } from "vitest";
import { jsonLdArtykul, jsonLdOkruszki } from "@/lib/jsonld";

describe("BreadcrumbList (SEO-13)", () => {
  it("pozycje jak na stronie, pełne adresy, ostatnia bez item", () => {
    const d = jsonLdOkruszki([{ href: "/", label: "GCat" }, { href: "/kody", label: "Kody" }, { label: "G01" }], "https://gcat.pl");
    expect(d["@type"]).toBe("BreadcrumbList");
    expect(d.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "GCat", item: "https://gcat.pl/" },
      { "@type": "ListItem", position: 2, name: "Kody", item: "https://gcat.pl/kody" },
      { "@type": "ListItem", position: 3, name: "G01" },
    ]);
  });
});

describe("Article w Technologii", () => {
  it("dateModified tylko, gdy późniejsza niż dodano", () => {
    const a = { href: "/technologia/proces/drgania", title: "Drgania", short: "x", dodano: "2026-11-01" };
    expect(jsonLdArtykul({ ...a, zmieniono: "2026-12-12" }, "https://gcat.pl")).toMatchObject({ datePublished: "2026-11-01", dateModified: "2026-12-12", url: "https://gcat.pl/technologia/proces/drgania" });
    expect(jsonLdArtykul({ ...a, zmieniono: "2026-10-01" }, "https://gcat.pl")).not.toHaveProperty("dateModified");
    expect(jsonLdArtykul(a, "https://gcat.pl")).not.toHaveProperty("dateModified");
  });
});

describe("Course na ścieżkach nauki", () => {
  it("lekcje gotowe jako hasPart z pełnymi adresami", async () => {
    const { jsonLdKurs } = await import("@/lib/jsonld");
    const { readyLessons, lessonHref, tracks } = await import("@/lib/course");
    for (const t of ["frezowanie", "toczenie"] as const) {
      const lek = readyLessons(t);
      const d = jsonLdKurs({ href: `/nauka/${t}`, title: t, opis: "x", umiejetnosci: tracks[t].modules.map((m) => m.skill),
        lekcje: lek.map((l) => ({ id: l.id, title: l.title, href: lessonHref(t, l.slug!), modul: l.module.title })) }, "https://gcat.pl");
      expect(d["@type"]).toBe("Course");
      expect(d.hasPart.length).toBe(lek.length);
      expect(d.hasPart.length).toBeGreaterThan(10);
      for (const p of d.hasPart) expect(p.url).toMatch(new RegExp(`^https://gcat\\.pl/nauka/${t}/[a-z0-9-]+$`));
    }
  });
});
