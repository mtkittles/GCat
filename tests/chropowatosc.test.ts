import { describe, expect, it } from "vitest";
import { ALFA, DX, FDX, krzywa, liniaSrednia, mapa, parametry, poziom, profil, profilFiltr, raSladu, RA0, rdzen, rmr, rmrUmowa, rozklad, slad, starcie, zRysa, type RodzajPow, type Tekstura } from "@/lib/chropowatosc";

const fala = (l: number, dx: number, L: number, A = 1) => Array.from({ length: Math.round(L / dx) + 1 }, (_, i) => A * Math.sin((2 * Math.PI * i * dx) / l));
const srodek = (z: number[]) => z.slice(Math.round(z.length / 3), Math.round((2 * z.length) / 3));

describe("filtr Gaussa", () => {
  it("stała 0,4697; fala o długości λc przechodzi w 50%", () => {
    expect(ALFA).toBeCloseTo(0.4697, 4);
    expect(Math.max(...srodek(liniaSrednia(fala(0.8, 0.004, 12), 0.004, 0.8)))).toBeCloseTo(0.5, 2);
  });
  it("fala krótka znika z linii średniej, długa zostaje; stała bez zmian także na brzegu", () => {
    expect(Math.max(...srodek(liniaSrednia(fala(0.1, 0.004, 8), 0.004, 0.8)))).toBeLessThan(0.001);
    expect(Math.max(...srodek(liniaSrednia(fala(8, 0.01, 24), 0.01, 0.8)))).toBeGreaterThan(0.99);
    expect(Math.min(...liniaSrednia(Array(500).fill(3) as number[], 0.004, 0.8))).toBeCloseTo(3, 9);
  });
  it("pokaz filtru: za mały λc zaniża Ra, bo ślad freza trafia do falistości", () => {
    const ra = [0.25, 0.8, 2.5].map((lc) => { const m = liniaSrednia(profilFiltr, FDX, lc); return parametry(profilFiltr.map((v, i) => v - m[i]), FDX).Ra; });
    expect(ra[0]).toBeLessThan(ra[1]); expect(ra[1]).toBeLessThan(ra[2] * 0.75);
  });
});

describe("parametry", () => {
  it("sinusoida: Ra = 2A/π, Rq = A/√2, Rz = Rt = 2A, Rsk = 0, Rku = 1,5, RSm = długość fali", () => {
    const p = parametry(fala(0.2, DX, 4, 3), DX);
    expect(p.Ra).toBeCloseTo(6 / Math.PI, 2); expect(p.Rq).toBeCloseTo(3 / Math.SQRT2, 2); expect(p.Rz).toBeCloseTo(6, 2); expect(p.Rt).toBeCloseTo(6, 2);
    expect(p.Rsk).toBeCloseTo(0, 2); expect(p.Rku).toBeCloseTo(1.5, 2); expect(p.RSm).toBeCloseTo(0.2, 2);
  });
  it("ślad noża f 0,2 i rε 0,8: Rz = f²/(8rε) = 6,25 µm, Ra ok. 26% Rz, skośność dodatnia", () => {
    const z = Array.from({ length: 2001 }, (_, i) => (((i * DX) % 0.2) - 0.1) ** 2 * (1000 / 1.6)), p = parametry(z, DX);
    expect(p.Rz).toBeCloseTo(6.25, 1); expect(p.Ra / p.Rz).toBeCloseTo(0.2566, 2); expect(p.Rsk).toBeGreaterThan(0.5);
  });
  it("Rz nie przekracza Rt; Rq nie jest mniejsze od Ra", () => {
    for (const r of ["toczona", "szlifowana", "gladzona", "szczyty"] as RodzajPow[]) { const p = parametry(profil(r), DX); expect(p.Ra).toBeCloseTo(RA0, 6); expect(p.Rz).toBeLessThanOrEqual(p.Rt + 1e-9); expect(p.Rq).toBeGreaterThanOrEqual(p.Ra); }
  });
  it("to samo Ra, inna skośność", () => {
    const s = (r: RodzajPow) => parametry(profil(r), DX);
    expect(s("gladzona").Rsk).toBeLessThan(-1); expect(s("szczyty").Rsk).toBeCloseTo(-s("gladzona").Rsk, 6); expect(Math.abs(s("szlifowana").Rsk)).toBeLessThan(0.5); expect(s("toczona").Rsk).toBeGreaterThan(0.2); expect(s("szlifowana").Rku).toBeGreaterThan(2.2);
  });
  it("pojedyncza rysa: Ra prawie bez zmian, Rt skacze", () => {
    const a = parametry(profil("szlifowana"), DX), b = parametry(zRysa(profil("szlifowana"), 10), DX);
    expect(b.Ra / a.Ra).toBeLessThan(1.12); expect(b.Rt / a.Rt).toBeGreaterThan(1.6); expect(b.Rz / a.Rz).toBeLessThan(b.Rt / a.Rt);
  });
  it("rozkład rzędnych sumuje się do 1", () => { expect(rozklad(profil("toczona"), -5, 5, 20).reduce((s, v) => s + v, 0)).toBeCloseTo(1, 9); });
});

describe("kierunek pomiaru", () => {
  it("wzdłuż śladów toczenia i szlifowania Ra jest kilka razy mniejsze niż w poprzek", () => {
    for (const t of ["toczona", "szlifowana"] as Tekstura[]) expect(raSladu(slad(t, 0)), t).toBeLessThan(raSladu(slad(t, 90)) * 0.45);
  });
});

describe("krzywa materiałowa", () => {
  it("rmr i poziom są odwrotne; na dole 100%, krzywa nie rośnie", () => {
    const z = profil("szlifowana"), K = krzywa(z);
    expect(rmr(z, K[K.length - 1])).toBe(1);
    for (const p of [0.1, 0.5, 0.9]) expect(rmr(z, poziom(K, p))).toBeCloseTo(p, 2);
    for (let i = 1; i < K.length; i++) expect(K[i]).toBeLessThanOrEqual(K[i - 1]);
  });
  it("rdzeń: krzywa z prostą i trójkątami o znanych wymiarach daje te same liczby", () => {
    // szczyt: trójkąt 2 µm na 10%, rdzeń 1 µm na całej szerokości, rowek: trójkąt 4 µm na 20%
    const K = Array.from({ length: 2001 }, (_, i) => { const p = i / 2000; return -p + (p < 0.1 ? 2.1 * (1 - p / 0.1) + 0 : 0) - (p > 0.8 ? 4 * ((p - 0.8) / 0.2) : 0); }), r = rdzen(K);
    expect(r.Rk).toBeCloseTo(1, 2); expect(r.S).toBe(true); expect(r.gora).toBeCloseTo(0, 2); expect(r.dol).toBeCloseTo(-1, 2);
    // poziom 0 przecina szczyt przed jego końcem, poziom −1 przecina rowek za jego początkiem
    expect(r.Mr1).toBeCloseTo(0.0955, 2); expect(r.Mr2).toBeCloseTo(0.8095, 2);
    expect(r.Rpk).toBeCloseTo(2.1, 1); expect(r.Rvk).toBeCloseTo(4, 1);
  });
  it("gładzona: małe Rpk, duże Rvk; odbicie zamienia je miejscami; toczona bez kształtu S", () => {
    const g = rdzen(krzywa(profil("gladzona"))), o = rdzen(krzywa(profil("szczyty")));
    expect(g.Rvk).toBeGreaterThan(8 * g.Rpk); expect(o.Rpk).toBeCloseTo(g.Rvk, 1); expect(o.Rk).toBeCloseTo(g.Rk, 3); expect(g.Mr1).toBeLessThan(0.12); expect(g.S).toBe(true);
    expect(rdzen(krzywa(profil("toczona"))).S).toBe(false);
  });
  it("umowa zmienia wynik na tym samym profilu", () => {
    const z = profil("szlifowana"), K = krzywa(z), Rz = parametry(z, DX).Rz, a = rmrUmowa(K, 0, 0.5 * Rz), b = rmrUmowa(K, 0.05, 0.25 * Rz), c = rmrUmowa(K, 0, 0.25 * Rz);
    expect(a).toBeGreaterThan(b); expect(b).toBeGreaterThan(2 * c);
  });
  it("docieranie: równe Sa, styk rośnie z głębokością, gładzona wygrywa z ostrymi szczytami i trzyma olej", () => {
    const st = (r: RodzajPow, h: number) => { const m = mapa(r); let t = -Infinity; for (const v of m) t = Math.max(t, v); return starcie(m, t - h); };
    for (const r of ["toczona", "szlifowana", "gladzona", "szczyty"] as RodzajPow[]) { const m = mapa(r); let s = 0; for (const v of m) s += Math.abs(v) / m.length; expect(s).toBeCloseTo(RA0, 2); expect(st(r, 2).styk).toBeGreaterThan(st(r, 1).styk); }
    expect(st("gladzona", 2).styk).toBeGreaterThan(5 * st("szczyty", 2).styk); expect(st("gladzona", 2).pustki).toBeGreaterThan(0.1);
  });
});
