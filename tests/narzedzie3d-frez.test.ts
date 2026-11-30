import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { frezGeometria, oprawkaER, profil, promienCzola, rdzen, skok, type Czolo, type FrezParam } from "@/components/narzedzie3d/geometria-frez";
import { compileContent, renderContent } from "@/lib/mdx/compile";
import { componentNames, diagramIds, mdxComponents } from "@/lib/mdx/components";
import { liveSources } from "@/lib/mdx/live";

/* S2 — bryła freza trzpieniowego wspólna dla symulatora i modelu w artykule (zasada 4: zmiana symulatora z testem). */
const opts = { file: "test.mdx", components: componentNames, diagramIds, sources: liveSources };
const par = (czolo: Czolo, z = 3, d = 10, beta = 30): FrezParam => ({ d, z, beta, czolo, re: 1, lc: 2 * d, szyjka: 0.5 * d, chwyt: 2.5 * d });
const wierzch = (p: FrezParam) => {
  const a = frezGeometria(p).geometria.getAttribute("position");
  return Array.from({ length: a.count }, (_, i) => ({ x: a.getX(i), y: a.getY(i), z: a.getZ(i), r: Math.hypot(a.getX(i), a.getZ(i)) }));
};

describe("przekrój freza", () => {
  it("z ostrzy: łysinka na pełnym promieniu, dno rowka na rdzeniu", () => {
    for (const z of [2, 3, 4]) {
      const n = 720, v = Array.from({ length: n }, (_, i) => profil((i / n) * Math.PI * 2, z));
      const szczyty = v.filter((x, i) => x > 0.995 && v[(i + n - 1) % n] <= 0.995).length;
      expect(szczyty, `z = ${z}`).toBe(z);
      expect(Math.min(...v)).toBeCloseTo(rdzen(z), 2);
      expect(Math.max(...v)).toBeLessThanOrEqual(1);
    }
  });
  it("promień czoła: płaskie R, kuliste od zera, z narożem od R − rε", () => {
    expect(promienCzola(par("plaskie"), 0)).toBe(5);
    expect(promienCzola(par("kuliste"), 0)).toBe(0);
    expect(promienCzola(par("kuliste"), 5)).toBe(5);
    expect(promienCzola(par("naroze"), 0)).toBeCloseTo(4, 9);
    expect(promienCzola(par("naroze"), 1)).toBeCloseTo(5, 9);
  });
  it("skok linii śrubowej π · D / tg β", () => {
    expect(skok(10, 30)).toBeCloseTo(54.41, 2);
    expect(skok(10, 45)).toBeCloseTo(31.42, 2);
  });
});

describe("bryła freza", () => {
  it("żaden punkt nie wychodzi poza średnicę; czoło zgodne z rodzajem", () => {
    for (const czolo of ["plaskie", "kuliste", "naroze"] as const) {
      const v = wierzch(par(czolo));
      expect(Math.max(...v.map((p) => p.r)), czolo).toBeLessThanOrEqual(5 + 1e-6);
      expect(Math.min(...v.map((p) => p.y)), czolo).toBeCloseTo(0, 9);
      const czoloR = Math.max(...v.filter((p) => Math.abs(p.y) < 1e-9).map((p) => p.r));
      expect(czoloR, czolo).toBeCloseTo(czolo === "plaskie" ? 5 : czolo === "naroze" ? 4 : 0, 6);
    }
  });
  it("krawędź skrawająca skręca się o y · tg β / R (linia śrubowa)", () => {
    const p = par("plaskie", 3, 10, 30);
    const { punkty } = frezGeometria(p);
    for (const pt of punkty.obwodowe) {
      const k = punkty.obwodowe.indexOf(pt);
      const oczekiwany = (k * 2 * Math.PI) / 3 + (pt.y * Math.tan(Math.PI / 6)) / 5;
      const kat = Math.atan2(pt.z, pt.x);
      expect(Math.cos(kat - oczekiwany)).toBeCloseTo(1, 6);
      expect(Math.hypot(pt.x, pt.z)).toBeCloseTo(5, 6);
    }
  });
  it("oprawka ER dobrana do średnicy chwytu", () => {
    expect([6, 10, 12, 16, 20, 25].map((d) => oprawkaER(d).er)).toEqual([16, 16, 25, 25, 32, 40]);
  });
  it("symulator buduje frezy z tej bryły i z oprawką ER", () => {
    const sim = readFileSync("src/components/simulator/Sim3D.tsx", "utf8");
    expect(sim).toContain("frezGeometria({");
    expect(sim).toContain("oprawkaER(r * 2)");
  });
});

describe("<Narzedzie3D> — modele frezów w artykułach", () => {
  it("strona: ramka z parametrami freza przed załadowaniem sceny", async () => {
    for (const id of ["frez-trzpieniowy-walcowy", "frez-kulisty"]) {
      const html = renderToStaticMarkup(await renderContent(await compileContent(`<Narzedzie3D id="${id}" caption="Podpis." />`, opts), mdxComponents));
      expect(html, id).toContain('class="n3d"');
      expect(html).toContain("Skok linii śrubowej");
      expect(html).toContain("Podpis.");
      expect(html).not.toContain("<canvas");
    }
  });
  it("artykuły o frezach mają modele", () => {
    expect(readFileSync("content/technologia/narzedzia/frez-trzpieniowy-walcowy.mdx", "utf8")).toContain('<Narzedzie3D id="frez-trzpieniowy-walcowy"');
    expect(readFileSync("content/technologia/narzedzia/frez-kulisty-i-z-narozem.mdx", "utf8")).toContain('<Narzedzie3D id="frez-kulisty"');
  });
});
