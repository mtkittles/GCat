/*
  Scena three.js „igła na powierzchni” (Igla3D.tsx): próbka 1,6 × 1,2 mm z wysokościami ×33, igła jedzie po prostej pod
  zadanym kątem do śladów obróbki. Siatka powierzchni liczona tylko przy zmianie rodzaju. Osie: X w poprzek śladów, Z wzdłuż.
*/
import * as THREE from "three";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import type { EtykietaR } from "@/components/tolerancje3d/scena-relacje";
import { podstawa, T2, type V } from "@/components/tolerancje3d/scena-wspolna";
import { slad, TX, TY, wysokosc, type Tekstura } from "@/lib/chropowatosc";

export interface StanI { t: Tekstura; kat: number; s: number | null }
export interface ScenaI extends ScenaM { ustaw(s: StanI): void }
/** Jednostek sceny na mm w poziomie i na µm w pionie. */
const KX = 78, KY = 2.6, DNO = -26;

export function utworz(el: HTMLElement, po: () => void): ScenaI | null {
  const S = podstawa(el); if (!S) return null;
  const { K, mCz, mBok, mProf, mCien, pow, linie } = S;
  const pole = pow(260, 60, mCz), boki = [0, 1, 2, 3].map(() => pow(200, 1, mBok)), droga = pow(400, 6, mProf, 6), os = linie(mCien, 5);
  const igla = new THREE.Group(); S.grupa.add(igla);
  const gS = S.D(new THREE.ConeGeometry(7, 17, 32)), mS = S.D(new THREE.MeshStandardMaterial({ color: 0xe8edf3, metalness: 0.2, roughness: 0.15 })), st = new THREE.Mesh(gS, mS); st.rotation.x = Math.PI; st.position.y = 8.5; igla.add(st);
  const gT = S.D(new THREE.CylinderGeometry(7, 7, 10, 32)), mT = S.D(new THREE.MeshStandardMaterial({ color: 0x6b7280, metalness: 0.6, roughness: 0.35 })), tr = new THREE.Mesh(gT, mT); tr.position.y = 22; igla.add(tr);
  const gR = S.D(new THREE.BoxGeometry(46, 5, 7)), ra = new THREE.Mesh(gR, mT); ra.position.set(21, 27, 0); igla.add(ra);
  const P = (x: number, y: number, z: number): V => [x * KX, z * KY, -y * KX], jasny = new THREE.Color(0xffffff), c = new THREE.Color();
  let st0: StanI | null = null, byla = "", et: { t: string; k: EtykietaR["k"]; p: V }[] = [];
  const licz = (s: StanI) => {
    const klucz = s.t + K.czesc.getHexString();
    if (klucz !== byla) {
      byla = klucz;
      pole.licz((u, v) => { const x = (u - 0.5) * TX, y = (v - 0.5) * TY, z = wysokosc(s.t, x, y); return { p: P(x, y, z), c: c.copy(K.czesc).multiplyScalar(0.5).lerp(jasny, Math.min(1, Math.max(0, (z + 4) / 8)) * 0.6) }; });
      [[0, -1], [0, 1], [1, -1], [1, 1]].forEach(([o, k], i) => boki[i].licz((u, v) => { const w = u - 0.5, x = o ? (k * TX) / 2 : w * TX, y = o ? w * TY : (k * TY) / 2; return { p: [x * KX, v ? wysokosc(s.t, x, y) * KY : DNO, -y * KX] }; }));
    }
    const d = slad(s.t, s.kat), n = d.length - 1, a = (s.kat * Math.PI) / 180, bok: V = [Math.cos(a), 0, Math.sin(a)], do_ = s.s ?? 1;
    const at = (q: number) => { const i = Math.min(n - 1, Math.floor(q * n)), f = q * n - i; return P(d[i].x + (d[i + 1].x - d[i].x) * f, d[i].y + (d[i + 1].y - d[i].y) * f, d[i].z + (d[i + 1].z - d[i].z) * f); };
    droga.licz((u, v) => { const p = at(u * do_), e = Math.cos(v * T2) * 0.7, g = Math.sin(v * T2) * 0.7; return { p: [p[0] + bok[0] * e, p[1] + 0.5 + g, p[2] + bok[2] * e], c: K.acc }; });
    const k = at(do_), A = at(0), B = at(1); igla.position.set(k[0], k[1] + 0.4, k[2]); igla.rotation.y = Math.PI / 2 - a;
    os(Array.from({ length: 20 }, (_, i) => [i, i + 0.55].map((q): V => [A[0] + ((B[0] - A[0]) * q) / 20, 14, A[2] + ((B[2] - A[2]) * q) / 20])).flat());
    et = [{ t: "ślady obróbki", k: "ted", p: [(-TX / 2) * KX, 4, (TY / 2) * KX] }];
  };
  S.start(() => { if (!st0) return false; licz(st0); return true; }, { poz: [120, 170, 230], cel: [0, 2, 0], k: 1.02 }, po);
  return { ustaw(x) { st0 = x; S.render(); }, reset: S.reset, motyw: S.motyw, etykiety: () => et.map((e) => ({ t: e.t, k: e.k, ...S.naEkran(e.p) })), zwolnij: S.zwolnij };
}
