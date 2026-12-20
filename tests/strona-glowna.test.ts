import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { liczba, obrotyPosuw, pozycja, szukajKodu } from "@/components/pulpit/rachunki";
import { pasWydawcow, wydawca } from "@/components/pulpit/wydawcy";
import { sources } from "@/content/nauka/sources";
import { HOME_DEMO } from "@/content/homeDemo";
import { KORPUS, WALEK } from "@/content/heroDetale";
import { heroDetale } from "@/components/pulpit/heroData";
import { PLYTKA, POLF, SKRAWANIE } from "@/components/pulpit/drogaData";
import { gcodes } from "@/lib/gcodes";
import { noweArtykuly, obszarDzialu } from "@/lib/technologia";

describe("strona główna — widżety", () => {
  it("liczba: przecinek, kropka, minus; śmieci = null", () => {
    expect([liczba("0,05"), liczba("-0.04"), liczba("−3"), liczba(" 12 ")]).toEqual([0.05, -0.04, -3, 12]);
    for (const s of ["", "a", "1,2,3", "-", "1e3"]) expect(liczba(s), s).toBeNull();
  });
  it("obroty i posuw: Vc 120, D 10, fz 0,05, z 4; brak danych = null", () => {
    const w = obrotyPosuw(120, 10, 0.05, 4)!;
    expect(w.n).toBeCloseTo(3819.7, 1); expect(w.vf).toBeCloseTo(763.9, 1);
    expect(obrotyPosuw(120, 0, 0.05, 4)).toBeNull(); expect(obrotyPosuw(-1, 10, 0.05, 4)).toBeNull(); expect(obrotyPosuw(120, 10, null, 4)!.vf).toBeNull();
  });
  it("pozycja: 0,03 i −0,04 daje ⌀0,10; granica zalicza się do tolerancji", () => {
    expect(pozycja(0.03, -0.04, 0.2)).toEqual({ p: expect.closeTo(0.1, 9), ok: true });
    expect(pozycja(0.03, 0.04, 0.1)!.ok).toBe(true); expect(pozycja(0.03, 0.04, 0.09)!.ok).toBe(false);
    expect(pozycja(0.03, 0.04, null)!.ok).toBeNull(); expect(pozycja(null, 0, 0.1)).toBeNull();
  });
  it("szukanie kodu: zapis skrócony, zakres G54–G59, słowo bez polskich znaków", () => {
    const s = (q: string) => szukajKodu(gcodes, q).map((x) => x.slug);
    expect(s("g2")).toEqual(["g02"]); expect(s("G 02")).toEqual(["g02"]); expect(s("G56")).toEqual(["g54-g59"]); expect(s("m8")).toEqual(["m08-m09"]); expect(s("G41")).toContain("g40-g42");
    expect(s("gwint").length).toBeGreaterThan(0); expect(s("ŁUK")).toEqual(s("luk")); expect(s("")).toEqual([]); expect(s("xyz123")).toEqual([]);
  });
});

describe("strona główna — listy", () => {
  it("pas wydawców: firmy, normy i uczelnie, bez nazwisk", () => {
    expect(wydawca("Marta Bogdan-Chudy, Politechnika Opolska")).toBe("Politechnika Opolska"); expect(wydawca("W. Grzesik (Politechnika Opolska), Mechanik")).toBe("Politechnika Opolska");
    expect(wydawca("Radosław Morek")).toBeNull(); expect(wydawca("Siemens")).toBe("Siemens Sinumerik");
    const p = pasWydawcow(Object.values(sources).map((s) => s.author));
    expect(p[0]).toBe("Sandvik Coromant"); expect(new Set(p).size).toBe(p.length); expect(p).toContain("Politechnika Opolska");
    for (const a of p) expect(a, a).not.toMatch(/Wikipedia|Chudy|Morek|Pieśko|^[A-Z]\. |\d{4}/);
  });
  it("nowe artykuły: sześć, oba obszary, najwyżej dwa z działu, od najnowszych", () => {
    const n = noweArtykuly(6), ile = (f: (a: (typeof n)[number]) => string) => Math.max(...Object.values(Object.groupBy(n, f)).map((x) => x!.length));
    expect(n).toHaveLength(6); expect(ile((a) => a.dzial)).toBeLessThanOrEqual(2); expect(new Set(n.map((a) => obszarDzialu(a.dzial))).size).toBe(2);
    for (let i = 1; i < n.length; i++) expect(n[i].dodano <= n[i - 1].dodano).toBe(true);
  });
  it("odnośniki modeli na żywo prowadzą do artykułów", () => {
    const h = [...readFileSync("src/components/pulpit/ModeleZywe.tsx", "utf8").matchAll(/href: "\/pomiar\/([^"]+)"/g)].map((m) => m[1]);
    expect(h).toHaveLength(2); for (const x of h) expect(existsSync(`content/technologia/${x}.mdx`), x).toBe(true);
  });
});

describe("strona główna — uwagi raportu 01", () => {
  it("programy Fanuc: każdy wymiar ma kropkę (3401#0 DPI)", () => {
    for (const p of [HOME_DEMO, WALEK, KORPUS]) for (const l of p.split("\n").filter((x) => !x.startsWith("("))) for (const m of l.matchAll(/\b[XYZRIJK](-?[\d.]+)/g)) expect(m[1], l).toContain(".");
  });
  it("uzgodniony nagłówek i podpis", () => {
    const s = readFileSync("src/app/page.tsx", "utf8");
    expect(s).toContain("Nauka, symulacja i technologia obróbki CNC."); expect(s).toContain("Naucz się programować obrabiarki CNC, dobierać narzędzia i parametry skrawania oraz sprawdzać dokładność wykonania części. Korzystaj z interaktywnych modeli, kalkulatorów i symulatora G-kodu.");
  });
  it("gwint: bez „jednej nitki na przejście”", () => { for (const k of szukajKodu(gcodes, "gwint")) expect(k.short).not.toMatch(/nitka gwintu/); });
  it("półfabrykat w scenie mocowania ten sam co w oknie programu, naddatek równy ae", () => {
    const s = heroDetale()[0].stock; expect([s.x1 - s.x0, s.y1 - s.y0]).toEqual([POLF.w, POLF.h]); expect((POLF.w - PLYTKA.w) / 2).toBe(POLF.nadd); expect(SKRAWANIE.ae).toBe(POLF.nadd);
  });
});
