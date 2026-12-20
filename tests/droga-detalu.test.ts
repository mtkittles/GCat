import { describe, expect, it } from "vitest";
import { POMIAR, SKRAWANIE, TOL_POZ, torIso } from "@/components/pulpit/drogaData";
import { heroDetale } from "@/components/pulpit/heroData";
import { HOME_DEMO } from "@/content/homeDemo";

/* Strona główna, „Jeden detal, od rysunku do pomiaru”: liczby na ekranie wynikają z programu płytki. */
describe("droga detalu", () => {
  it("parametry skrawania zgodne z programem (S, F, średnica freza)", () => {
    expect(HOME_DEMO).toContain(`S${SKRAWANIE.n} M03`);
    expect(HOME_DEMO).toContain(`G01 X-5. F${SKRAWANIE.vf}`);
    expect(HOME_DEMO).toContain(`(FREZ FI${SKRAWANIE.d})`);
    expect(HOME_DEMO).toContain(`G01 Z-${SKRAWANIE.ap}. F120`);
    expect(SKRAWANIE.vc).toBe(75);
    expect(SKRAWANIE.fz * SKRAWANIE.z * SKRAWANIE.n).toBeCloseTo(SKRAWANIE.vf, 6);
  });
  it("tor z parsera mieści się w scenie 480 × 320", () => {
    const tor = torIso(heroDetale()[0]);
    expect(tor.length).toBeGreaterThan(20);
    for (const [x, y] of tor.flatMap((s) => s.pts)) { expect(x).toBeGreaterThan(0); expect(x).toBeLessThan(480); expect(y).toBeGreaterThan(0); expect(y).toBeLessThan(320); }
  });
  it("przykładowe wyniki pomiaru: cztery otwory, wszystkie w tolerancji", () => {
    expect(POMIAR).toHaveLength(4);
    expect(POMIAR[0].poz).toBeCloseTo(0.1, 9);
    expect(POMIAR.every((p) => p.poz <= TOL_POZ)).toBe(true);
  });
});
