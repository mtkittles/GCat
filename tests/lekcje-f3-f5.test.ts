import { describe, expect, it } from "vitest";
import { buildup } from "@/content/nauka/buildup";
import { f3_5 } from "@/content/nauka/f3-5";
import { f4_2 } from "@/content/nauka/f4-2";
import { f5_1 } from "@/content/nauka/f5-1";
import { f5_2 } from "@/content/nauka/f5-2";
import { f5_3 } from "@/content/nauka/f5-3";
import { f5_4 } from "@/content/nauka/f5-4";
import { PROGRAMS } from "@/content/programy";
import { glebokosci, GWINT_M6, PRZYKLAD_M6 } from "@/lib/glebokosc-gwintu";
import { zNawiercenia } from "@/lib/otwory";
import { parseProgram } from "@/lib/parser";
import { KOREKTA, poKorekcie, stanD, wymiar } from "@/lib/rejestr-d";
import { G00, przyPowierzchni, torG00 } from "@/lib/tor-g00";

const tekst = (x: unknown) => JSON.stringify(x);
/** aktualne linie programu płytki, bez dawnych wersji (`until`) */
const linie = buildup.frezowanie.lines.filter((l) => !l.until).map((l) => l.code);
const operacja = (t: number) => { const i = linie.findIndex((c) => c.startsWith(`T${t} M06`)); return linie.slice(i, linie.indexOf("G80", i) + 1); };
const slowo = (kod: string, a: string) => Number(kod.match(new RegExp(`(?:^|\\s)${a}(-?\\d*\\.?\\d+)`))?.[1]);

describe("tor G00 (F3.1)", () => {
  it("wynik jednego bloku zależy od prędkości osi, a osobnych bloków nie", () => {
    expect(przyPowierzchni(torG00("jeden", false, 24, 36))).toMatchObject({ kolizja: true });
    const rowne = przyPowierzchni(torG00("jeden", false, 24, 24));
    expect(rowne.kolizja).toBe(false); expect(rowne.odstep).toBeCloseTo(3, 9);
    expect(przyPowierzchni(torG00("jeden", true, 24, 36)).odstep).toBeCloseTo(7.545, 2);
    for (const [vx, vz] of [[12, 60], [60, 12], [30, 30]]) expect(przyPowierzchni(torG00("osobne", false, vx, vz))).toMatchObject({ kolizja: false, odstep: 13 });
  });
  it("linia łamana kończy się w tym samym położeniu, a oś, która skończyła, dalej się nie porusza", () => {
    const t = torG00("jeden", false, 24, 36);
    expect(t).toHaveLength(3); expect(t[1].z).toBeCloseTo(G00.cel.z, 9); expect(t[2]).toMatchObject(G00.cel);
  });
});

describe("rejestr D (F4.2)", () => {
  it("wymiar zmienia się o podwójną korektę, a półfabrykat go ogranicza", () => {
    expect(wymiar(80, 5, 5)).toBe(80); expect(wymiar(80, 5, 4)).toBe(82); expect(wymiar(50, 5, 4)).toBe(52);
    expect(wymiar(80, 10, 5)).toBe(84); expect(stanD(10, 5)).toBe("mija"); expect(wymiar(80, 2.5, 5)).toBe(75);
    expect(poKorekcie(80, 0)).toBeCloseTo(80.04, 9); expect(poKorekcie(80, -0.02)).toBeCloseTo(80, 9);
    expect(poKorekcie(50, 0) - poKorekcie(50, -0.02)).toBeCloseTo(0.04, 9);
    expect(KOREKTA.geometria - KOREKTA.rzeczywisty).toBeCloseTo(0.02, 9);
  });
  it("tabela lekcji podaje te same liczby", () => {
    const t = tekst(f4_2.theory);
    for (const x of ["80,04 × 50,04 mm", "−0,02 mm", "−0,04 mm", "79,97 × 49,97 mm", "+0,015 mm"]) expect(t).toContain(x);
  });
});

describe("otwory płytki (F3.5, F5.1–F5.4)", () => {
  const g82 = operacja(2).find((c) => c.includes("G82"))!, g83 = operacja(3).find((c) => c.includes("G83"))!, g84 = operacja(4).find((c) => c.includes("G84"))!;
  const S = (t: number) => slowo(operacja(t).find((c) => c.startsWith("S"))!, "S");
  it("postój to trzy obroty, tak samo w lekcji F3.5 i w cyklu G82", () => {
    expect((slowo(g82, "P") / 1000) * (S(2) / 60)).toBeCloseTo(3, 9);
    expect(tekst(f3_5.worked)).toContain(`S${S(2)} M03`); expect(tekst(f3_5.worked)).toContain(`G04 P${slowo(g82, "P")}`);
  });
  it("nawiertak: posuw 0,06 mm/obr, głębokość z fazki ⌀6, prędkość skrawania na średnicy fazki", () => {
    expect(slowo(g82, "F")).toBeCloseTo(0.06 * S(2), 9);
    expect(slowo(g82, "Z")).toBeCloseTo(-zNawiercenia(6, 90), 9);
    expect(Math.round((Math.PI * 6 * S(2)) / 1000)).toBe(11); expect(tekst(f5_1.worked)).toContain("vc ok. 11 m/min");
  });
  it("wiertło HSS-Co: nie szybciej niż karta Mitsubishi dla ⌀5 (950 obr/min, 0,12 mm/obr)", () => {
    expect(S(3)).toBeLessThanOrEqual(950); expect(slowo(g83, "F") / S(3)).toBeCloseTo(0.1, 9);
    expect(Math.round((Math.PI * 5 * S(3)) / 1000)).toBe(14); expect(tekst(f5_2.worked)).toContain("ok. 14 m/min");
    expect(operacja(3)[0]).toContain("HSS-CO 135ST");
  });
  it("głębokości wynikają z gwintu, nakroju, zapasu i stożka", () => {
    const w = glebokosci(PRZYKLAD_M6);
    expect(w).toMatchObject({ zGwintownik: slowo(g84, "Z"), zPelna: -17, zWierzch: slowo(g83, "Z"), zostaje: 2, wejscia: 5 });
    expect(w.stozek).toBeCloseTo(1.04, 2);
    expect(slowo(g84, "F")).toBe(S(4) * GWINT_M6.P);
    expect(tekst(f5_3.worked)).toContain("17 − 15 = 2");
  });
  it("program w galerii ma te same operacje", () => {
    const src = PROGRAMS.find((p) => p.slug === "plytka-gcat")!.src;
    for (const t of [2, 3, 4]) expect(src).toContain(operacja(t).join("\n"));
  });
  it("G98 zamiast G99 wydłuża drogę o 846 mm na płytkę", () => {
    const droga = (g: "G98" | "G99") => [2, 3, 4].reduce((a, t) => {
      const p = parseProgram(["G21 G90 G94 G17 G54", ...operacja(t).map((c) => c.replace("G99", g)), "G00 Z50."].join("\n"));
      return a + p.segments.reduce((s, x) => s + Math.abs(x.to.z - x.from.z), 0);
    }, 0);
    expect(droga("G98") - droga("G99")).toBeCloseTo(846, 6);
    expect(tekst(f5_4.theory)).toContain("846 mm");
  });
});
