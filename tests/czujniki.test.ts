import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement as h } from "react";
import { describe, expect, it } from "vitest";
import { Tarcza } from "@/components/czujnik/Tarcza";
import { doKoncowki, Dzwigniowy, plytkaOdOsi, Srednicowka, StronaSzczek, Tloczkowy, Zegarowy } from "@/components/fig-czujniki";
import { sources } from "@/content/nauka/sources";
import { cieciwa, CZUJNIK, CZUJNIK_UM, DZWIGNIOWY, katWskazowki, losujOtwor, losujWskazanie, malaWskazowka, naPrzechyle, ocenSrednice, ocenWskazanie, rozklad, SREDNICOWKA, srednicaZeWskazania, wskSrednicowki, zKata } from "@/lib/czujniki";
import { d1Max, d1Min } from "@/lib/otwor-gwint";
import { sprawdzian } from "@/lib/rozwiercanie";
import { decyzja, lamanaGwintu, losujZadanie, M10, OTWOR, SPRAWDZIAN, STALE_IT7, szczekowy, tloczkowy, WALEK, wynikStron } from "@/lib/sprawdziany";

/* Czujniki, średnicówka i sprawdziany (audyt, paczka 5b): rachunki porównane ze źródłami i zgodność liczb w artykułach. */
const art = (n: string) => readFileSync(`content/technologia/przyrzady-pomiarowe/${n}.mdx`, "utf8");
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ",");
const ziarno = () => { let z = 0.123; return () => (z = (z * 9301 + 0.49297) % 1); };

describe("czujnik", () => {
  it("wskazówka i rozkład: +1,23 to obrót i 23 działki w prawo, −0,32 to 32 działki w lewo", () => {
    expect(rozklad(1.23)).toEqual({ znak: 1, obroty: 1, dzialki: 23 }); expect(rozklad(-0.32)).toEqual({ znak: -1, obroty: 0, dzialki: 32 });
    expect(katWskazowki(0.25)).toBe(90); expect(katWskazowki(0.05, CZUJNIK_UM.obrot)).toBe(90); expect(malaWskazowka(1.23, 1)).toBeCloseTo(2.23, 9);
  });
  it("wymiary składają się na długość 114 mm z karty, a trzpień mieści pełny zakres", () => {
    expect(CZUJNIK.os + CZUJNIK.obudowa / 2 + CZUJNIK.gora).toBeCloseTo(114, 1);
    expect(doKoncowki(CZUJNIK.zakres)).toBeGreaterThan(CZUJNIK.obudowa / 2 + CZUJNIK.dlTulei + CZUJNIK.koncowka);
  });
  it("mnożniki kąta zgodne z tabelą Mitutoyo, tabela w artykule też", () => {
    const t = art("czujnik-zegarowy");
    for (const [a, m] of [[10, 0.98], [20, 0.94], [30, 0.87], [40, 0.77], [50, 0.64], [60, 0.5]]) expect(Math.abs(zKata(1, a) - m)).toBeLessThan(0.0051);
    for (const [a, m] of [[10, 0.98], [20, 0.94], [30, 0.87], [40, 0.77], [60, 0.5]]) expect(t).toMatch(new RegExp(`\\| ${a}°\\s+\\| ${pl(m, 2)}\\s+\\| ${pl(m / 10, 3)}\\s`));
  });
  it("ocena odczytu ze znakiem", () => {
    const o = (t: string, v: number) => ocenWskazanie(t, v);
    expect(o("+1,23", 1.23)).toBe("ok"); expect(o("−0,32", -0.32)).toBe("ok"); expect(o("-0.32 mm", -0.32)).toBe("ok");
    expect(o("0,32", -0.32)).toBe("znak"); expect(o("0,23", 1.23)).toBe("obrot"); expect(o("0,37", 0.63)).toBe("lustro"); expect(o("0,68", -0.32)).toBe("lustro");
    expect(o("1,24", 1.23)).toBe("sasiad"); expect(o("0,5", 1.23)).toBe("inne"); expect(o("abc", 1.23)).toBe("puste"); expect(o("", 1)).toBe("puste");
  });
  it("losowane wskazanie leży na działce, w zakresie i ma jednoznaczną stronę", () => {
    const los = ziarno();
    for (let i = 0; i < 500; i++) { const v = losujWskazanie(-0.9, 2.9, 0.23, los); expect(v).toBeGreaterThanOrEqual(-0.9); expect(v).toBeLessThanOrEqual(2.9); expect(Math.abs(v * 100 - Math.round(v * 100))).toBeLessThan(1e-6); expect(Math.round(Math.abs(v) * 100) % 50).toBeGreaterThan(2); expect(ocenWskazanie(pl(v, 2), v)).toBe("ok"); }
  });
});

describe("średnicówka", () => {
  it("mniejszy otwór daje plus, a wymiar wraca z odejmowania", () => {
    expect(wskSrednicowki(25.995, 26.001)).toBe(0.006); expect(wskSrednicowki(26.012, 26.001)).toBe(-0.011); expect(srednicaZeWskazania(26.001, -0.011)).toBe(26.012);
  });
  it("w punkcie zwrotnym wskazanie jest największe", () => {
    const w = Array.from({ length: 101 }, (_, i) => wskSrednicowki(26.012, 26.001, (i - 50) / 10)); expect(Math.max(...w)).toBe(w[50]);
    expect(naPrzechyle(26, 3)).toBeCloseTo(26.036, 3); expect(cieciwa(26, 1)).toBeCloseTo(25.923, 3);
  });
  it("zakres czujnika i skok końcówki wystarczają na przechył 5°, a płytka opiera się o otwór", () => {
    expect(Math.abs(wskSrednicowki(26.035, 26, 5))).toBeLessThan(CZUJNIK_UM.zakres / 2); expect(naPrzechyle(26, 15) - 26).toBeLessThan(SREDNICOWKA.skok);
    expect(Math.hypot(plytkaOdOsi(26), SREDNICOWKA.plytka / 2)).toBeCloseTo(13, 9);
  });
  it("ocena wyniku i losowane otwory", () => {
    expect(ocenSrednice("26,012", 26.012, 26.001)).toBe("ok"); expect(ocenSrednice("26,013", 26.012, 26.001)).toBe("ok"); expect(ocenSrednice("25,990", 26.012, 26.001)).toBe("znak");
    expect(ocenSrednice("-0,011", 26.012, 26.001)).toBe("odchylka"); expect(ocenSrednice("26,05", 26.012, 26.001)).toBe("inne"); expect(ocenSrednice("", 26, 26)).toBe("puste");
    const los = ziarno(); let zly = 0, dobry = 0;
    for (let i = 0; i < 400; i++) { const { D, nastawa } = losujOtwor(26, los); expect(Math.abs(D - nastawa)).toBeGreaterThan(0.0034); expect(Math.abs(nastawa - 26)).toBeLessThan(0.0031); if (D >= OTWOR.min && D <= OTWOR.max) dobry++; else zly++; expect(ocenSrednice(pl(2 * nastawa - D, 3), D, nastawa)).toBe("znak"); }
    expect(zly).toBeGreaterThan(60); expect(dobry).toBeGreaterThan(60);
  });
  it("liczby w artykule", () => { const t = art("srednicowka"); for (const x of ["26,001 - (-0,011) = 26,012", "26,036", "0,021 mm"]) expect(t).toContain(x); });
});

describe("sprawdziany", () => {
  it("⌀25 H7 zgodne z kartą Insize 4124, ⌀26 z artykułem", () => {
    const s = tloczkowy({ min: 25, max: 25.021 }); expect([s.goMin, s.goMax, s.noMin, s.noMax]).toEqual([25.001, 25.005, 25.019, 25.023]);
    const a = tloczkowy(OTWOR), t = art("sprawdziany"); for (const x of [a.goMin, a.goMax, a.zuzycie, a.noMin, a.noMax]) expect(t).toContain(pl(x, 3));
    expect(STALE_IT7.T).toBe(Math.round((OTWOR.max - OTWOR.min) * 1000));
  });
  it("wałek jest odbiciem otworu", () => {
    const o = tloczkowy({ min: 0, max: 0.021 }), w = szczekowy({ min: -0.021, max: 0 });
    expect(w.goMin).toBeCloseTo(-o.goMax, 9); expect(w.zuzycie).toBeCloseTo(-o.zuzycie, 9); expect(w.noMax).toBeCloseTo(-o.noMin, 9); expect(WALEK.max - WALEK.min).toBeCloseTo(0.021, 9);
  });
  it("wyniki obu stron i decyzje", () => {
    const s = tloczkowy(OTWOR), w = szczekowy(WALEK), d = (r: { go: boolean; no: boolean }) => decyzja(r.go, r.no);
    expect(d(wynikStron("otwor", 26.012, s))).toBe("dobra"); expect(d(wynikStron("otwor", 25.995, s))).toBe("poprawka"); expect(d(wynikStron("otwor", 26.03, s))).toBe("brak");
    expect(d(wynikStron("walek", 25.99, w))).toBe("dobra"); expect(d(wynikStron("walek", 26.005, w))).toBe("poprawka"); expect(d(wynikStron("walek", 25.97, w))).toBe("brak");
    expect(d(wynikStron("otwor", 26.001, s))).toBe("poprawka"); // w polu H7, ale nowa strona przechodnia ma zapas na zużycie
    const g = { min: 10, max: 10.015 }; for (const x of [10.006, 10.018]) { const a = sprawdzian(x, g), b = wynikStron("otwor", x, { go: 10, no: 10.015 }); expect([b.go, b.no]).toEqual([a.przechodni, a.nieprzechodni]); }
  });
  it("gwint M10: D1 zgodna z kalkulatorem, granice w artykule", () => {
    expect(M10.D1[0]).toBeCloseTo(d1Min(10, 1.5), 3); expect(M10.D1[1]).toBeCloseTo(d1Max(10, 1.5), 3); expect(M10.D2[0]).toBeCloseTo(10 - 0.649519 * 1.5, 3);
    const t = art("sprawdziany"); for (const x of [...M10.D1, ...M10.D2, ...M10.d2]) expect(t).toContain(pl(x, 3));
  });
  it("zarys gwintu: wierzchołek P/8, boki 60°, dno P/4", () => {
    const [a, b, c, d] = lamanaGwintu(1.5, 3); expect(b[0] - a[0]).toBeCloseTo(1.5 / 8, 6); expect(d[0] - c[0]).toBeCloseTo(1.5 / 4, 6); expect((c[0] - b[0]) / (c[1] - b[1])).toBeCloseTo(Math.tan(Math.PI / 6), 4);
  });
  it("ćwiczenie losuje cztery części i trzy decyzje, bez powtórzenia pod rząd", () => {
    const los = ziarno(), co = new Set<string>(), de = new Set<string>(); let p: ReturnType<typeof losujZadanie> | null = null;
    for (let i = 0; i < 300; i++) { const z = losujZadanie(p, los); if (p) expect(z).not.toEqual(p); co.add(z.co); de.add(decyzja(z.go, z.no)); p = z; }
    expect(co.size).toBe(4); expect(de.size).toBe(3);
  });
});

describe("rysunki", () => {
  it("źródła wymiarów są w rejestrze", () => { for (const id of [CZUJNIK, CZUJNIK_UM, DZWIGNIOWY, SREDNICOWKA, SPRAWDZIAN].flatMap((x) => [...x.zrodla])) expect(sources[id], id).toBeTruthy(); });
  it("renderują się bez NaN w skrajnych położeniach", () => {
    const g = [h(Zegarowy, { x: 0, y: 0, s: 1, v: -1 }), h(Zegarowy, { x: 0, y: 0, s: 2, v: 9, napisy: true }), h(Dzwigniowy, { x: 0, y: 0, s: 2, th: 60 }), h(Srednicowka, { x: 0, y: 0, s: 2, Dm: 18, cala: true }), h(Srednicowka, { x: 0, y: 0, s: 2, Dm: 35 }), h(Tloczkowy, { x: 0, y: 0, s: 2, d: 10, P: 1.5 }), h(StronaSzczek, { x: 0, y: 0, s: 2, d: 26, no: true }), h(Tarcza, { cx: 0, cy: 0, r: 100, v: 0.017, um: true, gesta: true })];
    for (const e of g) expect(renderToStaticMarkup(h("svg", null, e))).not.toMatch(/NaN|undefined|Infinity/);
  });
  it("czujniki w Pomiarze i Mocowaniu rysuje wspólny plik: żadnych kółek z igłą", () => {
    for (const f of ["interaktywne-pomiar", "interaktywne-ksztalt", "figs-mini-pomiar"]) expect(readFileSync(`src/components/technologia/${f}.tsx`, "utf8")).not.toMatch(/className="probe"/);
  });
});
