import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { gcodes } from "@/lib/gcodes";
import { adres, blokG68, OBROT_G68, obroc, ROWEK_G68, srodekG68, ZAKRES_G68 } from "@/lib/obrot-g68";
import { G52_START, maszyna, PRZEDMIOT, REJESTR, ROWEK_O1001, ZAKRES_G52, type Uklad } from "@/lib/uklad-lokalny";
import { parseProgram } from "@/lib/parser";

/* Raport o języku, paczka 4, część 1: karty układów współrzędnych, ustawień i ruchu. */
const plik = (slug: string) => readFileSync(`content/kody/${slug}.mdx`, "utf8");
const karta = (slug: string) => gcodes.find((g) => g.slug === slug)!;
const KARTY = ["g01", "g02", "g09-g61-g64", "g10", "g15-g16", "g17-g19", "g20-g21", "g22-g23", "g27-g30", "g28", "g52-g53", "g54-g59", "g68-g69", "g92", "g93"];

describe("grafika G68: rachunek zgodny z symulatorem", () => {
  const tor = (glowa: string, [nx, ny]: readonly [number, number]) => parseProgram(`G21 G90 G17\nG54\nG00 X${adres(nx)} Y${adres(ny)} Z5.\n${glowa}\n${ROWEK_G68.map(([x, y]) => `G01 X${adres(x)} Y${adres(y)} F100`).join("\n")}\nG69`).lines.slice(4, 7).map((l) => [l.state.pos.x, l.state.pos.y]);
  it.each([[true, 0, 0, 30], [true, 25, -5, 75], [true, 40, 20, 90], [false, 10, 20, 30], [false, -10, 20, 90], [false, 35, 5, 45]])("jawny środek %s, punkt (%d, %d), R%d", (jawny, x, y, R) => {
    const o = { jawny, R, srodek: jawny ? [x, y] as const : [0, 0] as const, narz: jawny ? OBROT_G68.narz : [x, y] as const };
    tor(blokG68(o), o.narz).forEach(([px, py], i) => { const [ox, oy] = obroc(ROWEK_G68[i], srodekG68(o), R); expect(px).toBeCloseTo(ox, 9); expect(py).toBeCloseTo(oy, 9); });
  });
  it("obrócony rowek mieści się na rysunku dla każdego środka z zakresu", () => {
    for (const x of ZAKRES_G68.x) for (const y of ZAKRES_G68.y) for (let R = 0; R <= 90; R += 5) for (const p of ROWEK_G68) {
      const [px, py] = obroc(p, [x, y], R);
      expect(px).toBeGreaterThan(-33); expect(px).toBeLessThan(66); expect(py).toBeGreaterThan(-37); expect(py).toBeLessThan(66);
    }
  });
  it("blok bez X i Y podaje sam kąt", () => { expect(blokG68(OBROT_G68)).toBe("G68 X0. Y0. R30."); expect(blokG68({ ...OBROT_G68, jawny: false })).toBe("G68 R30."); });
});

describe("grafika G52: to samo przesunięcie w G54 i G55", () => {
  it("położenia zgodne z symulatorem, bez ponownego G52 po G55", () => {
    const [a, b] = [REJESTR.G54, REJESTR.G55], p = parseProgram(`G21 G90 G17\nG10 L2 P1 X${a[0]}. Y${a[1]}. Z0.\nG10 L2 P2 X${b[0]}. Y${b[1]}. Z0.\nG54\nG52 X${adres(G52_START[0])} Y${adres(G52_START[1])}\nG00 X0. Y0.\nG55\nG00 X0. Y0.`);
    const pos = (i: number) => [p.lines[i].state.pos.x, p.lines[i].state.pos.y];
    expect(pos(5)).toEqual(maszyna("G54", G52_START, [0, 0])); expect(pos(7)).toEqual(maszyna("G55", G52_START, [0, 0]));
  });
  it("rowek nie wychodzi poza przedmiot", () => {
    for (const u of ["G54", "G55"] as Uklad[]) for (const r of ROWEK_O1001) { const [x, y] = maszyna(u, [ZAKRES_G52.x[1], ZAKRES_G52.y[1]], r); expect(x - REJESTR[u][0]).toBeLessThan(PRZEDMIOT.x); expect(y - REJESTR[u][1]).toBeLessThan(PRZEDMIOT.y); }
  });
});

describe("fakty na kartach", () => {
  it("G22: naroże X Y Z ma większe współrzędne niż I J K, na karcie i na rysunku", () => {
    const zle = (s: string) => { const v = (l: string) => Number(s.match(new RegExp(`${l}(-?\\d+(?:\\.\\d*)?)`))![1]); return v("X") <= v("I") || v("Y") <= v("J") || v("Z") <= v("K"); };
    expect(zle(karta("g22-g23").example.match(/^G22 .*$/m)![0])).toBe(false);
    expect(zle(readFileSync("src/components/figs2.tsx", "utf8").match(/>(G22 X[^<]*)</)![1])).toBe(false);
  });
  it("G01: kąt rampy taki jak w lekcji F6.2 i artykule o wejściu w materiał", () => {
    expect(plik("g01")).toContain("1–3° dla stali i 3–10° dla materiałów nieżelaznych"); expect(plik("g01")).not.toMatch(/2–5°|do 15°/);
    expect(readFileSync("content/technologia/strategie/wejscie-w-material.mdx", "utf8")).toContain("1–3° dla stali i materiałów twardych, a 3–10° dla materiałów nieżelaznych");
  });
  it("G52, G53, G68, G92, G93: warunki, których brakowało", () => {
    expect(plik("g52-g53")).toContain("Przesunięcie działa w każdym układzie"); expect(plik("g52-g53")).not.toContain("tylko z G00 lub G01");
    expect(plik("g68-g69")).toContain("PS0412"); expect(karta("g68-g69").pitfalls.join(" ")).toContain("Pierwszy ruch po G69 musi być absolutny");
    expect(karta("g92").desc).toContain("wszystkie układy G54–G59"); expect(karta("g93").short).not.toContain("ile razy");
  });
  it("każda z 15 kart ma źródło, a „spirala” i „helisa” zniknęły z opisów", () => {
    for (const s of KARTY) { expect(karta(s).sources?.length, s).toBeGreaterThan(0); expect(plik(s), s).not.toMatch(/spiral|helis/i); }
  });
  it("nazwy i definicje: przedmiot, punkt początkowy", () => {
    expect(karta("g54-g59").name).toBe("Układy współrzędnych przedmiotu");
    for (const s of ["g02", "g54-g59", "g28"]) expect(plik(s), s).not.toMatch(/zer[ao] detalu|punkt\w* startu/);
  });
});
