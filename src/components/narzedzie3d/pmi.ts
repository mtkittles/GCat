/*
  Wymiary PMI (paczka A, uogólnione w C1): linie pomocnicze, linie wymiarowe z grotami i łuki kątów z listy `Wymiar`,
  w dowolnej płaszczyźnie. Wspólne dla sceny modeli (scena-model.ts) i sceny noża zewnętrznego (scena.ts).
  Grot leży w płaszczyźnie wymiaru: prostopadle do linii wymiarowej, w stronę linii pomocniczej.
*/
import * as THREE from "three";
import type { Wymiar } from "./bryly";

export interface EtykietaPmi { tekst: string; p: THREE.Vector3 }

/** wektor prostopadły do k, możliwie w stronę `w` (gdy w ∥ k — dowolny prostopadły) */
function prostopadly(k: THREE.Vector3, w: THREE.Vector3) {
  const b = w.clone().addScaledVector(k, -w.dot(k));
  if (b.lengthSq() > 1e-12) return b.normalize();
  const o = Math.abs(k.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
  return o.cross(k).normalize();
}

/** Odcinki (pary punktów, płaska tablica xyz) i punkty etykiet; `sk` — wielkość grotu i wydłużenie linii pomocniczych. */
export function liniePmi(wymiary: Wymiar[], sk: number): { pozycje: number[]; etykiety: EtykietaPmi[] } {
  const p: number[] = [], etykiety: EtykietaPmi[] = [];
  const seg = (a: THREE.Vector3, c: THREE.Vector3) => p.push(a.x, a.y, a.z, c.x, c.y, c.z);
  const grot = (czubek: THREE.Vector3, kier: THREE.Vector3, bok: THREE.Vector3) => {
    for (const sg of [1, -1]) seg(czubek, czubek.clone().addScaledVector(kier, sk).addScaledVector(bok, sg * sk * 0.35));
  };
  for (const w of wymiary) {
    if (w.typ === "lin") {
      for (const [a, q] of [[w.p1, w.q1], [w.p2, w.q2]] as const) {
        const d = q.clone().sub(a), len = d.length();
        if (len > 1e-6) seg(a, q.clone().addScaledVector(d.normalize(), sk * 0.8));
      }
      seg(w.q1, w.q2);
      const k = w.q2.clone().sub(w.q1).normalize();
      const ext = w.q1.clone().sub(w.p1).lengthSq() > 1e-9 ? w.q1.clone().sub(w.p1) : w.q2.clone().sub(w.p2);
      const bok = prostopadly(k, ext);
      grot(w.q1, k, bok); grot(w.q2, k.clone().negate(), bok);
      const off = ext.lengthSq() > 1e-9 ? ext.clone().normalize() : new THREE.Vector3();
      etykiety.push({ tekst: w.tekst, p: w.q1.clone().add(w.q2).multiplyScalar(0.5).addScaledVector(off, sk * 1.6) });
    } else {
      // ramiona kąta: na zewnątrz — przedłużenia tworzących za wierzchołkiem; wewnątrz — odcinki od wierzchołka do p1, p2
      const zn = w.wewnatrz ? -1 : 1;
      const k1 = w.s.clone().sub(w.p1).normalize().multiplyScalar(zn), k2 = w.s.clone().sub(w.p2).normalize().multiplyScalar(zn);
      if (w.wewnatrz) { seg(w.s, w.p1); seg(w.s, w.p2); }
      else { seg(w.p1, w.s.clone().addScaledVector(k1, w.r + sk)); seg(w.p2, w.s.clone().addScaledVector(k2, w.r + sk)); }
      // łuk w płaszczyźnie ramion: e1 = k1, e2 ⟂ e1 w stronę k2
      const kat = Math.acos(Math.min(1, Math.max(-1, k1.dot(k2))));
      const e2 = prostopadly(k1, k2);
      let prev: THREE.Vector3 | null = null;
      for (let i = 0; i <= 32; i++) { const a = (kat * i) / 32, q = w.s.clone().addScaledVector(k1, Math.cos(a) * w.r).addScaledVector(e2, Math.sin(a) * w.r); if (prev) seg(prev, q); prev = q; }
      const dw = k1.clone().add(k2).normalize();
      etykiety.push({ tekst: w.tekst, p: w.s.clone().addScaledVector(dw, w.r + sk * 2.2) });
    }
  }
  return { pozycje: p, etykiety };
}

/** Punkty, które kadr kamery musi objąć, żeby wymiary i etykiety mieściły się w oknie. */
export function punktyKadru(wymiary: Wymiar[]): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  for (const w of wymiary) {
    if (w.typ === "lin") { out.push(w.q1, w.q2); continue; }
    const zn = w.wewnatrz ? -1 : 1;
    for (const p of [w.p1, w.p2]) out.push(w.s.clone().addScaledVector(w.s.clone().sub(p).normalize(), zn * w.r * 1.3));
  }
  return out;
}
