import { describe, expect, it } from "vitest";
import { buildup } from "@/content/nauka/buildup";
import { t0_3 } from "@/content/nauka/t0-3";
import { t1_1 } from "@/content/nauka/t1-1";
import { t1_2 } from "@/content/nauka/t1-2";
import { t1_3 } from "@/content/nauka/t1-3";
import { t2_1 } from "@/content/nauka/t2-1";
import { t2_2 } from "@/content/nauka/t2-2";
import { t2_3 } from "@/content/nauka/t2-3";
import { t3_1 } from "@/content/nauka/t3-1";
import { t3_2 } from "@/content/nauka/t3-2";
import { t3_3 } from "@/content/nauka/t3-3";
import { PROGRAMS } from "@/content/programy";
import { konturStopnia, luk, poprawnyKod, promienBezKorekcji, punktyLuku, STOPIEN, type Naroze, type Ruch } from "@/lib/kierunek-luku";
import type { LessonDoc } from "@/lib/lesson";
import { MATERIALS } from "@/lib/machining";
import { parseProgram } from "@/lib/parser";
import { katPomocniczy, OSTRZA, ostrzeNad, posuwGraniczny, rtWzor, slad } from "@/lib/slad-noza";

const tekst = (x: unknown) => JSON.stringify(x);
const rozwiazanie = (d: LessonDoc) => { const z = d.practice.find((p) => p.kind === "task"); if (z?.kind !== "task") throw new Error(d.id); return z.solution; };
const LEKCJE = [t1_1, t1_2, t1_3, t2_1, t2_2, t2_3, t3_1, t3_2, t3_3];
const stal = MATERIALS.find((m) => m.id === "42crmo4")!;
/** tokarka: X w programie jako średnica, w odcinkach jako promień */
const parse = (src: string) => parseProgram(src, { diameterX: true });
const vc = (d: number, n: number) => (Math.PI * d * n) / 1000;

describe("programy lekcji T1–T3", () => {
  it.each(LEKCJE.map((d) => [d.id, d] as const))("%s: nóż i ograniczenie obrotów przed ruchem, jedno zakończenie", (_, d) => {
    const l = rozwiazanie(d).trimEnd().split("\n"), i = (w: string) => l.findIndex((x) => x.startsWith(w)), ruch = l.findIndex((x) => /^G0[01] /.test(x));
    expect(i("T0")).toBeGreaterThan(i("G54")); expect(i("G50 S3000")).toBeLessThan(i("G96")); expect(i("G96")).toBeLessThan(ruch); expect(i("T0")).toBeLessThan(ruch);
    expect(l.slice(-5)).toEqual(["M09", "M05", "G28 U0.", "G28 W0.", "M30"]);
  });
  it("ruch szybki wzdłuż osi za czołem przebiega co najmniej 1 mm nad prętem ⌀40", () => {
    let ile = 0;
    for (const d of LEKCJE) for (const s of parse(rozwiazanie(d)).segments) if (s.kind === "rapid" && !s.ref && Math.min(s.from.z, s.to.z) < 0 && s.from.z !== s.to.z) { ile++; expect(Math.min(s.from.x, s.to.x) * 2, `${d.id}: ${tekst(s.from)}`).toBeGreaterThanOrEqual(42); }
    expect(ile).toBeGreaterThanOrEqual(6);
  });
  it("T1.2: przyrosty dają ten sam tor co współrzędne absolutne z podsumowania", () => {
    const tor = (src: string) => parse(src).segments.map((s) => [s.kind, s.to.x, s.to.z].join(" ")), abs = rozwiazanie(t1_2).replace("G01 U-8. F0.2\nW-57.\nU6.\nG00 W57.", "G01 X36. F0.2\nZ-55.\nX42.\nG00 Z2.");
    expect(abs).not.toContain("W-57."); expect(tor(rozwiazanie(t1_2))).toEqual(tor(abs));
  });
  it("prędkości skrawania i posuwy mieszczą się w zakresie kalkulatora dla 42CrMo4 ulepszonej", () => {
    expect(stal.vcTurn).toEqual([190, 260]);
    for (const d of LEKCJE) for (const m of rozwiazanie(d).matchAll(/G96 S(\d+)/g)) { expect(Number(m[1])).toBeGreaterThanOrEqual(stal.vcTurn[0]); expect(Number(m[1])).toBeLessThanOrEqual(stal.vcTurn[1]); }
    expect(tekst(t2_2.theory)).toContain("190–260 m/min");
    for (const d of LEKCJE) for (const m of rozwiazanie(d).matchAll(/F(0\.\d+)/g)) expect(Number(m[1]), d.id).toBeLessThanOrEqual(stal.fTurn[1]);
  });
  it("materiał jest w nagłówku programu wałka, a symulator nadal czyta z niego średnicę", () => {
    const n = "(SUROWKA: PRET FI40 42CRMO4, WYSIEG 70)";
    expect(buildup.toczenie.lines.map((l) => l.code)).toContain(n); expect(PROGRAMS.find((p) => p.slug === "walek-gcat")!.src).toContain(n);
  });
});

describe("rachunki lekcji", () => {
  it("T1.1: powrót z posuwem trwa ok. 11 s", () => {
    const n = (1000 * 200) / (Math.PI * 42); expect(Math.round(n)).toBe(1516); expect(Math.round((57 / (0.2 * n)) * 60)).toBe(11); expect(tekst(t1_1.practice)).toContain("ok. 11 s");
  });
  it("T2.1: poprawka dodaje się do zużycia", () => {
    expect(0 + (30 - 30.04)).toBeCloseTo(-0.04, 9); expect(-0.04 + (30 - 29.97)).toBeCloseTo(-0.01, 9); expect(-0.02 + (25 - 25.06)).toBeCloseTo(-0.08, 9);
  });
  it("T2.2: obroty i średnica graniczna", () => {
    const n = (v: number, d: number) => Math.round((1000 * v) / (Math.PI * d)), D = (v: number, m: number) => Math.round((10 * 1000 * v) / (Math.PI * m)) / 10;
    expect([n(200, 40), n(200, 20), n(200, 44), n(200, 50), n(180, 30)]).toEqual([1592, 3183, 1447, 1273, 1910]); expect([D(200, 3000), D(200, 2000), D(150, 2500)]).toEqual([21.2, 31.8, 19.1]);
    expect(vc(40, 1592)).toBeCloseTo(200, 0);
  });
  it("T3.2: głębokości przejść z tabeli, siła i moc przy 5 mm na stronę", () => {
    const d = [40, 36.4, 32, 30.4, 25.5, 20.4], ap = d.slice(1).map((x, i) => Math.round(((d[i] - x) / 2) * 100) / 100);
    expect(ap).toEqual([1.8, 2.2, 0.8, 2.45, 2.55]); expect(Math.max(...ap)).toBeLessThanOrEqual(2.6);
    for (const x of ap) expect(tekst(t3_2.theory)).toContain(`${String(x).replace(".", ",")} mm`);
    const F = stal.kc1 * 0.3 ** -stal.mc! * 5 * 0.3; expect(F / 1000).toBeCloseTo(3.5, 1); expect((F * 200) / 60000).toBeCloseTo(11.5, 1); expect(tekst(t3_2.pitfalls)).toContain("ok. 3,5 kN, a moc ok. 11,5 kW");
  });
  it("T3.1: odstęp od szczęk", () => { expect(70 - 54.8).toBeCloseTo(15.2, 9); expect(60 - 54.8).toBeCloseTo(5.2, 9); });
});

describe("poprawki P0 z przeglądu 30.12.2026", () => {
  it("pręt wysunięty dalej kończy się kolizją, a nie skrawaniem w powietrzu", () => { expect(tekst(t0_3.pitfalls)).toMatch(/8 mm w głębi pręta[^"]*kolizją/); expect(tekst(t0_3)).not.toContain("w powietrzu"); });
  it("pomiar średnicy: odjazd tylko w Z i zatrzymane wrzeciono", () => { const t = tekst(t0_3.theory); expect(t).toContain("tylko w osi Z. Współrzędna X musi pozostać bez zmian"); expect(t.indexOf("zatrzymuje wrzeciono")).toBeLessThan(t.indexOf("Zmierzoną średnicę wpisuje")); });
  it("odjazd w Z nie grozi uderzeniem w stopień po stronie uchwytu", () => {
    const q = t1_3.practice.flatMap((p) => (p.kind === "drill" ? p.questions : [])).find((x) => x.kind === "choice" && x.q.includes("G28 W0."));
    expect(q?.kind === "choice" && q.options[q.answer]).toBe("ostrze przesunie się po obrobionej średnicy");
  });
  it("T3.1: pytanie o następny blok ma jedną poprawną odpowiedź", () => {
    const q = t3_1.practice.flatMap((p) => (p.kind === "drill" ? p.questions : [])).find((x) => x.kind === "choice");
    expect(q?.kind === "choice" && q.options.filter((o) => o.startsWith("`G01"))).toEqual(["`G01 X42.`"]);
  });
});

describe("ślad noża (T2.3)", () => {
  const kp = katPomocniczy(OSTRZA.cnmg);
  it("do posuwu granicznego Rt zgadza się ze wzorem, dalej jest mniejsze", () => {
    expect(kp).toBe(5); expect(katPomocniczy(OSTRZA.vbmt)).toBe(52); expect(posuwGraniczny(0.8, kp)).toBeCloseTo(0.139, 3);
    for (const [f, r] of [[0.1, 0.4], [0.1, 0.8], [0.15, 0.4], [0.3, 0.8]]) { const s = slad(f, r, 52); expect(s.pomocnicza).toBe(false); expect(s.rt / rtWzor(f, r)).toBeGreaterThan(0.99); expect(s.rt / rtWzor(f, r)).toBeLessThan(1.05); expect(s.ra / s.rt).toBeCloseTo(0.256, 2); }
    for (const f of [0.2, 0.3, 0.4]) { const s = slad(f, 0.8, kp); expect(s.pomocnicza).toBe(true); expect(s.rt).toBeLessThan(rtWzor(f, 0.8)); }
  });
  it("Rt z krawędzią pomocniczą zgadza się ze wzorem zamkniętym", () => {
    const k = (kp * Math.PI) / 180, r = 0.8;
    for (const f of [0.2, 0.3, 0.4]) expect(slad(f, r, kp).rt).toBeCloseTo(r * (1 - Math.cos(k)) + f * Math.sin(k) * Math.cos(k) - Math.sin(k) * Math.sqrt(2 * f * r * Math.sin(k) - f * f * Math.sin(k) ** 2), 5);
  });
  it("liczby w tekście", () => {
    const t = tekst(t2_3.theory); expect((slad(0.3, 0.8, kp).rt * 1000).toFixed(1)).toBe("11.4"); expect((rtWzor(0.3, 0.8) * 1000).toFixed(1)).toBe("14.1"); expect(t).toContain("ok. 11,4 µm zamiast 14,1 µm"); expect(t).toContain("ok. 0,14 mm/obr");
  });
  it("zarys ostrza jest ciągły na granicy naroża i krawędzi", () => { const xs = 0.8 * Math.sin((5 * Math.PI) / 180); expect(ostrzeNad(xs + 1e-6, 0.8, 5)).toBeCloseTo(ostrzeNad(xs - 1e-6, 0.8, 5), 6); });
});

describe("kierunek łuku (T3.3)", () => {
  it("tabela z lekcji", () => {
    const k = (n: Naroze, r: Ruch) => poprawnyKod(n, r);
    expect([k("wklesle", "do-uchwytu"), k("wklesle", "od-uchwytu"), k("wypukle", "do-uchwytu"), k("wypukle", "od-uchwytu")]).toEqual(["G02", "G03", "G03", "G02"]);
  });
  it("łuk ma promień R i kończy się w punkcie z bloku, a zły kod wygina go na drugą stronę", () => {
    for (const n of ["wklesle", "wypukle"] as const) for (const r of ["do-uchwytu", "od-uchwytu"] as const) for (const kod of ["G02", "G03"] as const) {
      const l = luk(n, r, kod), p = punktyLuku(l);
      for (const [q, w] of [[p[0], l.a], [p[24], l.b]]) { expect(q[0]).toBeCloseTo(w[0], 9); expect(q[1]).toBeCloseTo(w[1], 9); }
      for (const q of p) expect(Math.hypot(q[0] - l.srodek[0], q[1] - l.srodek[1])).toBeCloseTo(STOPIEN.R, 9);
      // parser liczy ten sam łuk
      const s = parse(`G18 G99\nG00 X${2 * l.a[1]}. Z${l.a[0]}.\n${l.blok} F0.1`).segments.at(-1)!;
      if (s.kind !== "arc") throw new Error(l.blok);
      expect([s.center.z, s.center.x].map((v) => Math.round(v * 1e6) / 1e6)).toEqual(l.srodek);
      expect(l.skutek).toBe(l.dobrze ? "zgodny" : n === "wklesle" ? "zostaje" : "wcina");
    }
    expect(konturStopnia(-15, -45).at(-1)).toEqual([-45, 25]);
  });
  it("promienie bez korekcji ostrza", () => {
    expect(promienBezKorekcji("wklesle", 1, 0.4)).toBeCloseTo(1.4, 9); expect(promienBezKorekcji("wypukle", 0.5, 0.4)).toBeCloseTo(0.1, 9); expect(promienBezKorekcji("wypukle", 2, 0.8)).toBeCloseTo(1.2, 9);
    expect(tekst(t3_3.theory)).toContain("R1,4");
  });
});
