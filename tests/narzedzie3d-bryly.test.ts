import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { fazowy, glowica, GLOWICA_PLYTKI, gwint, nawiertak, obrotowa, rozwiertak, tarczowy, wiertlo, type Bryla } from "@/components/narzedzie3d/bryly";
import { MODELE_CFG } from "@/components/narzedzie3d/modele";
import { czoloFreza } from "@/components/narzedzie3d/czolo";
import { OPISY } from "@/components/narzedzie3d/opisy";
import { MODELE } from "@/components/narzedzie3d/Narzedzie3D";

function pudlo(b: Bryla) {
  const box = new THREE.Box3();
  let wierzch = 0;
  for (const [g] of b.czesci) {
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) expect(Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i))).toBe(true);
    wierzch += p.count;
    g.computeBoundingBox(); box.union(g.boundingBox!);
  }
  return { box, wierzch };
}

describe("bryły narzędzi frezarki (S3a)", () => {
  it("obrotowa: walec zamknięty, normalne liczone", () => {
    const g = obrotowa({ ys: [0, 10], N: 16, r: () => 5, dol: "plaskie" });
    expect(g.getAttribute("normal").count).toBe(g.getAttribute("position").count);
    g.computeBoundingBox();
    expect(g.boundingBox!.max.x).toBeCloseTo(5, 3);
  });

  it("wiertło: wierzchołek w y = 0, średnica D, stożek wg kąta wierzchołkowego", () => {
    for (const kat of [118, 140]) {
      const b = wiertlo({ d: 10, kat });
      const { box } = pudlo(b);
      expect(box.min.y).toBeCloseTo(0, 5);
      expect(box.max.x).toBeLessThanOrEqual(5.001);
      expect(box.max.x).toBeGreaterThan(4.9);
      // na wysokości stożka promień nie przekracza y · tg(φ/2)
      const g = b.czesci[0][0], p = g.getAttribute("position"), hs = 5 / Math.tan((kat * Math.PI) / 360);
      for (let i = 0; i < p.count; i++) if (p.getY(i) < hs) expect(Math.hypot(p.getX(i), p.getZ(i))).toBeLessThanOrEqual(p.getY(i) * Math.tan((kat * Math.PI) / 360) + 1e-3);
      expect(Object.keys(b.punkty).map(Number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    }
  });

  it("rozwiertak: nakrój 45° i średnica D", () => {
    const b = rozwiertak({ d: 10, z: 6 });
    const p = b.czesci[0][0].getAttribute("position");
    let rMin0 = Infinity;
    for (let i = 0; i < p.count; i++) if (p.getY(i) === 0) rMin0 = Math.min(rMin0, Math.hypot(p.getX(i), p.getZ(i)));
    const { box } = pudlo(b);
    expect(box.max.x).toBeLessThanOrEqual(5.001);
    // na czole promień mniejszy o długość nakroju (45°: Δr = Δy)
    expect(rMin0).toBeLessThan(5 - 0.5);
  });

  it("gwintownik i frez do gwintów: zarys między średnicą rdzenia a D, limit pierścieni", () => {
    for (const rodzaj of ["gwintownik", "frez"] as const) {
      const b = gwint({ rodzaj, d: 10, skok: 1.5 });
      const { box } = pudlo(b);
      expect(box.max.x).toBeLessThanOrEqual(5.001);
      expect(box.max.x).toBeGreaterThan(4.8);
    }
    // drobny skok i długa część robocza nie mogą dać milionów wierzchołków
    const { wierzch } = pudlo(gwint({ rodzaj: "gwintownik", d: 6, skok: 0.2, lc: 300 }));
    expect(wierzch).toBeLessThan(200_000);
  });

  it("frez fazowy i V: stożek o kącie α, ostry czubek dla V", () => {
    const v = pudlo(fazowy({ d: 10, kat: 90, z: 2, ostry: true }));
    expect(v.box.min.y).toBeCloseTo(0, 5);
    const g = fazowy({ d: 10, kat: 90, z: 2, ostry: true }).czesci[0][0], p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 5) expect(Math.hypot(p.getX(i), p.getZ(i))).toBeLessThanOrEqual(p.getY(i) + 1e-3);
  });

  it("nawiertak, frez teowy, frez tarczowy i głowica: bryły poprawne, części z materiałem", () => {
    for (const b of [nawiertak({ rodzaj: "nc", d: 10, kat: 90 }), nawiertak({ rodzaj: "nakielek", d: 10 }), tarczowy({ rodzaj: "teowy", d: 20, b: 6 }), tarczowy({ rodzaj: "tarczowy", d: 80, b: 10 })]) {
      const { box } = pudlo(b);
      expect(box.max.x).toBeGreaterThan(0);
    }
    const gl = glowica({ d: 63, z: 5, kr: 45 });
    expect(gl.czesci.filter(([, m]) => m === "plytka")).toHaveLength(5);
    const { box } = pudlo(gl);
    expect(box.max.x).toBeLessThanOrEqual(31.5 + 0.01);
    expect(box.min.y).toBeCloseTo(0, 3);
  });

  it("głowica: płytki w gniazdach — naroże na średnicy i najniżej, korpus nie wchodzi w płytkę, kąty z katalogu", () => {
    expect(GLOWICA_PLYTKI[45]).toMatchObject({ ar: 20, rr: -10, an: 20 });
    expect(GLOWICA_PLYTKI[90]).toMatchObject({ ar: 22, an: 11 });
    for (const [d, kr] of [[50, 45], [80, 45], [63, 90], [20, 45]] as const) {
      const gl = glowica({ d, z: 5, kr });
      const R = d / 2, pl = gl.czesci.filter(([, m]) => m === "plytka").map(([g]) => g);
      expect(pl).toHaveLength(5);
      let rMax = 0, yMin = Infinity;
      for (const g of pl) { const p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { rMax = Math.max(rMax, Math.hypot(p.getX(i), p.getZ(i))); yMin = Math.min(yMin, p.getY(i)); } }
      expect(rMax, `${d}/${kr}`).toBeGreaterThan(R - 0.05);
      expect(rMax).toBeLessThanOrEqual(R + 0.01);
      expect(yMin).toBeCloseTo(0, 3);
      // korpus: żaden punkt powierzchni nie wystaje poza średnicę i nie schodzi poniżej naroży płytek
      const k = gl.czesci[0][0].getAttribute("position");
      let rK = 0, yK = Infinity;
      for (let i = 0; i < k.count; i++) { rK = Math.max(rK, Math.hypot(k.getX(i), k.getZ(i))); yK = Math.min(yK, k.getY(i)); }
      expect(rK).toBeLessThan(R);
      expect(yK).toBeGreaterThan(0);
    }
  });

  it("czoło freza: ostrza czołowe z przyłożeniem i wrębem, oś w jednym punkcie", () => {
    const c = czoloFreza(5, 3);
    const wOsi = [0, 1, 2, 3, 4, 5].map((th) => c.h(th, 0));
    for (const v of wOsi) expect(v).toBeCloseTo(wOsi[0], 9);
    // na krawędzi (u = 0) czoło jest najniżej, za nią rośnie przyłożenie, przed nią przy osi jest wrąb
    const s = (Math.PI * 2) / 3;
    expect(c.h(0.001, 1)).toBeLessThan(c.h(0.3 * s, 1));
    expect(c.h(0.9 * s, 0.2)).toBeGreaterThan(c.h(0.1 * s, 0.2) + 0.5);
  });

  it("każdy model frezarki z MODELE ma konfigurację; numery mieszczą się w liście części", () => {
    for (const id of MODELE.filter((m) => m !== "noz-tokarski-zewnetrzny")) {
      const cfg = MODELE_CFG[id];
      expect(cfg, id).toBeTruthy();
      const b = cfg.buduj(cfg.start);
      pudlo(b);
      if (cfg.lista) for (const nr of Object.keys(b.punkty).map(Number)) expect(nr).toBeLessThanOrEqual(OPISY[cfg.lista].length);
      for (const par of cfg.parametry) expect(par.opcje.some((o) => o.v === cfg.start[par.k]), `${id}.${par.k}`).toBe(true);
    }
  });
});
