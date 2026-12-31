import { describe, expect, it } from "vitest";
import { buildup } from "@/content/nauka/buildup";
import { sources } from "@/content/nauka/sources";
import { t4_1 } from "@/content/nauka/t4-1";
import { t4_2 } from "@/content/nauka/t4-2";
import { t5_1 } from "@/content/nauka/t5-1";
import { t5_2 } from "@/content/nauka/t5-2";
import { t5_3 } from "@/content/nauka/t5-3";
import { t6_1 } from "@/content/nauka/t6-1";
import { t6_2 } from "@/content/nauka/t6-2";
import { t7_1 } from "@/content/nauka/t7-1";
import { t7_2 } from "@/content/nauka/t7-2";
import { t8_1 } from "@/content/nauka/t8-1";
import { t9_1 } from "@/content/nauka/t9-1";
import { PROGRAMS } from "@/content/programy";
import type { LessonDoc } from "@/lib/lesson";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { GWINT, glebokosciG76, glebokosciSandvik, glebokosciStale, przekroje } from "@/lib/przejscia-gwintu";
import { poprawneZ, PODCIECIE, rowek } from "@/lib/rowek-naroze";
import { ocena, warstwy } from "@/lib/warstwy-g71";

const tekst = (x: unknown) => JSON.stringify(x);
const rozwiazanie = (d: LessonDoc) => { const z = d.practice.find((p) => p.kind === "task"); if (z?.kind !== "task") throw new Error(d.id); return z.solution; };
const LEKCJE = [t4_1, t4_2, t5_1, t5_2, t5_3, t6_1, t6_2, t7_1, t7_2, t8_1, t9_1];
/** tokarka: X w programie jako średnica, w odcinkach jako promień */
const parse = (src: string) => parseProgram(src, { diameterX: true });
/** odcinki toru, które wykonuje blok zaczynający się od `w` */
const blok = (src: string, w: string) => parse(src).lines[src.split("\n").findIndex((l) => l.startsWith(w))].segments;
const walek = PROGRAMS.find((p) => p.slug === "walek-gcat")!.src;
/** program wałka po całej ścieżce: linie z `buildup`, które zostają do końca */
const gotowy = buildup.toczenie.lines.filter((l) => !l.until).map((l) => l.code);

describe("grafiki T5.1, T6.1 i T7.1 a symulator", () => {
  it.each([[2, 42], [1.5, 42], [2, 40], [3, 44], [2, 38]])("G71 U%s z X%s: te same przejścia co w parserze", (U, X) => {
    const adres = Number.isInteger(U) ? `${U}.` : String(U);
    const src = rozwiazanie(t5_1).replace("G00 X42.\nG71 U2. R0.5", `G00 X${X}.\nG71 U${adres} R0.5`);
    expect(src).toContain(`G71 U${adres}`);
    const s = blok(src, "G71 P");
    // przejście zgrubne: ruch roboczy równolegle do osi, który zaczyna się na Z punktu początkowego
    const przejscia = s.filter((q) => q.kind === "linear" && q.from.x === q.to.x && Math.abs(q.from.z - 2) < 0.2).map((q) => [q.to.x, q.to.z]);
    const w = warstwy(U, X);
    expect(przejscia.length).toBeGreaterThanOrEqual(w.length);
    w.forEach((q, i) => { expect(przejscia[i][0]).toBeCloseTo(q.r, 2); expect(Math.abs(przejscia[i][1] - q.z), `przejście ${i + 1}`).toBeLessThan(0.35); });
  });
  it("pierwsza warstwa zależy od punktu początkowego", () => {
    expect(ocena(2, 42)).toEqual({ ap: 1, ocena: "mniejsza" }); expect(ocena(2, 40)).toEqual({ ap: 2, ocena: "zadana" });
    expect(ocena(2, 44).ocena).toBe("powietrze"); expect(ocena(2, 38).ocena).toBe("przeciazona");
  });
  it("podcięcie: naroże pomiaru przesuwa rowek o szerokość noża", () => {
    expect(rowek(-19, "lewe")).toMatchObject({ od: -20, do: -16, skutek: "dobrze" }); expect(rowek(-19, "prawe")).toMatchObject({ od: -23, do: -19, przesuniecie: -3, skutek: "stopien" });
    for (const n of ["lewe", "prawe"] as const) expect(rowek(poprawneZ(n), n).skutek).toBe("dobrze");
    expect(tekst(t6_1)).toContain(`szerokość ${PODCIECIE.noz} mm`);
  });
  it("G76: głębokości z rachunku i z parsera są takie same", () => {
    const g = glebokosciG76(0.3), x = blok(rozwiazanie(t7_1), "G76 X").filter((s) => s.kind !== "rapid" && s.to.z < -16).map((s) => s.to.x), rozne = x.filter((v, i) => i === 0 || Math.abs(v - x[i - 1]) > 1e-6);
    expect(rozne.map((v) => v.toFixed(2))).toEqual(g.map((v) => (10 - v).toFixed(2)));
    expect(g).toHaveLength(10); expect(tekst(t7_1)).toContain("10 przejść");
  });
  it("G76: początek przejść przesuwa się z głębokością, bo dosuw jest wzdłuż boku zarysu", () => {
    const z = blok(rozwiazanie(t7_1), "G76 X").filter((s) => s.kind !== "rapid" && s.to.z < -16).map((s) => s.from.z);
    expect(new Set(z.map((v) => v.toFixed(3))).size).toBeGreaterThan(5);
  });
  it("stałe wejścia dają trzeci wiór pięć razy większy, a wejścia cyklu utrzymują przekrój", () => {
    const st = przekroje(glebokosciStale(0.3)), cy = przekroje(glebokosciG76(0.3)).slice(0, 8);
    expect(st[2] / st[0]).toBeCloseTo(5, 6); expect(tekst(t7_2.pitfalls)).toContain("pięć razy większy");
    for (const p of cy) expect(p / cy[0]).toBeCloseTo(1, 4);
  });
});

describe("rachunki lekcji T4–T9", () => {
  it("T4: odchyłki fazy 45° i skutki błędnych wpisów", () => {
    const k = Math.SQRT2 - 1;
    expect((k * 0.8).toFixed(2)).toBe("0.33"); expect((k * 0.4).toFixed(2)).toBe("0.17"); expect((k * 1.2).toFixed(2)).toBe("0.50");
    // T = 2 zamiast 3: środek naroża po drugiej stronie P, przesunięcie w osi X o 2 · rε, w średnicy 4 · rε
    expect(4 * 0.4).toBeCloseTo(1.6, 9); expect(tekst(t4_2)).toContain("średnice większe o 1,6 mm");
  });
  it("T6.2: obroty wiertła i stożek wierzchołka", () => {
    expect(Math.round((1000 * 16) / (Math.PI * 8))).toBe(637); expect(Math.round((Math.PI * 8 * 600) / 1000)).toBe(15);
    const st = 4 / Math.tan((59 * Math.PI) / 180); expect(st.toFixed(1)).toBe("2.4"); expect((-15 + st).toFixed(1)).toBe("-12.6");
    for (const w of ["637", "ok. 15 m/min", "Z−12,6"]) expect(tekst(t6_2), w).toContain(w);
  });
  it("T7.1: wysokość zwoju, rdzeń i prędkość osi", () => {
    expect((0.6134 * 1.5).toFixed(2)).toBe("0.92"); expect((20 - 2 * 0.92).toFixed(2)).toBe("18.16"); expect((0.6134 * 1.75).toFixed(2)).toBe("1.07"); expect((0.6134 * 2).toFixed(2)).toBe("1.23");
    expect(1200 * GWINT.P).toBe(1800); expect(Math.round((Math.PI * 20 * 1200) / 1000)).toBe(75);
  });
  it("T7.2: sześć przejść z rozkładu producenta płytek, te same w tabeli i w programie", () => {
    const x = [...rozwiazanie(t7_2).matchAll(/G00 X([\d.]+)\nG32/g)].map((m) => Number(m[1])), g = glebokosciSandvik(6);
    expect(x).toHaveLength(6); x.forEach((v, i) => expect(Math.abs((20 - v) / 2 - g[i]), `przejście ${i + 1}`).toBeLessThan(0.006));
    const tab = t7_2.theory.flatMap((b) => (b.t === "table" && b.head[0] === "Przejście" ? b.rows : []));
    expect(tab.map((r) => Number(String(r[1]).slice(1).replace(",", ".")))).toEqual(x);
    tab.forEach((r, i) => expect(Number(String(r[2]).split(" ")[0].replace(",", ".")), `wejście ${i + 1}`).toBeCloseTo(((i ? x[i - 1] : 20) - x[i]) / 2, 9));
    // pierwsze przejście ma Y = 0,3, dlatego jego wiór jest mniejszy, a drugi większy; od trzeciego przekrój jest stały
    const p = przekroje(g); for (const v of p.slice(2)) expect(v / p[2]).toBeCloseTo(1, 6); expect(p[1] / p[2]).toBeLessThan(1);
  });
  it("T9.1: początek konturu, koniec planowania i pierwsza warstwa z za małego X", () => {
    const src = rozwiazanie(t9_1); expect(26 - 2 * 3.5).toBe(19); expect(src).toContain("N10 G00 X19."); expect(src).toContain("G01 X-0.8 ");
    expect((50 - 39) / 2).toBe(5.5); expect(tekst(t9_1.pitfalls)).toContain("5,5 mm na stronę");
  });
});

describe("programy lekcji T4–T9 i program wałka", () => {
  it("walidator nie ma uwag do rozwiązań i programów z przykładów", () => {
    const zle: string[] = [];
    for (const d of LEKCJE.filter((x) => x.practice.some((p) => p.kind === "task") && x.dialect !== "sinumerik")) for (const i of validate(parse(rozwiazanie(d)))) zle.push(`${d.id} L${i.line + 1}: ${i.msg}`);
    expect(zle).toEqual([]);
  });
  it("korekcja na tokarce może się włączyć ruchem tylko w osi Z, bo Z leży w płaszczyźnie G18, a na frezarce nie", () => {
    const uwagi = (src: string, diameterX: boolean) => validate(parseProgram(src, { diameterX })).filter((i) => i.msg.includes("wyłącznie w osi Z")).length;
    expect(uwagi("G18 G21 G99 G40\nG96 S200 M03\nG00 X64. Z2.\nG41 G00 Z-15.\nG01 X30. F0.1\nG40 G00 X66.\nM30", true)).toBe(0);
    expect(uwagi("G17 G21 G90 G94 G40\nS1000 M03\nG00 X0. Y0. Z5.\nG41 D1 G01 Z-2. F100\nX30.\nG40 X50.\nM30", false)).toBe(1);
  });
  it("wiertło, rowek i gwint są takie same w lekcjach, w programie wałka i w galerii", () => {
    const bloki: [LessonDoc, string[]][] = [
      [t6_1, ["T0303 (NOZ DO ROWKOW 3MM, POMIAR NA LEWYM NAROZU)", "G96 S120 M03", "G00 X22. Z-19.", "G75 R0.5", "G75 X17. Z-20. P1500 Q1000 F0.05"]],
      [t6_2, ["T0505 (WIERTLO FI8 HSS-E)", "G97 S600 M03", "G00 X0. Z2.", "G74 R0.5", "G74 Z-15. Q3000 F0.08"]],
      [t7_1, ["G97 S1200 M03", "G00 X22. Z5.", "G76 P010060 Q50 R0.05", "G76 X18.16 Z-17. P920 Q300 F1.5"]],
    ];
    for (const [d, b] of bloki) for (const l of b) {
      expect(rozwiazanie(d).split("\n"), `${d.id}: ${l}`).toContain(l); expect(gotowy, `wałek: ${l}`).toContain(l); expect(walek.split("\n"), `galeria: ${l}`).toContain(l);
    }
  });
  it("program wałka po ostatniej lekcji = program w galerii", () => { expect(gotowy).toEqual(walek.trimEnd().split("\n")); });
  it("T5.2: kontur w stronę czoła na zewnątrz wykańcza się z G41", () => {
    const l = rozwiazanie(t5_2).split("\n"), g70 = l.findIndex((x) => x.startsWith("G70")); expect(l[g70 - 1]).toMatch(/^G41 G00/); expect(l[g70 + 1]).toMatch(/^G40 G00/);
  });
});

describe("treść po raporcie o języku", () => {
  it("skok i podziałka: gwint jednokrotny ma skok równy podziałce, wielokrotny Ph = z · P", () => {
    expect(tekst(t7_1.theory)).toContain("skok jest równy podziałce P"); expect(tekst(t7_2)).toContain("Skok to krotność razy podziałka");
    for (const d of [t7_1, t7_2]) expect(tekst({ ...d, slug: "" }), d.id).not.toMatch(/gwintowani/iu); // toczenie gwintu, nie gwintowanie (adres zostaje dawny)
  });
  it("zatrzymanie posuwu, powtórzenia podprogramu i MID nie są podane jako reguła dla każdego sterowania", () => {
    expect(tekst(t7_1)).toContain("Inne sterowanie może dokończyć przejście"); expect(tekst(t8_1)).toContain("M98 P33000"); expect(tekst(t5_3)).toContain("_ZSD[0]");
  });
  it("każde źródło lekcji jest w rejestrze", () => { for (const d of LEKCJE) for (const s of d.sources ?? []) expect(sources[s.id], `${d.id}: ${s.id}`).toBeDefined(); });
});
