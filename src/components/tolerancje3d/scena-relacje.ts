/*
  Scena three.js tolerancji kierunku i położenia (Relacja3D.tsx). Element odchylony od położenia teoretycznego, baza jako
  płaszczyzna albo oś, pole tolerancji ustawione względem bazy. Wspólne narzędzia: scena-wspolna.ts. Osie: X w prawo, Y do góry.
*/
import { GRUPA, odch, srodekPola, type Blad, type ElementR, type RodzajR } from "./logika-relacje";
import { podstawa, SK, T2, type V } from "./scena-wspolna";

export interface StanR { b: Blad; t: number; el: ElementR; s: number | null }
export interface EtykietaR { t: string; k: "t" | "baza" | "ted"; x: number; y: number }
export interface ScenaRel { ustaw(s: StanR): void; reset(): void; motyw(): void; etykiety(): EtykietaR[]; zwolnij(): void }

const add = (...w: [V, number][]): V => [0, 1, 2].map((i) => w.reduce((s, [v, k]) => s + v[i] * k, 0)) as V;
const C = Math.cos(Math.PI / 6), S30 = 0.5;

export function utworz(el: HTMLElement, r: RodzajR, po: () => void): ScenaRel | null {
  const S = podstawa(el); if (!S) return null;
  const { K, mCz, mBok, mSzk, mPole, mKr, mProf, mCien, pow, linie, kol, wstega } = S, kula = S.kulka(), kula2 = S.kulka();
  const czolo = pow(64, 44, mCz), boki = Array.from({ length: 10 }, () => pow(40, 1, mBok)), szklo = Array.from({ length: 12 }, () => pow(1, 1, mSzk, 1));
  const rura = pow(48, 30, mSzk, 2), denka = [0, 1].map(() => pow(48, 1, mSzk, 2)), rura2 = pow(48, 1, mSzk, 1), denka2 = [0, 1].map(() => pow(48, 1, mSzk, 1));
  const prof = pow(160, 8, mProf, 6), pole = [0, 1, 2].map(() => pow(64, 1, mPole, 4)), kr = linie(mKr), baza = linie(mCien, 2), bazaPl = pow(1, 1, mSzk, 1), tedy = linie(mCien, 6), przekroj = pow(64, 6, mProf, 6);
  let et: { t: string; k: EtykietaR["k"]; p: V }[] = [];
  const zero = (p: { licz: typeof czolo.licz }) => p.licz(() => ({ p: [0, 0, 0] }));
  const pros = (b: number, i: { licz: typeof czolo.licz }[], a: V, c: V) => { // prostopadłościan a–c na sześciu siatkach od indeksu b
    const P = (x: number, y: number, z: number): V => [x ? c[0] : a[0], y ? c[1] : a[1], z ? c[2] : a[2]];
    [0, 1].forEach((k) => { i[b + k].licz((u, v) => ({ p: P(k, u, v) })); i[b + 2 + k].licz((u, v) => ({ p: P(u, k, v) })); i[b + 4 + k].licz((u, v) => ({ p: P(u, v, k) })); });
  };
  /** Krawędzie prostopadłościanu — obrys przezroczystej bryły. */
  const ram = (a: V, c: V): V[] => [0, 1, 2].flatMap((o) => [0, 1].flatMap((i) => [0, 1].flatMap((j): V[] => { const q = (k: number): V => { const w = [0, 0, 0]; w[o] = k; w[(o + 1) % 3] = i; w[(o + 2) % 3] = j; return [w[0] ? c[0] : a[0], w[1] ? c[1] : a[1], w[2] ? c[2] : a[2]]; }; return [q(0), q(1)]; })));
  const kreski = (a: V, c: V, n = 14): V[] => Array.from({ length: n }, (_, i) => [i, i + 0.6].map((k) => add([a, 1 - k / n], [c, k / n]))).flat();
  const plasz = (y: number, x: number, z: number) => { bazaPl.licz((u, v) => ({ p: [(2 * u - 1) * x, y, (2 * v - 1) * z] })); return ram([-x, y, -z], [x, y, z]).slice(0, 24); };

  let licz: (s: StanR, pl: boolean) => void;
  /** Powierzchnia płaska: środek O, kierunki U (długość), V (szerokość), N (normalna, odchylenie); `dno` = rzut brzegu na spód bryły. */
  const ploska = (O: V, U: V, W: V, N: V, HU: number, HV: number, dno: (p: V) => V, stale: () => void, yA: number) => (s: StanR) => {
    const m = srodekPola(r, s.b), q = s.t / 2, at = (u: number, v: number, d: number) => add([O, 1], [U, u * HU], [W, v * HV], [N, d * SK]);
    czolo.licz((u, v) => { const d = odch(s.b, 2 * u - 1); return { p: at(2 * u - 1, 2 * v - 1, d), c: kol(d - m, s.t) }; });
    [[0, -1], [0, 1], [1, -1], [1, 1]].forEach(([o, z], i) => boki[i].licz((u, v) => { const w = 2 * u - 1, [a, b] = o ? [z, w] : [w, z], p = at(a, b, odch(s.b, a)); return { p: v ? p : dno(p) }; }));
    stale();
    const P = 4, a = 1 + P / HU, b = 1 + P / HV;
    [-q, q].forEach((d, i) => pole[i].licz((u, v) => ({ p: at((2 * u - 1) * a, (2 * v - 1) * b, m + d) })));
    const n = [[-a, -b], [a, -b], [a, b], [-a, b]];
    kr(n.flatMap(([x, y], i): V[] => { const [x2, y2] = n[(i + 1) % 4]; return [...[-q, q].flatMap((d): V[] => [at(x, y, m + d), at(x2, y2, m + d)]), at(x, y, m - q), at(x, y, m + q)]; }));
    baza(plasz(yA, 74, 50));
    const u = 2 * (s.s ?? 0) - 1; kula.ustaw(at(u, 0, odch(s.b, u)), N);
    et = [{ t: "t", k: "t", p: at(a, -b, m + q) }, { t: "A", k: "baza", p: [-74, yA, 50] }];
  };
  /** Oś otworu albo czopa: O — środek, U — kierunek osi, N i M — kierunki odchyleń. */
  const os = (O: V, U: V, N: V, M: V, HU: number, RR: number, denk: boolean, stale: (s: StanR) => typeof et) => (s: StanR) => {
    const m = srodekPola(r, s.b), my = GRUPA[r] === "kierunek" ? s.b.qy : 0, q = (s.t / 2) * SK;
    const sr = (u: number) => add([O, 1], [U, u * HU], [N, odch(s.b, u) * SK], [M, s.b.qy * SK]), kolo = (c: V, A: number, R: number) => add([c, 1], [N, R * Math.cos(A)], [M, R * Math.sin(A)]);
    rura.licz((u, v) => ({ p: kolo(sr(2 * v - 1), u * T2, RR) }));
    denka.forEach((d, i) => (denk ? d.licz((u, v) => ({ p: kolo(sr(i ? 1 : -1), u * T2, RR * v) })) : zero(d)));
    const c0 = add([O, 1], [N, m * SK], [M, my * SK]), X = 1 + 5 / HU, kon = (z: number) => add([c0, 1], [U, z * X * HU]);
    pole[0].licz((u, v) => ({ p: kolo(kon(2 * v - 1), u * T2, q) }));
    [-1, 1].forEach((z, i) => pole[1 + i].licz((u, v) => ({ p: kolo(kon(z), u * T2, q * v) })));
    kr([-1, 1].flatMap((z) => Array.from({ length: 48 }, (_, i) => [i, i + 1].map((k) => kolo(kon(z), (k / 48) * T2, q))).flat()));
    const R0 = (u: number) => Math.hypot(odch(s.b, u) - m, s.b.qy - my);
    wstega(prof, (w) => { const u = 2 * w - 1; return { p: sr(u), d: R0(u), n1: N, n2: M }; }, s.t, 0.9);
    const u = 2 * (s.s ?? 0) - 1, c = sr(u);
    if (s.s !== null) wstega(przekroj, (w) => ({ p: kolo(c, w * T2, RR), d: 0, n1: add([N, Math.cos(w * T2)], [M, Math.sin(w * T2)]), n2: U }), 1, 0.7); else zero(przekroj);
    et = [{ t: "t", k: "t", p: add([kon(1), 1], [N, q]) }, ...stale(s)];
  };

  let poz: V = [170, 120, 250], cel: V = [0, 0, 0], k = 1.12;
  if (r === "wspolosiowosc") {
    poz = [190, 110, 240]; k = 1.2;
    licz = os([38, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], 34, 16, true, () => {
      const RA = 32; rura2.licz((u, v) => ({ p: [v ? 3 : -72, RA * Math.sin(u * T2), RA * Math.cos(u * T2)] }));
      denka2.forEach((d, i) => d.licz((u, v) => ({ p: [i ? 3 : -72, RA * v * Math.sin(u * T2), RA * v * Math.cos(u * T2)] })));
      const o = (x: number): V[] => Array.from({ length: 64 }, (_, i) => [i, i + 1].map((z): V => [x, RA * Math.sin((z / 64) * T2), RA * Math.cos((z / 64) * T2)])).flat();
      baza([...o(-72), ...o(3)]); tedy(kreski([-86, 0, 0], [92, 0, 0], 22));
      return [{ t: "oś A", k: "baza", p: [-86, 0, 0] }];
    });
  } else if (r === "pozycja") {
    poz = [150, 230, 190]; cel = [0, -4, 0]; k = 1.02;
    const a: V = [-58, -20, -38], c: V = [58, 20, 38], O: V = [-12, 0, 4];
    licz = os(O, [0, 1, 0], [1, 0, 0], [0, 0, 1], 20, 13, false, () => {
      pros(0, szklo, a, c); baza(ram(a, c));
      tedy([...kreski([a[0], 20.5, O[2]], [O[0], 20.5, O[2]], 8), ...kreski([O[0], 20.5, c[2]], [O[0], 20.5, O[2]], 6)]);
      return [{ t: "46", k: "ted", p: [(a[0] + O[0]) / 2 - 4, 21, O[2]] }, { t: "34", k: "ted", p: [O[0], 21, (c[2] + O[2]) / 2 + 4] }, { t: "B", k: "baza", p: [22, -2, c[2]] }, { t: "C", k: "baza", p: [a[0], -6, 26] }, { t: "A", k: "baza", p: [c[0], a[1], c[2]] }];
    });
  } else if (r === "symetria") {
    poz = [210, 150, 190]; k = 1.12;
    const HX = 58, HZ = 42, Y0 = -34, Y1 = -6, Y2 = 34, G = 13, HY = (Y2 - Y1) / 2, YC = (Y1 + Y2) / 2;
    licz = (s) => {
      const z = (u: number) => -odch(s.b, u) * SK, q = (s.t / 2) * SK, x = (u: number) => u * HX;
      [1, -1].forEach((w, i) => {
        boki[i * 3].licz((u, v) => { const a = 2 * u - 1; return { p: [x(a), v ? Y2 : Y1, z(a) + w * G] }; });
        boki[i * 3 + 1].licz((u, v) => { const a = 2 * u - 1; return { p: [x(a), Y2, v ? z(a) + w * G : w * HZ] }; });
        boki[i * 3 + 2].licz((u, v) => ({ p: [x(2 * u - 1), v ? Y2 : Y0, w * HZ] }));
      });
      boki[6].licz((u, v) => { const a = 2 * u - 1; return { p: [x(a), Y1, z(a) + (v ? G : -G)] }; });
      // czoło od strony patrzącego: zarys ceownika jako pas od dna do krawędzi górnej
      const cz = (a: number) => (u: number, v: number): { p: V } => { const w = (2 * u - 1) * HZ, g = z(a), rowek = Math.abs(w - g) < G; return { p: [x(a), v ? (rowek ? Y1 : Y2) : Y0, w] }; };
      boki[7].licz(cz(1)); boki[8].licz(cz(-1));
      boki[9].licz((u, v) => ({ p: [x(2 * u - 1), Y0, v ? HZ : -HZ] }));
      czolo.licz((u, v) => { const a = 2 * u - 1, d = odch(s.b, a); return { p: [x(a), YC + (2 * v - 1) * HY, z(a)], c: kol(d, s.t, K.acc) }; });
      const X = HX + 5, Yd = Y1 - 3, Yg = Y2 + 7;
      [-q, q].forEach((w, i) => pole[i].licz((u, v) => ({ p: [(2 * u - 1) * X, v ? Yg : Yd, w] })));
      kr([-q, q].flatMap((w) => ram([-X, Yd, w], [X, Yg, w]).filter((_, i) => i < 24)));
      baza([...kreski([-X - 10, Y2 + 14, 0], [X + 10, Y2 + 14, 0], 20), ...kreski([X + 10, Y2 + 14, 0], [X + 10, Y0 - 6, 0], 12)]);
      const u = 2 * (s.s ?? 0) - 1; kula.ustaw([x(u), YC + 6, z(u) + G], [0, 0, -1]); kula2.ustaw([x(u), YC + 6, z(u) - G], [0, 0, 1]);
      et = [{ t: "t", k: "t", p: [X, Yg, -q] }, { t: "płaszczyzna A", k: "baza", p: [X + 10, Y0 - 6, 0] }];
    };
  } else {
    const A = ({
      rownoleglosc: ploska([0, 4, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0], 62, 40, (p) => [p[0], -30, p[2]], () => {}, -30),
      prostopadlosc: ploska([16, 40, 0], [0, 1, 0], [0, 0, -1], [1, 0, 0], 40, 36, (p) => [-22, p[1], p[2]], () => pros(4, boki, [-60, -22, -40], [60, 0, 40]), -22),
      nachylenie: ploska([0, 10, 0], [C, S30, 0], [0, 0, -1], [-S30, C, 0], 62, 38, (p) => [p[0], -32, p[2]], () => {}, -32),
    } as const)[r];
    const bz = r === "rownoleglosc"
      ? os([0, 18, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], 62, 10, false, () => {
        const a: V = [-62, -36, -32], c: V = [62, 38, 32]; pros(0, szklo, a, c); baza(ram(a, c));
        rura2.licz((u, v) => ({ p: [v ? 62 : -62, -18 + 10 * Math.sin(u * T2), 10 * Math.cos(u * T2)] })); tedy(kreski([-78, -18, 0], [78, -18, 0], 20));
        return [{ t: "oś A", k: "baza", p: [-78, -18, 0] }];
      })
      : os([0, 42, 0], [0, 1, 0], [1, 0, 0], [0, 0, 1], 42, 15, true, () => { pros(4, boki, [-54, -22, -40], [54, 0, 40]); baza(plasz(-22, 68, 50)); return [{ t: "A", k: "baza", p: [-68, -22, 50] }]; });
    if (r === "prostopadlosc") { poz = [190, 130, 230]; cel = [0, 20, 0]; k = 1.24; }
    licz = (s) => (s.el === "os" ? bz : A)(s);
  }

  // przy zmianie elementu stare siatki znikają
  const wsz = [czolo, ...boki, ...szklo, rura, ...denka, rura2, ...denka2, prof, ...pole, bazaPl, przekroj];
  let st: StanR | null = null, byl = "";
  S.start(() => {
    if (!st) return false;
    if (byl !== st.el) { wsz.forEach(zero); kr([]); baza([]); tedy([]); byl = st.el; }
    const pl = st.el !== "os"; kula.o.visible = pl && st.s !== null; kula2.o.visible = r === "symetria" && st.s !== null;
    mProf.depthTest = false; mKr.depthTest = !(st.el === "os" || st.el === "srodek"); mPole.depthTest = st.el !== "os";
    licz(st, pl); return true;
  }, { poz, cel, k }, po);
  return { ustaw(s) { st = s; S.render(); }, reset: S.reset, motyw: S.motyw, etykiety: () => et.map((e) => ({ t: e.t, k: e.k, ...S.naEkran(e.p) })), zwolnij: S.zwolnij };
}
