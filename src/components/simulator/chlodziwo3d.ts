/*
  Chłodziwo po M08 (paczka 2, decyzja Łukasza z 2026-12-29: dwie cienkie przezroczyste strugi i krople, na początku wyłączone).
  Dysze jadą z narzędziem, ale się nie obracają. Ustawienie dysz i ilość cieczy są poglądowe: lekcja „Chłodzenie i smarowanie”.
*/
import * as THREE from "three";

type V = [number, number, number];
/** Dysze względem wierzchołka narzędzia: frezarka z tyłu po obu stronach, tokarka od góry, po stronie natarcia (`znak`: 1 — M03). */
export function dysze(mode: "mill" | "lathe", wiertlo: boolean, r: number, wys: number, znak: 1 | -1): V[] {
  if (mode === "mill") { const d = Math.max(34, r + 22), h = Math.min(62, Math.max(34, wys * 0.85)); return [[-d, h, -d * 0.45], [d * 0.55, h, -d * 0.95]]; }
  if (wiertlo) return [[46, r + 26, -znak * 14], [46, -r - 22, znak * 18]];
  return [[30, 44, -znak * 20], [44, 28, -znak * 8]];
}
const NA = 16, ROZ = 14;
export class Chlodziwo {
  readonly grupa = new THREE.Group();
  /** natężenie 0…1, narasta i gaśnie płynnie */ moc = 0;
  private strugi: THREE.Mesh[]; private koncowki: THREE.Group[]; private krople: THREE.InstancedMesh; private mS: THREE.MeshStandardMaterial; private mK: THREE.MeshStandardMaterial; private mD: THREE.MeshStandardMaterial; private t = 0;
  /** `przed` — strugi rysowane przed oprawką: na tokarce widać je przez przezroczystą oprawkę noża */
  constructor(przed: boolean) {
    this.mS = new THREE.MeshStandardMaterial({ color: 0xa9d8f5, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.42, depthWrite: false }); this.mK = new THREE.MeshStandardMaterial({ color: 0xbfe3f8, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.75, depthWrite: false }); this.mD = new THREE.MeshStandardMaterial({ color: 0x3b4048, metalness: 0.5, roughness: 0.45, transparent: true });
    const g = new THREE.CylinderGeometry(1, 0.8, 1, 14, 1, true); g.translate(0, 0.5, 0); const a = new THREE.CylinderGeometry(2.6, 1.3, 8, 20), b = new THREE.CylinderGeometry(2.6, 2.6, 9, 20); a.translate(0, 4, 0); b.translate(0, 12.5, 0);
    this.strugi = [0, 1].map(() => { const m = new THREE.Mesh(g, this.mS); m.renderOrder = przed ? 2 : 7; m.raycast = () => {}; this.grupa.add(m); return m; });
    this.koncowki = [0, 1].map(() => { const q = new THREE.Group(); q.add(new THREE.Mesh(a, this.mD), new THREE.Mesh(b, this.mD)); q.children.forEach((x) => { x.renderOrder = przed ? 1 : 6; x.raycast = () => {}; }); this.grupa.add(q); return q; });
    this.krople = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), this.mK, 2 * (NA + ROZ)); this.krople.frustumCulled = false; this.krople.renderOrder = przed ? 3 : 8; this.krople.raycast = () => {}; this.grupa.add(this.krople);
    this.grupa.visible = false; this.grupa.name = "chlodziwo";
  }
  /** Klatka: `tip` wierzchołek w scenie, `cel` punkt, w który biją strugi (nad powierzchnią, gdy narzędzie jest w otworze). true — trzeba rysować. */
  krok(dt: number, wlaczone: boolean, tip: THREE.Vector3, cel: THREE.Vector3, d: V[]): boolean {
    const byla = this.moc; this.moc = Math.min(1, Math.max(0, this.moc + (wlaczone ? dt / 0.22 : -dt / 0.18))); this.grupa.visible = this.moc > 0;
    if (!this.moc) return byla > 0;
    this.t += dt; this.mD.opacity = this.moc; this.mS.opacity = 0.42 * this.moc;
    const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), gora = new THREE.Vector3(0, 1, 0);
    d.slice(0, 2).forEach((v, j) => {
      const A = new THREE.Vector3(tip.x + v[0], tip.y + v[1], tip.z + v[2]), W = cel.clone().sub(A), L = W.length(), k = W.clone().normalize(), dl = L * Math.min(1, this.moc * 1.4);
      const qs = new THREE.Quaternion().setFromUnitVectors(gora, k);
      const r = 0.85 + 0.08 * Math.sin(this.t * 31 + j * 2); this.strugi[j].position.copy(A).addScaledVector(k, dl); this.strugi[j].quaternion.setFromUnitVectors(gora, k.clone().negate()); this.strugi[j].scale.set(r, dl, r);
      this.koncowki[j].position.copy(A); this.koncowki[j].quaternion.setFromUnitVectors(gora, k.clone().negate());
      for (let i = 0; i < NA + ROZ; i++) {
        const n = j * (NA + ROZ) + i, los = ((i * 7919 + j * 3571) % 997) / 997; let s = 0;
        if (i < NA) { const f = (this.t * 2.6 + i / NA) % 1; P.copy(A).addScaledVector(k, L * f); s = f < this.moc * 1.4 ? 1 : 0; this.krople.setMatrixAt(n, m4.compose(P, qs, S.set(0.98 * s, (2.2 + 2.6 * los) * s, 0.98 * s))); continue; } // wydłużone zgrubienia płynące w strudze
        else { const f = (this.t * 2.1 + los) % 1, b = los * 40; P.copy(cel); P.x += Math.cos(b) * f * (7 + 8 * los); P.z += Math.sin(b) * f * (7 + 8 * los); P.y += f * 16 * (0.6 + los) - 30 * f * f; s = (1 - f) * 0.95 * this.moc; } // rozprysk
        this.krople.setMatrixAt(n, m4.compose(P, q0, S.setScalar(s)));
      }
    });
    this.krople.instanceMatrix.needsUpdate = true;
    return true;
  }
  zwolnij() { const g = new Set<THREE.BufferGeometry>(); this.grupa.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry) g.add(m.geometry); }); for (const x of g) x.dispose(); this.mS.dispose(); this.mK.dispose(); this.mD.dispose(); this.krople.dispose(); }
}
