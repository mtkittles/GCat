import { createElement as h, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it as test } from "vitest";
import Kalkulator from "@/app/kalkulator/pasowania/Pasowania";
import { DwaPunkty, OdchylkiCwiczenie, PasowaniePara } from "@/components/technologia/interaktywne-pasowania";
import { brakSymbolu, granice, it, KLASY, losujZadanie286, ocenGranice, ocenWalek, odchylki, paraZ, pasowanie, PODPRZEDZIALY, powloka, PRZEDZIALY, przedzial, rozbij, TYPOWE, uklad, zapis } from "@/lib/pasowania";

const S = (t: string) => { const s = rozbij(t); if (!s) throw new Error(t); return s; };
const od = (D: number, t: string) => { const o = odchylki(D, S(t)); return [o.g, o.d]; };
const SR = PRZEDZIALY.map((g, i) => (i ? (PRZEDZIALY[i - 1] + g) / 2 : 2)), SP = PODPRZEDZIALY.map((g, i) => (i ? (PODPRZEDZIALY[i - 1] + g) / 2 : 2));

describe("tolerancje normalne", () => {
  test("IT6 i wyżej: mnożnik jednostki tolerancji i = 0,45∛D + 0,001D (ISO 286-1, zał. A wydania 1988)", () => {
    const M: Record<number, number> = { 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100, 12: 160, 13: 250, 14: 400 };
    for (const [kl, m] of Object.entries(M)) PRZEDZIALY.forEach((g, i) => {
      if (!i) return; // do 3 mm norma zaokrągla mocniej: 8,7 na 10 µm
      const D = Math.sqrt(PRZEDZIALY[i - 1] * g), w = m * (0.45 * Math.cbrt(D) + 0.001 * D);
      expect(Math.abs(it(SR[i], Number(kl)) - w), `IT${kl} do ${g}`).toBeLessThan(Math.max(0.7, 0.07 * w)); // tablice są zaokrąglone
    });
  });
  test("każda klasa szersza od poprzedniej, co pięć klas dziesięć razy", () => {
    for (const D of SR) { for (let k = 5; k <= 14; k++) expect(it(D, k)).toBeGreaterThan(it(D, k - 1)); for (const k of [6, 7, 8, 9]) expect(it(D, k + 5) / it(D, k)).toBeCloseTo(10, -1); }
  });
  test("wymiar graniczny należy do niższego przedziału", () => { expect(przedzial(30)).toEqual([18, 30]); expect(przedzial(30.001)).toEqual([30, 50]); expect(it(50, 7)).toBe(25); expect(it(50.1, 7)).toBe(30); });
});

describe("odchyłki porównane z tablicami", () => {
  // wyciąg z JIS B 0401 (Miki Pulley), odczyt 27.12.2026: [górna, dolna] dla średnic 5, 8, 12, 25, 40, 60, 90, 130, 190, 260, 320, 420
  const D = [5, 8, 12, 25, 40, 60, 90, 130, 190, 260, 320, 420];
  const TAB: Record<string, [number, number][]> = {
    d9: [[-30, -60], [-40, -76], [-50, -93], [-65, -117], [-80, -142], [-100, -174], [-120, -207], [-145, -245], [-170, -285], [-190, -320], [-210, -350], [-230, -385]],
    e8: [[-20, -38], [-25, -47], [-32, -59], [-40, -73], [-50, -89], [-60, -106], [-72, -126], [-85, -148], [-100, -172], [-110, -191], [-125, -214], [-135, -232]],
    f7: [[-10, -22], [-13, -28], [-16, -34], [-20, -41], [-25, -50], [-30, -60], [-36, -71], [-43, -83], [-50, -96], [-56, -108], [-62, -119], [-68, -131]],
    g6: [[-4, -12], [-5, -14], [-6, -17], [-7, -20], [-9, -25], [-10, -29], [-12, -34], [-14, -39], [-15, -44], [-17, -49], [-18, -54], [-20, -60]],
    j6: [[6, -2], [7, -2], [8, -3], [9, -4], [11, -5], [12, -7], [13, -9], [14, -11], [16, -13], [16, -16], [18, -18], [20, -20]],
    k6: [[9, 1], [10, 1], [12, 1], [15, 2], [18, 2], [21, 2], [25, 3], [28, 3], [33, 4], [36, 4], [40, 4], [45, 5]],
    m6: [[12, 4], [15, 6], [18, 7], [21, 8], [25, 9], [30, 11], [35, 13], [40, 15], [46, 17], [52, 20], [57, 21], [63, 23]],
    n6: [[16, 8], [19, 10], [23, 12], [28, 15], [33, 17], [39, 20], [45, 23], [52, 27], [60, 31], [66, 34], [73, 37], [80, 40]],
    p6: [[20, 12], [24, 15], [29, 18], [35, 22], [42, 26], [51, 32], [59, 37], [68, 43], [79, 50], [88, 56], [98, 62], [108, 68]],
    r6: [[23, 15], [28, 19], [34, 23], [41, 28], [50, 34], [60, 41], [73, 51], [88, 63], [106, 77], [126, 94], [144, 108], [166, 126]],
    E8: [[38, 20], [47, 25], [59, 32], [73, 40], [89, 50], [106, 60], [126, 72], [148, 85], [172, 100], [191, 110], [214, 125], [232, 135]],
    F8: [[28, 10], [35, 13], [43, 16], [53, 20], [64, 25], [76, 30], [90, 36], [106, 43], [122, 50], [137, 56], [151, 62], [165, 68]],
    G7: [[16, 4], [20, 5], [24, 6], [28, 7], [34, 9], [40, 10], [47, 12], [54, 14], [61, 15], [69, 17], [75, 18], [83, 20]],
    J7: [[6, -6], [8, -7], [10, -8], [12, -9], [14, -11], [18, -12], [22, -13], [26, -14], [30, -16], [36, -16], [39, -18], [43, -20]],
    K7: [[3, -9], [5, -10], [6, -12], [6, -15], [7, -18], [9, -21], [10, -25], [12, -28], [13, -33], [16, -36], [17, -40], [18, -45]],
    M7: [[0, -12], [0, -15], [0, -18], [0, -21], [0, -25], [0, -30], [0, -35], [0, -40], [0, -46], [0, -52], [0, -57], [0, -63]],
    N7: [[-4, -16], [-4, -19], [-5, -23], [-7, -28], [-8, -33], [-9, -39], [-10, -45], [-12, -52], [-14, -60], [-14, -66], [-16, -73], [-17, -80]],
    P7: [[-8, -20], [-9, -24], [-11, -29], [-14, -35], [-17, -42], [-21, -51], [-24, -59], [-28, -68], [-33, -79], [-36, -88], [-41, -98], [-45, -108]],
    R7: [[-11, -23], [-13, -28], [-16, -34], [-20, -41], [-25, -50], [-30, -60], [-38, -73], [-48, -88], [-60, -106], [-74, -126], [-87, -144], [-103, -166]],
  };
  for (const [k, w] of Object.entries(TAB)) test(`${k}`, () => { expect(D.map((x) => od(x, k))).toEqual(w); });

  test("podprzedziały c, r, s i otwory D10, S7 (tablice w FreeCAD TechDraw)", () => {
    expect(SP.map((x) => -odchylki(x, S("c11")).g)).toEqual([60, 70, 80, 95, 95, 110, 110, 120, 130, 140, 150, 170, 180, 200, 210, 230, 240, 260, 280, 300, 330, 360, 400, 440, 480]);
    expect(SP.map((x) => odchylki(x, S("r6")).g)).toEqual([16, 23, 28, 34, 34, 41, 41, 50, 50, 60, 62, 73, 76, 88, 90, 93, 106, 109, 113, 126, 130, 144, 150, 166, 172]);
    expect(SP.map((x) => odchylki(x, S("s6")).g)).toEqual([20, 27, 32, 39, 39, 48, 48, 59, 59, 72, 78, 93, 101, 117, 125, 133, 151, 159, 169, 190, 202, 226, 244, 272, 292]);
    expect(SP.map((x) => odchylki(x, S("D10")).g)).toEqual([60, 78, 98, 120, 120, 149, 149, 180, 180, 220, 220, 260, 260, 305, 305, 305, 355, 355, 355, 400, 400, 440, 440, 480, 480]);
    expect(SP.map((x) => odchylki(x, S("S7")).g)).toEqual([-14, -15, -17, -21, -21, -27, -27, -34, -34, -42, -48, -58, -66, -77, -85, -93, -105, -113, -123, -138, -150, -169, -187, -209, -229]);
  });
  test("a, b, t, u, x zgodne ze wzorami, z których powstały tablice (zaokrąglenie do 5%)", () => {
    const wz: Record<string, (D: number, i: number) => number> = {
      a: (D) => (D <= 120 ? 265 + 1.3 * D : 3.5 * D), b: (D) => (D <= 160 ? 140 + 0.85 * D : 1.8 * D),
      t: (D, i) => it(SP[i], 7) + 0.63 * D, u: (D, i) => it(SP[i], 7) + D, x: (D, i) => it(SP[i], 7) + 1.6 * D,
    };
    for (const [l, f] of Object.entries(wz)) SP.forEach((s, i) => {
      if (i < 4 || (l === "t" && s <= 24)) return; // do 14 mm norma odchodzi od wzorów, wartości niżej z tablicy
      const w = f(Math.sqrt(PODPRZEDZIALY[i - 1] * PODPRZEDZIALY[i]), i), o = odchylki(s, S(l === "a" || l === "b" ? `${l}11` : `${l}6`));
      expect(Math.abs(Math.min(Math.abs(o.g), Math.abs(o.d)) - w) / w, `${l} przy ${s}`).toBeLessThan(l === "t" && s < 30 ? 0.09 : 0.05);
    });
    // Mitsubishi Materials, tablica wałków: do 14 mm
    expect([2, 5, 8, 12].map((x) => od(x, "u6")[1])).toEqual([18, 23, 28, 33]);
    expect([2, 5, 8].map((x) => od(x, "x6")[1])).toEqual([20, 28, 34]);
    expect([2, 5, 8, 12, 20].map((x) => od(x, "b9")[0])).toEqual([-140, -140, -150, -150, -160]);
  });
  test("małe wymiary i wyjątki: do 3 mm bez poprawki Δ, N9, P9, M6 przy 250–315", () => {
    expect(od(2, "K7")).toEqual([0, -10]); expect(od(2, "N7")).toEqual([-4, -14]); expect(od(2, "k6")).toEqual([6, 0]);
    expect([2, 5, 25, 200].map((x) => od(x, "N9"))).toEqual([[-4, -29], [0, -30], [0, -52], [0, -115]]); // Elesa+Ganter
    expect([2, 5, 25, 200].map((x) => od(x, "P9"))).toEqual([[-6, -31], [-12, -42], [-22, -74], [-50, -165]]);
    expect(od(280, "M6")).toEqual([-9, -41]); expect(od(240, "M6")).toEqual([-8, -37]);
    expect(od(40, "JS9")).toEqual([31, -31]); expect(od(40, "js7")).toEqual([12.5, -12.5]);
  });
  test("poprawka Δ jak w tablicy 3 normy: IT minus poprzednia klasa", () => { expect(odchylki(40, S("K7")).delta).toBe(9); expect(odchylki(40, S("K8")).delta).toBe(14); expect(odchylki(40, S("P9")).delta).toBeUndefined(); });
});

describe("pasowania", () => {
  test("przykłady ZUT Szczecin 2025 (Grzejda, s. 5–6)", () => {
    expect(od(30, "F8")).toEqual([53, 20]); expect(od(50, "k5")).toEqual([13, 2]); expect(od(80, "N7")).toEqual([-9, -39]);
    expect(pasowanie(100, S("K6"), S("d5"))).toMatchObject({ Lmax: 139, Lmin: 102, rodzaj: "luźne" });
    expect(pasowanie(70, S("M7"), S("h6"))).toMatchObject({ Lmax: 19, Lmin: -30, rodzaj: "mieszane" });
    expect(pasowanie(25, S("H7"), S("p6"))).toMatchObject({ Lmax: -1, Lmin: -35, rodzaj: "ciasne" });
  });
  test("przykład Politechniki Gdańskiej: ⌀65 H7/m6, tolerancja pasowania 0,049 mm", () => { expect(pasowanie(65, S("H7"), S("m6"))).toMatchObject({ Lmax: 19, Lmin: -30, Tp: 49 }); });
  test("artykuł: ⌀40 H7/g6, H7/k6, H7/p6", () => {
    expect(pasowanie(40, S("H7"), S("g6"))).toMatchObject({ Lmax: 50, Lmin: 9, rodzaj: "luźne" });
    expect(pasowanie(40, S("H7"), S("k6"))).toMatchObject({ Lmax: 23, Lmin: -18, rodzaj: "mieszane" });
    expect(pasowanie(40, S("H7"), S("p6"))).toMatchObject({ Lmax: -1, Lmin: -42, rodzaj: "ciasne" });
    expect(granice(40, odchylki(40, S("g6")))).toEqual({ max: 39.991, min: 39.975 });
  });
  test("stały otwór i stały wałek dają ten sam luz (K, M, N do IT8, P i dalej do IT7, otwór o klasę gorszy)", () => {
    for (const D of SP) if (D > 3) for (const l of ["g", "k", "m", "n", "p", "r", "s", "u"]) {
      const a = pasowanie(D, S("H7"), S(`${l}6`)), b = pasowanie(D, S(`${l.toUpperCase()}7`), S("h6"));
      expect([b.Lmax, b.Lmin], `${l} przy ${D}`).toEqual([a.Lmax, a.Lmin]);
    }
  });
  test("typowe pasowania istnieją w całym zakresie, a rodzaj nie zależy od wymiaru poza H7/n6, H7/p6 i H7/r6", () => {
    for (const t of TYPOWE) {
      const [o, w] = paraZ(t)!, r = new Set(SP.map((D) => { expect(brakSymbolu(D, o)).toBeNull(); return pasowanie(D, o, w).rodzaj; }));
      expect(uklad(o, w)).toBe("stały otwór");
      if (!/n6|p6|r6/.test(t)) expect(r.size, t).toBe(1);
    }
    expect(pasowanie(2, S("H7"), S("p6")).rodzaj).toBe("mieszane"); // do 3 mm IT7 to 10 µm, a p6 zaczyna się od +6
    expect(pasowanie(40, S("H7"), S("n6")).rodzaj).toBe("mieszane");
  });
  test("każdy symbol z listy liczy się w całym zakresie: górna nad dolną o tolerancję", () => {
    for (const co of ["otwor", "walek"] as const) for (const [l, kl] of Object.entries(KLASY[co])) for (const k of kl) for (const D of SP) {
      const s = S(`${l}${k}`); expect(s).toEqual({ co, lit: l, kl: k });
      if (brakSymbolu(D, s)) continue;
      const o = odchylki(D, s); expect(o.g - o.d, `${zapis(s)} ${D}`).toBeCloseTo(it(D, k), 9); expect(Object.is(o.g, -0) || Object.is(o.d, -0)).toBe(false);
    }
  });
  test("czego nie ma w tablicach", () => {
    expect(rozbij("H77")).toBeNull(); expect(rozbij("Q7")).toBeNull(); expect(rozbij("k9")).toBeNull(); expect(rozbij("JS7")?.co).toBe("otwor"); expect(rozbij("js6")?.lit).toBe("js");
    expect(brakSymbolu(20, S("t6"))).toMatch(/24 mm/); expect(brakSymbolu(30, S("t6"))).toBeNull(); expect(brakSymbolu(0.5, S("H7"))).toMatch(/od 1/); expect(brakSymbolu(1, S("a11"))).toMatch(/1 mm/);
  });
});

describe("znak Ⓔ i ćwiczenie", () => {
  const h6 = granice(20, odchylki(20, S("h6")));
  test("wygięty wałek przechodzi pomiar dwupunktowy, a powłoki nie", () => {
    expect(h6).toEqual({ max: 20, min: 19.987 });
    expect(ocenWalek(19.995, 0.03, h6)).toEqual({ dwaPunkty: true, powloka: false, bezE: true, zE: false });
    expect(ocenWalek(19.99, 0.01, h6)).toEqual({ dwaPunkty: true, powloka: true, bezE: true, zE: true });
    expect(ocenWalek(20.002, 0, h6).bezE).toBe(false); expect(powloka(19.995, 0.03)).toBe(20.025);
  });
  test("ocena wpisu rozpoznaje pomyłkę", () => {
    const z = { D: 40, s: S("g6") }, o = (a: string, b: string) => ocenGranice(a, b, z);
    expect(o("39,991", "39,975")).toBe("ok"); expect(o("39.991", "39.975")).toBe("ok"); expect(o("39,975", "39,991")).toBe("zamiana");
    expect(o("", "39,975")).toBe("puste"); expect(o("40,007", "39,991")).toBe("strona"); expect(o("40,025", "40,009")).toBe("znak");
    expect(o("39,91", "39,75")).toBe("przecinek"); expect(o("39,99", "39,971")).toBe("przedzial"); expect(o("39,991", "39,9")).toBe("dolny"); expect(o("39,9", "39,975")).toBe("gorny"); expect(o("1", "2")).toBe("inne");
    expect(ocenGranice("40,018", "40,002", { D: 40, s: S("k6") })).toBe("ok"); expect(ocenGranice("40", "39,984", { D: 40, s: S("h6") })).toBe("ok");
  });
  test("losowanie: inne niż poprzednie, każde zadanie ma rozwiązanie", () => {
    let x = 7, z = null as ReturnType<typeof losujZadanie286> | null; const los = () => (x = (x * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 300; i++) {
      const n = losujZadanie286(z, los), g = granice(n.D, odchylki(n.D, n.s)); expect(zapis(n.s) !== (z ? zapis(z.s) : "")).toBe(true);
      expect(ocenGranice(String(g.max), String(g.min), n)).toBe("ok"); z = n;
    }
  });
});

describe("strona", () => {
  const txt = (C: ComponentType) => renderToStaticMarkup(h(C)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  test("grafiki pokazują liczby przykładu", () => {
    expect(txt(PasowaniePara)).toMatch(/luz 0,029 mm.*luz od 0,009 do 0,050 mm, pasowanie luźne/);
    expect(txt(DwaPunkty)).toMatch(/19,995 mm w każdym miejscu, w granicach h6.*⌀ ?20,025 mm.*część zgodna/);
    expect(txt(OdchylkiCwiczenie)).toMatch(/Podaj wymiary graniczne: wałek ⌀25 g6/);
  });
  test("kalkulator startuje od ⌀40 H7/g6", () => { const t = txt(Kalkulator); expect(t).toContain("Wynik: ⌀40 H7/g6"); expect(t).toMatch(/otwór H7 \+25 0 40,025 40,000 40,0125/); expect(t).toMatch(/wałek g6 −9 −25 39,991 39,975 39,983/); });
});
