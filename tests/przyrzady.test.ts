import { readdirSync, readFileSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement as h } from "react";
import { describe, expect, it } from "vitest";
import { Mikrometr, SkalaMik, SkalaSuw, Suwmiarka } from "@/components/fig-przyrzady";
import { sources } from "@/content/nauka/sources";
import { BLAD_MIK, BLAD_SUW, bladAbbego, doDzialki, katKreski, kreskaNoniusza, kreskaTulei, losujOdczyt, MIKROMETR, najmniejszaTolerancja, NONIUSZ, obrotBebna, ocenOdczyt, odczytMik, odczytSuw, rozstawNoniusza, srednicaSzczekami, SUWMIARKA, ugniecenieKulki, type DzialkaS } from "@/lib/przyrzady";

/* Przyrządy pomiarowe (audyt, paczka 5a): podziałki, rachunki ze źródeł i jeden rysunek suwmiarki oraz mikrometru w serwisie. */
describe("suwmiarka", () => {
  it("noniusz: 0,05 to 20 działek na 39 mm, 0,02 to 50 na 49 mm; działka krótsza o tyle, ile wynosi odczyt", () => {
    expect(rozstawNoniusza(0.05)).toBeCloseTo(2 - 0.05, 9);
    expect(rozstawNoniusza(0.02)).toBeCloseTo(1 - 0.02, 9);
  });
  it.each([0.05, 0.02] as DzialkaS[])("działka %s: każdy odczyt 0–60 mm ma jedną zgodną kreskę i wraca do wymiaru", (d) => {
    for (let k = 0; k * d <= 60 + 1e-9; k++) {
      const v = Number((k * d).toFixed(3)), o = odczytSuw(v, d);
      expect(o.suma).toBe(v); expect(o.mm + o.ulamek).toBeCloseTo(v, 6);
      const p = kreskaNoniusza(v, d, o.kreska); expect(Math.abs(p - Math.round(p))).toBeLessThan(1e-6);
      if (k % 37 === 0) { // tylko ta kreska (i ostatnia, gdy trafia zero)
        const zg = Array.from({ length: NONIUSZ[d].n + 1 }, (_, i) => kreskaNoniusza(v, d, i)).flatMap((x, i) => (Math.abs(x - Math.round(x)) < 1e-6 ? [i] : []));
        expect(zg).toEqual(o.kreska ? [o.kreska] : [0, NONIUSZ[d].n]);
      }
    }
  });
  it("błąd Abbego i mały otwór zgodne z Kompendium Mitutoyo (s. 16–17)", () => {
    expect(bladAbbego(40, 0.01, 50)).toBeCloseTo(0.008, 5);
    for (const [H, b] of [[0.3, 0.009], [0.5, 0.026], [0.7, 0.047]]) expect(Math.abs(5 - srednicaSzczekami(5, H) - b)).toBeLessThan(0.003);
  });
  it("noniusz mieści się na suwaku, a podziałka na prowadnicy", () => {
    for (const n of Object.values(NONIUSZ)) expect(SUWMIARKA.zero + n.dl).toBeLessThan(SUWMIARKA.suwak - 4);
    expect(SUWMIARKA.zero + SUWMIARKA.zakres + 49).toBeLessThan(SUWMIARKA.L - SUWMIARKA.glowica);
  });
});

describe("mikrometr", () => {
  it("odczyty z instrukcji Mitutoyo: 7,37 i 6,213", () => {
    expect(odczytMik(7.37, 0.01)).toEqual({ mm: 7, pol: false, beben: 37, tys: 0, suma: 7.37 });
    expect(odczytMik(6.213, 0.001)).toEqual({ mm: 6, pol: false, beben: 21, tys: 3, suma: 6.213 });
  });
  it("połówka: 12,87 to 12 mm, kreska połówki i 37 działek", () => {
    expect(odczytMik(12.87, 0.01)).toMatchObject({ mm: 12, pol: true, beben: 37 });
    expect(odczytMik(12.5, 0.01)).toMatchObject({ mm: 12, pol: true, beben: 0 });
    expect(odczytMik(12.49, 0.01)).toMatchObject({ mm: 12, pol: false, beben: 49 });
  });
  it("noniusz tulei: zgodna jest kreska o numerze tysięcznych", () => {
    for (let t = 0; t < 500; t++) {
      const v = 3 + t / 1000, k = odczytMik(v, 0.001).tys, m = obrotBebna(v) + kreskaTulei(k);
      expect(Math.abs(m - Math.round(m))).toBeLessThan(1e-6);
      expect(Math.abs(katKreski(((Math.round(m) % 50) + 50) % 50, v) - kreskaTulei(k))).toBeLessThan(1e-6);
    }
  });
  it("ugniecenie kulki ⌀10 przy 10 N to 1,8 µm", () => { expect(ugniecenieKulki(10, 10)).toBeCloseTo(1.77, 2); });
});

describe("dobór i ćwiczenie", () => {
  it("tabela w lekcji zgadza się z błędami granicznymi", () => {
    const t = readFileSync("content/technologia/przyrzady-pomiarowe/suwmiarka.mdx", "utf8"), pl = (v: number) => String(v).replace(".", ",");
    const w = (naz: string, E: number) => { const l = t.split("\n").find((x) => x.includes(`| ${naz} `))!.split("|").map((x) => x.trim()), T = najmniejszaTolerancja(E, 10); expect(l[2]).toBe(`±${pl(E)}`); expect(Number(l[3].replace(",", "."))).toBe(T);
      const p = l[4].includes("T ") ? Number(l[4].split("T ")[1].replace(",", ".")) : 2 * Number(l[4].split("±")[1].replace(",", ".")); expect(p).toBeGreaterThanOrEqual(T); };
    w("suwmiarka 0,05", BLAD_SUW[0.05].E); w("suwmiarka 0,02", BLAD_SUW[0.02].E); w("mikrometr 0,01", 0.005); w("mikrometr 0,001", BLAD_MIK.E);
  });
  it("ocena odczytu rozpoznaje pomyłki", () => {
    expect(ocenOdczyt("23,45", 23.45, 0.05)).toBe("ok"); expect(ocenOdczyt(" 23.45 mm", 23.45, 0.05)).toBe("ok");
    expect(ocenOdczyt("23,50", 23.45, 0.05)).toBe("sasiad"); expect(ocenOdczyt("24,45", 23.45, 0.05)).toBe("milimetr");
    expect(ocenOdczyt("12,37", 12.87, 0.01)).toBe("polowka"); expect(ocenOdczyt("12,874", 12.873, 0.001)).toBe("sasiad");
    expect(ocenOdczyt("abc", 1, 0.05)).toBe("puste"); expect(ocenOdczyt("", 1, 0.05)).toBe("puste"); expect(ocenOdczyt("20,1", 23.45, 0.05)).toBe("inne");
  });
  it("losowany odczyt leży w zakresie, na działce i nie na pełnym milimetrze", () => {
    let z = 0.123; const los = () => (z = (z * 9301 + 0.49297) % 1);
    for (const d of [0.05, 0.02, 0.01, 0.001]) for (let i = 0; i < 300; i++) { const v = losujOdczyt(5, 24, d, 10, los); expect(v).toBeGreaterThanOrEqual(5); expect(v).toBeLessThanOrEqual(24); expect(doDzialki(v, d)).toBe(v); expect(Number.isInteger(v)).toBe(false); }
  });
});

describe("rysunki", () => {
  it("źródła wymiarów są w rejestrze", () => { for (const id of [...SUWMIARKA.zrodla, ...MIKROMETR.zrodla]) expect(sources[id], id).toBeTruthy(); });
  it("wyróżniona kreska noniusza stoi w jednej linii z kreską prowadnicy", () => {
    for (const [v, d] of [[23.45, 0.05], [23.46, 0.02], [7.95, 0.05], [58.98, 0.02]] as const) {
      const html = renderToStaticMarkup(h("svg", null, h(SkalaSuw, { id: "t", x: 0, y: 0, w: 336, hg: 32, hd: 30, s: 6.2, od: v - 2.5, v, dz: d, zgodna: odczytSuw(v, d).kreska })));
      const xs = [...html.matchAll(/x1="([\d.]+)" x2="[\d.]+" [^>]*class="prz-kr is-on"/g)].map((m) => Number(m[1]));
      expect(xs.length, `${v}`).toBe(2); expect(Math.abs(xs[0] - xs[1])).toBeLessThan(0.05);
    }
  });
  it("wyróżniona kreska tulei trafia w kreskę bębna", () => {
    for (const v of [12.873, 6.213, 3.499, 9.007]) {
      const html = renderToStaticMarkup(h("svg", null, h(SkalaMik, { id: "t", x: 0, w: 200, xe: 130, y: 100, s: 8, v, dz: 0.001, zgodna: odczytMik(v, 0.001).tys })));
      const ys = [...html.matchAll(/y1="([\d.]+)" y2="[\d.]+" class="prz-kr is-on"/g)].map((m) => Number(m[1]));
      expect(ys.length, `${v}`).toBe(2); expect(Math.abs(ys[0] - ys[1])).toBeLessThan(2.4); // bęben jest o 0,3 mm szerszy od tulei
    }
  });
  it("cała suwmiarka i mikrometr renderują się bez NaN w całym zakresie", () => {
    for (const v of [0, 0.02, 25]) expect(renderToStaticMarkup(h("svg", null, h(Suwmiarka, { x: 0, y: 0, s: 1, v, kreski: 1 }), h(Mikrometr, { x: 0, y: 0, s: 2, v })))).not.toMatch(/NaN|undefined/);
  });
  it("przyrządy rysują tylko fig-przyrzady.tsx i fig-czujniki.tsx", () => {
    const pliki = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? pliki(`${d}/${f}`) : f.endsWith(".tsx") ? [`${d}/${f}`] : []));
    const zle = pliki("src/components").filter((f) => !/\/(fig-przyrzady|figs?-czujniki)\.tsx$/.test(f) && /className="prz-(staly|suwak|ciemny)/.test(readFileSync(f, "utf8")));
    expect(zle).toEqual([]);
  });
});
