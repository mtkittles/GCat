import { describe, expect, it } from "vitest";
import { MATERIALS } from "@/lib/machining";
import { GRUPY, GRUPY_OPIS, MATERIALY, MATERIALY_OPIS, OBROBKI, vcDoKalkulatora, vcOf, vcStart, vcStatus, zrodlaGrupy, zrodlaMaterialu } from "@/lib/materialy";
import { sources } from "@/content/nauka/sources";

describe("materiały obrabiane (dział Materiały, M1)", () => {
  it("każdy materiał kalkulatora ma opis i odwrotnie", () => {
    expect(Object.keys(MATERIALY_OPIS).sort()).toEqual(MATERIALS.map((m) => m.id).sort());
    for (const [k, v] of Object.entries(MATERIALY_OPIS)) expect(v.id).toBe(k);
  });
  it("karta i kalkulator pokazują te same liczby", () => {
    for (const m of MATERIALY) {
      const p = MATERIALS.find((x) => x.id === m.id)!;
      expect([vcOf(m, "frez"), vcOf(m, "tocz"), vcOf(m, "wierc"), m.kc1]).toEqual([p.vcMill, p.vcTurn, p.vcDrill, p.kc1]);
    }
  });
  it("każde źródło karty istnieje w rejestrze", () => {
    for (const m of MATERIALY) for (const id of zrodlaMaterialu(m)) expect(sources[id], `${m.id}: ${id}`).toBeDefined();
  });
  it("każda grupa ma dobór narzędzia dla trzech obróbek, problemy i rysunek; każde zalecenie ma źródło z rejestru", () => {
    for (const g of GRUPY) {
      const o = GRUPY_OPIS[g];
      for (const x of OBROBKI) expect(o.narzedzie[x.k].length, `${g} ${x.k}`).toBeGreaterThan(0);
      expect(o.problemy.length, g).toBeGreaterThanOrEqual(3);
      expect(o.fig).toMatch(/^tech-/);
      const wiersze = [...OBROBKI.flatMap((x) => o.narzedzie[x.k]), ...o.problemy];
      for (const w of wiersze) expect(w.src.length, `${g}: ${"k" in w ? w.k : w.objaw}`).toBeGreaterThan(0);
      for (const id of zrodlaGrupy(g)) expect(sources[id], `${g}: ${id}`).toBeDefined();
    }
  });
  it("każda grupa ISO ma opis ze źródłem, a każdy zakres Vc ma źródło albo opis braku", () => {
    for (const g of GRUPY) expect(GRUPY_OPIS[g].zakres.src.length).toBeGreaterThan(0);
    for (const m of MATERIALY) for (const o of OBROBKI) expect(m.vc[o.k].narz.length, `${m.id} ${o.k}`).toBeGreaterThan(0);
    // znane braki: IC908 nie podaje Vc dla stopów miedzi i stopów żaroodpornych
    const bez = MATERIALY.flatMap((m) => OBROBKI.filter((o) => !m.vc[o.k].src).map((o) => `${m.id}:${o.k}`));
    expect(bez.sort()).toEqual(["brass:wierc", "copper:wierc", "inconel:wierc"]);
  });
});

describe("09.01: status zakresu Vc i przekazanie do kalkulatora (raport 01–09, E5)", () => {
  const M = (id: string) => MATERIALY.find((m) => m.id === id)!;
  it("mosiądz, miedź i Inconel przy wierceniu: brak danych, bez liczb w kalkulatorze", () => {
    for (const id of ["brass", "copper", "inconel"]) {
      expect(MATERIALS.find((m) => m.id === id)!.vcDrill).toBeNull();
      expect(vcStatus(M(id), "wierc")).toBe("brak");
      expect(vcDoKalkulatora(M(id), "wierc").v).toBeNull();
    }
  });
  it("16MnCr5 i GJS-500 przy wierceniu: odczyt niepewny, bez automatycznego podstawienia", () => {
    for (const id of ["16mncr5", "ggg50"]) {
      expect(vcStatus(M(id), "wierc")).toBe("niepewny");
      expect(vcDoKalkulatora(M(id), "wierc").v).toBeNull();
      expect(vcStart(M(id), "wierc")).toBeNull();
    }
  });
  it("znacznik startu tylko z zaleceniem producenta (IC908); toczenie i frezowanie bez startu, środek podpisany jako wybór do rachunku", () => {
    expect(vcStart(M("c45"), "wierc")).toBe(95);
    expect(vcStart(M("c45"), "tocz")).toBeNull();
    expect(vcStart(M("c45"), "frez")).toBeNull();
    expect(vcDoKalkulatora(M("c45"), "tocz").opis).toContain("Producent nie podaje wartości na start");
    expect(vcDoKalkulatora(M("inconel"), "tocz").v).toBe(35);
  });
  it("każdy status poza „ok” ma wyjaśnienie", () => {
    for (const m of MATERIALY) for (const o of OBROBKI) {
      const st = vcStatus(m, o.k);
      if (st === "niepewny") expect(m.vc[o.k].wyjasnij, `${m.id} ${o.k}`).toBeTruthy();
      if (st === "brak") expect(vcOf(m, o.k), `${m.id} ${o.k}`).toBeNull();
    }
  });
});
