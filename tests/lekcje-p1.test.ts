import { describe, expect, it } from "vitest";
import { buildup } from "@/content/nauka/buildup";
import { f0_1 } from "@/content/nauka/f0-1";
import { f1_3 } from "@/content/nauka/f1-3";
import { f2_1 } from "@/content/nauka/f2-1";
import { f2_3 } from "@/content/nauka/f2-3";
import { f3_4 } from "@/content/nauka/f3-4";
import { f4_1 } from "@/content/nauka/f4-1";
import { f4_3 } from "@/content/nauka/f4-3";
import { f5_1 } from "@/content/nauka/f5-1";
import { f6_3 } from "@/content/nauka/f6-3";
import { f7_1 } from "@/content/nauka/f7-1";
import { f7_2 } from "@/content/nauka/f7-2";
import { t0_3 } from "@/content/nauka/t0-3";
import type { LessonDoc } from "@/lib/lesson";
import { FREZ_F2, grubosc, katWejscia, najwieksza, PRZYKLAD_F2 } from "@/lib/grubosc-wiora";
import { FREZ, NAJAZD, najazd, srodek } from "@/lib/najazd-naroze";
import { parseProgram } from "@/lib/parser";

/* Paczka 3 raportu o języku: poprawki P1 w gotowych lekcjach P, F0–F8 i T0–T3. */
const tekst = (x: unknown) => JSON.stringify(x);
const rozwiazanie = (d: LessonDoc) => { const z = d.practice.find((p) => p.kind === "task"); if (z?.kind !== "task") throw new Error(d.id); return z.solution; };
const plytka = buildup.frezowanie.lines.map((l) => l.code);

describe("F4.3: punkt wejścia w pobliżu naroża wewnętrznego", () => {
  // odległość obwodu freza od sąsiedniej ściany policzona z toru środka, a nie ze wzoru
  const zapas = (R: number, d: number) => Math.min(...Array.from({ length: 401 }, (_, i) => srodek({ R, d }, i / 400)[0] - FREZ.r));
  it.each([[10, 14], [10, 10.5], [8, 9], [14, 12]])("łuk R%d, wejście %d mm od ściany: frez sięga na promień łuku", (R, d) => { expect(zapas(R, d)).toBeCloseTo(d - R, 9); });
  it("tor środka jest taki jak w najeździe z korekcją: zaczyna się na wysokości łuku i kończy promień freza nad konturem", () => {
    const [x0, y0] = srodek(NAJAZD, 0), [x1, y1] = srodek(NAJAZD, 1);
    expect([x0, y0, x1, y1].map((v) => Math.round(v * 1e6) / 1e6)).toEqual([NAJAZD.d - NAJAZD.R + FREZ.r, NAJAZD.R, NAJAZD.d, FREZ.r]);
  });
  it("sama odległość większa niż promień łuku nie wystarcza, gdy ściana ma naddatek", () => {
    expect(najazd({ R: 10, d: 10.5, n: 1 })).toMatchObject({ stan: "naddatek", odstep: -0.5, potrzebna: 11 });
    expect(najazd({ R: 10, d: 10.5, n: 0 }).stan).toBe("ok"); expect(najazd({ R: 10, d: 11, n: 1 }).stan).toBe("styk"); expect(najazd({ R: 10, d: 9, n: 0 }).stan).toBe("sciana");
    expect(najazd({ R: 5, d: 20, n: 0 }).stan).toBe("alarm"); expect(najazd(NAJAZD).stan).toBe("ok");
    expect(tekst(f4_3.pitfalls)).toContain("promień łuku i naddatek razem"); expect(najazd({ R: 8, d: 8.5, n: 0.5 }).stan).toBe("styk");
  });
});

describe("F2.3: grubość wióra", () => {
  it("największa grubość ze wzoru zgadza się z grubością liczoną po łuku pracy ostrza", () => {
    for (const ae of [0.5, 1, 2, 3.5, 5, 7, 10]) {
      const we = katWejscia(ae), h = Math.max(...Array.from({ length: 2001 }, (_, i) => grubosc((i / 2000) * we, 0.05)));
      expect(najwieksza(ae, 0.05).h, `ae ${ae}`).toBeCloseTo(h, 6);
    }
  });
  it("przykład płytki: ae 2 mm daje wiór o 20% cieńszy od fz", () => {
    const w = najwieksza(PRZYKLAD_F2.ae, PRZYKLAD_F2.fz); expect(w.wsp).toBeCloseTo(0.8, 9); expect(w.h).toBeCloseTo(0.032, 9); expect(w.fzPotrzebne).toBeCloseTo(0.05, 9);
    expect(tekst(f2_3)).toContain("ae = 2 mm"); expect(tekst(f2_3)).toContain("fz = 0,04 mm"); expect(FREZ_F2).toEqual({ D: 10, z: 4 });
  });
  it("przykład źródła Sandvik: D 20, ae 2, hex 0,1 daje fz 0,17", () => { expect(najwieksza(2, 0.1, 20).fzPotrzebne).toBeCloseTo(0.17, 2); });
  it("warunek kąta przystawienia 90° jest w tekście", () => { expect(tekst(f2_3.theory)).toContain("[[kąt przystawienia]] 90°"); });
});

describe("dane narzędzi zgodne z programem płytki", () => {
  it("F2.1: nawiertak T2 ma obroty i posuw z programu", () => {
    const i = plytka.findIndex((l) => l.startsWith("T2 M06")), blok = plytka.slice(i, i + 12), src = rozwiazanie(f2_1).split("\n"), k = src.findIndex((l) => l.startsWith("T2 M06"));
    const S = blok.find((l) => /^S\d+ M03$/.test(l)), F = blok.join(" ").match(/F(\d+)/)?.[0];
    expect(S).toBe("S600 M03"); expect(F).toBe("F36"); expect(src.slice(k)).toContain(S); expect(src.slice(k).join(" ")).toContain(` ${F}`);
    expect(rozwiazanie(f5_1)).toContain(S!); expect(parseProgram(rozwiazanie(f2_1)).lines.flatMap((l) => l.errors)).toEqual([]);
    expect(Math.round((Math.PI * 6 * 600) / 1000)).toBe(11);
  });
  it("F4.1 i P.2: wiertło ma numer T3 i rejestr H3", () => {
    expect(plytka.some((l) => l.startsWith("T3 M06 (WIERTLO"))).toBe(true); expect(tekst(f4_1)).toContain("H3 = 102,7 mm"); expect(tekst(f4_1)).not.toMatch(/\bT2\b|\bH2\b/);
  });
});

describe("zdania z warunkiem i nazwy", () => {
  it("brak twierdzeń bez warunku, które wskazał raport", () => {
    expect(tekst(f0_1)).not.toContain("zawsze dodatnia"); expect(tekst(f1_3)).not.toContain("każda wartość"); expect(tekst(f3_4)).not.toContain("odległość od punktu początkowego"); expect(tekst(t0_3)).not.toContain("średnicy noża");
  });
  it("linia śrubowa w F6.3 i F7, spirala raz jako nazwa warsztatowa i w zapisie programów", () => {
    const bezKodu = (d: LessonDoc) => tekst(d).replace(/SPIRAL[A-Z]*|"spirala"/g, "").match(/spiral\w*/giu) ?? [];
    expect(bezKodu(f6_3)).toHaveLength(1); expect(bezKodu(f7_1)).toEqual([]); expect(bezKodu(f7_2)).toEqual([]); expect(tekst(f6_3)).toContain("linii śrubowej");
  });
});
