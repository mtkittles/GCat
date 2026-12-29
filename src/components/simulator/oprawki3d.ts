/*
  Oprawki narzędzi w scenie 3D (paczka 2 symulatora, decyzja Łukasza z 2026-12-29: oprawka dobrana do narzędzia, gasnąca ku górze).
  Oś wzdłuż +y, czoło oprawki w y = 0. Dobór jak w lekcji 08.06: ER do wiercenia i lekkiego frezowania, Weldon do frezowania zgrubnego
  i frezów z dużą tarczą, trzpień frezarski do głowicy, oprawka z kompensacją długości do gwintownika.
  Wymiary: nakrętki ER25 ⌀42 × 21, ER32 ⌀50 × 23, ER40 ⌀63 × 26 (karty Hoffmann Group 309580, 309612, DIN 6499 D), ER16 poglądowo;
  korpus Weldon ⌀25, ⌀35 i ⌀48 dla chwytów 6, 10 i 16 (karty HAIMER 40.300 i 40.301), pozostałe średnice poglądowo;
  kołnierz SK40 ⌀63,55 (te same karty). Szczegóły kształtu (rowki pod klucz, śruby, fazy) poglądowe.
*/
import * as THREE from "three";

/** Materiały siatki narzędzia: 0 — ostrze, 1 — oprawka, 2 — płytka, 3 — zagłębienia (rowki, gniazda śrub), 4 — korpus głowicy frezowej. */
export type Czesc = [THREE.BufferGeometry, number];
/** Gaśnięcie wzdłuż osi [mm od czoła oprawki]: `od` pełna, `do` niewidoczna, `glebia` — koniec zapisu głębi. */
export interface Oprawka { typ: "er" | "weldon" | "trzpien" | "gwint"; czesci: Czesc[]; znika: { od: number; do: number; glebia: number } }

const KOLNIERZ = 63.55 / 2;
export const ER = { 16: { D: 32, h: 17.5 }, 25: { D: 42, h: 21 }, 32: { D: 50, h: 23 }, 40: { D: 63, h: 26 } } as const;
/** Wielkość tulejki: górny kraniec zakresu ER16 to 10 mm, ER25 16, ER32 20, dalej ER40 (DIN 6499). */
export const wielkoscER = (dCh: number): keyof typeof ER => (dCh <= 10 ? 16 : dCh <= 16 ? 25 : dCh <= 20 ? 32 : 40);
const WELDON: [number, number][] = [[6, 25], [8, 28], [10, 35], [12, 42], [14, 44], [16, 48], [18, 50], [20, 52], [25, 65], [32, 72], [40, 80]];
export const srednicaWeldon = (dCh: number) => (WELDON.find(([d]) => d >= dCh - 1e-6) ?? WELDON[WELDON.length - 1])[1];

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
  return { typ: "er", czesci: [...nakretka(n.D, n.h, dCh), ...mat(toczona([[n.h, r], [n.h + 27, r], [n.h + 27, KOLNIERZ]]), 1)], znika: { od: n.h + 1, do: n.h + 25, glebia: n.h + 26 } };
}
/** Krążek (albo sześciokąt, n = 6) ułożony na walcu o promieniu R, po stronie +x: gniazdo śruby bez wycinania korpusu. */
function naWalcu(r: number, n: number, R: number, y: number): THREE.BufferGeometry {
  const g = new THREE.RingGeometry(0.001, r, n, 5), p = g.getAttribute("position") as THREE.BufferAttribute, N = g.getAttribute("normal") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const z = -p.getX(i), x = Math.sqrt(R * R - z * z); p.setXYZ(i, x, y + p.getY(i), z); N.setXYZ(i, x / R, 0, z / R); }
  return g;
}
/** Weldon: korpus walcowy z fazą i śrubą dociskającą spłaszczenie chwytu (od ⌀25 dwie śruby). */
export function oprawkaWeldon(dCh: number): Oprawka {
  const R = srednicaWeldon(dCh) / 2, rs = Math.min(8, Math.max(3, dCh * 0.36)), h = Math.max(31, dCh * 2.6), cz: Czesc[] = mat(toczona([[0, dCh / 2 - 0.05], [0, R - 2], [2, R], [h, R], [h, KOLNIERZ]]), 1);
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
/** Trzpień frezarski z zabierakami do głowicy: kołnierz na piaście i dwa zabieraki w rowku (oś rowka wzdłuż x). */
export function trzpienFrezarski(g: { piasta: number; otwor: number; rowek: number; glRowka: number }): Oprawka {
  const R = g.piasta, cz: Czesc[] = mat(toczona([[0, g.otwor], [0, R - 1], [1, R], [13, R], [14.5, R - 1.5], [14.5, R * 0.86], [44, R * 0.86]]), 1);
  cz.push(...mat(toczona([[-g.glRowka - 1, g.otwor * 0.98], [0, g.otwor * 0.98]]), 1));
  for (const s of [-1, 1]) { const dl = (R - g.otwor) * 0.92, z = new THREE.BoxGeometry(dl, g.glRowka * 0.94, g.rowek * 0.94); z.translate(s * (g.otwor + dl / 2 + 0.3), (-g.glRowka * 0.94) / 2, 0); cz.push([z, 1]); }
  return { typ: "trzpien", czesci: cz, znika: { od: 15, do: 40, glebia: 43 } };
}
