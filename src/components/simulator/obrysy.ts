/*
  Szybkie krawędzie bryły do obrysów w 3D (S1, poprawka płynności na telefonie 2026-11-30).
  THREE.EdgesGeometry tworzy klucz tekstowy dla każdego wierzchołka każdego trójkąta i każdej krawędzi — przy półfabrykacie
  po obróbce (160–200 tys. trójkątów) to 0,3–0,4 s na komputerze i ok. sekundy na telefonie, w jednym kawałku głównego wątku.
  Tu klucz tekstowy powstaje raz na wierzchołek (scalenie wierzchołków o tym samym położeniu), a krawędzie mają klucz liczbowy.
  Wynik ten sam co EdgesGeometry: krawędź, przy której normalne ścian różnią się o ≥ kąt, oraz krawędź z jedną ścianą.
*/
import * as THREE from "three";

export function krawedzie(geo: THREE.BufferGeometry, katDeg: number): THREE.BufferGeometry {
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  const idx = geo.getIndex();
  const n = idx ? idx.count : pos.count;
  const p = pos.array as ArrayLike<number>;
  const st = pos.itemSize;
  const prog = Math.cos((katDeg * Math.PI) / 180);

  // wierzchołki o tym samym położeniu (z dokładnością 1e-4) dostają jeden numer — szwy siatki nie dają krawędzi
  const ids = new Map<string, number>();
  const cid = new Int32Array(pos.count);
  for (let v = 0; v < pos.count; v++) {
    const o = v * st;
    const k = `${Math.round(p[o] * 1e4)},${Math.round(p[o + 1] * 1e4)},${Math.round(p[o + 2] * 1e4)}`;
    let c = ids.get(k);
    if (c === undefined) { c = ids.size; ids.set(k, c); }
    cid[v] = c;
  }
  const NC = ids.size + 1;
  const vi = (i: number) => (idx ? idx.getX(i) : i);

  const faces = Math.floor(n / 3);
  const nor = new Float32Array(faces * 3);
  const krawedz = new Map<number, number>(); // klucz krawędzi → numer ściany * 3 + numer krawędzi w ścianie
  const out: number[] = [];
  const push = (a: number, b: number) => { const oa = a * st, ob = b * st; out.push(p[oa], p[oa + 1], p[oa + 2], p[ob], p[ob + 1], p[ob + 2]); };

  for (let f = 0; f < faces; f++) {
    const a = vi(f * 3), b = vi(f * 3 + 1), c = vi(f * 3 + 2);
    const ca = cid[a], cb = cid[b], cc = cid[c];
    if (ca === cb || cb === cc || cc === ca) { nor[f * 3] = NaN; continue; } // ściana zdegenerowana
    const oa = a * st, ob = b * st, oc = c * st;
    const ux = p[ob] - p[oa], uy = p[ob + 1] - p[oa + 1], uz = p[ob + 2] - p[oa + 2];
    const wx = p[oc] - p[oa], wy = p[oc + 1] - p[oa + 1], wz = p[oc + 2] - p[oa + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    nor[f * 3] = nx; nor[f * 3 + 1] = ny; nor[f * 3 + 2] = nz;
    const vs = [a, b, c], cs = [ca, cb, cc];
    for (let j = 0; j < 3; j++) {
      const c0 = cs[j], c1 = cs[(j + 1) % 3];
      const key = c0 < c1 ? c0 * NC + c1 : c1 * NC + c0;
      const inna = krawedz.get(key);
      if (inna === undefined) { krawedz.set(key, f * 3 + j); continue; }
      if (inna < 0) continue; // krawędź już rozstrzygnięta (trzecia ściana)
      const g = Math.floor(inna / 3);
      if (nx * nor[g * 3] + ny * nor[g * 3 + 1] + nz * nor[g * 3 + 2] <= prog) push(vs[j], vs[(j + 1) % 3]);
      krawedz.set(key, -1);
    }
  }
  // krawędzie z jedną ścianą (brzeg siatki)
  for (const v of krawedz.values()) {
    if (v < 0) continue;
    const f = Math.floor(v / 3), j = v % 3;
    push(vi(f * 3 + j), vi(f * 3 + ((j + 1) % 3)));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return g;
}
