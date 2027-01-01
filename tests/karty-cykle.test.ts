import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { gcodes } from "@/lib/gcodes";
import { parseProgram } from "@/lib/parser";

/* Raport o języku, paczka 4, część 2: karty korekcji i cykli. */
const plik = (slug: string) => readFileSync(`content/kody/${slug}.mdx`, "utf8");
const karta = (slug: string) => gcodes.find((g) => g.slug === slug)!;
const KARTY = ["g33", "g34", "g40-g42", "g43-g49", "g71-g70", "g76", "g81-g83", "g82", "g85-g86", "g90-g94-t"];
const liczba = (s: string, re: RegExp) => Number(s.match(re)![1]);

describe("przykłady na kartach", () => {
  it("G34: liczba obrotów i skok końcowy zgadzają się z przykładem", () => {
    const p = karta("g34").example, F = liczba(p, /G34 .*F([\d.]+)/), K = liczba(p, /G34 .*K([\d.]+)/);
    const droga = liczba(p, /G00 X\S+ Z([\d.]+)/) - liczba(p, /G34 Z(-[\d.]+)/);
    const n = (-F + Math.sqrt(F * F + 2 * K * droga)) / K; // droga = F·n + K·n²/2
    expect(droga).toBe(65); expect(n).toBeCloseTo(10.4, 1); expect(F + K * n).toBeCloseTo(6.5, 1);
    expect(karta("g34").desc).toContain("65 mm w ok. 10,4 obrotu"); expect(karta("g34").desc).toContain("z 6 mm do ok. 6,5 mm");
  });
  it("G71 i G70: siedem przejść zgrubnych, korekcja G42 włączona przed G70, ten sam program w przykładzie i w symulatorze", () => {
    const p = karta("g71-g70").example, l = p.split("\n").map((x) => x.trim());
    expect(l.indexOf("G42 G00 X62. Z2.")).toBeGreaterThan(l.findIndex((x) => x.startsWith("N200")));
    expect(l.indexOf("G42 G00 X62. Z2.")).toBe(l.indexOf("G70 P100 Q200") - 1);
    const g71 = parseProgram(p, { diameterX: true }).lines.find((x) => x.raw.includes("G71 P100"))!;
    const warstwy = new Set(g71.segments.filter((s) => s.kind === "linear" && Math.abs(s.from.x - s.to.x) < 1e-6).map((s) => +(s.to.x * 2).toFixed(2)));
    expect([58, 54, 50, 46, 42, 38, 34].every((d) => warstwy.has(d))).toBe(true); expect(warstwy.has(30)).toBe(false);
    expect(plik("g71-g70").split(l.join("\n  ")).length - 1).toBe(1);
  });
  it("G82: postój to trzy obroty przy obrotach nawiertaka z kursu, tak samo jak w lekcji F3.5", () => {
    const p = karta("g82").example, n = liczba(p, /^S(\d+)/m), P = liczba(p, /G82 .*P(\d+)/);
    expect((P / 1000) * (n / 60)).toBeCloseTo(3, 6); expect(liczba(p, /G82 .*F(\d+)/)).toBe(36);
    const f35 = readFileSync("src/content/nauka/f3-5.ts", "utf8");
    expect(f35).toContain(`S${n} M03`); expect(f35).toContain(`G04 P${P}`);
    expect(plik("g82")).not.toMatch(/S1800|P100\b|F150/);
  });
  it("G85: przykład używa cyklu, a wycofanie do R jest z posuwem", () => {
    const g85 = parseProgram(karta("g85-g86").example).lines.find((x) => x.raw.includes("G99 G85"))!;
    expect(g85.segments.slice(-2).map((s) => [s.kind, s.to.z])).toEqual([["linear", -20], ["linear", 2]]);
  });
});

describe("fakty na kartach", () => {
  it("G40–G42: warunki zamiast reguł bez źródła", () => {
    const s = plik("g40-g42");
    expect(s).toContain("PS0034"); expect(s).toContain("dłuższy niż promień"); expect(s).toContain("Przy M04 i frezie lewotnącym");
    expect(s).not.toMatch(/1,5 raza|lepszą powierzchnię|domyślny wybór|dwa–trzy bloki/);
  });
  it("G43: powrót i ruch maszynowy w osi Z wyłączają korekcję długości", () => {
    expect(karta("g43-g49").pitfalls.join(" ")).toContain("G28, G30 i G53 w osi Z wyłączają w Fanuc korekcję długości");
  });
  it("G71: warstwy są równoległe do osi Z, nie do konturu", () => { expect(plik("g71-g70")).not.toContain("warstwami wzdłuż konturu"); });
  it("G85 i G86: CYCLE86 nie jest podany jako dokładny odpowiednik G86, a naddatek odsyła do katalogu", () => {
    expect(karta("g85-g86").sinumerik).toContain("bliższy G76 niż G86"); expect(plik("g85-g86")).not.toMatch(/0,2–0,4 mm|0,05–0,12/);
  });
  it("tabela kodów: G82 prowadzi do swojej karty, a toczenie gwintu nie nazywa się gwintowaniem", () => {
    const t = readFileSync("content/reference.json", "utf8");
    expect(t).toMatch(/"Wiercenie z postojem na dnie",\s*"g82"/); expect(t).not.toMatch(/Gwintowanie ze|Tokarka: cykl gwintowania|Anulowanie/);
  });
  it("każda z 10 kart ma źródło i słownictwo z docs/jezyk.md", () => {
    for (const s of KARTY) {
      expect(karta(s).sources?.length, s).toBeGreaterThan(0);
      expect(plik(s), s).not.toMatch(/spiral|helis|czubek|czubk|kasuj|anuluj|zer[ao] detalu|punkt\w* startu|Fanucu|na posuwie/i);
    }
  });
});
