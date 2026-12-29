import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { parseProgram } from "@/lib/parser";
import { kierunkiNarzedzi, Naped, obrotPrzy, tempo } from "@/components/simulator/wrzeciono3d";
import { KRYCIE, krycieOprawki, narzedzie3d } from "@/components/simulator/narzedzia3d";
import { oprawkaER, oprawkaWeldon } from "@/components/simulator/oprawki3d";
import { ER, srednicaWeldon, wielkoscER } from "@/components/simulator/wysieg";
import { ksztaltWiora, Wiory, zrodloWiora, type Miejsce3 } from "@/components/simulator/wiory3d";
import { Chlodziwo, dysze } from "@/components/simulator/chlodziwo3d";
import { LATHE_TOOLS, makeTool, MILL_TOOLS } from "@/components/simulator/setup";
import { KSZTALTY_W } from "@/lib/wiory";

const znaki = (kod: string, lathe = false) => { const p = parseProgram(kod, { diameterX: lathe }); return p.segments.map((sg) => obrotPrzy(p, sg, sg.to.x)); };
const bb = (g: THREE.BufferGeometry) => { g.computeBoundingBox(); return g.boundingBox!; };
const grupa = (g: THREE.BufferGeometry, m: number, k: "x" | "y" | "z") => { const p = g.getAttribute("position") as THREE.BufferAttribute, v: number[] = []; for (const q of g.groups) if (q.materialIndex === m) for (let i = q.start; i < q.start + q.count; i++) v.push(k === "x" ? p.getX(i) : k === "y" ? p.getY(i) : p.getZ(i)); return [Math.min(...v.slice(0, 5e4)), Math.max(...v.slice(0, 5e4))]; };

describe("obroty na podglądzie ze stanu programu", () => {
  it("wrzeciono stoi przed M03 i po M05, M04 kręci w drugą stronę", () => {
    const o = znaki("G21 G90 G17 G94 G54\nT1 M06\nG00 X0 Y0 Z50.\nS2000 M03\nG01 Z5. F500\nM05\nG00 Z50.\nS500 M04\nG01 Z10. F100");
    expect(o.map((x) => x.znak)).toEqual([0, 0, 0, 0, 1, 0, -1].slice(-o.length)); expect(o.at(-1)!.n).toBe(500);
  });
  it("M03 bez S nie rusza wrzeciona", () => { expect(znaki("G21 G90 G94\nM03\nG01 X10. F100").at(-1)!.znak).toBe(0); });
  it("G84: na dnie nawrót, w drodze do R obroty odwrotne", () => {
    const p = parseProgram("G21 G90 G17 G94 G54\nT1 M06\nS500 M03\nG00 X10. Y10. Z20.\nG98 G84 Z-15. R5. F750\nG80\nG00 Z50."), po = p.segments.filter((s) => s.kind === "linear");
    expect(po.map((s) => [Math.sign(s.to.z - s.from.z), obrotPrzy(p, s, 0).znak])).toEqual([[-1, 1], [1, -1]]);
    expect(obrotPrzy(p, p.segments.at(-1), 0).znak).toBe(1);
  });
  it("G76: wrzeciono stoi od dna do końca wyjazdu", () => {
    const p = parseProgram("G21 G90 G17 G94 G54\nT1 M06\nS800 M03\nG00 X0 Y0 Z20.\nG98 G76 Z-10. R3. Q0.2 F80\nG80\nM30"), st = p.segments.filter((s) => s.kind !== "dwell" && s.wrz);
    expect(st.length).toBeGreaterThan(1); for (const s of st) expect(obrotPrzy(p, s, 0).znak).toBe(0);
  });
  it("G96: obroty rosną ku osi do limitu G50", () => {
    const p = parseProgram("G21 G18 G99 G50 S3000\nT0101\nG96 S200 M03\nG00 X60. Z2.\nG01 X0 F0.2", { diameterX: true }), s = p.segments.at(-1)!;
    expect(obrotPrzy(p, s, 30).n).toBeCloseTo((1000 * 200) / (Math.PI * 60), 0); expect(obrotPrzy(p, s, 0.1).n).toBe(3000);
  });
  it("tempo rośnie z S, ma górną granicę i maleje przy wielu ostrzach", () => {
    const t = [0, 100, 800, 2000, 4000, 12000].map((n) => tempo(n)); for (let i = 1; i < t.length; i++) expect(t[i]).toBeGreaterThanOrEqual(t[i - 1]);
    expect(t[0]).toBe(0); expect(t.at(-1)!).toBeLessThanOrEqual(3.2); expect(tempo(2000, 8)).toBeLessThan(tempo(2000, 4));
  });
  it("rozpęd: rusza płynnie, po zatrzymaniu staje przed upływem pół sekundy i nie prosi o klatki", () => {
    const n = new Naped(); expect(n.krok(1 / 60, 0)).toBe(false); for (let i = 0; i < 60; i++) n.krok(1 / 60, 10); expect(n.omega).toBeGreaterThan(9.5);
    let k = 0; while (n.krok(1 / 60, 0)) k++; expect(k).toBeLessThan(30); expect(n.omega).toBe(0);
  });
});

describe("nóż na tokarce z głowicą za osią", () => {
  it("kierunek pracy każdego narzędzia z pierwszego ruchu roboczego", () => {
    const m = kierunkiNarzedzi(parseProgram("G21 G18 G99 G97\nT0101\nS800 M03\nG00 X50. Z2.\nG01 Z-10. F0.2\nM05\nT0303\nS500 M04\nG00 X50. Z2.\nG01 Z-10. F0.1", { diameterX: true }));
    expect([...m.values()]).toEqual(["cw", "ccw"]);
  });
  for (const k of ["turning", "grooving", "boring", "threading"] as const) it(`${k}: przy M03 płytka od patrzącego, przy M04 do patrzącego, obrys ten sam`, () => {
    const a = narzedzie3d(makeTool(k), "lathe", "cw"), b = narzedzie3d(makeTool(k), "lathe", "ccw"), A = bb(a.geo), B = bb(b.geo);
    expect(A.min.z).toBeCloseTo(-B.max.z, 5); expect(A.max.z).toBeCloseTo(-B.min.z, 5); expect([A.min.x, A.max.y]).toEqual([B.min.x, B.max.y]);
    if (k === "turning") { expect(grupa(b.geo, 2, "z")[1]).toBeCloseTo(0, 5); expect(grupa(a.geo, 2, "z")[0]).toBeCloseTo(0, 5); expect([a.strona, b.strona]).toEqual([1, -1]); }
  });
  it("oprawka prześwituje tylko z tej strony, z której zasłania ostrze, i nigdy nie znika", () => {
    for (const j of [true, false]) { expect(krycieOprawki(1, 0.8, j)).toBeCloseTo(KRYCIE[j ? "jasny" : "ciemny"], 6); expect(krycieOprawki(1, -0.8, j)).toBe(1); expect(krycieOprawki(-1, 0.8, j)).toBe(1); expect(krycieOprawki(-1, -0.8, j)).toBeLessThan(0.7); expect(krycieOprawki(0, 0.8, j)).toBe(1); }
    expect(KRYCIE.jasny).toBeGreaterThanOrEqual(0.5); for (let k = -1; k < 1; k += 0.05) expect(krycieOprawki(1, k + 0.05, true)).toBeLessThanOrEqual(krycieOprawki(1, k, true) + 1e-9);
  });
  it("wiertło jest bryłą w osi wałka, wierzchołkiem w punkcie programu", () => {
    const b = bb(narzedzie3d({ ...makeTool("drill"), d: 12, len: 45 }, "lathe").geo); expect(b.min.x).toBeCloseTo(0, 3); expect(b.max.x).toBeGreaterThan(60); expect(b.max.z).toBeGreaterThan(5.9); expect(b.min.y).toBeCloseTo(-b.max.y, 0);
  });
});

describe("oprawki", () => {
  it("wielkości z kart: nakrętki ER i korpus Weldon", () => {
    expect([6, 10, 12, 16, 20, 25].map(wielkoscER)).toEqual([16, 16, 25, 25, 32, 40]); expect([6, 10, 16].map(srednicaWeldon)).toEqual([25, 35, 48]);
    for (const d of [8, 14, 20, 26]) { const r = Math.max(...oprawkaER(d).czesci.slice(0, 1).map(([g]) => bb(g).max.x)); expect(r).toBeLessThanOrEqual(ER[wielkoscER(d)].D / 2 + 1e-3); expect(r).toBeGreaterThan(ER[wielkoscER(d)].D / 2 - 1); }
    expect(bb(oprawkaWeldon(10).czesci[1][0]).max.x).toBeCloseTo(17.5, 3);
  });
  it("każde narzędzie ma skończoną geometrię, wierzchołek w zerze i oprawkę, która gaśnie nad narzędziem", () => {
    for (const k of MILL_TOOLS) { const n = narzedzie3d(makeTool(k), "mill"), b = bb(n.geo); expect(b.min.y, k).toBeCloseTo(0, 1); expect(Number.isFinite(b.max.x), k).toBe(true); expect(n.znika.x, k).toBeGreaterThan(n.wys); expect(n.znika.y, k).toBeGreaterThan(n.znika.x); expect(n.geo.groups.length, k).toBeLessThanOrEqual(5); }
    for (const k of LATHE_TOOLS) for (const kier of ["cw", "ccw"] as const) expect(Number.isFinite(bb(narzedzie3d(makeTool(k), "lathe", kier).geo).max.x), k).toBe(true);
  });
});

describe("wióry", () => {
  const M: Miejsce3 = { mode: "mill", rodzaj: "endmill", tip: [0, -3, 0], r: 5, kier: [1, 0], znak: 1, gora: 0 };
  it("kształt z atlasu dla każdego narzędzia i materiału", () => {
    for (const k of [...MILL_TOOLS, ...LATHE_TOOLS]) for (const m of ["stal", "zeliwo", "mosiadz", "aluminium"] as const) expect(KSZTALTY_W[ksztaltWiora(k, m)]).toBeTypeOf("function");
    expect(ksztaltWiora("endmill", "stal")).toBe("przecinek"); expect(ksztaltWiora("turning", "zeliwo")).toBe("odlamki");
  });
  it("frez rzuca wiór stycznie, zgodnie z obrotami: M03 w prawo od posuwu, M04 w lewo", () => {
    const a = zrodloWiora(M, 0.5, 0.5, 0.5), b = zrodloWiora({ ...M, znak: -1 }, 0.5, 0.5, 0.5); // posuw +X; +z sceny to −Y programu, czyli prawa strona
    expect(a.v[2]).toBeGreaterThan(20); expect(b.v[2]).toBeLessThan(-20); expect(a.v[1]).toBeGreaterThan(0); expect(Math.hypot(a.p[0], a.p[2])).toBeCloseTo(5, 6);
  });
  it("wiercenie: wiór wychodzi z wlotu otworu, nie z dna", () => { expect(zrodloWiora({ ...M, rodzaj: "drill", tip: [0, -20, 0] }, 0.1, 0.5, 0.5).p[1]).toBeGreaterThan(0); expect(zrodloWiora({ ...M, mode: "lathe", rodzaj: "drill", tip: [-30, 0, 0] }, 0.1, 0.5, 0.5).p[0]).toBeGreaterThan(0); });
  it("toczenie: wiór po stronie natarcia, przy M03 od patrzącego", () => { const t: Miejsce3 = { ...M, mode: "lathe", rodzaj: "turning", tip: [-10, 20, 0] }; expect(zrodloWiora(t, 0.5, 0.5, 0.5).v[2]).toBeLessThan(0); expect(zrodloWiora({ ...t, znak: -1 }, 0.5, 0.5, 0.5).v[2]).toBeGreaterThan(0); });
  it("odlatują i znikają: nie przebijają podłoża, po niecałych półtorej sekundy nic nie zostaje", () => {
    const w = new Wiory(20, "stal"); expect(w.siatka.visible).toBe(false); let z = 7; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 30; i++) { w.emituj(1 / 60, 40, M, 2, los); w.krok(1 / 60, () => 0); }
    expect(w.zywe).toBeGreaterThan(8); expect(w.zywe).toBeLessThanOrEqual(20);
    const m = new THREE.Matrix4(), p = new THREE.Vector3(); for (let i = 0; i < 20; i++) { w.siatka.getMatrixAt(i, m); p.setFromMatrixPosition(m); if (m.elements[0]) expect(p.y).toBeGreaterThan(-4); }
    let k = 0; while (w.krok(1 / 60, () => 0)) k++; expect(k / 60).toBeLessThan(1.4); expect(w.siatka.visible).toBe(false); w.zwolnij();
  });
});

describe("chłodziwo", () => {
  it("dysze nad narzędziem; strugi narastają i gasną, potem nie proszą o klatki", () => {
    for (const d of [dysze("mill", false, 5, 40, 1), dysze("lathe", false, 1, 0, 1)]) for (const v of d) expect(v[1]).toBeGreaterThan(20);
    const c = new Chlodziwo(false), O = new THREE.Vector3(), d = dysze("mill", false, 5, 40, 1); expect(c.krok(1 / 60, false, O, O, d)).toBe(false);
    for (let i = 0; i < 20; i++) c.krok(1 / 60, true, O, O, d); expect(c.moc).toBe(1); expect(c.grupa.visible).toBe(true);
    let k = 0; while (c.krok(1 / 60, false, O, O, d)) k++; expect(k).toBeLessThan(20); expect(c.grupa.visible).toBe(false); c.zwolnij();
  });
});

it("każdy widok 3D symulatora wie, czy trwa odtwarzanie", () => {
  const s = readFileSync("src/components/simulator/Simulator.tsx", "utf8"); expect(s.match(/<Sim3D /g)!.length).toBe(s.match(/<Sim3D [^\n]*gra=\{playing\}/g)!.length);
});
