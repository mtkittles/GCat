import { describe, expect, it } from "vitest";
import { buildup } from "@/content/nauka/buildup";
import { f6_1 } from "@/content/nauka/f6-1";
import { f6_2 } from "@/content/nauka/f6-2";
import { f6_3 } from "@/content/nauka/f6-3";
import { f7_1 } from "@/content/nauka/f7-1";
import { f8_1 } from "@/content/nauka/f8-1";
import { PROGRAMS } from "@/content/programy";
import type { LessonDoc } from "@/lib/lesson";
import { polozenieGlowicy } from "@/lib/obrobka-geometria";
import { parseProgram } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { glebokoscSpirali, KIESZEN_OKR, koniecSpirali, przekrojSpirali, spirala, SPIRALA_PLYTKI } from "@/lib/spirala";

const tekst = (x: unknown) => JSON.stringify(x);
const galeria = PROGRAMS.find((p) => p.slug === "plytka-gcat")!.src;
const linie = buildup.frezowanie.lines.filter((l) => !l.until).map((l) => l.code);
const rozwiazanie = (d: LessonDoc) => { const z = d.practice.find((p) => p.kind === "task"); if (z?.kind !== "task") throw new Error(d.id); return z.solution; };
/** ruchy robocze programu jako punkty końcowe, do porównania toru */
const tor = (src: string) => parseProgram(src).segments.filter((s) => s.kind !== "rapid").map((s) => [s.to.x, s.to.y, s.to.z].map((v) => Math.round(v * 1000) / 1000).join(" "));
/** fragment programu narastającego od linii `od` do `ile` linii dalej */
const od = (kod: string, ile: number) => { const i = linie.indexOf(kod); expect(i, kod).toBeGreaterThan(-1); return linie.slice(i, i + ile); };

describe("program płytki: lekcje, program narastający i galeria mają te same bloki", () => {
  it("planowanie (F6.1), oś głowicy na Y28", () => {
    const b = od("G00 X-40. Y28.", 5).join("\n");
    expect(rozwiazanie(f6_1)).toContain(b); expect(galeria).toContain(b);
  });
  it("kieszeń prostokątna (F6.2)", () => {
    const i = linie.indexOf("G01 X37. Z-0.5"), b = linie.slice(i, linie.indexOf("G40 G01 X30. Y25.") + 1).join("\n");
    expect(rozwiazanie(f6_2)).toContain(b.split("\n").slice(0, 13).join("\n")); expect(galeria).toContain(b);
    expect(rozwiazanie(f6_2)).toContain(b.split("\n").slice(14).join("\n"));
  });
  it("rampa w kieszeni (F6.2) mieści się w zaleceniu 1–3° dla stali", () => {
    const i = linie.indexOf("G01 X37. Z-0.5"), z = linie.slice(i, i + 8).map((l) => Number(l.match(/Z-([\d.]+)/)![1]));
    expect(z).toEqual([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]);
    const kat = (Math.atan(z[0] / (37 - 23)) * 180) / Math.PI;
    expect(kat).toBeCloseTo(2.05, 2); expect(kat).toBeGreaterThan(1); expect(kat).toBeLessThan(3);
    expect(tekst(f6_2.theory)).toContain("frac{0,5}{14}"); expect(Math.round((Math.atan(1 / 14) * 1800) / Math.PI) / 10).toBe(4.1);
  });
  it("kieszeń okrągła (F6.3 i F7.1): spirala R4, naddatek 1 mm", () => {
    const b = od("G03 I-4. F400", 6).join("\n");
    for (const s of [rozwiazanie(f6_3).replace(/\n\n/g, "\n"), rozwiazanie(f7_1), galeria]) { expect(s).toContain(b); expect(s).toContain("G00 X64. Y25."); }
    expect(galeria + tekst(f6_3) + tekst(f7_1)).not.toMatch(/I-3\.|X63\. Y25\./);
  });
  it("podprogram daje ten sam tor co cztery bloki spirali", () => {
    expect(tor(rozwiazanie(f7_1))).toEqual(tor(rozwiazanie(f6_3)));
    const z = tor(rozwiazanie(f7_1)).map((p) => Number(p.split(" ")[2])); expect(Math.min(...z)).toBe(-4);
  });
});

describe("oś głowicy (F6.1)", () => {
  it("na Y28 wiór na wyjściu jest cieńszy niż na wejściu, a cała szerokość jest pokryta", () => {
    const w = polozenieGlowicy(63, 28, 50), s = polozenieGlowicy(63, 25, 50);
    expect(w.pas).toBe(0); expect(Math.round(w.hWej * 100)).toBe(72); expect(Math.round(w.hWyj * 100)).toBe(46);
    expect(s.hWej).toBeCloseTo(s.hWyj, 9); expect(polozenieGlowicy(63, 50, 50).hWej).toBe(1);
  });
  it("rachunki lekcji: średnica o 26% większa, S, F, wiór i wydajność", () => {
    const t = tekst(f6_1.theory);
    expect(Math.round((63 / 50 - 1) * 100)).toBe(26); expect(t).toContain("o 26% więcej");
    expect(Math.round((1000 * 100) / (Math.PI * 63))).toBe(505); expect(0.16 * 5 * 500).toBe(400);
    expect((1 * 50 * 400) / 1000).toBe(20); expect(t).toContain("= 20\\\\ \\\\text{cm}");
    expect(0.16 * Math.sin(Math.PI / 4)).toBeCloseTo(0.11, 2);
  });
});

describe("spirala (F6.3)", () => {
  const s = spirala(SPIRALA_PLYTKI);
  it("dane z programu płytki", () => {
    expect(s).toMatchObject({ wybrana: 18, naddatek: 1, rdzen: 0, zwoje: 4, vfm: 450, stan: "ok" });
    expect(s.obwod).toBeCloseTo(25.13, 2); expect(s.kat).toBeCloseTo(2.28, 2);
    const t = tekst(f6_3.theory); for (const x of ["25,1", "2,3^{", "450", "do promienia 9 mm"]) expect(t).toContain(x);
  });
  it("punkt włączenia korekcji leży w wybranej części kieszeni", () => {
    // G41 na odcinku do X63 Y18: przed łukiem w kierunku X+ środek freza stoi 5 mm w kierunku Y+
    expect(Math.hypot(63 - 60, 18 + 5 - 25) + 5).toBeLessThanOrEqual(s.zasieg);
  });
  it("podcięcie ściany, brak naddatku i rdzeń", () => {
    expect(spirala({ ...SPIRALA_PLYTKI, D: 16 })).toMatchObject({ wybrana: 24, naddatek: -2, stan: "sciana" });
    expect(spirala({ ...SPIRALA_PLYTKI, r: 5 }).stan).toBe("bez-naddatku");
    expect(spirala({ ...SPIRALA_PLYTKI, r: 5, D: 8 })).toMatchObject({ rdzen: 2, stan: "rdzen" });
  });
  it("przekrój: po spirali dno jest równe do promienia 9 mm, a dalej materiał zostaje", () => {
    const xs = [-9.5, -8.5, -4, 0, 4, 8.5, 9.5], d = przekrojSpirali(SPIRALA_PLYTKI, koniecSpirali(SPIRALA_PLYTKI.P), xs);
    expect(d).toEqual([0, 4, 4, 4, 4, 4, 0]);
    expect(przekrojSpirali({ r: 6, P: 1, D: 8 }, koniecSpirali(1), [0, 1.5, 3])).toEqual([0, 0, KIESZEN_OKR.gl]);
    expect(glebokoscSpirali(2 * Math.PI, 1)).toBeCloseTo(1, 9); expect(glebokoscSpirali(99, 1)).toBe(4);
    expect(koniecSpirali(2.5) / (2 * Math.PI)).toBe(3); expect(spirala({ ...SPIRALA_PLYTKI, P: 2.5 }).zwoje).toBe(2);
  });
});

describe("zadanie końcowe (F8.1)", () => {
  it("rozwiązanie przechodzi walidator bez uwag i kończy kontur w punkcie wejścia", () => {
    expect(validate(parseProgram(rozwiazanie(f8_1)))).toEqual([]);
    const s = rozwiazanie(f8_1).split("\n"); expect(s[13]).toBe("G03 X-30. Y0. R8."); expect(s[22]).toBe("G01 Y0."); expect(s[24]).toBe("G40 G01 X-46.");
  });
});
