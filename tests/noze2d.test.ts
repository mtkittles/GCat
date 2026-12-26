import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GWINT, noz2d, NOZE, ROWEK, type NozTyp, type Pkt } from "@/lib/noze2d";
import { latheOutline } from "@/components/simulator/latheInsert";
import { makeTool, type Tool } from "@/components/simulator/setup";
import { sources } from "@/content/nauka/sources";

/* Paczka 4a audytu (2026-12-26): jedna geometria noży dla lekcji, Technologii i symulatora, wymiary z kart katalogowych. */
const kat = ([a, b]: Pkt[]) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const od = (p: Pkt[], i: 0 | 1) => [Math.min(...p.map((q) => q[i])), Math.max(...p.map((q) => q[i]))];

describe("noże 2D", () => {
  it("punkt P leży na stycznych do naroża w osiach X i Z", () => {
    for (const t of ["zgrubny", "wykanczajacy"] as NozTyp[]) for (const re of [0.4, 0.8, 1.2]) {
      const n = noz2d(t, 60, re).plytka;
      expect(od(n, 0)[0]).toBeCloseTo(0, 2); expect(od(n, 1)[0]).toBeCloseTo(0, 2);
    }
    const w = noz2d("wytaczak").plytka;
    expect(od(w, 0)[0]).toBeCloseTo(0, 2); expect(od(w, 1)[1]).toBeCloseTo(0, 2);
  });
  it("kąt przystawienia i kąt naroża: C 95° i 80°, V 93° i 35°, wytaczak D 93° i 55°", () => {
    for (const [t, kr, eps] of [["zgrubny", 95, 80], ["wykanczajacy", 93, 35], ["wytaczak", 93, 55]] as [NozTyp, number, number][]) {
      const n = noz2d(t), g = Math.abs(kat(n.krawedz)), p = Math.abs(kat(n.krawedz2!));
      expect(180 - g).toBeCloseTo(kr, 3); expect(g - p).toBeCloseTo(eps, 3);
    }
  });
  it("trzonek i głowica mają wymiary z karty", () => {
    for (const t of ["zgrubny", "wykanczajacy", "gwint"] as NozTyp[]) {
      const { WF, B, LH } = NOZE[t], n = noz2d(t, 60), [a] = n.oprawka, b = n.oprawka[n.oprawka.length - 1];
      expect(b[0] - a[0]).toBeCloseTo(B, 6);
      expect(b[0] - (t === "gwint" ? -GWINT.PDX : 0)).toBeCloseTo(WF, 6);       // WF od czynnej ściany do tylnej ściany trzonka
      expect(n.oprawka[1][1]).toBeCloseTo(LH, 6); expect(a[1]).toBeCloseTo(60, 6);
    }
    const w = noz2d("wytaczak", 50).oprawka;
    expect(w[0][1] - w[w.length - 1][1]).toBeCloseTo(16, 6); expect((w[0][1] + w[w.length - 1][1]) / 2).toBeCloseTo(-11, 6);
  });
  it("trzonek urywa się w zadanym miejscu, także przed końcem głowicy", () => {
    for (const t of Object.keys(NOZE) as NozTyp[]) for (const dl of [12, 25, 45]) {
      const o = noz2d(t, dl).oprawka, i = t === "wytaczak" ? 0 : 1;
      expect(od(o, i)[1]).toBeCloseTo(dl, 6); expect(o[0][i]).toBeCloseTo(dl, 6); expect(o[o.length - 1][i]).toBeCloseTo(dl, 6);
    }
  });
  it("nóż do rowków: 3 mm szerokości, listwa węższa od płytki, środek listwy w odległości WF od tyłu trzonka", () => {
    const n = noz2d("rowek"), b = n.oprawka[n.oprawka.length - 1];
    expect(od(n.plytka, 0)).toEqual([0, ROWEK.w]); expect(ROWEK.WB).toBeLessThan(ROWEK.w);
    expect(b[0] - ROWEK.w / 2).toBeCloseTo(NOZE.rowek.WF, 6);
  });
  it("płytka do gwintów: zarys 60° głębokości gwintu i trzy jednakowe naroża", () => {
    const n = noz2d("gwint"), [a, , b] = n.krawedz;
    expect((2 * Math.atan((b[0] - a[0]) / 2 / b[1]) * 180) / Math.PI).toBeCloseTo(60, 6);
    expect(n.plytka).toHaveLength(18);
    const r = n.plytka.map(([z, x]) => Math.hypot(z - n.otwor!.c[0], x - n.otwor!.c[1]));
    for (let i = 0; i < 6; i++) { expect(r[i + 6]).toBeCloseTo(r[i], 6); expect(r[i + 12]).toBeCloseTo(r[i], 6); }
  });
  it("każdy nóż ma źródła w rejestrze", () => {
    for (const n of Object.values(NOZE)) for (const z of n.zrodla) expect(sources[z], z).toBeTruthy();
  });
});

describe("symulator: oprawka noża zewnętrznego", () => {
  const t = (p: Partial<Tool>) => ({ ...makeTool("turning"), d: 0.8, shape: "C", angle: 95, tip: 3, ...p }) as Tool;
  it("trzonek 25 mm, tylna ściana 32 mm od ostrza, głowica do 33 mm", () => {
    for (const [shape, angle] of [["C", 95], ["D", 93], ["V", 93], ["W", 95], ["T", 91]] as const) {
      const o = latheOutline(t({ shape, angle }));
      expect(od(o.holder!, 0)).toEqual([7, 32]); expect(od(o.holder!, 1)[0]).toBe(33);
      expect(od(o.head!, 1)[1]).toBe(33); expect(od(o.head!, 0)[1]).toBe(32);
    }
  });
  it("oprawka zostaje za główną krawędzią, także po jej przedłużeniu", () => {
    for (const [shape, angle] of [["C", 95], ["D", 93], ["V", 93], ["S", 45], ["S", 75], ["W", 95]] as const) {
      const o = latheOutline(t({ shape, angle })), g = ((180 - angle) * Math.PI) / 180;
      for (const [z, x] of [...o.head!, ...o.holder!]) expect(Math.cos(g) * x - Math.sin(g) * z, `${shape}${angle}`).toBeLessThan(0.7);
      expect(od(o.head!, 1)[0]).toBeGreaterThan(0);
      const b = o.body!, n = b.length;                                          // jeden obrys: dwa końce trzonka i głowica między nimi
      expect(b).toHaveLength(o.head!.length + 2); expect([b[0], b[1], b[n - 2], b[n - 1]]).toEqual([o.holder![3], o.holder![0], o.holder![1], o.holder![2]]);
    }
  });
});

describe("rysunki lekcji toczenia", () => {
  const pliki = readdirSync("src/components/lesson").filter((f) => /^figs-t\d/.test(f)).map((f) => [f, readFileSync(`src/components/lesson/${f}`, "utf8")] as const);
  it("nóż pochodzi z biblioteki, nie z trójkąta", () => {
    expect(pliki.filter(([, s]) => /<polygon[^>]*p-fill-acc/.test(s)).map(([f]) => f)).toEqual([]);
    expect(pliki.filter(([, s]) => s.includes("<Noz ")).length).toBeGreaterThanOrEqual(5);
  });
  it("kreskowanie mają tylko przekroje: ścianka tulei i pręt z otworem", () => {
    expect(pliki.flatMap(([f, s]) => (s.match(/c\.hatch/g) ?? []).map(() => f))).toEqual(["figs-t4.tsx", "figs-t6.tsx"]);
  });
});
