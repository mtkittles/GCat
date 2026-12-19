import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { czasPlanowaniaG96, KC_STAL_MIEKKA, mocZMomentu, momentDostepny, N_BAZOWE, normaCzasu, punktToczenia, WRZECIONO } from "@/lib/naped";
import { parseProgram } from "@/lib/parser";
import { computeStats, segSeconds } from "@/lib/parser/stats";
import { formatujWynik } from "@/lib/wyrazenie";

/* Raport 01–09, paczka C2a: T07 (ten sam wał, te same obroty) oraz czasy z karty 06.04. */

describe("napęd wrzeciona (T07)", () => {
  it("70 Nm przy 191 obr/min to 1,40 kW, a przy obrotach bazowych 11 kW", () => {
    expect(mocZMomentu(70, 190.99)).toBeCloseTo(1.4, 2);
    expect(mocZMomentu(WRZECIONO.mMax, N_BAZOWE)).toBeCloseTo(11, 9);
    expect(N_BAZOWE).toBeCloseTo(1500.6, 1);
    expect(momentDostepny(3001.2)).toBeCloseTo(35, 1);
    expect(momentDostepny(4501)).toBeNull();
    expect(momentDostepny(0)).toBe(70);
  });
  it("⌀60 mieści się, ⌀200 przekracza; moc i moment dają to samo obciążenie", () => {
    const a = punktToczenia(60, 120, 3, 0.2, 3100), b = punktToczenia(200, 120, 3, 0.2, 3100);
    expect([a.fc, a.moment, a.moc, a.pDost!].map((x) => Number(x.toFixed(2)))).toEqual([1860, 55.8, 3.72, 4.67]);
    expect([b.moment, b.moc, b.pDost!].map((x) => Number(x.toFixed(2)))).toEqual([186, 3.72, 1.4]);
    expect(a.obc!).toBeCloseTo(0.797, 3);
    expect(b.obc!).toBeCloseTo(2.657, 3);
    for (const p of [a, b]) expect(p.moc / p.pDost!).toBeCloseTo(p.obc!, 9);
    expect(b.apMax!).toBeCloseTo(1.129, 3);
  });
  it("posuw 0,3 mm/obr: kc z tabeli spada, siła rośnie o 32%, moment przekracza 70 Nm", () => {
    const kc = Object.fromEntries(KC_STAL_MIEKKA);
    const p = punktToczenia(60, 120, 3, 0.3, kc[0.3]);
    expect(p.fc).toBeCloseTo(2448, 6);
    expect(p.moment).toBeCloseTo(73.44, 6);
    expect(p.moc).toBeCloseTo(4.896, 3);
    expect(p.obc!).toBeGreaterThan(1);
  });
  it("obroty poza zakresem maszyny: brak punktu, nie wartość z brzegu", () => {
    expect(punktToczenia(10, 300, 1, 0.2, 3100)).toMatchObject({ mDost: null, pDost: null, obc: null, apMax: null });
  });
});

describe("czas przejścia i cyklu (06.04)", () => {
  const mdx = readFileSync("content/technologia/obliczenia/czas-maszynowy.mdx", "utf8");
  it("tabela w artykule zgadza się z parserem", () => {
    const src = /<Sim mode="lathe"[\s\S]*?```\n([\s\S]*?)```/.exec(mdx)![1].replace(/^ {2}/gm, "");
    const p = parseProgram(src, { diameterX: true });
    const g01 = p.segments.filter((s) => s.kind === "linear").map((s) => segSeconds(s, p));
    expect(g01.map((x) => Number(x.toFixed(3)))).toEqual([12.4, 0.6]);
    expect(computeStats(p).cutLength).toBeCloseTo(65, 6);
    expect(computeStats(p).seconds.toFixed(1).replace(".", ",")).toBe(/Cały program w symulatorze *\|[^|]*\| *([\d,]+) s/.exec(mdx)![1]);
  });
  it("planowanie na G96: promień graniczny, start pod limitem i koniec przed limitem", () => {
    const g = { vc: 200, fn: 0.2, nMax: 3000 };
    const a = czasPlanowaniaG96({ r1: 50, ...g });
    expect([a.rGr, a.t1, a.t2, a.t * 60].map((x) => Number(x.toFixed(4)))).toEqual([10.6103, 0.1875, 0.0177, 12.3115]);
    expect(czasPlanowaniaG96({ r1: 8, ...g })).toMatchObject({ t1: 0, t2: 8 / 600 });
    expect(czasPlanowaniaG96({ r1: 50, r2: 20, ...g }).t2).toBe(0);
  });
  it("norma: 1,496 min na sztukę przy partii 50", () => {
    const n = normaCzasu({ tg: 0.5, tp: 0.3, ku: 0.12, tpz: 30, N: 50 });
    expect(n.tj).toBeCloseTo(0.896, 9);
    expect(n.tk).toBeCloseTo(1.496, 9);
  });
});

it("mały wynik suwaków nie zamienia się w zero", () => {
  expect(formatujWynik(0.025, 1)).toBe("0,025");
  expect(formatujWynik(0.0025, 2)).toBe("0,0025");
  expect(formatujWynik(413.1, 1)).toBe("413,1");
  expect(formatujWynik(0, 2)).toBe("0");
  expect(formatujWynik(12000, 1)).toBe("12 000");
});
