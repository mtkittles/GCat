/* Scena „chłodzenie przy toczeniu”: wałek i nóż jak w scenie sił, do tego wiór i strumienie (nad płytką, pod płytką, zalewowy). Geometria poglądowa. */
import * as THREE from "three";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import type { EtykietaR } from "@/components/tolerancje3d/scena-relacje";
import { podstawa, type V } from "@/components/tolerancje3d/scena-wspolna";
import { bryly, R2, XT } from "@/components/sily/bryly-toczenie";

export interface UstChl { t: number; nad: boolean; pod: boolean; zalew: boolean }
export interface ScenaC extends ScenaM { ustaw(u: UstChl): void }
interface Str { k: keyof Omit<UstChl, "t">; n: string; od: V; cel: V; luk: number; gr: number; roz: number }
const STR: Str[] = [
  { k: "nad", n: "nad płytką", od: [XT + 12, 20, R2 + 46], cel: [XT + 2.5, 0.8, R2 + 2], luk: 0, gr: 1.7, roz: 1.4 },
  { k: "pod", n: "pod płytką", od: [XT + 8, -44, R2 + 4], cel: [XT + 1.5, -4, R2 + 0.5], luk: 0, gr: 1.7, roz: 1.4 },
  { k: "zalew", n: "zalewanie", od: [XT + 10, 52, R2 + 30], cel: [XT + 4, 6, R2 + 10], luk: 8, gr: 3.2, roz: 5 },
];
const KR = 46;

export function utworz(el: HTMLElement, po: () => void): ScenaC | null {
  const S = podstawa(el); if (!S) return null;
  const { wal, noz } = bryly(S), D = S.D, v3 = (v: V) => new THREE.Vector3(...v);
  // wiór: wstęga spływająca po natarciu i zwijająca się nad płytką
  const N = 60, poz: number[] = [], idx: number[] = [];
  for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 1.7, r = 11 - i * 0.04, z = R2 + 1 + r * Math.sin(a), y = 0.6 + r * (1 - Math.cos(a)); poz.push(XT + 0.4 + i * 0.07, y, z, XT + 7 + i * 0.07, y, z); if (i < N) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  const gW = D(new THREE.BufferGeometry()); gW.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); gW.setIndex(idx); gW.computeVertexNormals();
  S.grupa.add(new THREE.Mesh(gW, D(new THREE.MeshStandardMaterial({ color: 0xd9822b, metalness: 0.45, roughness: 0.4, side: THREE.DoubleSide }))));
  const mD = D(new THREE.MeshStandardMaterial({ color: 0x7b8794, metalness: 0.5, roughness: 0.4 })), mC = D(new THREE.MeshStandardMaterial({ color: 0x2f9be8, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.85 })), mT = D(new THREE.MeshBasicMaterial({ color: 0x2f9be8, transparent: true, opacity: 0.28, depthWrite: false }));
  const gK = D(new THREE.SphereGeometry(1, 10, 8)), gora = new THREE.Vector3(0, 1, 0);
  const strum = STR.map((s) => {
    const g = new THREE.Group(); S.grupa.add(g);
    const A = v3(s.od), B = v3(s.cel), M = A.clone().lerp(B, 0.5).add(new THREE.Vector3(0, s.luk, s.luk * 0.4)), c = new THREE.QuadraticBezierCurve3(A, M, B);
    const dysza = new THREE.Mesh(D(new THREE.CylinderGeometry(s.gr * 2.2, s.gr * 3, 12, 20)), mD), k0 = c.getTangent(0).normalize(); dysza.position.copy(A).addScaledVector(k0, -5); dysza.quaternion.setFromUnitVectors(gora, k0); g.add(dysza);
    g.add(new THREE.Mesh(D(new THREE.TubeGeometry(c, 24, s.gr, 12)), mT));
    const kr = new THREE.InstancedMesh(gK, mC, KR); kr.frustumCulled = false; g.add(kr);
    // część kropli po uderzeniu odbija się i spływa w dół
    const rozb = Array.from({ length: KR }, (_, i) => { const a = i * 2.4, b = ((i * 7919) % 100) / 100; return new THREE.Vector3(Math.cos(a) * (4 + 5 * b), 2 + 3 * b, 3 + Math.abs(Math.sin(a)) * 9); });
    return { s, g, c, kr, rozb };
  });
  const m4 = new THREE.Matrix4(), p = new THREE.Vector3(), sk = new THREE.Vector3(), q0 = new THREE.Quaternion();
  let gotowe = false, ust: UstChl = { t: 0, nad: true, pod: false, zalew: false };
  S.start(() => gotowe, { poz: [205, 62, 150], cel: [8, -4, 34], k: 0.84 }, po); void noz;
  return {
    ustaw(u) {
      ust = u; wal.rotation.x = u.t * 1.6;
      for (const x of strum) {
        x.g.visible = u[x.s.k]; if (!x.g.visible) continue;
        for (let i = 0; i < KR; i++) {
          const f = (u.t * 0.9 + i / KR) % 1, lot = 0.62;
          if (f < lot) { x.c.getPoint(f / lot, p); const r = x.s.gr * 0.5; p.x += Math.cos(i * 2.4) * r; p.y += Math.sin(i * 2.4) * r; }
          else { const w = (f - lot) / (1 - lot); p.set(...x.s.cel).addScaledVector(x.rozb[i], w * (x.s.roz / 2 + 0.5)); p.y -= 26 * w * w; }
          const r = x.s.gr * (f < lot ? 0.62 : 0.62 * (1 - 0.6 * (f - lot) / (1 - lot))); m4.compose(p, q0, sk.set(r, r, r)); x.kr.setMatrixAt(i, m4);
        }
        x.kr.instanceMatrix.needsUpdate = true;
      }
      gotowe = true; S.render();
    },
    reset: S.reset, motyw: S.motyw, zwolnij: S.zwolnij,
    etykiety: (): EtykietaR[] => [...strum.filter((x) => ust[x.s.k]).map((x) => ({ ...S.naEkran([x.s.od[0] + 6, x.s.od[1] + (x.s.od[1] > 0 ? 11 : 2), x.s.od[2] + (x.s.od[1] > 0 ? 4 : 18)]), t: x.s.n, k: "fp" as EtykietaR["k"] })), { ...S.naEkran([74, 6, 0]), t: "wałek", k: "ted" as EtykietaR["k"] }],
  };
}
