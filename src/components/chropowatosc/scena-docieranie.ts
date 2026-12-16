/*
  Scena three.js „docieranie” (Docieranie3D.tsx): powierzchnia 1,6 × 1,2 mm ścinana poziomo od szczytów. Starte miejsca to pole
  styku (pomarańczowe), pustki pod tym poziomem wypełnia olej (niebieski). Wysokości z lib/chropowatosc.ts (mapa).
*/
import * as THREE from "three";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import type { EtykietaR } from "@/components/tolerancje3d/scena-relacje";
import { podstawa, type V } from "@/components/tolerancje3d/scena-wspolna";
import { GX, GY, mapa, TX, TY, type RodzajPow } from "@/lib/chropowatosc";

export interface StanD { r: RodzajPow; poziom: number; olej: boolean }
export interface ScenaD extends ScenaM { ustaw(s: StanD): void }
const KX = 78, KY = 4.2, DNO = -34;

export function utworz(el: HTMLElement, po: () => void): ScenaD | null {
  const S = podstawa(el); if (!S) return null;
  const { K, mCz, mBok, pow } = S, NV = GY + 1;
  const mOl = S.D(new THREE.MeshStandardMaterial({ color: 0x2b8fd6, transparent: true, opacity: 0.55, roughness: 0.08, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide }));
  const gora = pow(GX, GY, mCz), boki = [0, 1, 2, 3].map(() => pow(GX, 1, mBok)), olej = pow(1, 1, mOl, 4), sciany = [0, 1, 2, 3].map(() => pow(GX, 1, mOl, 4));
  const jasny = new THREE.Color(0xffffff), c = new THREE.Color();
  let st: StanD | null = null;
  const licz = (s: StanD) => {
    const z = mapa(s.r), p = s.poziom, at = (i: number, j: number) => Math.min(p, z[i * NV + j]), X = (u: number) => (u - 0.5) * TX * KX, Z = (v: number) => -(v - 0.5) * TY * KX;
    gora.licz((u, v) => { const i = Math.round(u * GX), j = Math.round(v * GY), h = z[i * NV + j], q: V = [X(u), Math.min(p, h) * KY, Z(v)]; return { p: q, c: h >= p ? K.acc : c.copy(K.czesc).multiplyScalar(0.45).lerp(jasny, Math.min(1, Math.max(0, (h + 4) / 8)) * 0.55) }; });
    const brzeg = (k: number, u: number): [number, number, number] => { const q = Math.round(u * (k < 2 ? GX : GY)); const [i, j] = k === 0 ? [q, 0] : k === 1 ? [q, GY] : k === 2 ? [0, q] : [GX, q]; return [X(i / GX), at(i, j) * KY, Z(j / GY)]; };
    boki.forEach((b, k) => b.licz((u, v) => { const q = brzeg(k, u); return { p: [q[0], v ? q[1] : DNO, q[2]] }; }));
    const l = s.olej ? p * KY - 0.12 : DNO + 1;
    olej.licz((u, v) => ({ p: [X(u), l, Z(v)] }));
    sciany.forEach((b, k) => b.licz((u, v) => { const q = brzeg(k, u); return { p: [q[0], v && s.olej ? Math.max(q[1], l) : s.olej ? q[1] : DNO + 1, q[2]] }; }));
  };
  S.start(() => { if (!st) return false; licz(st); return true; }, { poz: [110, 190, 220], cel: [0, -6, 0], k: 1.02 }, po);
  const et: EtykietaR[] = [];
  return { ustaw(x) { st = x; S.render(); }, reset: S.reset, motyw: S.motyw, etykiety: () => et, zwolnij: S.zwolnij };
}
