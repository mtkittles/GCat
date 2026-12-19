import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REF_UMOWNY, parseProgram, type Segment } from "@/lib/parser";
import { validate } from "@/lib/parser/validate";
import { dnaWejsc, drogaZ, ruchyCyklu, type CyklZ } from "@/lib/cykl-g83";
import { opisRef, opisWrz } from "@/components/simulator/odczyt";

/*
  Raport 01–09, paczka B2 (próba T04, karty 04.08, 04.11, 04.14, 06.07).
  FANUC B-64304EN-2/01, rozdz. 5.1: krok G83 od R, powrót G84/G85/G89 posuwem do R, postój G82/G89;
  B-64304EN/03, rozdz. 6.1: G28 przez punkt pośredni, tylko osie z bloku.
*/
const GLOWA = "G21 G90 G94 G17 G54\nG43 H1 Z50.\nS1000 M03\nG00 X30. Y20.\nG00 Z10.\n";
const cykl = (blok: string) => { const p = parseProgram(`${GLOWA}${blok}\nG80`); return p.segments.filter((s) => s.line === 5); };
const osZ = (s: readonly Segment[]) => s.map((x) => [x.kind === "rapid" ? "rap" : x.kind === "linear" ? "cut" : x.kind, x.from.z, x.to.z]);
const model = (c: Partial<CyklZ>) => ruchyCyklu({ kod: 83, start: 10, R: 2, Z: -34, Q: 10, d: 1, ...c });

describe("T04: liczba wejść G83 od R2 do Z−34", () => {
  it.each([[5, 8], [10, 4], [34, 2], [36, 1], [9, 4], [12, 3]])("Q%d → %d wejść, bez pustego wejścia na końcu", (Q, n) => {
    const s = cykl(`G99 G83 Z-34. R2. Q${Q}. F477`);
    expect(s.filter((x) => x.kind === "linear")).toHaveLength(n);
    expect(dnaWejsc(model({ Q }))).toHaveLength(n);
    for (const x of s) if (x.kind === "linear") expect(x.from.z - x.to.z).toBeGreaterThan(1);
  });
  it("rysunek w artykule i parser mają ten sam tor, także w G81 i G73", () => {
    for (const Q of [3, 5, 9, 10, 12, 20, 34, 36]) expect(model({ Q }).map((m) => [m.k, m.z0, m.z1]), `Q${Q}`).toEqual(osZ(cykl(`G99 G83 Z-34. R2. Q${Q}. F477`)));
    expect(model({ kod: 81 }).map((m) => [m.k, m.z0, m.z1])).toEqual(osZ(cykl("G99 G81 Z-34. R2. F477")));
    expect(model({ kod: 73 }).map((m) => [m.k, m.z0, m.z1])).toEqual(osZ(cykl("G99 G73 Z-34. R2. Q10. F477")));
  });
  it("dna i drogi z rachunku w artykule", () => {
    expect(dnaWejsc(model({}))).toEqual([-8, -18, -28, -34]);
    for (const [Q, cut, rap, s] of [[5, 43, 317, 7.31], [10, 39, 161, 5.87], [20, 37, 83, 5.15], [34, 37, 111, 5.32]]) {
      const r = model({ Q });
      expect([drogaZ(r, "cut"), drogaZ(r, "rap")], `Q${Q}`).toEqual([cut, rap]);
      expect((cut / 477 + rap / 10000) * 60).toBeCloseTo(s, 2);
    }
    const g81 = model({ kod: 81 });
    expect([drogaZ(g81, "cut"), drogaZ(g81, "rap")]).toEqual([36, 44]);
    const mdx = readFileSync("content/technologia/obliczenia/dobor-parametrow-wiercenia.mdx", "utf8");
    expect(mdx).toContain("Z−8, Z−18, Z−28 i Z−34"); expect(mdx).toContain("\\frac{161}{10\\,000}");
  });
  it("wiertło kręte: Z−23, Q4 kończy się krokiem 1 mm", () => {
    expect(dnaWejsc(model({ Z: -23, Q: 4 }))).toEqual([-2, -6, -10, -14, -18, -22, -23]);
  });
});

describe("powrót z dna", () => {
  it.each(["G84", "G85", "G89"])("%s z G98: posuw do R, dalej ruch szybki", (g) => {
    expect(osZ(cykl(`G98 ${g} Z-20. R5. F600`))).toEqual([["rap", 10, 5], ["cut", 5, -20], ["cut", -20, 5], ["rap", 5, 10]]);
    expect(osZ(cykl(`G99 ${g} Z-20. R5. F600`))).toEqual([["rap", 10, 5], ["cut", 5, -20], ["cut", -20, 5]]);
  });
  it("G81 i G86 wracają ruchem szybkim od razu na poziom początkowy", () => {
    for (const g of ["G81", "G86"]) expect(osZ(cykl(`G98 ${g} Z-20. R5. F600`)).at(-1)).toEqual(["rap", -20, 10]);
  });
  it("G82 i G89 z P stoją na dnie, a postój liczy się raz", () => {
    for (const g of ["G82", "G89"]) {
      const s = cykl(`G99 ${g} Z-20. R5. P500 F600`), i = s.findIndex((x) => x.kind === "dwell");
      expect(s[i]).toMatchObject({ seconds: 0.5, to: { z: -20 } });
      const bez = parseProgram(`${GLOWA}G99 ${g} Z-20. R5. F600\nG80`).seconds;
      expect(parseProgram(`${GLOWA}G99 ${g} Z-20. R5. P500 F600\nG80`).seconds - bez).toBeCloseTo(0.5, 6);
    }
  });
});

describe("G76 na frezarce (EMCO WinNC Fanuc 21MB, s. D23; FANUC B-64304EN-2/01, 5.1.3, s. 43–44)", () => {
  type W = [string, number, number, number, string?];
  const tor = (src: string, o = {}): W[] => parseProgram(GLOWA + src, o).segments.filter((s) => s.line >= 5)
    .map((s) => [s.kind, ...[s.to.x, s.to.y, s.to.z].map((v) => +v.toFixed(4)), ...(s.kind !== "dwell" && s.wrz ? [s.wrz] : [])] as W);
  const ostrz = (src: string) => validate(parseProgram(`${GLOWA}${src}\nG80\nM05\nM30`)).map((v) => v.msg).filter((m) => /Q/.test(m));

  it("G98: odsunięcie o Q, wyjazd obok osi na poziom początkowy, powrót na oś i start wrzeciona", () => {
    expect(tor("G98 G76 Z-25. R2. Q0.2 F127")).toEqual([["rapid", 30, 20, 2], ["linear", 30, 20, -25], ["rapid", 29.8, 20, -25, "stop"], ["rapid", 29.8, 20, 10, "stop"], ["rapid", 30, 20, 10, "start"]]);
  });
  it("G99: powrót na oś dopiero na R", () => {
    expect(tor("G99 G76 Z-25. R2. Q0.2 F127").slice(-2)).toEqual([["rapid", 29.8, 20, 2, "stop"], ["rapid", 30, 20, 2, "start"]]);
  });
  it("kolejne otwory: przejazd z osi na oś, Q zostaje, dopóki nie ma nowego", () => {
    const t = tor("G99 G76 X30. Y20. Z-25. R2. Q0.2 F127\nX50.\nX70. Q0.5\nX90.\nG80");
    expect(t.filter((s) => s[0] === "rapid" && s[3] === -25).map((s) => s[1])).toEqual([29.8, 49.8, 69.5, 89.5]);
    expect(t.filter((s) => s[4] === "start").map((s) => [s[1], s[3]])).toEqual([[30, 2], [50, 2], [70, 2], [90, 2]]);
    expect(t.filter((s) => s[0] === "linear").map((s) => s[1])).toEqual([30, 50, 70, 90]);
  });
  it("tor inny niż w G86: to samo skrawanie, wyjazd G86 idzie po osi", () => {
    const g76 = tor("G98 G76 Z-25. R2. Q0.2 F127"), g86 = tor("G98 G86 Z-25. R2. F127");
    expect(g86).toEqual([["rapid", 30, 20, 2], ["linear", 30, 20, -25], ["rapid", 30, 20, 10, "start"]]);
    expect(g76).not.toEqual(g86); expect(g76.slice(0, 2)).toEqual(g86.slice(0, 2));
  });
  it("kierunek odsunięcia: domyślnie X−, do zmiany opcją; opis nazywa to założeniem", () => {
    for (const [k, x, y] of [["X+", 30.2, 20], ["X-", 29.8, 20], ["Y+", 30, 20.2], ["Y-", 30, 19.8]] as const) expect(tor("G98 G76 Z-25. R2. Q0.2 F127", { kierunekQ: k })[2].slice(1, 3), k).toEqual([x, y]);
    expect(parseProgram(`${GLOWA}G98 G76 Z-25. R2. Q0.2 F127`).lines[5].description).toMatch(/Q0\.2 w −X \(założenie symulatora/);
  });
  it("znak Q bez znaczenia, cale przeliczone, P daje postój przed odsunięciem", () => {
    expect(tor("G98 G76 Z-25. R2. Q-0.2 F127")).toEqual(tor("G98 G76 Z-25. R2. Q0.2 F127"));
    const cale = parseProgram("G20 G90 G17\nG00 X1. Y1. Z1.\nG99 G76 Z-1. R.1 Q.01 F5.").segments;
    expect(cale.at(-3)!.to.x).toBeCloseTo(25.4 - 0.254, 6);
    expect(tor("G99 G76 Z-25. R2. Q0.2 P500 F127").map((s) => s[0])).toEqual(["rapid", "linear", "dwell", "rapid", "rapid", "rapid"]);
  });
  it("odczyt: wrzeciono stoi od dna do powrotu na oś, także w G86", () => {
    const p = parseProgram(`${GLOWA}G98 G76 Z-25. R2. Q0.2 F127`), [cut, bok, gora, os] = p.segments.slice(-4);
    expect([opisWrz(cut, true), opisWrz(bok, false), opisWrz(gora, true), opisWrz(os, false), opisWrz(os, true)]).toEqual([null, "wrzeciono stoi", "wrzeciono stoi", "wrzeciono stoi", null]);
  });
  it.each(["G73", "G83"])("Q wspólne z %s w obie strony, z ostrzeżeniem", (g) => {
    const zWiercenia = `G99 ${g} X30. Y20. Z-10. R2. Q5. F100\nG76 X50. Z-25. F127`;
    expect(tor(zWiercenia).find((s) => s[4] === "stop")).toEqual(["rapid", 45, 20, -25, "stop"]);
    expect(ostrz(zWiercenia)).toEqual([expect.stringMatching(new RegExp(`G76 bez Q przejmuje Q5 z ${g}`))]);
    const doWiercenia = `G99 G76 X30. Y20. Z-5. R2. Q0.5 F127\n${g} X50. Z-1. F100`;
    expect(tor(doWiercenia).filter((s) => s[0] === "linear" && s[1] === 50)).toHaveLength(6);
    expect(ostrz(doWiercenia)).toEqual([expect.stringMatching(new RegExp(`${g} bez Q przejmuje Q0\\.5 z G76`))]);
    expect(ostrz(zWiercenia.replace("Z-25.", "Z-25. Q0.2"))).toEqual([]);
  });
  it("G80 kasuje Q: G76 bez Q nie odsuwa ostrza i dostaje ostrzeżenie", () => {
    const src = "G99 G83 X30. Y20. Z-10. R2. Q5. F100\nG80\nG99 G76 X50. Z-25. R2. F127";
    expect(tor(src).at(-1)).toEqual(["rapid", 50, 20, 2, "start"]);
    expect(ostrz(src)).toEqual([expect.stringMatching(/G76 bez Q: ostrze nie odsunie się/)]);
  });
  it("Q w bloku bez wiercenia nie jest zapamiętane", () => {
    expect(tor("G99 G76 Z-25. R2. Q0.2 F127\nQ3.\nX50.").filter((s) => s[4] === "stop").at(-1)).toEqual(["rapid", 49.8, 20, 2, "stop"]);
  });
});

describe("dane modalne cyklu (FANUC B-64304EN-2/01, 5.1)", () => {
  const dna = (src: string) => cyklAll(src).filter((s) => s.kind === "linear").map((s) => [s.to.x, s.to.z]);
  const cyklAll = (src: string) => parseProgram(GLOWA + src).segments.filter((s) => s.line >= 5);
  it("zmiana Z i R w kolejnym bloku działa, samo Z wierci w tym samym miejscu", () => {
    expect(dna("G99 G81 X10. Z-5. R2. F100\nX30. Z-8.\nZ-9.\nX50. R4.")).toEqual([[10, -5], [30, -8], [30, -9], [50, -9]]);
    expect(cyklAll("G99 G81 X10. Z-5. R2. F100\nX50. R4.").at(-1)!.to.z).toBe(4);
  });
  it("poziom początkowy zostaje przy zmianie cyklu po G99", () => {
    expect(cyklAll("G99 G81 X10. Z-5. R2. F100\nG98 G85 X30. Z-8.").at(-1)!.to.z).toBe(10);
  });
  it("G00–G03 odwołuje cykl, w jednym bloku z cyklem daje błąd", () => {
    expect(dna("G99 G81 X10. Z-5. R2. F100\nG00 X30.\nX50.")).toEqual([[10, -5]]);
    expect(parseProgram(`${GLOWA}G00 G81 X10. Z-5. R2. F100`).lines[5].errors[0]).toMatch(/odwołuje cykl/);
  });
  it("G91: R od poziomu początkowego, Z od płaszczyzny R (jak na karcie G81–G83)", () => {
    expect(osZ(cykl("G91 G99 G81 Z-17. R-8. F100"))).toEqual([["rap", 10, 2], ["cut", 2, -15], ["rap", -15, 2]]);
  });
  it("G28 w trybie cyklu to odjazd, a nie wiercenie", () => {
    expect(dna("G99 G81 X10. Z-5. R2. F100\nG91 G28 X0. Y0.")).toEqual([[10, -5]]);
  });
});

describe("G28: umowny punkt referencyjny", () => {
  const konce = (src: string, lathe = false) => parseProgram(src, { diameterX: lathe }).segments.map((s) => [s.to.x, s.to.y, s.to.z]);
  it("G91 G28 Z0: sama oś Z, następny ruch zaczyna się stamtąd", () => {
    const p = parseProgram(`${GLOWA}G91 G28 Z0.\nG90 G00 X0. Y0.\nM30`), [r, dalej] = p.segments.slice(-2);
    expect(r).toMatchObject({ ref: true, from: { x: 30, y: 20, z: 10 }, to: { x: 30, y: 20, z: REF_UMOWNY.mill.z } });
    expect(dalej.from).toEqual(r.to);
    expect(opisRef(r)).toBe("punkt ref. umowny"); expect(opisRef(dalej)).toBeNull();
    expect(p.lines[5].description).toBe("Wymiarowanie przyrostowe (G91) · Powrót do punktu referencyjnego (G28) · oś Z, położenie umowne — prawdziwe zależy od maszyny");
  });
  it("G90 G28 Z0 schodzi najpierw do punktu pośredniego", () => {
    expect(konce(`${GLOWA}G90 G28 Z0.`).slice(-2)).toEqual([[30, 20, 0], [30, 20, REF_UMOWNY.mill.z]]);
  });
  it("tokarka: U0, potem W0; kolejność osi widać na torze", () => {
    const { x, z } = REF_UMOWNY.lathe;
    expect(konce("G18 G21 G99\nG00 X50. Z2.\nG28 U0.\nG28 W0.\nG00 X40. Z2.", true)).toEqual([[x, 0, 2], [x, 0, z], [20, 0, 2]]);
  });
  it("narzędzie nie cofa się, gdy stoi dalej niż punkt umowny, a współrzędne programu uwzględniają G55", () => {
    expect(konce("G21 G90 G17\nG00 X0. Y0. Z300.\nG91 G28 Z0.").at(-1)).toEqual([0, 0, 300]);
    const st = parseProgram("G10 L2 P2 X100. Y0. Z0.\nG21 G90 G17 G55\nG00 X0. Y0. Z5.\nG91 G28 Z0.\nG90 G00 X10.").final!;
    expect(st.pos).toMatchObject({ x: 110, z: REF_UMOWNY.mill.z }); expect(st.prog.x).toBe(10);
  });
  it("G29 wraca przez punkt pośredni", () => {
    expect(konce("G21 G90 G17\nG00 X0. Y0. Z5.\nG28 Z50.\nG29 X40. Y0. Z5.").slice(-3)).toEqual([[0, 0, REF_UMOWNY.mill.z], [0, 0, 50], [40, 0, 5]]);
  });
  it("punkt umowny nie rozpycha kadru i nie daje ostrzeżeń", () => {
    const p = parseProgram(`${GLOWA}G91 G28 X0. Y0. Z0.\nG90\nM05\nM30`);
    expect(p.bounds.max).toEqual({ x: 30, y: 20, z: 50 });
    expect(validate(p).filter((v) => v.line === 5)).toEqual([]);
  });
});
