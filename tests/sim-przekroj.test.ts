import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { parseProgram, playLength } from "@/lib/parser";
import { programBySlug } from "@/content/programy";
import { simTools } from "@/lib/programLibrary";
import { cylInit, cylMeta } from "@/components/simulator/cylinder";
import { carve, millMeta, ostre } from "@/components/simulator/heightmap";
import { latheProfile } from "@/components/simulator/latheStock";
import { dosun, osieOtworow } from "@/components/simulator/PasekPrzekroju";
import { PlytkaMapy, zarysWalka } from "@/components/simulator/polfabrykat3d";
import { Ciecie, czoloPlytki, czoloPola, czoloWalca, czoloWalka, granice, powierzchnia, pustePole } from "@/components/simulator/przekroj3d";
import { defaultSetup, makeTool, type Setup } from "@/components/simulator/setup";
import { voxInit, voxMeta } from "@/components/simulator/voxel";

const plytka = (src: string, setup: Setup) => {
  const p = parseProgram(src), s = setup.stock, L = p.segments.map(playLength), m = millMeta({ x0: -s.ox, x1: s.x - s.ox, y0: -s.oy, y1: s.y - s.oy, top: 0, bottom: -s.z, origin: { x: 0, y: 0, z: 0 } }, 1, 240);
  const h = new Float32Array((m.nx + 1) * (m.ny + 1)).fill(m.top), o = ostre(m); carve(h, m, p, L, setup, "mill", 0, L.reduce((a, b) => a + b, 0), Infinity, o); return new PlytkaMapy(h, o, m);
};
const pole = (f: (o: ReturnType<typeof pustePole>) => void) => { const o = pustePole(); f(o); return powierzchnia(o); };

describe("pole przekroju", () => {
  const setup: Setup = { tools: { 1: { ...makeTool("endmill"), d: 10 } }, stock: { ...defaultSetup("mill").stock, auto: false, x: 100, y: 60, z: 20, ox: 0, oy: 0, oz: 20 } };
  it("płytka z rowkiem: przekrój ma dokładny zarys rowka", () => {
    const b = plytka("G90 G54\nS1 M03\nG00 X-10 Y30\nG00 Z-6\nG01 X110 F100\nM30", setup), a = b.geo.getAttribute("position").array;
    expect(pole((o) => czoloPlytki(o, a, b.m, "x", 41.3))).toBeCloseTo(60 * 20 - 10 * 6, 1);
    expect(pole((o) => czoloPlytki(o, a, b.m, "y", 30))).toBeCloseTo(100 * 14, 1);
    expect(pole((o) => czoloPlytki(o, a, b.m, "y", 50))).toBeCloseTo(100 * 20, 1);
    // cięcie poza detalem nic nie rysuje
    expect(pole((o) => czoloPlytki(o, a, b.m, "x", 100))).toBe(0);
    // punkty leżą w płaszczyźnie cięcia (Y programu to −z sceny)
    const o = pustePole(); czoloPlytki(o, a, b.m, "y", 30); for (let i = 2; i < o.pos.length; i += 3) expect(o.pos[i]).toBe(-30);
  });
  it("otwór na wylot przecina pole na dwie części", () => {
    const b = plytka("G90 G54\nS1 M03\nG00 X50 Y30\nG00 Z5\nG01 Z-25 F100\nG00 Z5\nM30", setup), a = b.geo.getAttribute("position").array;
    expect(pole((o) => czoloPlytki(o, a, b.m, "y", 30))).toBeCloseTo((100 - 10) * 20, 0);
  });
  it("detal 5-osiowy: pole prostopadłościanu", () => {
    const box = { x0: -30, x1: 30, y0: -20, y1: 20, top: 0, bottom: -40, origin: { x: 0, y: 0, z: 0 } }, m = voxMeta(box, 200_000), f = voxInit(m, box);
    expect(Math.abs(pole((o) => czoloPola(o, f, m, "y", 0)) / (60 * 40) - 1)).toBeLessThan(0.01);
    expect(Math.abs(pole((o) => czoloPola(o, f, m, "x", 7.3)) / (40 * 40) - 1)).toBeLessThan(0.01);
  });
  it("wałek z galerii: pole połowy przekroju zgadza się z profilem, a walec na 4. osi z prostokątem", () => {
    const w = programBySlug("walek-gcat")!, p = parseProgram(w.src, { diameterX: true }), L = p.segments.map(playLength), s: Setup = { tools: simTools(w), stock: { ...defaultSetup("lathe").stock, ...w.stock, auto: !w.stock } };
    const pr = latheProfile(p, p.segments, L, L.reduce((a, b) => a + b, 0), s)!; let suma = 0; for (let k = 0; k < pr.rout.length; k++) suma += (pr.rout[k] - pr.rin[k]) * pr.dz;
    expect(Math.abs(pole((o) => czoloWalka(o, zarysWalka(pr), null, 0)) / suma - 1)).toBeLessThan(0.01);
    const c = { ...defaultSetup("mill") }, st = { ...c, stock: { ...c.stock, shape: "cylX" as const, d: 60, len: 80 } }, m = cylMeta(st, 120), h = cylInit(m);
    expect(pole((o) => czoloWalca(o, h, m, 0.7, 0.2))).toBeCloseTo(80 * 30, 2);
  });
});

describe("cięcie bryły", () => {
  const kam = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), detal = new THREE.Group();
  it("płaszczyzna: znika strona bliżej kamery", () => {
    const c = new Ciecie(true); c.ustaw({ rodzaj: "plaszczyzna", os: "y", poz: 30 }, 3);
    c.przedKlatka(kam(50, 100, 200), detal); expect(c.odciety(kam(50, 0, -10))).toBe(true); expect(c.odciety(kam(50, 0, -50))).toBe(false);
    c.przedKlatka(kam(50, 100, -200), detal); expect(c.odciety(kam(50, 0, -10))).toBe(false); expect(c.odciety(kam(50, 0, -50))).toBe(true);
    c.ustaw(null, 3); expect(c.odciety(kam(50, 0, -50))).toBe(false);
  });
  it("wycinek 90°: górna ćwiartka od strony patrzącego, przy 180° połowa, przy 0° nic", () => {
    const c = new Ciecie(true), gora = kam(0, 5, 1), przod = kam(0, 1, 5), dol = kam(0, -5, 1), tyl = kam(0, 1, -5);
    c.ustaw({ rodzaj: "wycinek", kat: 90 }, 3); c.przedKlatka(kam(0, 100, 200), detal);
    expect([gora, przod, dol, tyl].map((p) => c.odciety(p))).toEqual([true, true, false, false]);
    c.przedKlatka(kam(0, 100, -200), detal); expect([przod, tyl].map((p) => c.odciety(p))).toEqual([false, true]);
    c.ustaw({ rodzaj: "wycinek", kat: 180 }, 3); c.przedKlatka(kam(0, 100, 200), detal); expect(c.odciety(kam(0, -1, 5))).toBe(true); expect(c.odciety(kam(0, -5, 1))).toBe(false);
    c.ustaw({ rodzaj: "wycinek", kat: 0 }, 3); expect(c.aktywne).toBe(false);
    expect(granice(90, 1)[0]).toBeCloseTo(0, 9); expect(granice(90, 1)[1]).toBeCloseTo(Math.PI / 2, 9);
  });
});

describe("suwak przekroju", () => {
  it("dosuwa się do osi otworu przy przeciąganiu, a krok przyciskiem idzie dalej", () => {
    expect(dosun(29.5, 10, [30, 60], 100)).toBe(30); expect(dosun(28, 10, [30, 60], 100)).toBe(28);
    expect(dosun(30.5, 30, [30], 100)).toBe(30.5); expect(dosun(12, 40, [], 100)).toBe(12);
  });
  it("osie otworów z wiercenia i pełnych okręgów", () => {
    const o = osieOtworow(parseProgram("G90 G54\nS1 M03\nG00 X15 Y25\nG00 Z5\nG01 Z-5 F100\nG00 Z5\nG00 X50 Y40\nG01 Z-2\nG02 X50 Y40 I10 J0\nM30"));
    expect(o.x).toEqual([15, 50, 60]); expect(o.y).toEqual([25, 40]);
  });
});
