import { describe, expect, it } from "vitest";
import { MATERIALS } from "@/lib/machining";
import { GRUPY, GRUPY_OPIS, MATERIALY, MATERIALY_OPIS, OBROBKI, vcOf, zrodlaGrupy, zrodlaMaterialu } from "@/lib/materialy";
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
