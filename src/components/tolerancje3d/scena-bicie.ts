/*
  Scena three.js bicia (Bicie3D.tsx): wałek obraca się wokół osi A, czujnik stoi. Błąd ×200 (SK), pole osiowosymetryczne wokół A.
  Osie: wałek wzdłuż X, Y do góry. Czujnik promieniowy nad wałkiem, osiowy przy czole.
*/
import { bicie, bicieCalkowite, odchB, WMIN, type BladB, type RodzajBicia } from "./logika-bicie";
import type { ScenaM } from "./hak-sceny";
import type { EtykietaR } from "./scena-relacje";
import { podstawa, SK, T2, type V } from "./scena-wspolna";

/** s — postęp obrotu 0…1 (całkowite: OBR obrotów z przesuwem), null — spoczynek. */
export interface StanB { b: BladB; t: number; calk: boolean; w: number; s: number | null }
export interface ScenaB extends ScenaM { ustaw(s: StanB): void }
export const OBR = 5;
const R = 32, RA = 17, X0 = -20, X1 = 52, XC = (X0 + X1) / 2, HL = (X1 - X0) / 2;

export function utworz(el: HTMLElement, r: RodzajBicia, po: () => void): ScenaB | null {
  const S = podstawa(el); if (!S) return null;
  const { K, mCz, mBok, mPole, mKr, mProf, mCien, pow, linie, kol, wstega } = S, pr = r === "promieniowe";
  const bok = pow(120, 28, mCz), czolo = pow(120, 16, mCz), tyl = pow(48, 1, mBok), czop = pow(48, 1, mBok), czopD = pow(48, 1, mBok);
  const prof = pow(180, 8, mProf, 6), pole = [0, 1, 2, 3].map(() => pow(72, 1, mPole, 4)), kr = linie(mKr), os = linie(mCien, 2), znak = pow(24, 8, mProf, 6);
  const tarcza = pow(40, 1, mBok, 3), obwod = pow(40, 6, mBok, 3), trzpien = pow(10, 1, mBok, 3), wsk = pow(2, 8, mProf, 7);
  let et: { t: string; k: EtykietaR["k"]; p: V }[] = [];
  const zero = (p: typeof bok) => p.licz(() => ({ p: [0, 0, 0] }));
  const kolo = (x: number, q: number, a: number): V => [x, q * Math.cos(a), q * Math.sin(a)];
  const okr = (x: number, q: number): V[] => Array.from({ length: 72 }, (_, i) => [kolo(x, q, (i / 72) * T2), kolo(x, q, ((i + 1) / 72) * T2)]).flat();
  const czern = K.acc.clone().setHex(0x2b2f36);

  const licz = (st: StanB) => {
    const obr = st.s === null ? 0 : st.s * (st.calk ? OBR : 1), fi = obr * T2;
    const w = st.calk && st.s !== null ? (pr ? -0.94 + 1.88 * st.s : WMIN + (1 - WMIN) * st.s) : st.w;
    const p = st.calk ? bicieCalkowite(r, st.b) : bicie(r, st.b, w), q = (st.t / 2) * SK, m = p.mid * SK;
    // θ — kąt w części, a — kąt w przestrzeni (0 = góra); część obrócona o fi
    const d = (a: number, v: number) => odchB(r, st.b, a - fi, v);
    const barwa = (a: number, v: number) => { const th = (((a - fi) % T2) + T2) % T2; return th < 0.07 || th > T2 - 0.07 ? czern : st.calk ? kol(d(a, v) - p.mid, st.t) : K.czesc; };
    const rb = (a: number, v: number) => R + (pr ? d(a, v) * SK : 0), xc = (a: number, v: number) => X1 + (pr ? 0 : d(a, v) * SK);
    bok.licz((u, v) => { const a = u * T2, b = 2 * v - 1; return { p: kolo(v === 1 && !pr ? xc(a, 1) : XC + b * HL, rb(a, b), a), c: pr ? barwa(a, b) : barwa(a, 99) === czern ? czern : K.czesc }; });
    czolo.licz((u, v) => { const a = u * T2; return pr ? { p: kolo(X1, rb(a, 1) * v, a), c: K.czesc } : { p: kolo(xc(a, v), R * v, a), c: v >= WMIN - 0.05 ? barwa(a, v) : K.czesc }; });
    tyl.licz((u, v) => ({ p: kolo(X0, (pr ? rb(u * T2, -1) : R) * v, u * T2) }));
    czop.licz((u, v) => ({ p: kolo(v ? X0 : -84, RA, u * T2) })); czopD.licz((u, v) => ({ p: kolo(-84, RA * v, u * T2) }));
    os(Array.from({ length: 26 }, (_, i) => [i, i + 0.6].map((k): V => [-100 + (k * 180) / 26, 0, 0])).flat());
    znak.licz((u, v) => { const a = fi, c = u * T2; return { p: kolo(-84.5, 2 + (RA - 4) * v, a + (u - 0.5) * 0.12 * (v ? 1 : 0.2) + 0 * c), c: czern }; });

    pole.forEach(zero);
    if (pr) {
      const C = R + m;
      if (st.calk) {
        const A0 = 0.1 * T2, A1 = 0.8 * T2, kat = (u: number) => A0 + (A1 - A0) * u, a = X0 - 4, b = X1 + 4;
        [q, -q].forEach((z, i) => pole[i].licz((u, v) => ({ p: kolo(v ? b : a, C + z, kat(u)) })));
        [a, b].forEach((x, i) => pole[2 + i].licz((u, v) => ({ p: kolo(x, C + (v ? q : -q), u * T2) })));
        kr([a, b].flatMap((x) => [...okr(x, C - q), ...okr(x, C + q)]).concat([A0, A1].flatMap((k) => [kolo(a, C + q, k), kolo(b, C + q, k)])));
        zero(prof); et = [{ t: "t", k: "t", p: kolo(b, C + q, 0.6) }];
      } else {
        const x = XC + w * HL;
        pole[0].licz((u, v) => ({ p: kolo(x, C + (v ? q : -q), u * T2) })); kr([...okr(x, C - q), ...okr(x, C + q)]);
        wstega(prof, (u) => { const a = u * T2; return { p: kolo(x, rb(a, w) + 0.4, a), d: d(a, w) - p.mid, n1: kolo(0, 1, a), n2: [1, 0, 0] }; }, st.t);
        et = [{ t: "t", k: "t", p: kolo(x, C + q, 0.9) }];
      }
    } else {
      const C = X1 + m, rr = R * w;
      if (st.calk) {
        [q, -q].forEach((z, i) => pole[i].licz((u, v) => ({ p: kolo(C + z, (R + 4) * v, u * T2) }))); pole[2].licz((u, v) => ({ p: kolo(C + (v ? q : -q), R + 4, u * T2) }));
        kr([...okr(C - q, R + 4), ...okr(C + q, R + 4)]); zero(prof); et = [{ t: "t", k: "t", p: kolo(C + q, R + 4, 0.7) }];
      } else {
        pole[0].licz((u, v) => ({ p: kolo(C + (v ? q : -q), rr, u * T2) })); kr([...okr(C - q, rr), ...okr(C + q, rr)]);
        wstega(prof, (u) => { const a = u * T2; return { p: kolo(xc(a, w) + 0.4, rr, a), d: d(a, w) - p.mid, n1: [1, 0, 0], n2: kolo(0, 1, a) }; }, st.t);
        et = [{ t: "t", k: "t", p: kolo(C + q, rr, 1.2) }];
      }
    }
    // czujnik: styk P, trzpień wzdłuż N, tarcza w płaszczyźnie XY
    const P: V = pr ? [XC + w * HL, rb(0, w), 0] : [xc(0, w), R * w, 0], N: V = pr ? [0, 1, 0] : [1, 0, 0], M: V = pr ? [1, 0, 0] : [0, -1, 0];
    const dl = pr ? R + 34 : X1 + 34, baza = pr ? dl - P[1] : dl - P[0], ce = [0, 1, 2].map((i) => P[i] + N[i] * (baza + 13)) as V;
    const at = (x: number, y: number, z: number): V => [ce[0] + x, ce[1] + y, ce[2] + z];
    trzpien.licz((u, v) => { const a = u * T2, c = Math.cos(a) * 1.5, e = Math.sin(a) * 1.5, k = v * baza; return { p: [P[0] + N[0] * k + M[0] * c, P[1] + N[1] * k + M[1] * c, e] }; });
    tarcza.licz((u, v) => ({ p: at(13 * v * Math.cos(u * T2), 13 * v * Math.sin(u * T2), 3) })); obwod.licz((u, v) => ({ p: at(13 * Math.cos(u * T2), 13 * Math.sin(u * T2), 3 - 6 * v) }));
    const g = ((d(0, w) - p.mid) / 100) * Math.PI * 1.5, hx = Math.sin(g), hy = Math.cos(g);
    wsk.licz((u, v) => { const l = 11 * u, c = Math.cos(v * T2) * 0.9, e = Math.sin(v * T2) * 0.9; return { p: at(hx * l + hy * c, hy * l - hx * c, 4 + e), c: K.acc }; });
    et.push({ t: "oś A", k: "baza", p: [-100, 0, 0] });
  };

  let st: StanB | null = null;
  S.start(() => { if (!st) return false; mKr.depthTest = true; mProf.depthTest = true; licz(st); return true; }, pr ? { poz: [170, 110, 270], cel: [-10, 14, 0], k: 1.2 } : { poz: [250, 90, 240], cel: [4, 4, 0], k: 1.14 }, po);
  return { ustaw(x) { st = x; S.render(); }, reset: S.reset, motyw: S.motyw, etykiety: () => et.map((e) => ({ t: e.t, k: e.k, ...S.naEkran(e.p) })), zwolnij: S.zwolnij };
}
