import { readFileSync } from "node:fs";
import { getSchema, type JSONContent } from "@tiptap/core";
import { Node as PMNode } from "@tiptap/pm/model";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { docToMdx, mdxToDoc } from "@/lib/edytor/mdx";
import { gcatExtensions } from "@/lib/edytor/schema";
import { dekoduj } from "@/lib/iso1832";
import { ODMIANY } from "@/lib/iso5608";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { liveSources } from "@/lib/mdx/live";
import { NAROZA, PLYTKI, katNaroza, katPomocniczy, kodOprawki, kodPlytki, kontur, srodek, uklad, wierzcholki, type Pt } from "@/lib/narzedzie3d/noz";

/* V3.5c — <Narzedzie3D>: geometria noża tokarskiego zgodna z oznaczeniami ISO 1832 i ISO 5608, blok w treści i edytorze. */
const schema = getSchema(gcatExtensions());
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources };
const dist = (p: Pt, a: Pt, b: Pt) => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / Math.hypot(b[0] - a[0], b[1] - a[1]);

describe("nóż tokarski — oznaczenia", () => {
  it("płytki i oprawki mają oznaczenia jak w katalogach, płytka przechodzi dekoder ISO 1832", () => {
    expect(PLYTKI.map((o) => `${kodPlytki(o, 0.8)} ${kodOprawki(o)}`)).toEqual([
      "CNMG 120408 PCLNR 2525M12", "DNMG 150408 PDJNR 2525M15", "TNMG 160408 PTGNR 2525M16", "SNMG 120408 PSBNR 2525M12", "VNMG 160408 PVJNR 2525M16",
    ]);
    for (const o of PLYTKI) for (const r of NAROZA) {
      const d = dekoduj(kodPlytki(o, r));
      expect(d.blad, kodPlytki(o, r)).toBeUndefined();
    }
  });
  it("tabela odmian w artykule o ISO 5608 = dane dekodera; κr + εr + κr′ = 180°", () => {
    const art = readFileSync("content/technologia/plytki-iso/oznaczenie-oprawek-iso-5608.mdx", "utf8");
    // wiersz „| 93° | J | U |”: kąt, litery do toczenia wzdłużnego, litery do planowania
    const wiersze = [...art.matchAll(/^\s*\|\s*([\d,]+)°\s*\|([^|]*)\|([^|]*)\|\s*$/gm)];
    const z = wiersze.flatMap(([, kat, w, p]) => [...(w.match(/[A-Z]/g) ?? []).map((l) => `${l} ${kat} wzdłużne`), ...(p.match(/[A-Z]/g) ?? []).map((l) => `${l} ${kat} planowanie`)]);
    const dane = Object.entries(ODMIANY).flatMap(([l, [kat, , praca]]) => ["wzdłużne", "planowanie"].filter((x) => praca.includes(x)).map((x) => `${l} ${String(kat).replace(".", ",")} ${x}`));
    expect(z.sort()).toEqual(dane.sort());
    for (const o of PLYTKI) {
      expect(ODMIANY[o.odmiana][0]).toBe(o.kr);
      expect(o.kr + katNaroza(o.k) + katPomocniczy(o)).toBe(180);
      expect(katPomocniczy(o)).toBeGreaterThan(0);
    }
  });
});

describe("nóż tokarski — geometria", () => {
  it("okrąg wpisany ma średnicę z oznaczenia, wierzchołek ostrza w zerze, krawędź główna pod kątem κr do posuwu", () => {
    for (const o of PLYTKI) {
      const v = wierzcholki(o), c = srodek(o);
      expect(v[0]).toEqual([0, 0]);
      for (let i = 0; i < v.length; i++) expect(dist(c, v[i], v[(i + 1) % v.length]), `${o.k} bok ${i}`).toBeCloseTo(o.ic / 2, 6);
      const kr = (Math.acos(-v[1][0] / Math.hypot(v[1][0], v[1][1])) * 180) / Math.PI; // posuw = −x
      expect(kr, o.k).toBeCloseTo(o.kr, 6);
    }
  });
  it("naroże: łuk promienia rε styczny do obu krawędzi", () => {
    const o = PLYTKI[0], r = 0.8, v = wierzcholki(o);
    const k = kontur(v, r, 10);
    const bis = [v[1], v[v.length - 1]].map((p) => { const l = Math.hypot(p[0], p[1]); return [p[0] / l, p[1] / l]; });
    const b: Pt = [bis[0][0] + bis[1][0], bis[0][1] + bis[1][1]];
    const bl = Math.hypot(b[0], b[1]);
    const ctr: Pt = [(b[0] / bl) * (r / Math.sin((katNaroza(o.k) * Math.PI) / 360)), (b[1] / bl) * (r / Math.sin((katNaroza(o.k) * Math.PI) / 360))];
    const luk = k.filter((p) => Math.hypot(p[0] - ctr[0], p[1] - ctr[1]) < r + 1e-6);
    expect(luk.length).toBeGreaterThanOrEqual(11);
    for (const p of luk) expect(Math.hypot(p[0] - ctr[0], p[1] - ctr[1])).toBeCloseTo(r, 6);
  });
  it("układ: podkładka mniejsza od płytki, krawędź główna na konturze, trzonek 25 mm", () => {
    for (const o of PLYTKI) {
      const u = uklad(o, 0.4);
      expect(u.trzonek.x1 - u.trzonek.x0).toBe(25);
      expect(u.krawedz[1][0] ** 2 + u.krawedz[1][1] ** 2).toBeGreaterThan(u.krawedz[0][0] ** 2 + u.krawedz[0][1] ** 2);
      const pole = (p: Pt[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2);
      expect(pole(u.podkladka)).toBeLessThan(pole(u.plytka));
    }
  });
});

describe("<Narzedzie3D> w treści i edytorze", () => {
  it("zapis edytora bajt w bajt, blok narzedzie3d", () => {
    const body = `Tekst.\n\n<Narzedzie3D id="noz-tokarski-zewnetrzny" caption="Model poglądowy." />\n`;
    const p = mdxToDoc(body);
    const doc = PMNode.fromJSON(schema, p.doc).toJSON() as JSONContent;
    expect(doc.content!.map((n) => n.type)).toEqual(["paragraph", "narzedzie3d"]);
    for (const o of p.origins.values()) o.canon = undefined;
    expect(docToMdx(doc, p)).toBe(body);
  });
  it("strona: ramka z kontrolkami i opisem przed załadowaniem sceny (three.js ładuje się dopiero w widoku)", async () => {
    const html = renderToStaticMarkup(await renderContent(await compileContent(`<Narzedzie3D id="noz-tokarski-zewnetrzny" caption="Podpis." />`, opts), mdxComponents));
    expect(html).toContain('class="n3d"');
    expect(html).toContain("CNMG 120408");
    expect(html).toContain("PCLNR 2525M12");
    expect(html).toContain("Podpis.");
    expect((html.match(/aria-pressed/g) ?? []).length).toBeGreaterThanOrEqual(8);
    expect(html).not.toContain("<canvas");
  });
  it("kompilacja odrzuca brak id i nieznany model", async () => {
    await expect(compileContent(`<Narzedzie3D />`, opts)).rejects.toThrow(/wymaga id/);
    await expect(compileContent(`<Narzedzie3D id="frez" />`, opts)).rejects.toThrow(/noz-tokarski-zewnetrzny/);
  });
  it("artykuł o nożu zewnętrznym ma model i źródła danych modelu", () => {
    const a = readFileSync("content/technologia/narzedzia/noz-tokarski-zewnetrzny.mdx", "utf8");
    expect(a).toContain(`<Narzedzie3D id="noz-tokarski-zewnetrzny"`);
    for (const id of ["kyocera-oprawki-zewnetrzne", "iso1832", "iso5608", "iso3002-1"]) expect(a).toContain(`- id: ${id}`);
  });
});
