/* Wałek w uchwycie i nóż z płytką C: bryły wspólne dla scen sił i chłodzenia. Oś wałka X, naroże w (XT, 0, R2). */
import * as THREE from "three";
import type { podstawa } from "@/components/tolerancje3d/scena-wspolna";

export const R1 = 30, R2 = 24, XT = 6;
export function bryly(S: NonNullable<ReturnType<typeof podstawa>>) {
  const mW = S.D(new THREE.MeshStandardMaterial({ color: 0xa9b0ba, metalness: 0.55, roughness: 0.38 })), mN = S.D(new THREE.MeshStandardMaterial({ color: 0x3c434d, metalness: 0.5, roughness: 0.5 })), mP = S.D(new THREE.MeshStandardMaterial({ color: 0xd8b04a, metalness: 0.55, roughness: 0.35 })), mZ = S.D(new THREE.MeshStandardMaterial({ color: 0x5b6470, metalness: 0.4, roughness: 0.6 }));
  // wałek: bryła obrotowa ze stopniem w miejscu pracy ostrza i rowkiem, który pokazuje obrót
  const wal = new THREE.Group(); S.grupa.add(wal);
  const dod = (g: THREE.BufferGeometry, m: THREE.Material, x = wal as THREE.Object3D) => { const o = new THREE.Mesh(S.D(g), m); x.add(o); return o; };
  const zar: [number, number][] = [[0, -78], [R1, -78], [R1, XT - 0.6], [R2, XT], [R2, 72], [R2 - 2, 74], [0, 74]];
  dod(new THREE.LatheGeometry(zar.map(([r, x]) => new THREE.Vector2(r, x)), 72), mW).rotation.z = -Math.PI / 2;
  dod(new THREE.CylinderGeometry(46, 46, 26, 64), mZ).rotation.z = Math.PI / 2; wal.children[1].position.x = -84;
  for (let i = 0; i < 3; i++) { const s = dod(new THREE.BoxGeometry(22, 15, 15), mN), a = (i * 2 * Math.PI) / 3; s.position.set(-66, Math.cos(a) * 36, Math.sin(a) * 36); s.rotation.x = a; }
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, k = dod(new THREE.BoxGeometry(44, 1.4, 1.4), mN); k.position.set(49, Math.cos(a) * R2, Math.sin(a) * R2); k.rotation.x = a; const q = dod(new THREE.BoxGeometry(40, 1.4, 1.4), mN); q.position.set(-25, Math.cos(a) * R1, Math.sin(a) * R1); q.rotation.x = a; }
  // nóż: płytka rombowa 80°, κr 95°; naroże w (XT, 0, R2)
  const noz = new THREE.Group(); noz.position.set(XT, 0, R2); S.grupa.add(noz);
  const plyta = (pkt: [number, number][], h: number, y: number, m: THREE.Material) => { const s = new THREE.Shape(); pkt.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z))); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(Math.PI / 2); const o = dod(g, m, noz); o.position.y = y; return o; };
  const kr = (a: number, l: number): [number, number] => [l * Math.cos((a * Math.PI) / 180), l * Math.sin((a * Math.PI) / 180)], A = kr(85, 21), B = kr(5, 21);
  plyta([[0, 0], B, [A[0] + B[0], A[1] + B[1]], A], 5, 0, mP);
  plyta([[2.5, 2.5], [B[0] + 3, B[1] + 2], [B[0] + 5, 88], [1, 88], [1, 24]], 17, -5, mN);
  plyta([[A[0] + 0.5, A[1] + 1], [A[0] + B[0] + 1.5, A[1] + B[1] + 0.5], [B[0] + 5, 88], [1, 88]], 5, 0, mN);
  return { wal, noz };
}
