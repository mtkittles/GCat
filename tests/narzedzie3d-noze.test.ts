import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { latheOutline } from "@/components/simulator/latheInsert";
import { doModelu, katWzniosu, kodWytaczaka, nozGwint, obrysGwintowej, przecinak, wysokoscZarysu, wytaczak } from "@/components/narzedzie3d/noze";
import type { Bryla } from "@/components/narzedzie3d/bryly";

/** objętość ze znakiem (twierdzenie o dywergencji) — dodatnia, gdy ściany są zwrócone na zewnątrz */
function objetosc(g: THREE.BufferGeometry) {
  const p = g.getAttribute("position"), idx = g.index ? Array.from(g.index.array) : Array.from({ length: p.count }, (_, i) => i);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let v = 0;
  for (let t = 0; t < idx.length; t += 3) { a.fromBufferAttribute(p, idx[t]); b.fromBufferAttribute(p, idx[t + 1]); c.fromBufferAttribute(p, idx[t + 2]); v += a.dot(b.clone().cross(c)) / 6; }
  return v;
}
const box = (g: THREE.BufferGeometry) => { g.computeBoundingBox(); return g.boundingBox!; };
const skonczona = (b: Bryla) => b.czesci.every(([g]) => Array.from(g.getAttribute("position").array).every(Number.isFinite));

describe("wytaczak (C1)", () => {
  const sim = { kind: "boring" as const, d: 0.4, flutes: 0, angle: 93, corner: 0, len: 0, tiltA: 0, tiltB: 0, shape: "D" as const, tip: 2 };
  it("płytka symulatora ma obrys z latheOutline (2D, obwiednia i 3D zgodne)", () => {
    const b = wytaczak({ ksztalt: "D", re: 0.4, kr: 93, D: 12, L: 36 });
    const g = box(b.czesci[2][0]), o = latheOutline(sim).insert;
    expect(g.min.x).toBeCloseTo(Math.min(...o.map((q) => q[0])), 3);
    expect(g.max.y).toBeCloseTo(Math.max(...o.map((q) => q[1])), 3);
    expect(g.max.z).toBeCloseTo(0, 6);
  });
  it("bryły zamknięte i zwrócone na zewnątrz, gniazdo pod płytką", () => {
    for (const k of ["C", "D"] as const) for (const D of [10, 16, 25]) {
      const b = wytaczak({ ksztalt: k, re: 0.8, D, L: 4 * D, l: k === "C" ? 9.67 : 11.6 });
      expect(skonczona(b)).toBe(true);
      for (const [g] of b.czesci) expect(objetosc(g)).toBeGreaterThan(0);
      expect(box(b.czesci[0][0]).max.z).toBeLessThan(-1.9); // przód trzonka pod płytką
      expect(box(b.czesci[4][0]).min.x).toBeCloseTo(4 * D, 6); // tuleja na wysięgu L
    }
  });
  it("oznaczenie płytki", () => {
    expect(kodWytaczaka("C", 16, 0.4)).toBe("CCMT 09T304");
    expect(kodWytaczaka("D", 16, 0.4)).toBe("DCMT 070204");   // A16R-SDUCR 07, narzędzie z programu tulei
    expect(kodWytaczaka("D", 25, 0.4)).toBe("DCMT 11T304");
    expect(kodWytaczaka("D", 10, 0.8)).toBe("DCMT 0702" + "08");
  });
});

describe("przecinak (C1)", () => {
  it("krawędź czołowa od x = 0 do w w y = 0 jak obrys symulatora", () => {
    for (const w of [2, 3, 4]) {
      const b = przecinak({ w });
      const g = box(b.czesci[0][0]);
      expect(g.min.x).toBeCloseTo(0, 6); expect(g.max.x).toBeCloseTo(w, 6); expect(g.min.y).toBeCloseTo(0, 6); expect(g.max.z).toBeCloseTo(0, 6);
      for (const [geo] of b.czesci) expect(objetosc(geo)).toBeGreaterThan(0);
      expect(box(b.czesci[1][0]).max.x - box(b.czesci[1][0]).min.x).toBeLessThan(w); // ostrze nożowe węższe od płytki
    }
  });
  it("płytka z pełnym promieniem: najniższy punkt w środku szerokości", () => {
    const g = przecinak({ w: 4, krawedz: "promien" }).czesci[0][0], p = g.getAttribute("position");
    let best = { x: 0, y: Infinity };
    for (let i = 0; i < p.count; i++) if (p.getZ(i) === 0 && p.getY(i) < best.y) best = { x: p.getX(i), y: p.getY(i) };
    expect(best.x).toBeCloseTo(2, 3);
  });
});

describe("nóż do gwintów (C1)", () => {
  it("wysokość zarysu i kąt wzniosu ze wzorów", () => {
    expect(wysokoscZarysu(60, 1.5)).toBeCloseTo(0.92, 2);
    expect(katWzniosu(2.5, 18.376)).toBeCloseTo(2.48, 2); // przykład ISCAR z artykułu
  });
  it("ząb płytki z pełnym zarysem: wierzchołek w (0, 0), szerokość u podstawy = skok", () => {
    for (const P of [1, 1.5, 2]) {
      const o = obrysGwintowej({ wewn: false, kat: 60, pelny: true, P });
      expect(Math.min(...o.obrys.map((q) => q[1]))).toBeCloseTo(0, 9);
      expect(o.szer).toBeCloseTo(P, 6);
    }
  });
  it("zewnętrzny i wewnętrzny: ząb skierowany do przedmiotu, bryły zamknięte", () => {
    for (const wewn of [false, true]) {
      const b = nozGwint({ wewn, kat: 60, pelny: true, P: 1.5, phi: 1.44 });
      const g = box(b.czesci[0][0]);
      if (wewn) expect(g.max.y).toBeCloseTo(0, 1); else expect(g.min.y).toBeCloseTo(0, 1);
      for (const [geo] of b.czesci) expect(objetosc(geo)).toBeGreaterThan(0);
      expect(skonczona(b)).toBe(true);
    }
  });
});

describe("układ modelu w artykule", () => {
  it("obrót bez odbicia, strefy liczone w układzie noża", () => {
    const b = wytaczak({ ksztalt: "C", re: 0.4, D: 16, L: 40, l: 9.67 });
    const v0 = b.czesci.map(([g]) => objetosc(g));
    const m = doModelu(b);
    m.czesci.forEach(([g], i) => expect(objetosc(g)).toBeCloseTo(v0[i], 3));
    const p = new THREE.Vector3(0.1, 20, -5); // (x, y, z) modelu = (z, x, y) noża
    expect(m.strefy![2](p, 2)).toBe(true);
    expect(m.punkty[3][0].y).toBeCloseTo(b.punkty[3][0].x, 6);
  });
});

describe("latheOutline: długość krawędzi płytki (C1)", () => {
  it("bez opcji obrys jak dotąd, z L — dłuższa krawędź przy tym samym narożu", () => {
    const t = { kind: "boring" as const, d: 0.4, flutes: 0, angle: 95, corner: 0, len: 0, tiltA: 0, tiltB: 0, shape: "C" as const, tip: 2 };
    const a = latheOutline(t), b = latheOutline(t, {}), c = latheOutline(t, { L: 9.67 });
    expect(b).toEqual(a);
    expect(c.insert.slice(0, 9)).toEqual(a.insert.slice(0, 9));
    const len = (o: typeof a) => { const N = [o.insert[9][0] + o.insert[11][0] - o.insert[10][0], o.insert[9][1] + o.insert[11][1] - o.insert[10][1]]; return Math.hypot(o.insert[9][0] - N[0], o.insert[9][1] - N[1]); };
    expect(len(a)).toBeCloseTo(6.45, 2);
    expect(len(c)).toBeCloseTo(9.67, 6);
  });
});
