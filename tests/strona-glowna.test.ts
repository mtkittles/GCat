import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import KodRys, { KODY_Z_RYSUNKIEM } from "@/components/pulpit/KodRys";
import { KONTUR, PodgladCnc, PodgladPomiar, PodgladTech } from "@/components/pulpit/podglady";
import { liczba, obrotyPosuw, pozycja, szukajKodu, zapisKodu } from "@/components/pulpit/rachunki";
import { najmocniejsi, pasWydawcow, wydawca } from "@/components/pulpit/wydawcy";
import { sources } from "@/content/nauka/sources";
import { HOME_DEMO } from "@/content/homeDemo";
import { KORPUS, WALEK } from "@/content/heroDetale";
import { gcodes } from "@/lib/gcodes";
import { noweArtykuly, obszarDzialu } from "@/lib/technologia";

describe("strona główna — widżety", () => {
  it("liczba: przecinek, kropka, minus; śmieci = null", () => {
    expect([liczba("0,05"), liczba("-0.04"), liczba("−3"), liczba(" 12 ")]).toEqual([0.05, -0.04, -3, 12]);
    for (const s of ["", "a", "1,2,3", "-", "1e3"]) expect(liczba(s), s).toBeNull();
  });
  it("obroty i posuw: vc 120, D 10, fz 0,05, z 4; brak danych = null", () => {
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
});

describe("strona główna — paczka 7 audytu", () => {
  const strona = readFileSync("src/app/page.tsx", "utf8"), plik = (n: string) => readFileSync(`src/components/pulpit/${n}`, "utf8");
  it("ruch sam gra tylko na ekranie, da się go zatrzymać i wyłączyć (decyzja Łukasza 2026-12-29)", () => {
    for (const n of ["DrogaDetalu.tsx", "HeroWindow.tsx"]) { expect(plik(n), n).toContain("inView && gra"); expect(plik(n), n).toContain("ruch || recznie"); expect(plik(n), n).toMatch(/"Zatrzymaj" : "Odtwórz"/); }
    expect(plik("podglady.tsx").match(/useLive<SVGSVGElement>\(\)/g)).toHaveLength(3); expect(plik("podglady.tsx")).not.toMatch(/setInterval|<animate/);
    expect(strona).not.toMatch(/obszary\/previews|Marquee|Reveal/);
  });
  it("karta Programowanie CNC: bloki konturu zgodne z programem pokazowym", () => {
    const linie = HOME_DEMO.split("\n"), od = linie.indexOf(KONTUR[0].kod); expect(od).toBeGreaterThan(0);
    expect(KONTUR.map((o) => o.kod)).toEqual(linie.slice(od, od + 8)); KONTUR.forEach((o, i) => { expect(o.b, o.kod).toEqual(KONTUR[(i + 1) % 8].a); if (o.s) expect(Math.hypot(o.a[0] - o.s[0], o.a[1] - o.s[1])).toBe(11); });
  });
  it("karty działów nie powtarzają skrótów z „Od czego zacząć”", () => { expect(strona).not.toContain("skroty"); expect(strona.match(/\/symulator"/g) ?? []).toHaveLength(0); });
  it("rysunki kart: napisy co najmniej 14 jednostek (16 z klasy pg-kod), bez rozmiarów wpisanych ręcznie", () => {
    for (const C of [PodgladCnc, PodgladTech, PodgladPomiar]) {
      const h = renderToStaticMarkup(createElement(C)); expect(h).not.toMatch(/font-size/); for (const m of h.matchAll(/<text/g)) expect(h.lastIndexOf('class="pv-code pg-kod', m.index)).toBeGreaterThan(0);
    }
    expect(renderToStaticMarkup(createElement(PodgladTech))).toContain("nt-rowek"); const css = readFileSync("src/app/pulpit.css", "utf8"); expect(css).toMatch(/\.pg-kod text \{ font-size: 16px/); expect(css).toMatch(/\.pg-bloki text \{ font-size: 15\.2px/);
  });
  it("źródła: najwyżej 12 najczęściej cytowanych wydawców, bez czasopism", () => {
    const n = najmocniejsi(Object.values(sources).map((s) => s.author)); expect(n.length).toBeLessThanOrEqual(12); expect(n.slice(0, 3)).toEqual(["Sandvik Coromant", "Mitsubishi Materials", "ISCAR"]);
    expect(n).toEqual(expect.arrayContaining(["ISO", "Politechnika Rzeszowska", "FANUC"])); expect(n.join()).not.toMatch(/Magazine|Machine Shop/);
  });
  it("„Co robi ten kod?”: rysunek dla istniejących kart, dla pozostałych fragment programu z tym kodem", () => {
    for (const s of KODY_Z_RYSUNKIEM) expect(gcodes.some((g) => g.slug === s), s).toBe(true);
    for (const g of gcodes) {
      const z = zapisKodu(g.code, g.example ?? "", g.syntax.fanuc || g.syntax.sinumerik); expect(z.length, g.code).toBeLessThanOrEqual(3);
      if (!KODY_Z_RYSUNKIEM.includes(g.slug)) expect(z.length, g.code).toBeGreaterThan(0);
      expect(renderToStaticMarkup(createElement(KodRys, { slug: g.slug, zapis: z })), g.code).not.toBe("");
    }
    expect(zapisKodu("G04", "G01 Z-6 F80\nG04 X0.1 (postoj)\nG00 Z50")).toEqual(["G01 Z-6 F80", "G04 X0.1", "G00 Z50"]); expect(zapisKodu("G4", "G40 G49")).toEqual([]); expect(zapisKodu("G43 G44 G49", "G40 G49 G80\nG54\nG00 G43 H1 Z50.")[1]).toContain("G43"); expect(zapisKodu("G85", "G01 Z0", "G85 X_ Y_")).toEqual(["G85 X_ Y_"]);
  });
  it("tytuły bez haseł", () => { for (const t of ["zanim przeczytasz", "zanim trafi", "co dokładnie", "co ma wyjść", "czy się udało"]) expect(strona + plik("ModeleZywe.tsx") + plik("DrogaDetalu.tsx")).not.toContain(t); });
});
