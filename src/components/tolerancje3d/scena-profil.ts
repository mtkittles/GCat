/*
  Scena three.js profilu (Profil3D.tsx): zarys wyciągnięty wzdłuż Z, pole między powierzchniami równo odległymi od zarysu
  nominalnego. Z bazami pole stoi na nominale, bez baz idzie za częścią (dopasowanie w logika-profil.ts). Przy pomiarze
  kula o średnicy t toczy się po nominale i pokazuje, skąd bierze się pole.
*/
import * as THREE from "three";
import type { ScenaM } from "./hak-sceny";
import { LX, LZ, normalna, ocenaP, odchP, zarysY, type BladP, type RodzajP } from "./logika-profil";
import type { EtykietaR } from "./scena-relacje";
import { podstawa, SK, type V } from "./scena-wspolna";

export interface StanP { b: BladP; t: number; bazy: boolean; v: number; s: number | null }
export interface ScenaP extends ScenaM { ustaw(s: StanP): void }
const DNO = -36;

export function utworz(el: HTMLElement, r: RodzajP, po: () => void): ScenaP | null {
  const S = podstawa(el); if (!S) return null;
  const { K, mCz, mBok, mSzk, mPole, mKr, mProf, mCien, pow, linie, kol, wstega } = S, kula = S.kulka();
  const gora = pow(110, 40, mCz), boki = [0, 1, 2, 3].map(() => pow(80, 1, mBok)), pole = [0, 1, 2, 3].map(() => pow(80, r === "linia" ? 1 : 12, mPole, 4)), kr = linie(mKr), prof = pow(160, 8, mProf, 6), nom = linie(mCien, 6), bazaA = pow(1, 1, mSzk, 1), bazaB = pow(1, 1, mSzk, 1), ramki = linie(mCien, 2);
  const gK = S.D(new THREE.SphereGeometry(1, 32, 20)), mK = S.D(new THREE.MeshStandardMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.45, roughness: 0.4, depthTest: false })), kt = new THREE.Mesh(gK, mK); S.grupa.add(kt); kt.renderOrder = 7;
  let et: { t: string; k: EtykietaR["k"]; p: V }[] = [];
  const zero = (p: typeof gora) => p.licz(() => ({ p: [0, 0, 0] }));
  /** Punkt na zarysie: u, v ∈ [−1, 1], odsunięty o d µm wzdłuż normalnej. */
  const at = (u: number, v: number, d: number): V => { const [nx, ny] = normalna(u); return [u * LX + nx * d * SK, zarysY(u) + ny * d * SK, v * LZ]; };

  const licz = (st: StanP) => {
    const o = ocenaP(r, st.b, st.bazy, st.v), q = st.t / 2, d = (u: number, v: number) => odchP(st.b, u, v), lin = r === "linia";
    gora.licz((u, v) => { const a = 2 * u - 1, b = 2 * v - 1, e = d(a, b); return { p: at(a, b, e), c: lin ? K.czesc : kol(e - o.ruch(a, b), st.t) }; });
    [[0, -1], [0, 1], [1, -1], [1, 1]].forEach(([k, z], i) => boki[i].licz((u, v) => { const w = 2 * u - 1, [a, b] = k ? [z, w] : [w, z], p = at(a, b, d(a, b)); return { p: v ? p : [p[0], DNO, p[2]] }; }));
    pole.forEach(zero);
    const P = (u: number, v: number, z: number) => at(u, v, o.ruch(u, v) + z), L: V[] = [], lam = (f: (k: number) => V, n = 60) => { for (let i = 0; i < n; i++) L.push(f(i / n), f((i + 1) / n)); };
    if (lin) {
      pole[0].licz((u, v) => ({ p: P(2 * u - 1, st.v, v ? q : -q) }));
      [-q, q].forEach((z) => lam((k) => P(2 * k - 1, st.v, z))); [-1, 1].forEach((u) => L.push(P(u, st.v, -q), P(u, st.v, q)));
      wstega(prof, (k) => { const u = 2 * k - 1, [nx, ny] = normalna(u); return { p: at(u, st.v, d(u, st.v)), d: d(u, st.v) - o.ruch(u, st.v), n1: [nx, ny, 0], n2: [0, 0, 1] }; }, st.t, 0.9);
    } else {
      [-q, q].forEach((z, i) => pole[i].licz((u, v) => ({ p: P(2 * u - 1, (2 * v - 1) * 1.06, z) })));
      [-1.06, 1.06].forEach((b, i) => { pole[2 + i].licz((u, v) => ({ p: P(2 * u - 1, b, (2 * v - 1) * q) })); [-q, q].forEach((z) => lam((k) => P(2 * k - 1, b, z))); });
      [-1, 1].forEach((u) => { [-q, q].forEach((z) => L.push(P(u, -1.06, z), P(u, 1.06, z))); [-1.06, 1.06].forEach((b) => L.push(P(u, b, -q), P(u, b, q))); });
      zero(prof);
    }
    kr(L);
    const v0 = lin ? st.v : 1.06;
    nom(Array.from({ length: 34 }, (_, i) => [P((2 * i) / 34 - 1, v0, 0), P((2 * (i + 0.6)) / 34 - 1, v0, 0)]).flat());
    if (st.bazy) {
      bazaA.licz((u, v) => ({ p: [(2 * u - 1) * 78, DNO, (2 * v - 1) * 52] })); bazaB.licz((u, v) => ({ p: [-LX - 4, DNO + u * 62, (2 * v - 1) * 52] }));
      const X = -LX - 4; ramki([[-78, DNO, -52], [78, DNO, -52], [78, DNO, -52], [78, DNO, 52], [78, DNO, 52], [-78, DNO, 52], [-78, DNO, 52], [-78, DNO, -52], [X, DNO, 52], [X, DNO + 62, 52], [X, DNO + 62, 52], [X, DNO + 62, -52], [X, DNO + 62, -52], [X, DNO, -52]]);
    } else { zero(bazaA); zero(bazaB); ramki([]); }
    kula.o.visible = kt.visible = st.s !== null;
    if (st.s !== null) {
      const n = 5, i = Math.min(n - 1, Math.floor(st.s * n)), f = st.s * n - i, u = (lin ? 2 * st.s - 1 : i % 2 ? 1 - 2 * f : 2 * f - 1) * 0.96, v = lin ? st.v : -0.9 + (1.8 * i) / (n - 1), [nx, ny] = normalna(u);
      kt.position.set(...P(u, v, 0)); kt.scale.setScalar(q * SK); kula.ustaw(at(u, v, d(u, v)), [nx, ny, 0]);
    }
    et = [{ t: "t", k: "t", p: P(0.42, lin ? st.v : 1.06, q) }, ...(st.bazy ? [{ t: "A", k: "baza" as const, p: [60, DNO, 52] as V }, { t: "B", k: "baza" as const, p: [-LX - 4, DNO + 52, 52] as V }] : [])];
  };
  let st: StanP | null = null;
  S.start(() => { if (!st) return false; mProf.depthTest = false; mProf.transparent = true; // rysowana po ściankach bocznych, które są przezroczyste
    mKr.depthTest = r !== "linia"; mPole.depthTest = r !== "linia"; mCien.depthTest = false; licz(st); return true; }, { poz: [130, 130, 280], cel: [0, -8, 0], k: 1.08 }, po);
  return { ustaw(x) { st = x; S.render(); }, reset: S.reset, motyw: S.motyw, etykiety: () => et.map((e) => ({ t: e.t, k: e.k, ...S.naEkran(e.p) })), zwolnij: S.zwolnij };
}
