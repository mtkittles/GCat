import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { glowica, GLOWICA_PLYTKI, katPromieniowy } from "@/components/narzedzie3d/glowica";
import { GLOWICE, maksPlytek, najwiekszaSrednica, nazwaGlowicy, trzpienGlowicy, wymiaryGlowicy, type Kr } from "@/lib/glowice";
import { parseProgram } from "@/lib/parser";
import { narzedzie3d } from "@/components/simulator/narzedzia3d";
import { toolProfile } from "@/components/simulator/cylinder";
import { carve, millMeta } from "@/components/simulator/heightmap";
import { defaultSetup, inferTool, krGlowicy, makeTool, withProgramTools, zasiegOstrza } from "@/components/simulator/setup";

/* Głowica frezowa po przebudowie (2026-12-30): każda średnica z własnymi wymiarami katalogowymi, płytki oparte w gniazdach. */

const punkty = (g: THREE.BufferGeometry) => { const p = g.getAttribute("position"); return Array.from({ length: p.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i)); };
const r = (v: THREE.Vector3) => Math.hypot(v.x, v.z);
const czesc = (b: ReturnType<typeof glowica>, m: string) => b.czesci.filter(([, x]) => x === m).map(([g]) => g);
/** Czy punkt leży w stali: promień w górę przecina zamkniętą powierzchnię korpusu nieparzystą liczbę razy. */
function wKorpusie(b: ReturnType<typeof glowica>) {
  const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), s = [b.czesci[0][0], b.czesci[1][0]].map((g) => new THREE.Mesh(g, mat)), ray = new THREE.Raycaster();
  return (p: THREE.Vector3) => [new THREE.Vector3(0.013, 1, 0.027), new THREE.Vector3(0.31, 0.9, -0.17), new THREE.Vector3(-0.21, -1, 0.19)].filter((k) => { ray.set(p, k.normalize()); return new Set(ray.intersectObjects(s, false).map((h) => h.distance.toFixed(4))).size % 2 === 1; }).length >= 2;
}
const ROZMIARY: [number, number, Kr][] = [...GLOWICE[45].flatMap((w) => w.z.map((z): [number, number, Kr] => [w.dc, z, 45])), ...GLOWICE[90].flatMap((w) => w.z.map((z): [number, number, Kr] => [w.dc, z, 90]))];

describe("wymiary głowic z katalogu", () => {
  it("⌀50: ASX445-050A z pięcioma płytkami, bez skalowania z innej średnicy", () => {
    expect(wymiaryGlowicy(50, 45)).toMatchObject({ dcx: 63, lf: 40, dcon: 22, cbdp: 20, dcsfms: 45, kww: 10.4, l8: 6.3 });
    expect(wymiaryGlowicy(80, 45)).toMatchObject({ dcx: 93.2, lf: 50, dcon: 27, dcsfms: 56, kww: 12.4, l8: 7 });
    expect(wymiaryGlowicy(50, 90)).toMatchObject({ dcx: 50, dcon: 22, dcsfms: 45, z: [7] });
    expect(nazwaGlowicy(50, 5, 45)).toBe("ASX445-050A05R"); expect(nazwaGlowicy(50, 7, 90)).toBe("APX3000-050A07RA");
    // gęsta podziałka z katalogu to dokładnie tyle płytek, ile mieści się na obwodzie
    for (const w of GLOWICE[45].slice(1)) expect(maksPlytek(w.dc, 45), String(w.dc)).toBe(Math.max(...w.z));
  });
  it("średnica pośrednia bierze otwór i wysokość najbliższego rozmiaru, a poza tabelą skaluje najbliższy", () => {
    expect(wymiaryGlowicy(66, 45)).toMatchObject({ dcon: 22, lf: 40, kww: 10.4 });
    expect(wymiaryGlowicy(75, 45)).toMatchObject({ dcon: 27, lf: 50 });
    expect(wymiaryGlowicy(20, 45).dcon).toBeCloseTo(11, 6);
    for (const kr of [45, 90] as const) for (let d = 10; d <= 250; d += 5) { const w = wymiaryGlowicy(d, kr); expect(w.dcsfms, `${d}/${kr}`).toBeGreaterThan(w.dcon * 1.3); expect(w.dcx).toBeGreaterThan(d - 1e-9); expect(w.lccb + w.cbdp).toBeLessThan(w.lf + 0.01); }
  });
  it("trzpień frezarski pasuje do otworu", () => {
    for (const w of [...GLOWICE[45], ...GLOWICE[90]]) { const t = trzpienGlowicy(w.dcon); expect(t.dcon).toBe(w.dcon); expect(t.sruba.leb).toBeLessThan(w.dccb); expect(t.d2).toBeGreaterThan(w.dcon); }
  });
});

describe("bryła głowicy", () => {
  it.each(ROZMIARY)("⌀%s z %s, κr %s°: płytka katalogowa, ostrza na średnicy, korpus zamknięty i cofnięty", (d, z, kr) => {
    const b = glowica({ d, z, kr }), pl = czesc(b, "plytka"); expect(pl).toHaveLength(z);
    const p = pl.flatMap(punkty), rMax = Math.max(...p.map(r));
    expect(Math.min(...p.map((q) => q.y))).toBeCloseTo(0, 3);
    if (kr === 90) { expect(rMax).toBeGreaterThan(d / 2 - 0.05); expect(rMax).toBeLessThan(d / 2 + 0.02); }
    else {
      // naroże zewnętrzne płytki wypada najwyżej 0,7 mm od promienia z karty (⌀40 to głowica Sandvik z trochę większą płytką)
      expect(Math.abs(2 * rMax - wymiaryGlowicy(d, kr).dcx), `DCX ${2 * rMax}`).toBeLessThan(d === 40 ? 2.4 : 1.4);
      expect(Math.abs(2 * rMax - najwiekszaSrednica(d, z, kr))).toBeLessThan(1.4);
      // krawędź główna: na wysokości h promień o h większy niż przy spodzie
      const gora = p.filter((q) => q.y > 4 && q.y < 6.2); for (const q of gora) expect(r(q)).toBeLessThan(d / 2 + q.y + 0.35);
    }
    const kor = [b.czesci[0][0], b.czesci[1][0]].flatMap(punkty); expect(kor.reduce((m, q) => Math.min(m, q.y), 9)).toBeGreaterThan(0.3); expect(kor.reduce((m, q) => Math.max(m, r(q)), 0)).toBeLessThan(rMax - 0.3);
    // każda krawędź siatki korpusu ma dokładnie dwie ściany: bez dziur i bez przypadkowych linii obrysu
    const nr = new Map<string, number>(), ile = new Map<number, number>(), q = kor.map((v) => { const k = `${Math.round(v.x * 1e4)},${Math.round(v.y * 1e4)},${Math.round(v.z * 1e4)}`; let n = nr.get(k); if (n === undefined) nr.set(k, (n = nr.size)); return n; });
    for (let i = 0; i < q.length; i += 3) for (const [m, n] of [[0, 1], [1, 2], [2, 0]]) { const u = q[i + m], v = q[i + n]; if (u !== v) { const k = Math.min(u, v) * 1e6 + Math.max(u, v); ile.set(k, (ile.get(k) ?? 0) + 1); } }
    expect([...ile.values()].filter((v) => v !== 2)).toHaveLength(0);
  });

  it.each([[50, 5, 45], [63, 5, 45], [80, 8, 45], [40, 3, 45], [50, 7, 90], [80, 9, 90]] as [number, number, Kr][])("⌀%s z %s, κr %s°: płytka leży w gnieździe", (d, z, kr) => {
    const b = glowica({ d, z, kr }), w = wKorpusie(b), pl = punkty(czesc(b, "plytka")[0]), s = pl.reduce((a, q) => a.add(q), new THREE.Vector3()).divideScalar(pl.length);
    // żaden punkt płytki nie tkwi w stali
    for (const q of pl.filter((_, i) => i % 7 === 0)) expect(w(q.clone().lerp(s, 0.02)), `${q.toArray().map((v) => v.toFixed(2))}`).toBe(false);
    // oparcie: pod spodem płytki (za podkładką), nad nią i od strony osi jest stal
    const tyl = (kr === 45 ? 3.97 + 2.4 : 3.6) + 0.6;
    const cofnij = (q: THREE.Vector3, mm: number) => q.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), mm / r(q)); // przeciwnie do obrotów M03
    expect(w(cofnij(s, tyl))).toBe(true);
    const gora = pl.reduce((a, q) => (q.y > a.y ? q : a)), osi = pl.reduce((a, q) => (r(q) < r(a) ? q : a));
    expect(w(cofnij(gora, 3).add(new THREE.Vector3(0, 1.2, 0)))).toBe(true);
    expect(w(cofnij(osi, 3).multiply(new THREE.Vector3((r(osi) - 1.6) / r(osi), 1, (r(osi) - 1.6) / r(osi))))).toBe(true);
    // przed natarciem jest wolne miejsce na wiór
    expect(w(cofnij(s, -5))).toBe(false);
  });

  it("kieszeń nie przebija się do otworu", () => {
    for (const [d, z, kr] of ROZMIARY) {
      const w = wymiaryGlowicy(d, kr), g = glowica({ d, z, kr }).czesci[1][0];
      const scianka = punkty(g).reduce((m, q) => Math.min(m, r(q) - (q.y < w.lccb ? w.dccb : q.y < w.lf - w.cbdp ? w.dah : w.dcon) / 2), 99); expect(scianka, `${d}/${kr}`).toBeGreaterThan(d < 50 ? 0.4 : 0.9);
    }
  });
  it("więcej płytek niż w katalogu: mniejsze płytki, ta sama liczba co w tabeli narzędzi", () => {
    for (const [d, z] of [[50, 8], [20, 5], [12, 3], [63, 12], [200, 16]]) for (const kr of [45, 90] as const) {
      const b = glowica({ d, z, kr }); expect(czesc(b, "plytka")).toHaveLength(z); expect(b.czesci.every(([g]) => (g.getAttribute("position").array as Float32Array).every(Number.isFinite))).toBe(true);
    }
  });
  it("kąty z kart: ASX445 +20° i −10° albo −13°, APX3000 +22° i +27°", () => {
    expect(GLOWICA_PLYTKI[45].ar).toBe(20); expect(katPromieniowy(50, 45)).toBe(-13); expect(katPromieniowy(63, 45)).toBe(-10);
    expect(GLOWICA_PLYTKI[90].ar).toBe(22); expect(katPromieniowy(50, 90)).toBe(27);
  });
});

describe("głowica w symulatorze", () => {
  it("komentarz ustala średnicę i kąt przystawienia, starszy zapis tabeli to 45°", () => {
    expect(inferTool("GLOWICA FI63", "mill")).toMatchObject({ kind: "facemill", d: 63, angle: 45 });
    expect(inferTool("GLOWICA FI50 90ST", "mill")).toMatchObject({ kind: "facemill", d: 50, angle: 90 });
    expect(krGlowicy({ angle: 118 })).toBe(45);
    // liczba płytek z komentarza, a bez niej typowa dla średnicy
    expect(inferTool("GLOWICA FI63 6Z 45ST", "mill")?.flutes).toBe(6);
    for (const [d, z] of [[40, 3], [50, 5], [63, 5], [80, 6], [100, 7], [125, 8]]) expect(inferTool(`GLOWICA FI${d}`, "mill")?.flutes, String(d)).toBe(z);
    expect(inferTool("GLOWICA FI50 90ST", "mill")?.flutes).toBe(7);
  });
  it("trzpień: kołnierz ⌀48 i śruba w wybraniu, nic nie wystaje pod ostrza", () => {
    for (const d of [40, 50, 63, 80, 100, 125]) for (const angle of [45, 90]) {
      const n = narzedzie3d({ ...makeTool("facemill"), d, angle }, "mill"), p = n.geo.getAttribute("position"); let y = Infinity; for (let i = 0; i < p.count; i++) y = Math.min(y, p.getY(i));
      expect(y, `${d}/${angle}`).toBeGreaterThan(-0.01); expect(n.wys).toBe(wymiaryGlowicy(d, angle as Kr).lf);
    }
  });
  it("45° zostawia ściankę pod kątem 45°, 90° ściankę pionową; dno ma szerokość średnicy", () => {
    const t45 = { ...makeTool("facemill"), d: 50 }, t90 = { ...t45, angle: 90 };
    expect(zasiegOstrza(t45)).toBeCloseTo(31.5, 3); expect(zasiegOstrza(t90)).toBe(25);
    expect(toolProfile(t45)!(25)).toBe(0); expect(toolProfile(t45)!(28)).toBeCloseTo(3, 6); expect(toolProfile(t90)).toBeNull();
    for (const [opis, skos] of [["GLOWICA FI50", true], ["GLOWICA FI50 90ST", false]] as const) {
      const pr = parseProgram(`G21 G90 G17 G94\nG54\nT1 M06 (${opis})\nG00 G43 H1 Z50.\nS1000 M03\nG00 X-40. Y0.\nG01 Z-4. F300\nG01 X140.\nG00 Z50.\nM30`), setup = withProgramTools(defaultSetup("mill"), [1], "mill", { 1: opis });
      const m = millMeta({ x0: 0, x1: 100, y0: -50, y1: 50, top: 0, bottom: -20, origin: { x: 0, y: 0, z: 0 } }, 1, 200), h = new Float32Array((m.nx + 1) * (m.ny + 1)).fill(m.top), len = pr.segments.map((s) => Math.hypot(s.to.x - s.from.x, s.to.y - s.from.y, s.to.z - s.from.z));
      carve(h, m, pr, len, setup, "mill", 0, len.reduce((a, b) => a + b, 0));
      for (let j = 0; j <= m.ny; j++) { const y = Math.abs(m.minY + j * m.cy), z = h[j * (m.nx + 1) + Math.round(m.nx / 2)]; if (Math.abs(y - 25) > 0.01) expect(z, `y ${y}`).toBeCloseTo(y < 25 ? -4 : skos ? Math.min(0, y - 29) : 0, 3); }
    }
  });
});
