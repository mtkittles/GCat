/* Scena three.js atlasu wiórów (Atlas.tsx): wstęga z lib/wiory.ts jako powierzchnia o małej grubości, obracana palcem lub myszą. */
import * as THREE from "three";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import { podstawa } from "@/components/tolerancje3d/scena-wspolna";
import { KSZTALTY_W, type KsztaltW, type P3, type Wstega } from "@/lib/wiory";

export interface ScenaW extends ScenaM { ustaw(k: KsztaltW): void }
const SKALA = 4.4, GR = 0.5;

/** Bryła wstęgi: góra, dół i dwa boki; normalna z iloczynu kierunku osi i szerokości. */
function bryla(s: Wstega): THREE.BufferGeometry {
  const v: number[] = [], n = s.os.length, V = (p: P3) => new THREE.Vector3(...p);
  const r: THREE.Vector3[][] = s.os.map((p, i) => {
    const t = V(s.os[Math.min(n - 1, i + 1)]).sub(V(s.os[Math.max(0, i - 1)])).normalize(), k = V(s.kier[i]).normalize(), nn = new THREE.Vector3().crossVectors(t, k).normalize(), o = V(p), h = s.w[i] / 2;
    const q = (a: number, b: number) => o.clone().addScaledVector(k, a * h).addScaledVector(nn, (b * GR) / 2).multiplyScalar(SKALA);
    return [q(1, 1), q(-1, 1), q(-1, -1), q(1, -1)];
  });
  const czw = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3) => { for (const x of [a, b, c, a, c, d]) v.push(x.x, x.y, x.z); };
  for (let i = 1; i < n; i++) for (let j = 0; j < 4; j++) czw(r[i - 1][j], r[i][j], r[i][(j + 1) % 4], r[i - 1][(j + 1) % 4]);
  czw(r[0][0], r[0][1], r[0][2], r[0][3]); czw(r[n - 1][3], r[n - 1][2], r[n - 1][1], r[n - 1][0]);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
  return g;
}

export function utworz(el: HTMLElement, po: () => void): ScenaW | null {
  const S = podstawa(el); if (!S) return null;
  const m = S.D(new THREE.MeshStandardMaterial({ color: 0xc9a26a, metalness: 0.75, roughness: 0.34, side: THREE.DoubleSide }));
  const siatki: THREE.Mesh[] = []; let jest = false;
  S.start(() => jest, { poz: [120, 105, 230], cel: [0, 0, 0], k: 1 }, po);
  const czysc = () => { for (const s of siatki.splice(0)) { S.grupa.remove(s); s.geometry.dispose(); } };
  return {
    ustaw(k) { czysc(); for (const s of KSZTALTY_W[k]()) { const x = new THREE.Mesh(bryla(s), m); siatki.push(x); S.grupa.add(x); } jest = true; S.render(); },
    reset: S.reset, motyw: S.motyw, etykiety: () => [], zwolnij() { czysc(); S.zwolnij(); },
  };
}
