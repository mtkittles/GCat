import { dekodujOprawke, ODMIANY, porownajPlytke, toOprawka } from "../src/lib/iso5608";
import { getSchema, type JSONContent } from "@tiptap/core";
import { Node as PMNode } from "@tiptap/pm/model";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { docToMdx, mdxToDoc } from "@/lib/edytor/mdx";
import { gcatExtensions } from "@/lib/edytor/schema";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { liveSources } from "@/lib/mdx/live";
import { dekoduj, dlugoscKrawedzi, okragZSymbolu, POZYCJE, symbolWielkosci, WIELKOSCI } from "@/lib/iso1832";

/* V3.2a — <DekoderISO>: odczyt oznaczenia ISO 1832, blok edytora, sprawdzanie w treści. */

const schema = getSchema(gcatExtensions());
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources };
const odczyt = (kod: string) => Object.fromEntries(dekoduj(kod).znaki.map((z) => [z.poz, [z.s, z.odczyt]]));

describe("dekoduj (ISO 1832)", () => {
  it("CNMG 120408 — przykład z poradnika ISCAR (s. 69), naroże 0,8", () => {
    const o = odczyt("CNMG 120408");
    expect(o.ksztalt).toEqual(["C", "romb 80°"]);
    expect(o.przylozenie[1]).toMatch(/0° — płytka negatywowa/);
    expect(o.typ[1]).toBe("otwór walcowy, łamacz z obu stron");
    expect(o.grubosc[1]).toBe("grubość 4,76 mm");
    expect(o.naroze[1]).toBe("promień naroża 0,8 mm");
    expect(dekoduj("CNMG 120408").znaki).toHaveLength(7);
  });

  it("grubość T3, naroże M0, opcjonalne pozycje i oznaczenie producenta", () => {
    expect(odczyt("DCMT 11T304").grubosc).toEqual(["T3", "grubość 3,97 mm"]);
    expect(odczyt("RCMT 0803M0").naroze[1]).toMatch(/okrągła/);
    const o = odczyt("cnmg120408en-mp");
    expect(o.krawedz).toEqual(["E", "krawędź zaokrąglona"]);
    expect(o.kierunek[0]).toBe("N");
    expect(o.lamacz[0]).toBe("MP");
  });

  it("błędny zapis i znak spoza zestawienia", () => {
    expect(dekoduj("CNMG 12").blad).toBeTruthy();
    expect(dekoduj("ZNMG 120408").znaki[0].odczyt).toBeNull();
    expect(POZYCJE.filter((p) => p.obowiazkowa)).toHaveLength(7);
  });
});

describe("<DekoderISO> w treści i edytorze", () => {
  it("zapis edytora bajt w bajt i blok dekoderIso (nie raw)", () => {
    const body = `Tekst.\n\n<DekoderISO kod="DCMT 11T304" />\n`;
    const p = mdxToDoc(body);
    const doc = PMNode.fromJSON(schema, p.doc).toJSON() as JSONContent;
    expect(doc.content!.map((n) => n.type)).toEqual(["paragraph", "dekoderIso"]);
    expect(doc.content![1].attrs?.kod).toBe("DCMT 11T304");
    for (const o of p.origins.values()) o.canon = undefined;
    expect(docToMdx(doc, p)).toBe(body);
  });

  it("strona: przyciski znaków z aria-pressed, rysunek z tytułem", async () => {
    const html = renderToStaticMarkup(await renderContent(await compileContent(`<DekoderISO kod="CNMG 120408" />`, opts), mdxComponents));
    expect((html.match(/aria-pressed/g) ?? []).length).toBe(7);
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain("<title");
  });

  it("kompilacja odrzuca brak kodu i zły zapis", async () => {
    await expect(compileContent(`<DekoderISO />`, opts)).rejects.toThrow(/wymaga kod/);
    await expect(compileContent(`<DekoderISO kod="CNMG12" />`, opts)).rejects.toThrow(/ISO 1832/);
  });
});

describe("ISO 5608 — oprawki", () => {
  it("PCLNR 2525M12: wszystkie pozycje i pasująca płytka", () => {
    const d = dekodujOprawke("PCLNR 2525M12");
    expect(d.blad).toBeUndefined();
    expect(d.znaki.map((z) => z.s)).toEqual(["P", "C", "L", "N", "R", "25", "25", "M", "12"]);
    expect(d.znaki.every((z) => z.odczyt)).toBe(true);
    expect(d.znaki[2].odczyt).toMatch(/95°/);
    expect(d.znaki[7].odczyt).toMatch(/150 mm/);
    expect(d.plytka).toBe("CN·· 12··");
  });

  it("SVJBR 2020K16: oprawka pozytywowa 93°, płytka V", () => {
    const d = dekodujOprawke("SVJBR 2020K16");
    expect(d.znaki[0].odczyt).toMatch(/śruba/);
    expect(d.znaki[2].odczyt).toMatch(/93°/);
    expect(d.znaki[3].odczyt).toMatch(/5°.*pozytywowa/);
    expect(d.znaki[7].odczyt).toMatch(/125 mm/);
    expect(d.plytka).toBe("VB·· 16··");
  });

  it("CTGNR 3225M16Q (przykład z normy): pozycja 10 opcjonalna, znaki producenta po kresce", () => {
    const d = dekodujOprawke("CTGNR 3225M16Q");
    expect(d.znaki.at(-1)).toMatchObject({ poz: "opcja", s: "Q" });
    expect(dekodujOprawke("PCLNR 2525M12-X").znaki.at(-1)).toMatchObject({ poz: "producent", s: "X" });
  });

  it("rozpoznanie: płytka a oprawka; błędny zapis", () => {
    expect(toOprawka("PCLNR 2525M12")).toBe(true);
    expect(toOprawka("CNMG 120408")).toBe(false);
    expect(toOprawka("CNMG 120408-MP")).toBe(false);
    expect(dekodujOprawke("PCLNR 25M12").blad).toBeTruthy();
  });
});

/* Raport 05.01/05.06, test T08: kod, podświetlenie i tabela z jednego źródła; nieznana kombinacja ma wyjaśnienie. */
describe("symbol wielkości — tabela kształt × okrąg wpisany", () => {
  it("przykłady z katalogów: C12, D11, V16, T22, W08", () => {
    expect([["C", 12.7], ["D", 9.525], ["V", 9.525], ["T", 12.7], ["W", 12.7], ["D", 12.7], ["S", 15.875]].map(([k, d]) => symbolWielkosci(k as string, d as number)))
      .toEqual(["12", "11", "16", "22", "08", "15", "15"]);
  });
  it("długość krawędzi z rachunku leży najwyżej 1 mm od symbolu, a obcięcie samo nie wystarcza dla T", () => {
    for (const [k, w] of Object.entries(WIELKOSCI)) for (const [d, sym] of Object.entries(w)) {
      const l = dlugoscKrawedzi(k, Number(d));
      expect(l - Number(sym), `${k} ${d}`).toBeGreaterThan(-0.01);
      expect(l - Number(sym), `${k} ${d}`).toBeLessThan(1);
      expect(okragZSymbolu(k, sym)).toBe(Number(d));
    }
    expect(Math.floor(dlugoscKrawedzi("T", 12.7))).toBe(21);
  });
  it("brak wpisu: null i wyjaśnienie w dekoderze", () => {
    expect(symbolWielkosci("V", 19.05)).toBeNull();
    expect(odczyt("CNMG 990408").wielkosc[1]).toMatch(/sprawdź w katalogu/);
    expect(odczyt("CNMG 120408").wielkosc[1]).toMatch(/12,7 mm.*12,9 mm/);
  });
  it("oprawka: wielkość opisana symbolem, porównanie z płytką nazywa niezgodne pole", () => {
    expect(dekodujOprawke("SVJBR 2020K16").znaki[8].odczyt).toMatch(/symbol wielkości 16.*9,525 mm.*16,6 mm/);
    const zle = (p: string) => porownajPlytke("PCLNR 2525M12", p).filter((x) => !x.ok).map((x) => x.pole);
    expect(zle("CNMG 120408")).toEqual([]);
    expect(zle("CCMT 120408")).toEqual(["kąt przyłożenia"]);
    expect(zle("DNMG 150608")).toEqual(["kształt", "wielkość"]);
    expect(zle("CNMG 160608")).toEqual(["wielkość"]);
  });
  it("odmiany z tabeli 3 normy: V z trzonkiem prostym, S 45° odsadzona", () => {
    expect(ODMIANY.V.slice(0, 2)).toEqual([72.5, "prosty"]);
    expect(ODMIANY.S.slice(0, 2)).toEqual([45, "odsadzony"]);
    expect(Object.keys(ODMIANY)).toHaveLength(21);
  });
});
