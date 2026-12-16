import { describe, expect, it } from "vitest";
import { bladOsi, naDlugosc, ocena, odch, odchylka, srodekPola, type Blad } from "@/components/tolerancje3d/logika-relacje";
import { pasMinimalny } from "@/lib/gdt";

const B = (e: number, p: number, q = 0, qy = 0): Blad => ({ e, p, q, qy });
describe("tolerancje kierunku i położenia", () => {
  it("samo przesunięcie nie psuje kierunku, a w położeniu liczy się podwójnie", () => {
    expect(odchylka("rownoleglosc", B(0, 0, 30))).toBeCloseTo(0, 9);
    expect(odchylka("symetria", B(0, 0, 30))).toBeCloseTo(60, 9);
    expect(odchylka("pozycja", B(0, 0, 30, -40))).toBeCloseTo(100, 9);
  });
  it("samo pochylenie: odchyłka kierunku = różnica wysokości na całej długości", () => {
    expect(odchylka("nachylenie", B(0, 40))).toBeCloseTo(40, 9);
    expect(odchylka("prostopadlosc", B(0, -40, 25))).toBeCloseTo(40, 9);
  });
  it("kształt ≤ kierunek ≤ położenie dla każdego błędu", () => {
    for (const e of [0, 20, 60]) for (const p of [-80, -10, 0, 35, 80]) for (const q of [-60, 0, 20]) for (const qy of [0, 30]) {
      const w = ocena(B(e, p, q, qy));
      expect(w.kierunek).toBeGreaterThanOrEqual(w.ksztalt - 1e-9);
      expect(w.polozenie).toBeGreaterThanOrEqual(w.kierunek - 1e-9);
    }
  });
  it("kształt = najwęższy pas, także przy pochyleniu (niezależne sprawdzenie)", () => {
    for (const p of [0, 30, 80]) {
      const b = B(40, p, 10), pts = Array.from({ length: 401 }, (_, i): [number, number] => [-1 + i / 200, odch(b, -1 + i / 200) / 100]);
      expect(pasMinimalny(pts).w * 100).toBeCloseTo(40, 3);
    }
  });
  it("pole kierunku idzie za elementem, pole położenia stoi", () => {
    expect(srodekPola("rownoleglosc", B(0, 40, 25))).toBeCloseTo(25, 9);
    expect(srodekPola("wspolosiowosc", B(0, 40, 25))).toBe(0);
  });
  it("przeliczenie na długość i błąd krótkiej bazy", () => {
    expect(naDlugosc(0.01, 40, 100)).toBeCloseTo(0.025, 9);
    expect(naDlugosc(0.631, 1000, 61.3606)).toBeCloseTo(0.0387, 4); // przykład Filipowski i in., s. 40
    expect(bladOsi(0.0001, 0.5, 13)).toBeCloseTo(0.0026, 9); // przykład z forum ZEISS, cale
    expect(bladOsi(0.002, 20, 150)).toBeCloseTo(0.015, 9);
  });
});
