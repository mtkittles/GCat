/*
  Oprawki narzędzi w scenie 3D (paczka 2 symulatora, decyzja Łukasza z 2026-12-29: oprawka dobrana do narzędzia, gasnąca ku górze).
  Oś wzdłuż +y, czoło oprawki w y = 0. Dobór jak w lekcji 08.06: ER do wiercenia i lekkiego frezowania, Weldon do frezowania zgrubnego
  i frezów z dużą tarczą, trzpień frezarski do głowicy, oprawka z kompensacją długości do gwintownika.
  Wymiary i ich źródła: wysieg.ts (wspólne z kontrolą kolizji). Szczegóły kształtu (rowki pod klucz, śruby, fazy) poglądowe.
*/
import * as THREE from "three";
import { trzpienGlowicy, type WymiaryGlowicy } from "@/lib/glowice";
import { dlugoscWeldon, ER, KOLNIERZ, srednicaWeldon, wielkoscER, ZA_NAKRETKA } from "./wysieg";

/** Materiały siatki narzędzia: 0 — ostrze, 1 — oprawka, 2 — płytka, 3 — zagłębienia (rowki, gniazda śrub), 4 — korpus głowicy frezowej. */
export type Czesc = [THREE.BufferGeometry, number];
/** Gaśnięcie wzdłuż osi [mm od czoła oprawki]: `od` pełna, `do` niewidoczna, `glebia` — koniec zapisu głębi. */
export interface Oprawka { typ: "er" | "weldon" | "trzpien" | "gwint"; czesci: Czesc[]; znika: { od: number; do: number; glebia: number } }

/** Bryła obrotowa z łamanej [y, r]; każdy odcinek osobno, więc krawędzie zostają ostre. */
export function toczona(p: [number, number][], n = 64): THREE.BufferGeometry[] {
  return p.slice(1).map((b, i) => {
    const g = new THREE.LatheGeometry([new THREE.Vector2(p[i][1], p[i][0]), new THREE.Vector2(b[1], b[0])], n), q = g.getAttribute("position"), x = g.index!, N = g.getAttribute("normal");
    // ściany mają patrzeć na zewnątrz (łamana idzie od osi w górę): przez gasnącą oprawkę nie widać wtedy jej wnętrza
    const v = (k: number) => new THREE.Vector3().fromBufferAttribute(q, x.getX(k)), t = [0, 3].find((k) => v(k + 1).sub(v(k)).cross(v(k + 2).sub(v(k))).length() > 1e-9) ?? 0;
    if (v(t + 1).sub(v(t)).cross(v(t + 2).sub(v(t))).dot(new THREE.Vector3().fromBufferAttribute(N, x.getX(t))) < 0) for (let k = 0; k < x.count; k += 3) { const m = x.getX(k + 1); x.setX(k + 1, x.getX(k + 2)); x.setX(k + 2, m); }
    return g;
  });
}
const mat = (g: THREE.BufferGeometry[], m: number): Czesc[] => g.map((x) => [x, m]);

/** Nakrętka z sześcioma rowkami pod klucz: przekrój z wcięciami na środkowej części wysokości, fazy u dołu i u góry. */
function nakretka(D: number, h: number, dCh: number): Czesc[] {
  const R = D / 2, gl = Math.max(1.8, R * 0.11), pol = Math.asin(Math.min(0.9, (R * 0.14) / R)), y0 = h * 0.2, y1 = h * 0.78, ks = new THREE.Shape();
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3, b = a + Math.PI / 3, p = (kat: number, r: number): [number, number] => [Math.cos(kat) * r, Math.sin(kat) * r];
    if (!k) ks.moveTo(...p(a + pol, R)); else ks.lineTo(...p(a + pol, R));
    ks.absarc(0, 0, R, a + pol, b - pol, false);
    ks.lineTo(...p(b - pol, R - gl)); ks.lineTo(...p(b + pol, R - gl));
  }
  const g = new THREE.ExtrudeGeometry(ks, { depth: y1 - y0, bevelEnabled: false, curveSegments: 14 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
  const czolo = Math.max(dCh / 2 + 1.2, R * 0.66);
  const dno = new THREE.CylinderGeometry(R - gl + 0.03, R - gl + 0.03, y1 - y0, 48, 1, true); dno.translate(0, (y0 + y1) / 2, 0); // ciemne dno rowków: po nim widać obrót
  return [[g, 1], [dno, 3], ...mat(toczona([[0, dCh / 2 - 0.05], [0, dCh / 2 + 1], [0.6, dCh / 2 + 1.2], [0.6, czolo]]), 0), ...mat(toczona([[0.6, czolo], [y0 * 0.95, R], [y0, R]]), 1), ...mat(toczona([[y0, R], [y0, R - gl - 0.4]]), 3), ...mat(toczona([[y1, R - gl - 0.4], [y1, R]]), 3), ...mat(toczona([[y1, R], [h - 1, R], [h, R - 1], [h, R * 0.7]]), 1)];
}

export function oprawkaER(dCh: number): Oprawka {
  const n = ER[wielkoscER(dCh)], r = n.D * 0.44;
  return { typ: "er", czesci: [...nakretka(n.D, n.h, dCh), ...mat(toczona([[n.h, r], [n.h + ZA_NAKRETKA, r], [n.h + ZA_NAKRETKA, KOLNIERZ]]), 1)], znika: { od: n.h + 1, do: n.h + 25, glebia: n.h + 26 } };
}
/** Krążek (albo sześciokąt, n = 6) ułożony na walcu o promieniu R, po stronie +x: gniazdo śruby bez wycinania korpusu. */
function naWalcu(r: number, n: number, R: number, y: number): THREE.BufferGeometry {
  const g = new THREE.RingGeometry(0.001, r, n, 5), p = g.getAttribute("position") as THREE.BufferAttribute, N = g.getAttribute("normal") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const z = -p.getX(i), x = Math.sqrt(R * R - z * z); p.setXYZ(i, x, y + p.getY(i), z); N.setXYZ(i, x / R, 0, z / R); }
  return g;
}
/** Weldon: korpus walcowy z fazą i śrubą dociskającą spłaszczenie chwytu (od ⌀25 dwie śruby). */
export function oprawkaWeldon(dCh: number): Oprawka {
  const R = srednicaWeldon(dCh) / 2, rs = Math.min(8, Math.max(3, dCh * 0.36)), h = dlugoscWeldon(dCh), cz: Czesc[] = mat(toczona([[0, dCh / 2 - 0.05], [0, R - 2], [2, R], [h, R], [h, KOLNIERZ]]), 1);
  for (const y of dCh >= 25 ? [h * 0.36, h * 0.36 + rs * 3] : [h * 0.42]) {
    cz.push([naWalcu(rs, 32, R + 0.04, y), 3], [naWalcu(rs * 0.82, 32, R + 0.08, y), 1], [naWalcu(rs * 0.46, 6, R + 0.12, y), 3]);
  }
  return { typ: "weldon", czesci: cz, znika: { od: h * 0.62, do: h * 0.98, glebia: h } };
}
/** Oprawka do gwintownika z kompensacją długości (poglądowo): nakrętka ER, szczelina, tuleja przesuwna. */
export function oprawkaGwintownika(dCh: number): Oprawka {
  const n = ER[wielkoscER(dCh)], R = n.D / 2, h = n.h;
  return { typ: "gwint", czesci: [...nakretka(n.D, h, dCh), ...mat(toczona([[h, R * 0.72], [h + 5, R * 0.72]]), 3), ...mat(toczona([[h + 5, R * 0.72], [h + 5, R * 1.08 - 1], [h + 6, R * 1.08], [h + 34, R * 1.08]]), 1)], znika: { od: h + 10, do: h + 32, glebia: h + 34 } };
}
/**
  Trzpień frezarski SK40 do głowicy (wymiary `trzpienGlowicy`): kołnierz oporowy na czole piasty, czop w otworze, dwa zabieraki
  w rowku piasty (wzdłuż x) i śruba w wybraniu od spodu głowicy. Czoło kołnierza w y = 0, głowica sięga do −LF.
*/
export function trzpienFrezarski(w: WymiaryGlowicy): Oprawka {
  const t = trzpienGlowicy(w.dcon), R = t.d2 / 2, rc = w.dcon / 2, f = Math.min(1, R * 0.05), cz: Czesc[] = mat(toczona([[0, rc], [0, R - f], [f, R], [t.a, R], [t.a, KOLNIERZ]]), 1);
  cz.push(...mat(toczona([[0.9 - w.cbdp, 0.01], [0.9 - w.cbdp, rc * 0.995], [0, rc * 0.995]]), 1));
  const x0 = rc + 0.2, x1 = Math.sqrt(Math.max(0, Math.min(R, w.dcsfms / 2) ** 2 - (w.kww / 2) ** 2)) - 0.4;
  if (x1 > x0) for (const s of [-1, 1]) { const z = new THREE.BoxGeometry(x1 - x0, w.l8 * 0.9, w.kww * 0.96); z.translate((s * (x0 + x1)) / 2, -w.l8 * 0.45, 0); cz.push([z, 1]); }
  const { leb, k, klucz } = t.sruba, r = Math.min(leb, w.dccb * 0.96) / 2, yg = w.lccb - w.lf, y = yg - Math.min(k, w.lccb * 0.86), szesc = new THREE.CircleGeometry(klucz / Math.sqrt(3), 6);
  szesc.rotateX(Math.PI / 2); szesc.translate(0, y - 0.03, 0);
  cz.push(...mat(toczona([[y, 0.01], [y, r * 0.92], [y + r * 0.08, r], [yg, r]], 40), 1), [szesc, 3]);
  return { typ: "trzpien", czesci: cz, znika: { od: t.a * 0.4, do: t.a - 1, glebia: t.a } };
}
