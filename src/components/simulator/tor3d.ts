/*
  Tor narzędzia w scenie 3D: linie o stałej grubości na ekranie (2,2 px), lekko przed powierzchnią, żeby ślad na dnie kieszeni
  nie migotał. Zakres (wykonana część, ślad, bieżące narzędzie) zmienia tylko okno w gotowym buforze.
  Program z CAM (ponad 16 tys. odcinków) dostaje zwykłe cienkie linie, bo grube kosztują telefon zbyt wiele.
*/
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

export interface Tor3D { obj: THREE.Object3D; /** rysuj odcinki od `a`, w liczbie `n` */ okno(a: number, n: number): void; zwolnij(): void }
const GRUBYCH = 16_000;

/** `pos` — końce odcinków (6 liczb na odcinek), `kol` — kolory końców w tym samym układzie. */
export function tor3d(pos: Float32Array, kol: Float32Array, krycie: number): Tor3D {
  const n = pos.length / 6;
  if (n > GRUBYCH) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(kol, 3));
    const m = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: krycie }), obj = new THREE.LineSegments(g, m);
    return { obj, okno: (a, ile) => g.setDrawRange(2 * a, 2 * ile), zwolnij: () => { g.dispose(); m.dispose(); } };
  }
  const g = new LineSegmentsGeometry(), bp = new THREE.InstancedInterleavedBuffer(pos, 6, 1), bk = new THREE.InstancedInterleavedBuffer(kol, 6, 1);
  const okno = (a: number, ile: number) => {
    // przesunięcie początku w buforze zamiast kopiowania: odcinek `a` staje się pierwszą instancją
    for (const [naz, b] of [["instance", bp], ["instanceColor", bk]] as const) { g.setAttribute(`${naz}Start`, new THREE.InterleavedBufferAttribute(b, 3, a * 6)); g.setAttribute(`${naz}End`, new THREE.InterleavedBufferAttribute(b, 3, a * 6 + 3)); }
    g.instanceCount = ile; obj.visible = ile > 0;
  };
  const m = new LineMaterial({ linewidth: 2.2, vertexColors: true, transparent: true, opacity: krycie, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
  const obj = new LineSegments2(g, m); obj.frustumCulled = false; obj.raycast = () => {};
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Infinity); // zakres w buforze jest przesuwany, więc liczenie kuli czytałoby poza nim
  const grupa = new THREE.Group(); grupa.add(obj); okno(0, n);
  return { obj: grupa, okno, zwolnij: () => { g.dispose(); m.dispose(); } };
}
