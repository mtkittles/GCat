import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import { OPISY } from "@/components/narzedzie3d/opisy";
import { MODELE_CFG } from "@/components/narzedzie3d/modele";

/** lista oznaczeń „* **(n) Nazwa:** opis” z artykułu, z odnośnikami zamienionymi na sam tekst (jak w dymku) */
function lista(slug: string) {
  const src = readFileSync(`content/technologia/${slug.includes("/") ? slug : `narzedzia/${slug}`}.mdx`, "utf8");
  const czysc = (t: string) => t
    .replace(/\\\[\\\[([^\]|]*)\|([^\]]*)\]\]/g, "$2").replace(/\\\[\\\[([^\]]*)\]\]/g, "$1")
    .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2").replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").replace(/\\/g, "").trim();
  return [...src.matchAll(/^\* \*\*\((\d+)\) ([^*]+?):\*\* (.+)$/gm)].map((m) => ({ n: Number(m[1]), nazwa: m[2], opis: czysc(m[3]) }));
}

describe("model 3D: dymki części (paczka A)", () => {
  it.each(Object.keys(OPISY))("%s: nazwy i opisy jak na liście oznaczeń artykułu", (slug) => {
    const l = lista(slug);
    expect(l.map((x) => x.n)).toEqual(l.map((_, i) => i + 1));
    expect(OPISY[slug]).toEqual(l.map(({ nazwa, opis }) => ({ nazwa, opis })));
  });

  it("każdy model z listą: numer na modelu ma strefę podświetlenia, a strefa obejmuje trójkąty bryły", () => {
    for (const [id, cfg] of Object.entries(MODELE_CFG)) {
      if (!cfg.lista) continue;
      const b = cfg.buduj(cfg.start);
      const v = new THREE.Vector3();
      for (const nr of Object.keys(b.punkty).map(Number)) {
        const f = b.strefy?.[nr];
        expect(f, `${id} nr ${nr}`).toBeTypeOf("function");
        let ile = 0;
        b.czesci.forEach(([g], i) => {
          const pos = g.getAttribute("position"), idx = g.index?.array;
          const n = idx ? idx.length : pos.count;
          for (let t = 0; t + 2 < n; t += 3) {
            const tri = [0, 1, 2].map((k) => (idx ? idx[t + k] : t + k));
            if (tri.every((k) => f!(v.fromBufferAttribute(pos, k), i))) ile++;
          }
        });
        expect(ile, `${id} nr ${nr}`).toBeGreaterThan(0);
      }
    }
  });

  it("wymiary PMI: skończone współrzędne i podpis", () => {
    for (const [id, cfg] of Object.entries(MODELE_CFG)) {
      const b = cfg.buduj(cfg.start);
      expect(b.wymiary?.length, id).toBeGreaterThan(0);
      for (const w of b.wymiary!) {
        expect(w.tekst.length).toBeGreaterThan(0);
        const pkt = w.typ === "lin" ? [w.p1, w.q1, w.p2, w.q2] : [w.s, w.p1, w.p2];
        for (const p of pkt) expect(Number.isFinite(p.x + p.y + p.z), id).toBe(true);
      }
    }
  });
});
