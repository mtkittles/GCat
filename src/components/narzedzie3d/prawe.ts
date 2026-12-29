/*
  Narzędzia prawotnące z prawą linią śrubową (poprawka 2026-12-29). Przekroje w bryly.ts i geometria-frez.ts liczą kąt atan2(z, x),
  a przy osi narzędzia +y taki układ jest lewoskrętny: bez odbicia frez, wiertło i gwintownik wychodziły lewe i przy M03 obracały się
  grzbietem do materiału. Odbicie z → −z daje narzędzie prawe razem z punktami numerów i strefami podświetlenia.
  Kierunek M03 (w prawo, patrząc od wrzeciona na przedmiot) to obrót wokół +y o kąt ujemny. Pilnuje tests/narzedzie3d-skret.test.ts.
*/
import * as THREE from "three";
import type { Bryla } from "./bryly";

/** Odbicie siatki względem płaszczyzny z = 0; obieg trójkątów odwrócony, więc ściany dalej patrzą na zewnątrz. */
export function odbij(g: THREE.BufferGeometry): THREE.BufferGeometry {
  for (const k of ["position", "normal"]) { const a = g.getAttribute(k) as THREE.BufferAttribute | undefined; if (a) { for (let i = 0; i < a.count; i++) a.setZ(i, -a.getZ(i)); a.needsUpdate = true; } }
  if (g.index) { const x = g.index; for (let i = 0; i < x.count; i += 3) { const b = x.getX(i + 1); x.setX(i + 1, x.getX(i + 2)); x.setX(i + 2, b); } }
  else for (const a of Object.values(g.attributes) as THREE.BufferAttribute[]) for (let i = 0; i < a.count; i += 3) for (let k = 0; k < a.itemSize; k++) { const b = a.getComponent(i + 1, k); a.setComponent(i + 1, k, a.getComponent(i + 2, k)); a.setComponent(i + 2, k, b); }
  g.boundingBox = null; g.boundingSphere = null;
  return g;
}
export const lustro = (v: THREE.Vector3) => new THREE.Vector3(v.x, v.y, -v.z);

export function prawe(b: Bryla): Bryla {
  for (const g of new Set(b.czesci.map(([g]) => g))) odbij(g);
  return {
    ...b,
    punkty: Object.fromEntries(Object.entries(b.punkty).map(([k, p]) => [k, p.map(lustro)])),
    ...(b.strefy ? { strefy: Object.fromEntries(Object.entries(b.strefy).map(([k, f]) => [k, (q: THREE.Vector3, i: number) => f(lustro(q), i)])) } : {}),
  };
}
