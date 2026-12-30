import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { KIESZEN, OTWORY, PODST, POMIAR, ROWKI, SKRAWANIE, STOP, TEO, TOL_POZ } from "@/components/pulpit/drogaData";
import { pozycja, scena } from "@/components/pulpit/drogaSceny";
import { readSimLink } from "@/lib/simLink";
import { heroDetale } from "@/components/pulpit/heroData";
import { HOME_DEMO } from "@/content/homeDemo";

/* Strona główna, „Jeden detal, od rysunku do pomiaru”: liczby na ekranie wynikają z programu płytki. */
describe("droga detalu", () => {
  it("parametry skrawania zgodne z programem (S, F, średnica freza)", () => {
    expect(HOME_DEMO).toContain(`S${SKRAWANIE.n} M03`);
    expect(HOME_DEMO).toContain(`G01 X-5. F${SKRAWANIE.vf}`);
    expect(HOME_DEMO).toContain(`(FREZ FI${SKRAWANIE.d})`);
    expect(HOME_DEMO).toContain(`G01 Z-${SKRAWANIE.ap}. F120`);
    expect(SKRAWANIE.vc).toBe(75);
    expect(SKRAWANIE.fz * SKRAWANIE.z * SKRAWANIE.n).toBeCloseTo(SKRAWANIE.vf, 6);
  });
  it("płytka na rysunku to płytka z programu: kontur, kieszeń, rowki i otwory", () => {
    const [d] = heroDetale(), r = SKRAWANIE.d / 2, pts = (op: number) => d.segs.filter((s) => s.op === op && s.cut).flatMap((s) => s.pts), min = (v: number[]) => Math.min(...v), max = (v: number[]) => Math.max(...v);
    expect([d.stock.x1 - d.stock.x0, d.stock.y1 - d.stock.y0]).toEqual([PODST.w, PODST.h]); expect([-d.stock.x0, -d.stock.y0]).toEqual([STOP.x, STOP.y]); expect(d.part).toEqual({ x0: 0, y0: 0, x1: STOP.w, y1: STOP.h, r: STOP.r });
    const k = pts(0).filter(([x]) => x >= -r); expect(min(k.map((p) => p[0])) + r).toBe(0); expect(max(k.map((p) => p[0])) - r).toBe(STOP.w); expect(min(k.map((p) => p[1])) + r).toBe(0); expect(max(k.map((p) => p[1])) - r).toBe(STOP.h); expect(min(k.map((p) => p[2]))).toBe(-STOP.g);
    const o = pts(1); expect(max(o.map(([x, y]) => Math.hypot(x - KIESZEN.x, y - KIESZEN.y))) + r).toBeCloseTo(KIESZEN.d / 2, 2); expect(min(o.map((p) => p[2]))).toBe(-KIESZEN.g);
    for (const [x, y] of ROWKI.xy) { const w = pts(2).filter((p) => Math.abs(p[0] - (x + ROWKI.w / 2)) <= ROWKI.w / 2); expect([min(w.map((p) => p[0])) - r, max(w.map((p) => p[0])) + r, w[0][1] - r, w[0][2]]).toEqual([x, x + ROWKI.w, y, -ROWKI.g]); }
    const h = d.segs.filter((s) => s.op === 3 && s.hole); expect(h.map((s) => s.hole!.slice(0, 2))).toEqual(OTWORY.xy.map((p) => [...p])); expect(h.every((s) => s.pts.at(-1)![2] < -PODST.g)).toBe(true);
    expect(TEO).toEqual({ x: 17, dx: 56, y: 15, dy: 30 }); expect(readSimLink({ hash: d.simHref.slice(d.simHref.indexOf("#")), search: "" })!.stock).toEqual({ x: 90, y: 60, z: 12, ox: 5, oy: 5, oz: 12 });
  });
  it("frez zbiera całą półkę wokół stopnia: w narożach podstawy nic nie zostaje", () => {
    const [d] = heroDetale(), k = d.segs.filter((s) => s.op === 0 && s.cut), odl = (x: number, y: number) => Math.min(...k.flatMap((s) => s.pts.slice(1).map((b, i) => { const a = s.pts[i], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy); })));
    for (const [x, y] of [[-5, -5], [85, -5], [85, 55], [-5, 55]]) expect(odl(x, y), `${x} ${y}`).toBeLessThanOrEqual(SKRAWANIE.d / 2);
  });
  it("sceny: wymiary i bazy na rysunku, frez z biblioteki, napisy w polu 480 × 350", () => {
    const h = [0, 1, 2, 3, 4].map((e) => renderToStaticMarkup(createElement("svg", null, scena(e, 1, 0)))), t = (i: number) => [...h[i].matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(t(0)).toEqual(expect.arrayContaining(["80", "90", "60", "12", "3", "17", "56", "15", "30", "4× ⌀6", "⌀30", "2× 20 × 10", "R6", "A", "B", "C", "⌀0,2"])); expect(h[0].match(/dd-teo/g)).toHaveLength(4);
    expect(h[1]).toContain("nt-rowek"); expect(h[4].match(/dd-wyn/g)).toHaveLength(4);
    // szerokość napisu na telefonie: 15 jednostek, około 9 na znak pisma stałego
    for (const [i, x] of h.entries()) for (const m of x.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"(?: text-anchor="(\w+)")?[^>]*>([^<]*)</g)) { const w = m[4].length * 9, a = Number(m[1]) - (m[3] === "end" ? w : m[3] === "middle" ? w / 2 : 0); expect(a, `${i}: ${m[4]}`).toBeGreaterThanOrEqual(0); expect(Number(m[2]), m[4]).toBeLessThan(345); expect(Number(m[2]), m[4]).toBeGreaterThan(12); }
    expect(h[3]).toBe("<svg></svg>"); // etap „Program” rysuje model na płótnie
  });
  it("etap „Program” idzie ruch po ruchu po torze z parsera i kończy na ostatnim", () => {
    const { segs } = heroDetale()[0]; let poprz = -1;
    for (let u = 0; u <= 1.0001; u += 0.01) { const { i, f } = pozycja(segs, Math.min(1, u)); expect(i + f).toBeGreaterThanOrEqual(poprz); poprz = i + f; }
    expect(pozycja(segs, 1)).toEqual({ i: segs.length - 1, f: 1 });
  });
  it("przykładowe wyniki pomiaru: cztery otwory, wszystkie w tolerancji", () => {
    expect(POMIAR).toHaveLength(4);
    expect(POMIAR[0].poz).toBeCloseTo(0.1, 9);
    expect(POMIAR.every((p) => p.poz <= TOL_POZ)).toBe(true);
  });
});
