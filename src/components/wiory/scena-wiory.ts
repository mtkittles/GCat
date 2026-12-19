/* Scena three.js atlasu wiórów (Atlas.tsx): wstęga z lib/wiory.ts jako powierzchnia o małej grubości, obracana palcem lub myszą. */
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ScenaM } from "@/components/tolerancje3d/hak-sceny";
import { podstawa } from "@/components/tolerancje3d/scena-wspolna";
import { KSZTALTY_W, przekroje, type KsztaltW, type P3, type Wstega } from "@/lib/wiory";

export interface ScenaW extends ScenaM { ustaw(k: KsztaltW): void }
const GR = 0.5, PROMIEN = 68;

/** Bryła wstęg jednego wpisu: spód, grzbiet, boki i końce; normalne wygładzone poza ostrymi krawędziami. */
function bryla(w: Wstega[]): THREE.BufferGeometry {
  const v: number[] = [], czw = (...q: P3[]) => { for (const i of [0, 1, 2, 0, 2, 3]) v.push(...q[i]); };
  for (const s of w) {
    const r = przekroje(s, GR), n = r.length;
    for (let i = 1; i < n; i++) for (let j = 0; j < 4; j++) czw(r[i - 1][j], r[i][j], r[i][(j + 1) % 4], r[i - 1][(j + 1) % 4]);
    czw(...r[0]); czw(...[...r[n - 1]].reverse());
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z);
  g.computeBoundingSphere(); const k = PROMIEN / g.boundingSphere!.radius; g.scale(k, k, k);      // każdy kształt wypełnia kadr tak samo
  const wyg = toCreasedNormals(g, 0.55); if (wyg !== g) g.dispose();
  return wyg;
}

export function utworz(el: HTMLElement, po: () => void): ScenaW | null {
  const S = podstawa(el); if (!S) return null;
  const m = S.D(new THREE.MeshStandardMaterial({ color: 0xc9a26a, metalness: 0.75, roughness: 0.34, side: THREE.DoubleSide }));
  let siatka: THREE.Mesh | null = null;
  S.start(() => !!siatka, { poz: [120, 105, 230], cel: [0, 0, 0], k: 1 }, po);
  const czysc = () => { if (siatka) { S.grupa.remove(siatka); siatka.geometry.dispose(); siatka = null; } };
  return {
    ustaw(k) { czysc(); siatka = new THREE.Mesh(bryla(KSZTALTY_W[k]()), m); S.grupa.add(siatka); S.render(); },
    reset: S.reset, motyw: S.motyw, etykiety: () => [], zwolnij() { czysc(); S.zwolnij(); },
  };
}
