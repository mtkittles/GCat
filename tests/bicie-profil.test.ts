import { describe, expect, it } from "vitest";
import { bicie, bicieCalkowite, type BladB } from "@/components/tolerancje3d/logika-bicie";
import { dopasuj, ocenaP, odchP, type BladP } from "@/components/tolerancje3d/logika-profil";

const B = (m: number, o: number, z: number): BladB => ({ m, o, z });
describe("bicie", () => {
  it("mimośród liczy się podwójnie, sama okrągłość raz", () => {
    expect(bicie("promieniowe", B(10, 0, 0), 0).w).toBeCloseTo(20, 6);
    expect(bicie("promieniowe", B(0, 30, 0), 0).w).toBeCloseTo(30, 2);
  });
  it("bicie nie przekracza sumy składowych i nie jest mniejsze od każdej z nich", () => {
    for (const m of [5, 20, 40]) for (const o of [0, 10, 40]) { const w = bicie("promieniowe", B(m, o, 0), 0).w; expect(w).toBeLessThanOrEqual(2 * m + o + 1e-9); expect(w).toBeGreaterThanOrEqual(Math.max(o, 2 * m) * 0.8); }
  });
  it("stożek widać tylko w biciu całkowitym", () => {
    const b = B(0, 0, 40);
    for (const w of [-1, 0, 1]) expect(bicie("promieniowe", b, w).w).toBeCloseTo(0, 9);
    expect(bicieCalkowite("promieniowe", b).w).toBeCloseTo(40, 9);
  });
  it("wklęsłe czoło: bicie osiowe w każdym okręgu zero, całkowite nie", () => {
    const b = B(0, 0, 30);
    for (const w of [0.3, 0.6, 1]) expect(bicie("osiowe", b, w).w).toBeCloseTo(0, 9);
    expect(bicieCalkowite("osiowe", b).w).toBeCloseTo(30 * (1 - 0.09), 9);
  });
  it("pochylone czoło: wynik rośnie z promieniem; całkowite ≥ w dowolnym przekroju", () => {
    expect(bicie("osiowe", B(40, 0, 0), 0.5).w).toBeCloseTo(20, 6);
    expect(bicie("osiowe", B(40, 0, 0), 1).w).toBeCloseTo(40, 6);
    for (const r of ["promieniowe", "osiowe"] as const) for (const w of [0.3, 0.7, 1]) expect(bicieCalkowite(r, B(10, 20, 30)).w).toBeGreaterThanOrEqual(bicie(r, B(10, 20, 30), w).w - 0.5);
  });
});

const P = (n: number, w: number, p: number, s: number): BladP => ({ n, w, p, s });
describe("profil", () => {
  it("naddatek: rozstęp zero, profil podwojony (pole stoi na nominale)", () => {
    const r = ocenaP("powierzchnia", P(20, 0, 0, 0), true, 0);
    expect(r.rozstep).toBeCloseTo(0, 9); expect(r.profil).toBeCloseTo(40, 9);
  });
  it("przesunięcie znika bez bazy, z bazami liczy się w całości", () => {
    expect(ocenaP("linia", P(0, 0, 30, 0), false, 0).profil).toBeLessThan(0.1);
    expect(ocenaP("powierzchnia", P(0, 0, 30, 0), false, 0).profil).toBeLessThan(0.1);
    expect(ocenaP("powierzchnia", P(0, 0, 30, 0), true, 0).profil).toBeGreaterThan(50);
  });
  it("skręcenie: profil linii bez bazy go nie widzi, profil powierzchni tak", () => {
    expect(ocenaP("linia", P(0, 0, 0, 40), false, 1).profil).toBeLessThan(0.1);
    expect(ocenaP("powierzchnia", P(0, 0, 0, 40), false, 0).profil).toBeGreaterThan(40);
  });
  it("bez bazy wynik nie jest większy niż z bazami", () => {
    for (const r of ["linia", "powierzchnia"] as const) for (const b of [P(10, 20, 20, 0), P(-15, 10, 0, 30), P(0, 40, -30, 20)]) expect(ocenaP(r, b, false, 0.5).profil).toBeLessThanOrEqual(ocenaP(r, b, true, 0.5).profil + 1e-6);
  });
  it("dopasowanie minimalizuje największe odchylenie: przypadek znany i przeszukanie sąsiedztwa", () => {
    // x² na [−1, 1] przybliżone prostą a + bx: najlepsze a = 1/2, b = 0, błąd 1/2
    const x = Array.from({ length: 41 }, (_, i) => -1 + i / 20), w = dopasuj(x.map((v) => [1, v]), x.map((v) => v * v));
    expect(w.max).toBeCloseTo(0.5, 2); expect(w.c[0]).toBeCloseTo(0.5, 1);
    const b = P(5, 30, 10, 0), u = Array.from({ length: 61 }, (_, i) => -1 + i / 30), o = ocenaP("linia", b, false, 0), m = o.profil / 2;
    for (const k of [-1, -0.3, 0.3, 1]) for (const f of [(q: number) => 1 + 0 * q, (q: number) => q]) expect(Math.max(...u.map((q) => Math.abs(odchP(b, q, 0) - o.ruch(q, 0) - k * f(q))))).toBeGreaterThan(m - 0.35);
  });
});
