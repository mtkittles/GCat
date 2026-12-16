import { describe, expect, it } from "vitest";
import { KLOCEK, miejsce, rzut, STRONY, widziane, ZAGADKI, type Bryla, type Kier, type Odc } from "@/lib/rzuty";

const szescian: Bryla = { w: [10, 20, 30], plus: [{ a: [0, 0, 0], b: [10, 20, 30] }], minus: [] };
const ma = (o: Odc[], x1: number, y1: number, x2: number, y2: number) => o.some((s) => s.x1 === x1 && s.y1 === y1 && s.x2 === x2 && s.y2 === y2);

describe("rzuty prostokątne", () => {
  it("prostopadłościan: cztery krawędzie widoczne, brak niewidocznych, wymiary według osi", () => {
    expect(STRONY.map((s) => { const r = rzut(szescian, s); return [s, r.w, r.h, r.widoczne.length, r.niewidoczne.length]; })).toEqual([
      ["przod", 10, 20, 4, 0], ["gora", 10, 30, 4, 0], ["dol", 10, 30, 4, 0], ["lewo", 30, 20, 4, 0], ["prawo", 30, 20, 4, 0], ["tyl", 10, 20, 4, 0],
    ]);
  });
  it("klocek, rzut główny: obrys L, stopień widoczny, wybranie w podstawie niewidoczne", () => {
    const r = rzut(KLOCEK, "przod");
    expect(ma(r.widoczne, 22, 14, 60, 14)).toBe(true);
    expect(ma(r.widoczne, 0, 28, 22, 28)).toBe(true);
    expect(ma(r.niewidoczne, 42, 0, 42, 14)).toBe(true);
  });
  it("rzut z góry: przód części u dołu rzutu, wybranie z prawej widoczne", () => {
    const r = rzut(KLOCEK, "gora");
    expect(ma(r.widoczne, 42, 10, 42, 20)).toBe(true);
    expect(ma(r.widoczne, 0, 12, 22, 12)).toBe(true); // krawędź stopnia: Z = 18, od przodu 12 mm
  });
  it("rzuty od lewej i od prawej są swoim lustrem w obrysie, a wybranie widać tylko z prawej", () => {
    const l = rzut(KLOCEK, "lewo"), p = rzut(KLOCEK, "prawo");
    expect(ma(p.widoczne, 10, 0, 10, 14)).toBe(true);
    expect(ma(l.niewidoczne, 10, 0, 10, 14)).toBe(true);
    expect(ma(l.widoczne, 18, 28, 18, 40)).toBe(true);
    expect(ma(p.widoczne, 12, 28, 12, 40)).toBe(true);
  });
  it("układ: trzeci kąt — rzut po stronie, z której patrzysz; pierwszy — po przeciwnej", () => {
    expect(miejsce("trzeci", "prawo")).toEqual([1, 0]);
    expect(miejsce("pierwszy", "prawo")).toEqual([-1, 0]);
    expect(miejsce("trzeci", "gora")).toEqual([0, 1]);
    expect(miejsce("pierwszy", "gora")).toEqual([0, -1]);
    for (const m of ["pierwszy", "trzeci"] as const) expect(new Set(STRONY.map((s) => miejsce(m, s).join())).size).toBe(6);
  });
  it("miska i kopuła zgadzają się z układem: rzut widziany po przesunięciu leży po stronie przesunięcia", () => {
    const D: Record<Kier, [number, number]> = { lewo: [-1, 0], prawo: [1, 0], gora: [0, 1], dol: [0, -1] };
    for (const m of ["pierwszy", "trzeci"] as const) for (const k of Object.keys(D) as Kier[]) expect(miejsce(m, widziane(m, k))).toEqual(D[k]);
  });
  it("zagadki: rzut od lewej i od prawej różnią się, więc metodę da się rozpoznać", () => {
    for (const z of ZAGADKI) expect(JSON.stringify(rzut(z.b, "lewo")), z.n).not.toBe(JSON.stringify(rzut(z.b, "prawo")));
  });
});
