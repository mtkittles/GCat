// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import AdresyG72 from "@/components/karta/AdresyG72";
import AdresyG73 from "@/components/karta/AdresyG73";
import DoborG73 from "@/components/karta/DoborG73";
import KonturG72 from "@/components/karta/KonturG72";
import { bloki, KONTURY, program } from "@/lib/kontur-g71";
import { blokiG72, KONTURY_G72, programG72, warstwyG72, type KluczG72 } from "@/lib/kontur-g72";
import { drogaPosuwu, nowyMaterial, ruchy, stany } from "@/lib/material-toczenia";
import { blokiG73, ODKUWKA, podzial, programG71, programG73, promienOdkuwki, WALEK } from "@/lib/powtarzanie-g73";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";

/* Karty G72 i G73 (tokarka), lekcja T5.2: kontur, adresy i programy muszą mówić to samo co symulator. */
const karta = (slug: string) => readFileSync(`content/kody/${slug}.mdx`, "utf8");
const wKarcie = (slug: string, src: string) => karta(slug).replace(/^ +/gm, "").includes(src);
const KL = Object.keys(KONTURY_G72) as KluczG72[];
const srodki = (src: string, od: string, doB: string) => ruchy(src, od, doB).map((r) => [r.do.x, +r.do.z.toFixed(2), r.roboczy]);

describe("G72", () => {
  it.each(KL)("%s: każdy blok konturu kończy się w swoim punkcie, program bez uwag", (k) => {
    const K = KONTURY_G72[k], b = bloki(K), l = parseProgram(programG72(K), { diameterX: true }).lines, od = l.findIndex((x) => x.raw.startsWith("N100 "));
    expect(b[0]).toBe("N100 G00 Z-16."); expect(b[b.length - 1]).toMatch(/^N200 .*Z1\.$/);
    if (!K.korekcja) K.punkty.forEach((p, i) => { const s = l[od + i].segments.at(-1)!; expect(s.to.x * 2, b[i]).toBeCloseTo(p.x, 2); expect(s.to.z, b[i]).toBeCloseTo(p.z, 2); });
    expect(validate(parseProgram(programG72(K), { diameterX: true }))).toEqual([]);
  });
  it("typ I: pierwszy blok tylko w Z, potem średnica maleje, a Z rośnie aż do punktu początkowego", () => {
    for (const k of KL) {
      const { punkty: p, start } = KONTURY_G72[k]; expect(p[0].x).toBe(start.x); expect(p[p.length - 1].z).toBe(start.z);
      for (let i = 1; i < p.length; i++) { expect(p[i].x, k).toBeLessThanOrEqual(p[i - 1].x); expect(p[i].z, k).toBeGreaterThanOrEqual(p[i - 1].z); }
    }
  });
  it("przejścia na grafice i w tekście karty są takie jak w symulatorze", () => {
    const K = KONTURY_G72.kolnierz, src = programG72(K), g72 = blokiG72(K)[1], r = srodki(src, g72, g72);
    expect(warstwyG72(K)).toEqual([-1, -3, -5, -7, -9, -11, -13, -15]);
    // jedno przejście to cztery ruchy: dojazd na Z, skrawanie w X, wycofanie, powrót
    warstwyG72(K).forEach((z, i) => { expect(r[4 * i].slice(1), `dojazd ${i}`).toEqual([z, false]); expect(r[4 * i + 1], `skrawanie ${i}`).toEqual([z > -7.9 ? 24.5 : 40.5, z, true]); });
    expect(karta("g72")).toContain("Z−1, Z−3, Z−5… aż do Z−15"); expect(karta("g72")).toContain("Osiem przejść");
  });
  it("łuki: w stronę czoła naroże wewnętrzne ma G03, a krawędź G02, odwrotnie niż w G71", () => {
    expect(KONTURY_G72.promienie.punkty.filter((p) => p.luk).map((p) => p.luk!.kod)).toEqual(["G03", "G02"]);
    expect(KONTURY.promienie.punkty.filter((p) => p.luk).map((p) => p.luk!.kod)).toEqual(["G02", "G03"]);
    for (const k of KL) expect(programG72(KONTURY_G72[k]).includes("G41 G00"), k).toBe(!!KONTURY_G72[k].korekcja);
  });
  it("materiał po całym cyklu ma zarys gotowego kołnierza", () => {
    const K = KONTURY_G72.kolnierz, src = programG72(K), s = stany(nowyMaterial(-30, 1, (z) => (z > 0 ? 0 : 30)), ruchy(src, blokiG72(K)[1], "G70 P100 Q200")), m = s[s.length - 1];
    const r = (z: number) => m.r[Math.floor((z + 30) / 0.1)];
    expect([-25, -12, -4].map(r)).toEqual([30, 20, 12]);
  });
  it("programy z biblioteki są na karcie", () => { for (const k of KL) expect(wKarcie("g72", programG72(KONTURY_G72[k])), k).toBe(true); });
});

describe("G73 na tokarce", () => {
  it("U i W to naddatek bez jednego przejścia, a rachunek z karty zgadza się z blokiem", () => {
    expect(podzial(ODKUWKA, 3)).toEqual({ ap: 2, az: 1, U: 4, W: 2, R: 3 }); expect(blokiG73()[0]).toBe("G73 U4. W2. R3"); expect(karta("g73-t")).toContain("`G73 U4. W2. R3`");
    expect(blokiG73({ x: 2, z: 1 }, 3)[0]).toBe("G73 U1.33 W0.67 R3");
  });
  it("kontur jest ten sam co na karcie G71", () => {
    expect(bloki(WALEK)).toEqual(bloki(KONTURY.stopnie)); const b = programG73().split("\n"), a = program(KONTURY.stopnie).split("\n");
    expect(b.filter((x) => !x.startsWith("G73") && !x.startsWith("("))).toEqual(a.filter((x) => !x.startsWith("G71") && !x.startsWith("(SUROWKA")));
  });
  it("trzy przejścia: odsunięcia 4, 2, 0 mm na stronę i 2, 1, 0 mm w Z, plus naddatek", () => {
    const g = blokiG73()[1], r = ruchy(programG73(), g, g), wzdluz = r.filter((x) => x.roboczy && Math.abs(x.od.x - x.do.x) < 1e-6);
    expect(wzdluz.map((x) => [x.do.x, +x.do.z.toFixed(2)])).toEqual([[38.5, -17.9], [56.5, -37.9], [34.5, -18.9], [52.5, -38.9], [30.5, -19.9], [48.5, -39.9]]);
  });
  it("droga z posuwem podana na karcie", () => {
    const w = (src: string) => { const b = src.split("\n").find((l) => /^G7[13] P/.test(l))!; return drogaPosuwu(nowyMaterial(-50, 1, promienOdkuwki(ODKUWKA)), ruchy(src, b, b)); };
    const a = w(programG73()), b = w(programG71()); expect([Math.round(a.razem), Math.round(b.razem)]).toEqual([174, 281]); expect(karta("g73-t")).toContain("174 mm w G73 i 281 mm w G71");
    expect(a.powietrze / a.razem).toBeLessThan(b.powietrze / b.razem);
  });
  it("programy bez uwag i na karcie", () => {
    const promienie = programG73(ODKUWKA, 3, { ...KONTURY.promienie, cykl: WALEK.cykl });
    for (const s of [programG73(), promienie]) { expect(validate(parseProgram(s, { diameterX: true }))).toEqual([]); expect(wKarcie("g73-t", s)).toBe(true); }
    for (const x of [2, 5, 8]) for (const n of [2, 5]) expect(validate(parseProgram(programG73({ x, z: x / 2 }, n), { diameterX: true })), `${x} ${n}`).toEqual([]);
  });
});

describe("grafiki", () => {
  const rysuj = (C: typeof AdresyG72) => { const el = document.createElement("div"); document.body.append(el); act(() => createRoot(el).render(createElement(C))); return el; };
  const klik = (b: Element) => act(() => (b as HTMLElement).click());
  const wcisniete = (el: Element) => [...el.querySelectorAll(".kg-prog [aria-pressed=true]")].map((b) => b.textContent);
  it("dwa adresy W w G72 mają osobne znaczenia", () => {
    const el = rysuj(AdresyG72); expect(wcisniete(el)).toEqual(["W2."]); expect(el.textContent).toContain("głębokość jednej warstwy w osi Z");
    klik(el.querySelector('[aria-label="W0.1 w bloku drugim G72"]')!); expect(wcisniete(el)).toEqual(["W0.1"]); expect(el.textContent).toContain("naddatek na wykończenie w osi Z");
    klik(el.querySelector('[aria-label="P100 w bloku drugim G72"]')!); expect(wcisniete(el)).toEqual(["P100", "N100", "P100"]);
  });
  it("G73: R to liczba przejść, numery przejść są na rysunku", () => {
    const el = rysuj(AdresyG73); klik(el.querySelector('[aria-label="R3 w bloku pierwszym G73"]')!);
    expect(el.textContent).toContain("liczba przejść po konturze"); expect([...el.querySelectorAll("svg[role=img] text")].map((t) => t.textContent)).toEqual(expect.arrayContaining(["1", "2", "3"]));
  });
  it("kontur G72 i dobór G73 reagują na wybór", () => {
    const k = rysuj(KonturG72); klik(k.querySelectorAll(".kg-prog button")[2]); expect(k.querySelector(".kg-prog .is-on code")!.textContent).toBe("Z-8."); expect(k.querySelector("svg[role=img]")!.textContent).toContain("⌀40");
    const d = rysuj(DoborG73); expect(d.textContent).toContain("G73 U4. W2. R3"); expect(d.textContent).toContain("174 mm, bez skrawania 33%");
  });
});
