import { getSchema, type JSONContent } from "@tiptap/core";
import { Node as PMNode } from "@tiptap/pm/model";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { docToMdx, mdxToDoc } from "@/lib/edytor/mdx";
import { gcatExtensions } from "@/lib/edytor/schema";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { liveSources } from "@/lib/mdx/live";
import { bladSuwakow, formatuj, licz, parsuj, parsujZmienne, zmienneWyrazenia } from "@/lib/wyrazenie";

/* V3.3a — <WzorSuwaki>: bezpieczny kalkulator wyrażeń, suwaki, blok edytora, kontrola w treści. */

const schema = getSchema(gcatExtensions());
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources };
const ile = (src: string, env: Record<string, number> = {}) => licz(parsuj(src), env);

describe("wyrażenia (lib/wyrazenie)", () => {
  it("kolejność działań, potęga prawostronna, minus jednoargumentowy, przecinek dziesiętny", () => {
    expect(ile("2 + 3 * 4")).toBe(14);
    expect(ile("(2 + 3) * 4")).toBe(20);
    expect(ile("2 ^ 3 ^ 2")).toBe(512);
    expect(ile("-2 ^ 2")).toBe(-4);
    expect(ile("2 * -3")).toBe(-6);
    expect(ile("0,5 + 0.25")).toBe(0.75);
  });

  it("funkcje (kąty w stopniach) i pi", () => {
    expect(ile("sqrt(16)")).toBe(4);
    expect(ile("sin(30)")).toBeCloseTo(0.5, 12);
    expect(ile("cos(60)")).toBeCloseTo(0.5, 12);
    expect(ile("pi")).toBeCloseTo(Math.PI, 12);
  });

  it("wzór Mitsubishi h = f²/(8·rε)·1000: f 0,2, rε 0,8 → 6,25 µm (przykład z artykułu)", () => {
    expect(ile("f^2 / (8 * r) * 1000", { f: 0.2, r: 0.8 })).toBeCloseTo(6.25, 10);
    expect([...zmienneWyrazenia(parsuj("f^2 / (8 * r) * 1000"))].sort()).toEqual(["f", "r"]);
  });

  it("bez eval: nieznane znaki, nawiasy i zmienne dają błąd", () => {
    expect(() => parsuj("alert(1)")).toThrow(/nieoczekiwany fragment/); // nazwa spoza listy funkcji to zmienna, bez wywołania
    expect(() => ile("alert")).toThrow(/nieznana zmienna/);
    expect(() => parsuj("2 + ")).toThrow(/urywa się/);
    expect(() => parsuj("(2 + 3")).toThrow(/niedomknięty/);
    expect(() => parsuj("2 ; 3")).toThrow(/niezrozumiały znak/);
    expect(() => parsuj("x.y")).toThrow();
    expect(() => parsuj("sqrt 4")).toThrow(/nawias/);
  });

  it("formatuj: przecinek, zbędne zera, spacja tysięcy od 10 000, minus", () => {
    expect(formatuj(6.25)).toBe("6,25");
    expect(formatuj(6.0)).toBe("6");
    expect(formatuj(4777.07, 0)).toBe("4777");
    expect(formatuj(31847.1, 0)).toBe("31 847");
    expect(formatuj(960, 0)).toBe("960"); // zera liczby całkowitej zostają
    expect(formatuj(1000, 0)).toBe("1000");
    expect(formatuj(100, 2)).toBe("100");
    expect(formatuj(20.5, 2)).toBe("20,5");
    expect(formatuj(-0.5)).toBe("−0,5");
    expect(formatuj(Infinity)).toBe("—");
  });
});

describe("suwaki (atrybut zmienne)", () => {
  it("zakres od–do co krok i lista wartości", () => {
    const [f, r] = parsujZmienne("f: f [mm/obr] 0,05–0,5 co 0,01 = 0,2; r: r_\\varepsilon [mm] 0,4 | 0,8 | 1,2 = 0,8");
    expect(f).toMatchObject({ nazwa: "f", sym: "f", jedn: "mm/obr", start: 0.2 });
    expect(f.wartosci).toHaveLength(46);
    expect(f.wartosci.at(-1)).toBe(0.5);
    expect(r).toMatchObject({ nazwa: "r", sym: "r_\\varepsilon", jedn: "mm", wartosci: [0.4, 0.8, 1.2], start: 0.8 });
  });

  it("bez jednostki, łącznik zamiast półpauzy", () => {
    expect(parsujZmienne("z: z 1-6 co 1 = 4")[0]).toMatchObject({ jedn: undefined, wartosci: [1, 2, 3, 4, 5, 6] });
  });

  it("błędy zapisu suwaków", () => {
    expect(() => parsujZmienne("")).toThrow(/brak zmiennych/);
    expect(() => parsujZmienne("ś: s 1–2 co 1 = 1")).toThrow(/nazwa zmiennej/);
    expect(() => parsujZmienne("a: a 1–2 co 0 = 1")).toThrow(/krok/);
    expect(() => parsujZmienne("a: a 2–1 co 1 = 1")).toThrow(/koniec zakresu/);
    expect(() => parsujZmienne("a: a 0–1 co 0,3 = 0")).toThrow(/nie dzieli się/);
    expect(() => parsujZmienne("a: a 0–1 co 0,1 = 0,25")).toThrow(/nie leży na suwaku/);
    expect(() => parsujZmienne("a: a 1 | 3 | 2 = 1")).toThrow(/rosnąć/);
    expect(() => parsujZmienne("a: a 1–2 co 1 = 1; a: a 1–2 co 1 = 1")).toThrow(/dwa razy/);
  });

  it("bladSuwakow: zgodność wyrażenia i suwaków", () => {
    const zm = "f: f [mm/obr] 0,05–0,5 co 0,01 = 0,2; r: r [mm] 0,4 | 0,8 = 0,8";
    expect(bladSuwakow({ oblicz: "f^2 / (8 * r) * 1000", zmienne: zm })).toBeNull();
    expect(bladSuwakow({ oblicz: "f^2 / (8 * q)", zmienne: zm })).toMatch(/zmiennej „q”/);
    expect(bladSuwakow({ oblicz: "f * 2", zmienne: zm })).toMatch(/„r” ma suwak/);
    expect(bladSuwakow({ oblicz: "f / (r - 0,8)", zmienne: zm })).toMatch(/nie jest liczbą/);
    expect(bladSuwakow({ oblicz: "f * r", zmienne: zm, cyfry: "9" })).toMatch(/cyfry/);
  });
});

describe("<WzorSuwaki> w treści i edytorze", () => {
  const blok = `<WzorSuwaki f="h = \\frac{f^2}{8 \\cdot r_\\varepsilon} \\cdot 1000" wynik="h" jednostka="µm" oblicz="f^2 / (8 * r) * 1000" zmienne="f: f [mm/obr] 0,05–0,5 co 0,01 = 0,2; r: r_\\varepsilon [mm] 0,4 | 0,8 | 1,2 = 0,8" cyfry="2" caption="Wysokość nierówności" />`;

  it("zapis edytora bajt w bajt i blok wzorSuwaki (nie raw)", () => {
    const body = `Tekst.\n\n${blok}\n`;
    const p = mdxToDoc(body);
    const doc = PMNode.fromJSON(schema, p.doc).toJSON() as JSONContent;
    expect(doc.content!.map((n) => n.type)).toEqual(["paragraph", "wzorSuwaki"]);
    expect(doc.content![1].attrs?.oblicz).toBe("f^2 / (8 * r) * 1000");
    for (const o of p.origins.values()) o.canon = undefined;
    expect(docToMdx(doc, p)).toBe(body);
  });

  it("strona: wzór KaTeX, suwaki z etykietą i opisem wartości, wynik dla wartości startowych", async () => {
    const html = renderToStaticMarkup(await renderContent(await compileContent(blok, opts), mdxComponents));
    expect((html.match(/type="range"/g) ?? []).length).toBe(2);
    expect(html).toContain('aria-valuetext="0,2 mm/obr"');
    expect(html).toContain('aria-valuetext="0,8 mm"');
    expect(html).toMatch(/<label[^>]+for=/);
    expect(html).toContain("6,25 µm");
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain("katex");
  });

  it("kompilacja odrzuca braki i błędy", async () => {
    await expect(compileContent(`<WzorSuwaki oblicz="x" zmienne="x: x 1–2 co 1 = 1" />`, opts)).rejects.toThrow(/wymaga f=/);
    await expect(compileContent(`<WzorSuwaki f="y = x" />`, opts)).rejects.toThrow(/oblicz=/);
    await expect(compileContent(`<WzorSuwaki f="y = x" oblicz="x * z" zmienne="x: x 1–2 co 1 = 1" />`, opts)).rejects.toThrow(/zmiennej „z”/);
    await expect(compileContent(`<WzorSuwaki f="y = \\frac{x" oblicz="x" zmienne="x: x 1–2 co 1 = 1" />`, opts)).rejects.toThrow(/błąd zapisu wzoru/);
    await expect(compileContent(`<WzorSuwaki f="y = x" oblicz="x" zmienne="x: \\foo 1–2 co 1 = 1" />`, opts)).rejects.toThrow(/symbol/);
  });
});
