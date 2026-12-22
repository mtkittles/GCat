import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KROK_SUWAKA, miejsce, opisObrotow, opisX, wierszeObrotow, zSuwaka } from "@/components/simulator/odczyt";
import { progressAfterLine, progressAtLine } from "@/components/simulator/seek";
import { inverseFrames, obroty, parseProgram, playLength, slowoT, stateOf, type MachineState, type Program } from "@/lib/parser";
import { computeStats, segSeconds } from "@/lib/parser/stats";
import { PROGRAMS } from "@/content/programy";

/*
  Raport 01–09, paczka B1: T02 (średnica i promień) i T03 (stan programu przy zmianie narzędzia, G96, G97, cofaniu i resecie).
*/
const tok = (src: string) => parseProgram(src, { diameterX: true });
/** Komplet odczytu w miejscu `p`: to samo, co pokazuje odtwarzacz. */
function odczyt(prog: Program, p: number) {
  const L = prog.segments.map(playLength), total = L.reduce((a, b) => a + b, 0);
  const m = miejsce(prog.segments, L, p, total), sg = prog.segments[m.i];
  const st = (m.line === null ? prog.final : stateOf(prog, sg)) as MachineState;
  const x = sg.kind === "rapid" ? sg.to : m.pos;
  return { ...m, x: opisX(m.pos.x, "lathe"), z: m.pos.z, f: st.feed, t: slowoT(st.tool, "lathe"), n: wierszeObrotow(opisObrotow(obroty(st, inverseFrames(x, st).x))) };
}
const marks = (prog: Program) => { let a = 0; return [0, ...prog.segments.map((s) => (a += playLength(s)))]; };
const mdxSim = (f: string, nr = 0) => [...readFileSync(f, "utf8").matchAll(/<Sim mode="lathe"[\s\S]*?```\n([\s\S]*?)```/g)][nr][1].replace(/^ {2}/gm, "");

const WYTACZAK = mdxSim("content/technologia/narzedzia/noz-tokarski-wewnetrzny.mdx");

describe("T02: X w średnicy i promieniu", () => {
  it("Ø36 → Ø42 pokazuje R18 → R21, pozycja wewnętrzna zostaje promieniem", () => {
    const p = tok("G18 G21 G99\nG97 S1200 M03\nG00 X36. Z-60.\nG01 X42. F0.25");
    const sg = p.segments.at(-1)!;
    expect([sg.from.x, sg.to.x]).toEqual([18, 21]);
    expect(opisX(sg.from.x, "lathe")).toBe("X ⌀36.00 · R 18.00");
    expect(opisX(sg.to.x, "lathe")).toBe("X ⌀42.00 · R 21.00");
  });
  it("frezarka bez zmian", () => expect(opisX(42, "mill")).toBe("X 42.00"));
  it("X ujemny za osią i zero bez minusa", () => { expect(opisX(-0.8, "lathe")).toBe("X ⌀-1.60 · R -0.80"); expect(opisX(-1e-9, "lathe")).toBe("X ⌀0.00 · R 0.00"); });
});

describe("T03: obroty i narzędzie", () => {
  it("wytaczak po wiertle: G96 i obliczone obroty zamiast S1200 z G97", () => {
    const p = tok(WYTACZAK), M = marks(p);
    const ost = p.segments.map((s, i) => ({ s, i })).filter(({ s }) => s.kind === "linear" && s.to.z === -30 && s.from.z > 0);
    const naX = (d: number) => odczyt(p, M[ost.find(({ s }) => Math.abs(s.to.x * 2 - d) < 1e-6)!.i + 1]);
    expect(naX(26)).toMatchObject({ t: "T0202", f: 0.08, n: ["G96 vc 180 m/min", "n ≈ 2204 obr/min"] });
    expect(naX(25.6).n[1]).toBe("n ≈ 2238 obr/min");
    expect(naX(23).n[1]).toBe("n ≈ 2491 obr/min");
    const wiercenie = p.segments.findIndex((s) => s.kind === "linear" && s.to.x === 0 && s.to.z === -35);
    expect(odczyt(p, M[wiercenie + 1]).n).toEqual(["n 1200 obr/min"]);
  });
  it("limit G50, oś i brak danych są nazwane", () => {
    const st = (s: string) => tok(s).final!;
    const g96 = st("G50 S2500\nG96 S180 M03");
    expect(opisObrotow(obroty(g96, 11))).toMatchObject({ n: "≈ 2500", uwaga: "limit G50" });
    expect(opisObrotow(obroty(g96, 0))).toMatchObject({ n: "≈ 2500", uwaga: "limit G50" });
    expect(opisObrotow(obroty(st("G96 S180 M03"), 0))).toMatchObject({ n: "—", uwaga: "oś, brak limitu G50" });
    expect(opisObrotow(obroty(st("G97 M03"), 10))).toMatchObject({ n: "—", uwaga: "brak S" });
    expect(opisObrotow(obroty(st("G97 S800 M03\nM05"), 10))).toMatchObject({ n: "0", uwaga: "M05" });
  });
  it("S przy G96 to prędkość skrawania; G96 bez S wraca do ostatniej albo przyjmuje 0", () => {
    expect(tok("G97 S1200 M03\nG96 S180\nS220").final).toMatchObject({ css: 220, spindle: 1200 });
    expect(tok("G96 S180 M03\nG97 S1000\nG96").final).toMatchObject({ css: 180 });
    expect(tok("G97 S1200 M03\nG96").final).toMatchObject({ css: 0 });
  });
  it("G00 przy G96: obroty dla punktu końcowego", () => {
    const p = tok("G50 S3000\nG96 S200 M03\nG00 X100. Z2.\nG00 X50."), M = marks(p);
    expect(odczyt(p, M.at(-1)! - 10).n[1]).toBe("n ≈ 1273 obr/min");
  });
  it("cale: S w ft/min", () => {
    const p = tok("G20 G99\nG96 S300 M03\nG00 X2. Z0.1\nG01 Z-1. F0.01"), sg = p.segments.at(-1)!;
    expect(obroty(stateOf(p, sg)!, sg.to.x).n!).toBeCloseTo((12 * 300) / (Math.PI * 2), 0);
  });
  it("podprogram wywołany dwoma narzędziami: każde wykonanie ma swój stan", () => {
    const p = tok("G18 G21 G99\nT0101\nG97 S500 M03\nG00 X40. Z2.\nM98 P100\nT0202\nG96 S180\nM98 P100\nM30\nO100\nG01 Z-5. F0.2\nG00 Z2.\nM99");
    const rob = p.segments.filter((s) => s.kind === "linear");
    expect(rob.map((s) => stateOf(p, s)!.tool)).toEqual([101, 202]);
    expect(rob.map((s) => stateOf(p, s)!.css ?? null)).toEqual([null, 180]);
    expect(p.final!.tool).toBe(202);
    expect(computeStats(p).tools.map((t) => t.tool)).toEqual([101, 202]);
  });
  it("numer narzędzia z korektorem zachowuje zera", () => { expect(slowoT(404, "lathe")).toBe("T0404"); expect(slowoT(4, "lathe")).toBe("T04"); expect(slowoT(12, "mill")).toBe("T12"); });
});

const DIR = "content/technologia";
const ZE_STRONY = readdirSync(DIR).filter((d) => statSync(`${DIR}/${d}`).isDirectory()).flatMap((d) => readdirSync(`${DIR}/${d}`).filter((f) => f.endsWith(".mdx")).flatMap((f) =>
  [...readFileSync(`${DIR}/${d}/${f}`, "utf8").matchAll(/<Sim mode="lathe"[\s\S]*?```\n([\s\S]*?)```/g)].map((m, i) => ({ nazwa: `${f} ${i + 1}`, src: m[1] }))));
const TOKARSKIE = [...PROGRAMS.filter((p) => p.mode === "lathe").map((p) => ({ nazwa: p.slug, src: p.src })), ...ZE_STRONY];

describe("T03: odtworzenie, krok wstecz i skok dają ten sam odczyt", () => {
  it.each(TOKARSKIE)("$nazwa", ({ src }) => {
    const p = tok(src), L = p.segments.map(playLength), M = marks(p), total = M.at(-1)!;
    // krok w przód i wstecz zatrzymują się w tych samych punktach co odtwarzanie klatka po klatce
    let a = 0; const przod = M.map((m) => JSON.stringify(odczyt(p, m)));
    for (const [i, m] of M.entries()) { while (a < m) a = Math.min(m, a + 3.7); expect(JSON.stringify(odczyt(p, a))).toBe(przod[i]); }
    for (let i = M.length - 1; i >= 0; i--) expect(JSON.stringify(odczyt(p, M[i]))).toBe(przod[i]);
    // skok na początek i na koniec bloku: ta sama linia, narzędzie, posuw i tryb co przy przejeździe
    for (const ln of new Set(p.segments.map((s) => s.line))) {
      const i = p.segments.findIndex((s) => s.line === ln);
      let k = i; while (p.segments[k + 1]?.line === ln) k++;
      if (L.slice(i, k + 1).every((l) => l < 1e-2)) continue;   // blok bez drogi, np. G42 w tym samym punkcie
      const jazda = odczyt(p, (M[k] + M[k + 1]) / 2), pocz = odczyt(p, progressAtLine(p.segments, L, ln)!), kon = odczyt(p, progressAfterLine(p.segments, L, ln));
      for (const o of [pocz, kon]) expect([o.line, o.t, o.f, o.n.length]).toEqual([ln, jazda.t, jazda.f, jazda.n.length]);
      for (const ax of ["x", "z"] as const) expect(kon.pos[ax]).toBeCloseTo(p.segments[k].to[ax], M[k + 1] < total - 1e-9 ? 9 : 4);
    }
    // suwak: koniec programu co do setnych
    const maks = Math.floor(total / KROK_SUWAKA + 1e-9) * KROK_SUWAKA;
    expect(zSuwaka(maks, total)).toBe(total);
    expect(odczyt(p, zSuwaka(maks, total)).pos).toEqual(p.segments.at(-1)!.to);
  });
});

/*
  G97 bez S zachowuje ostatnie obroty zadane przy G96, sprzed ruchu w bloku G97. To wartość zadana, nie chwilowa prędkość wrzeciona.
  FANUC B-54024E/01 (System 6T Model B), 8.2.4, uwaga 10, s. 161: obroty z bloku poprzedzającego G97.
  FANUC B-62564E/02 (Series 15/150 Model B), 10.2, s. 152–155: to samo; G96 bez S przywraca ostatnie S z G96.
  FANUC B-64304EN/03, 9.3, s. 98–101; SINUMERIK 840D sl, 2.6.3; SINUMERIK 808D, 1.5.1, s. 72.
*/
describe("G96 → G97 bez S", () => {
  const start = "G18 G21 G99\nG97 S1200 M03\nG50 S3000\nG96 S200\nG00 X50. Z2.\nG01 Z-10. F0.2\n";
  const n = (src: string) => { const st = tok(src).final!; return obroty(st, st.prog.x).n; };
  it("bez ruchu: ostatnie obroty zadane na Ø50, nie S200 z G96 ani S1200 sprzed G96", () => {
    const p = tok(`${start}G97`), st = p.final!;
    expect(st).toMatchObject({ css: null, spindle: 1273, cssLast: 200 });
    expect(p.segments.length).toBe(tok(start).segments.length);
    expect(wierszeObrotow(opisObrotow(obroty(st, 25)))).toEqual(["n 1273 obr/min (z G96)"]);
    expect(n(`${start}G97\nG00 X20.`)).toBe(1273);
    expect(n(`${start}G97\nG97`)).toBe(1273);
  });
  it("z ruchem X w tym samym bloku: obroty sprzed ruchu, nie z punktu końcowego", () => {
    for (const blok of ["G97 G00 X20.", "G00 X20. G97", "G97 G01 X60. F0.2", "G97 G01 U10. F0.2"]) expect(n(start + blok), blok).toBe(1273);
    const p = tok(`${start}G97 G01 X60. F0.2`), sg = p.segments.at(-1)!;
    expect(stateOf(p, sg)).toMatchObject({ css: null, spindle: 1273, zG96: true });
    expect(segSeconds(sg, p)).toBeCloseTo((5 / (0.2 * 1273)) * 60, 6);
  });
  it("jawne S w bloku G97 wygrywa, także z ruchem i w bloku po G97", () => {
    for (const blok of ["G97 S800", "S800 G97", "G97 S800 G00 X20.", "G97\nS800"]) {
      const st = tok(start + blok).final!;
      expect(st, blok).toMatchObject({ css: null, spindle: 800 }); expect(st.zG96, blok).toBeFalsy();
      expect(wierszeObrotow(opisObrotow(obroty(st, st.prog.x))), blok).toEqual(["n 800 obr/min"]);
    }
  });
  it("limit osiągnięty w G96 zostaje po G97, także po odjeździe i po nowym G50", () => {
    for (const x of ["G00 X10.", "G01 X0."]) expect(n(`${start}${x}\nG97`), x).toBe(3000);
    expect(n(`${start}G00 X10.\nG97\nG00 X100.`)).toBe(3000);
    expect(n(`${start}G00 X10.\nG97 G00 X100.`)).toBe(3000);
    expect(n(`${start}G00 X10.\nG97\nG50 S4000`)).toBe(3000);
  });
  it("oś bez limitu G50 nie daje liczby", () => {
    const bez = tok("G96 S200 M03\nG00 X0. Z2.\nG97").final!;
    expect(opisObrotow(obroty(bez, 0))).toMatchObject({ n: "—", uwaga: "oś, brak limitu G50" });
  });
  it("powrót do G96 bez S przywraca 200 m/min i limit, także po G97 z jawnym S", () => {
    for (const g97 of ["G97", "G97 S800"]) {
      expect(tok(`${start}${g97}\nG96`).final, g97).toMatchObject({ css: 200 });
      expect(n(`${start}${g97}\nG96\nG00 X100.`), g97).toBeCloseTo(636.62, 1);
      expect(n(`${start}${g97}\nG96\nG00 X10.`), g97).toBe(3000);
    }
  });
  it("posuw na obrót i czas liczą się z przeliczonych obrotów", () => {
    const p = tok(`${start}G97\nG01 X60.`), sg = p.segments.at(-1)!;
    expect(segSeconds(sg, p)).toBeCloseTo((5 / (0.2 * 1273)) * 60, 6);
  });
  it("krok, cofnięcie i skok przez przełączenie dają ten sam odczyt", () => {
    const p = tok(`${start}G97\nG01 X60.\nG00 X100.`), L = p.segments.map(playLength), M = marks(p);
    const po = M.length - 2, ln = p.segments.at(-2)!.line;
    expect(odczyt(p, M[po]).n).toEqual(["n 1273 obr/min (z G96)"]);
    expect(odczyt(p, progressAfterLine(p.segments, L, ln)).n).toEqual(odczyt(p, M[po]).n);
    expect(odczyt(p, M[po - 1]).n[0]).toBe("G96 vc 200 m/min");
  });
  it("cale: 300 ft/min na 2 calach", () => expect(tok("G20 G99\nG96 S300 M03\nG00 X2. Z0.1\nG97").final!.spindle).toBe(573));
});

describe("czas ruchu przy G96", () => {
  const czas = (src: string) => { const p = tok(src); return p.segments.filter((s) => s.kind === "linear").map((s) => segSeconds(s, p)); };
  it("planowanie Ø100 do osi: 12,31 s z limitem 3000, 15 s przy G97 S1000 (raport 06.04)", () => {
    expect(czas("G99\nG50 S3000\nG96 S200 M03\nG00 X100. Z0.\nG01 X0. F0.2")[0]).toBeCloseTo(12.311, 2);
    expect(czas("G99\nG97 S1000 M03\nG00 X100. Z0.\nG01 X0. F0.2")[0]).toBeCloseTo(15, 6);
  });
  it("przejścia Ø56, Ø52 i Ø51 z raportu 06.08: 41,44 s", () => {
    const t = czas(mdxSim("content/technologia/obliczenia/dobor-parametrow-toczenia.mdx"));
    expect(t.reduce((a, b) => a + b, 0)).toBeCloseTo(41.44, 1);
  });
  it("przejazd przez oś liczy obie strony", () => {
    const [a] = czas("G99\nG50 S3000\nG96 S200 M03\nG00 X100. Z0.\nG01 X-1.6 F0.2");
    expect(a).toBeCloseTo(12.311 + (0.8 / (0.2 * 3000)) * 60, 2);
  });
  it.each(TOKARSKIE)("$nazwa: podsumowanie i czas programu z jednego rachunku", ({ src }) => {
    const p = tok(src), s = computeStats(p);
    // program.seconds obejmuje też pierwszy dojazd z nieznanego miejsca (nierysowany)
    expect(p.seconds).toBeGreaterThanOrEqual(s.seconds - 1e-6); expect(p.seconds - s.seconds).toBeLessThan(1);
  });
});
