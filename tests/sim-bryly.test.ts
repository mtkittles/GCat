import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { parseProgram, playLength, pointAt } from "@/lib/parser";
import { carve, millMeta, ostre, wezel, type MillMeta, type Ostre } from "@/components/simulator/heightmap";
import { PlytkaMapy, WalekProfilu, zarysWalka } from "@/components/simulator/polfabrykat3d";
import { latheChuck, latheProfile } from "@/components/simulator/latheStock";
import { kadr } from "@/components/simulator/scena3d";
import { uchwyt3d } from "@/components/simulator/uchwyt3d";
import { defaultSetup, makeTool, type Setup, type ToolKind } from "@/components/simulator/setup";

/* Wygląd symulatora (2026-12-29): dokładne krawędzie obróbki, gładki wałek, szczęki na pręcie, kadr z marginesami. */
const BOX = { x0: 0, x1: 80, y0: 0, y1: 60, top: 0, bottom: -20 } as Parameters<typeof millMeta>[0];
const narz = (kind: ToolKind, d: number, reszta = {}): Setup => ({ ...defaultSetup("mill"), tools: { 1: { ...makeTool(kind), d, ...reszta } } });
function obrob(ruchy: string, setup: Setup, siatka = 120, klatek = 1) {
  const pr = parseProgram(`T1 M06\nG90 G54 G17\nS1000 M03\nG43 H1 Z50\n${ruchy}\nG00 Z50\nM30`), L = pr.segments.map(playLength), T = L.reduce((a, b) => a + b, 0);
  const m = millMeta(BOX, 1, siatka), h = new Float32Array((m.nx + 1) * (m.ny + 1)).fill(m.top), os = ostre(m);
  for (let i = 0; i < klatek; i++) carve(h, m, pr, L, setup, "mill", (T * i) / klatek, (T * (i + 1)) / klatek, Infinity, os);
  return { h, os, m, pr, L, T };
}
/** Węzły leżące na ścianach: położenie w planie, wysokość i normalna ściany. */
function sciany(h: Float32Array, os: Ostre, m: MillMeta) {
  const out: { x: number; y: number; z: number; nx: number; ny: number; i: number; j: number }[] = [], p = [0, 0, 0, 0, 0];
  for (let j = 0; j <= m.ny; j++) for (let i = 0; i <= m.nx; i++) if (wezel(h, os, m, i, j, p)) out.push({ x: p[0], y: p[1], z: p[2], nx: p[3], ny: p[4], i, j });
  return out;
}

describe("dokładne krawędzie frezowania", () => {
  it("ściany rowka i jego końców leżą na promieniu freza, nie na oczkach siatki", () => {
    const { h, os, m } = obrob("G00 X20 Y20\nG01 Z-6 F100\nG01 X60 Y40 F300", narz("endmill", 10)), s = sciany(h, os, m);
    const odl = (x: number, y: number) => { const t = Math.min(1, Math.max(0, ((x - 20) * 40 + (y - 20) * 20) / 2000)); return Math.hypot(x - 20 - 40 * t, y - 20 - 20 * t); };
    expect(s.length).toBeGreaterThan(300);
    for (const q of s) expect(Math.abs(odl(q.x, q.y) - 5)).toBeLessThan(0.002);
    // ściana łączy dno z wierzchem: węzły obu poziomów, żadnego pośrodku
    expect(new Set(s.map((q) => q.z))).toEqual(new Set([0, -6]));
    // normalna od materiału, czyli w stronę osi rowka
    for (const q of s) expect(odl(q.x + q.nx, q.y + q.ny)).toBeLessThan(5);
  });
  it("kieszeń kołowa z łuków ma okrągłą ścianę; klatki animacji dają ten sam wynik co jeden przebieg", () => {
    const prog = "G00 X40 Y30\nG01 Z-4 F100\nG01 X50 F300\nG03 X50 Y30 I-10 J0", a = obrob(prog, narz("endmill", 10)), b = obrob(prog, narz("endmill", 10), 120, 137);
    for (const q of sciany(a.h, a.os, a.m)) expect(Math.abs(Math.hypot(q.x - 40, q.y - 30) - (q.z > -1 || Math.hypot(q.x - 40, q.y - 30) > 10 ? 15 : 5))).toBeLessThan(0.01);
    expect(b.h).toEqual(a.h);
    const sa = sciany(a.h, a.os, a.m), sb = sciany(b.h, b.os, b.m); expect(sb.length).toBe(sa.length);
    sa.forEach((q, i) => { expect(Math.hypot(q.x - sb[i].x, q.y - sb[i].y)).toBeLessThan(0.01); });
  });
  it("krawędź trafiająca dokładnie w oczka siatki: ściana pionowa na całej długości, bez grzebienia", () => {
    // siatka co 0,5 mm (160 × 120), frez ⌀10: brzegi rowka wypadają na węzłach, a położenie Y ma błąd zaokrąglenia
    for (const y of [20, 20.1 + 9.9, 0.1 + 0.2 + 24.7]) {
      const { h, os, m } = obrob(`G00 X10 Y${y}\nG01 Z-4 F100\nG01 X70 F300`, narz("endmill", 10), 139), p = [0, 0, 0, 0, 0], W = m.nx + 1;
      for (let i = Math.ceil(12 / m.cx); i <= Math.floor(68 / m.cx); i++) for (let j = 0; j < m.ny; j++) {
        if (Math.abs(h[j * W + i] - h[(j + 1) * W + i]) < 1) continue;
        wezel(h, os, m, i, j, p); const a = p[1]; wezel(h, os, m, i, j + 1, p); expect(Math.abs(p[1] - a), `x${i} y${j}`).toBeLessThan(1e-4); expect(Math.abs(Math.abs(a - y) - 5)).toBeLessThan(1e-4);
      }
    }
  });
  it("dwa przejścia stykające się brzegami nie zostawiają płetwy między sobą", () => {
    const { h, m } = obrob("G00 X10 Y20\nG01 Z-4 F100\nG01 X70 F300\nG01 Y30\nG01 X10", narz("endmill", 10)), W = m.nx + 1;
    for (let j = Math.ceil(15.5 / m.cy); j <= Math.floor(34.5 / m.cy); j++) for (let i = Math.ceil(12 / m.cx); i <= Math.floor(68 / m.cx); i++) expect(h[j * W + i]).toBe(-4);
  });
  it("ruch na stałej wysokości liczony naraz daje to samo co gęste kroki", () => {
    const { h, m, pr } = obrob("G00 X15 Y15\nG01 Z-5 F100\nG01 X60 Y22 F300\nG02 X40 Y45 R25", narz("ballnose", 8)), sg = pr.segments.filter((s) => s.kind !== "rapid");
    for (let j = 0; j <= m.ny; j += 7) for (let i = 0; i <= m.nx; i += 7) {
      const x = m.minX + i * m.cx, y = m.minY + j * m.cy; let z = 0;
      for (const s of sg) for (let k = 0; k <= 800; k++) { const p = pointAt(s, k / 800), d = Math.hypot(x - p.x, y - p.y); if (d <= 4) z = Math.min(z, p.z + 4 - Math.sqrt(16 - d * d)); }
      expect(Math.abs(h[j * (m.nx + 1) + i] - z)).toBeLessThan(0.02);
    }
  });
  it("faza: krawędź na wierzchu dosunięta do stożka narzędzia", () => {
    const { h, os, m } = obrob("G00 X10 Y30\nG01 Z-2 F100\nG01 X70 F300", narz("chamfer", 12, { angle: 90 })), s = sciany(h, os, m).filter((q) => q.x > 15 && q.x < 65);
    expect(s.length).toBeGreaterThan(100);
    for (const q of s) { expect(q.z).toBeCloseTo(0, 5); expect(Math.abs(Math.abs(q.y - 30) - 2)).toBeLessThan(0.01); }
  });
  it("frez kulisty: gładki rowek bez fałszywych krawędzi na ścianie", () => {
    const { h, os, m } = obrob("G00 X10 Y30\nG01 Z-5 F100\nG01 X70 F300", narz("ballnose", 10)), s = sciany(h, os, m).filter((q) => q.x > 16 && q.x < 64);
    for (const q of s) expect(Math.abs(Math.abs(q.y - 30) - 5)).toBeLessThan(0.05);
  });
  it("na boku półfabrykatu węzły zostają na boku; siatka bez NaN i w granicach bryły", () => {
    const { h, os, m } = obrob("G00 X-10 Y20\nG01 Z-6 F100\nG01 X90 Y35 F300", narz("endmill", 12)), p = [0, 0, 0, 0, 0];
    for (let j = 0; j <= m.ny; j++) for (const i of [0, m.nx]) { wezel(h, os, m, i, j, p); expect(p[0]).toBe(i ? m.minX + i * m.cx : 0); }
    const b = new PlytkaMapy(h, os, m), pos = b.geo.getAttribute("position");
    for (let k = 0; k < pos.count; k++) { expect(Number.isFinite(pos.getX(k) + pos.getY(k) + pos.getZ(k))).toBe(true); expect(pos.getX(k)).toBeGreaterThan(-1e-3); expect(pos.getX(k)).toBeLessThan(80.001); expect(pos.getY(k)).toBeLessThan(1e-6); }
    expect(b.aktualizuj()).toBe(false); // bez zmian w mapie nic się nie przepisuje
  });
});

describe("wałek w 3D", () => {
  const toczenie = (src: string) => { const pr = parseProgram(src, { diameterX: true }), L = pr.segments.map(playLength), setup = { ...defaultSetup("lathe"), stock: { ...defaultSetup("lathe").stock, auto: false, d: 40, len: 60 } } as Setup; return latheProfile(pr, pr.segments, L, L.reduce((a, b) => a + b, 0), setup)!; };
  const pr = toczenie("T0101 (NOZ CNMG R0.8)\nG97 S1000 M03\nG00 X30 Z2\nG01 Z-30 F0.2\nX42\nG00 X50 Z5\nM30"), petle = zarysWalka(pr);
  it("walec bez prążków: między czołem a odsadzeniem nie zostaje żaden punkt pośredni, promień dokładny", () => {
    expect(petle).toHaveLength(1);
    const walec = petle[0].filter(([z, r]) => z > -28.5 && z < -0.5 && r > 1);
    expect(walec).toEqual([]);
    for (let k = 0; k < pr.rout.length; k++) { const z = pr.z0 + k * pr.dz; if (z > -28 && z < -1) expect(Math.abs(pr.rout[k] - 15)).toBeLessThan(0.005); }
  });
  it("normalne skierowane od materiału, czoło płaskie, obrobione oznaczone", () => {
    const w = new WalekProfilu(24); w.aktualizuj(petle); const n = w.geo.getAttribute("normal"), p = w.geo.getAttribute("position"), st = w.geo.getAttribute("aS");
    let czolo = 0;
    for (let v = 0; v < (w.geo.drawRange.count / 6 / 24) * 50; v++) {
      const r = Math.hypot(p.getY(v), p.getZ(v)); if (r < 1) continue;
      if (Math.abs(r - 15) < 1e-3 && p.getX(v) > -28 && Math.abs(n.getX(v)) < 0.01) { expect((n.getY(v) * p.getY(v) + n.getZ(v) * p.getZ(v)) / r).toBeCloseTo(1, 3); expect(st.getX(v)).toBe(1); }
      if (n.getX(v) > 0.999) czolo++;
    }
    expect(czolo).toBeGreaterThan(20);
  });
  it("przy pręcie w uchwycie nie ma ukrytego czoła na styku, a reszta bryły zostaje", () => {
    const tyl = (wUchwycie: boolean) => { const w = new WalekProfilu(24); w.aktualizuj(petle, wUchwycie); const n = w.geo.getAttribute("normal"), p = w.geo.getAttribute("position"), ile = (w.geo.drawRange.count / 6 / 24) * 50; let s = 0; for (let v = 0; v < ile; v++) if (n.getX(v) < -0.999 && Math.abs(p.getX(v) - pr.z0) < 1e-3) s++; return { s, ile }; };
    const a = tyl(false), b = tyl(true); expect(a.s).toBe(50); expect(b.s).toBe(0); expect(b.ile).toBe(a.ile - 50);
  });
  it("szczęki dochodzą do pręta i kończą się tam, gdzie liczy je kontrola kolizji", () => {
    const ch = latheChuck(pr), g = uchwyt3d({ x: ch.zFace, chwyt: ch.jawLen, R: ch.R0, jawR: ch.jawR, bodyR: ch.bodyR, bodyLen: 26 }), sz = g.children.filter((o) => (o as THREE.Group).isGroup && o.children.length > 1); expect(sz).toHaveLength(3);
    const geo = (sz[0].children[0] as THREE.Mesh).geometry; geo.computeBoundingBox(); const b = geo.boundingBox!;
    expect(b.min.y).toBeCloseTo(ch.R0, 1); expect(b.max.x).toBeCloseTo(ch.zFace, 1); expect(b.max.y).toBeLessThanOrEqual(ch.bodyR);
    // stopień szczęki przy czole nie wychodzi ponad zasięg z kontroli kolizji
    const y = geo.getAttribute("position"); for (let i = 0; i < y.count; i++) if (y.getX(i) > ch.zFace - ch.jawLen + 9) expect(y.getY(i)).toBeLessThanOrEqual(ch.jawR + 0.05);
  });
});

describe("kadr 3D", () => {
  it("wszystkie punkty w polu, z marginesem na przyciski, na telefonie i na szerokim oknie", () => {
    const pkt = [0, 120].flatMap((x) => [-25, 60].flatMap((y) => [-80, 0].map((z) => new THREE.Vector3(x, y, z))));
    for (const prop of [0.7, 1, 1.8]) for (const kier of [[0.37, 0.66, 0.65], [0, 1, 0.001], [1, 0.15, 0]] as const) {
      const marg: [number, number, number, number] = [0.12, 0.16, 0.05, 0.04], k = kadr(pkt, new THREE.Vector3(...kier), 30, prop, marg), c = new THREE.PerspectiveCamera(30, prop, 1, 9000);
      c.position.copy(k.poz); c.lookAt(k.cel); c.updateMatrixWorld(); c.updateProjectionMatrix();
      const q = pkt.map((p) => p.clone().project(c)), X = q.map((p) => (p.x + 1) / 2), Y = q.map((p) => (1 - p.y) / 2);
      expect(Math.min(...X)).toBeGreaterThan(0.04 - 1e-3); expect(Math.max(...X)).toBeLessThan(0.84 + 1e-3); expect(Math.min(...Y)).toBeGreaterThan(0.12 - 1e-3); expect(Math.max(...Y)).toBeLessThan(0.95 + 1e-3);
      // i nie dalej, niż trzeba: w jednym kierunku styka się z marginesem z obu stron
      expect(Math.min(Math.min(...X) - 0.04 + 0.84 - Math.max(...X), Math.min(...Y) - 0.12 + 0.95 - Math.max(...Y))).toBeLessThan(0.01);
    }
  });
});
