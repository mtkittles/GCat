import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DOPISEK, NORMY_WYCOFANE } from "@/content/nauka/normy-wycofane";
import { sources } from "@/content/nauka/sources";
import { pochylenieTworzacej, ZBIEZNOSC_HSK, zmianaSrednicy } from "@/lib/mocowanie";

/*
  Audyt, paczka 6c (2026-12-27): norma wycofana ma przy numerze dopisek, a źródłem twierdzenia nie jest encyklopedia, sklep
  ani blog firmy usługowej. Numer musi stać w tym samym akapicie, wierszu albo podpisie co dopisek.
*/
const pliki = (d: string): string[] => readdirSync(d).flatMap((n) => { const p = join(d, n); return n.startsWith(".") ? [] : statSync(p).isDirectory() ? pliki(p) : /\.(mdx|yaml)$/.test(n) ? [p] : []; });
const TRESC = ["content/technologia", "content/labs", "content/slownik", "content/kody"].flatMap(pliki);
/** „ISO 1302” nie może trafić w „ISO 13021”, a „DIN 69871” obejmuje też „DIN 69871-1”. */
const numer = (nr: string) => new RegExp(`${nr.replace(/[/.]/g, "\\$&")}(?![0-9])`);

describe("normy wycofane", () => {
  it("każda ma dopisek w tym samym akapicie i w wykazie norm artykułu", () => {
    const zle: string[] = [];
    for (const p of TRESC) {
      const t = readFileSync(p, "utf8"), m = /^---\n([\s\S]*?)\n---\n/.exec(t);
      const wykaz = m ? (/^normy:\n((?: {2}- .*\n)*)/m.exec(`${m[1]}\n`)?.[1].split("\n") ?? []) : [];
      const akapity = (m ? t.slice(m[0].length) : t).split(/\n\s*\n/);
      for (const n of NORMY_WYCOFANE) for (const x of [...wykaz, ...akapity]) if (numer(n.nr).test(x) && !DOPISEK.test(x)) zle.push(`${p}: ${n.nr} — ${x.trim().slice(0, 80)}`);
    }
    expect(zle).toEqual([]);
  });
  it("wpis mówi, czym ją zastąpiono, i podaje adres potwierdzenia", () => {
    for (const n of NORMY_WYCOFANE) { expect(n.zastapiona, n.nr).not.toBe(""); expect(n.dowod, n.nr).toMatch(/^https:\/\/(www\.)?(iso\.org|din\.de|dinmedia\.de|digitalsurf\.com|eli\.gov\.pl)\//); }
  });
});

describe("źródła", () => {
  const SLABE = /wikipedia\.org|jlccnc|xometry|engineersedge|simplybearings|fractory|wevolver|ruiyi|open-exam-prep|cnccookbook/i;
  it("bez encyklopedii, sklepów i blogów firm usługowych", () => {
    expect(Object.values(sources).filter((s) => SLABE.test(`${s.url ?? ""} ${s.author}`)).map((s) => s.id)).toEqual([]);
  });
  it("nazwy usuniętych źródeł nie zostały w tekście ani w podpisach", () => {
    const tsx = (d: string): string[] => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? tsx(p) : /\.tsx$/.test(n) ? [p] : []; });
    const kod = ["src/components", "src/app"].flatMap(tsx);
    const zle = [...TRESC, ...kod].filter((p) => /Wikipedia|Xometry|JLC CNC|CNCCookbook|Wevolver|Fractory|SimplyBearings|Ruiyi|przewodnik\w* (?:do egzaminu )?NIMS/.test(readFileSync(p, "utf8")));
    expect(zle).toEqual([]);
  });
});

describe("liczby poprawione w tej paczce", () => {
  it("HSK 1:9,98 to pochylenie tworzącej 2°52′5″, a nie kąt całego stożka", () => {
    const s = pochylenieTworzacej(ZBIEZNOSC_HSK) * 3600;
    expect(Math.round(s)).toBe(2 * 3600 + 52 * 60 + 5);
  });
  it("na długości 32 mm zapis 1:10 zaniża różnicę średnic o ok. 6 µm", () => {
    expect(zmianaSrednicy(32, 1, ZBIEZNOSC_HSK) - zmianaSrednicy(32, 1, 10)).toBeCloseTo(0.0064, 4);
  });
  it("M10 × 1,5 6g: granice d2 z tablicy zgodne ze wzorami serii ISO 965", () => {
    const P = 1.5, d = Math.sqrt(5.6 * 11.2), d2 = 10 - 0.649519 * P; // przedział średnic 5,6–11,2 mm
    const es = -(15 + 11 * P), T = 90 * P ** 0.4 * d ** 0.1; // µm, przed zaokrągleniem do szeregu
    expect(d2 + es / 1000).toBeCloseTo(8.994, 2);
    expect(Math.abs(d2 + es / 1000 - T / 1000 - 8.862)).toBeLessThan(0.003);
  });
});
