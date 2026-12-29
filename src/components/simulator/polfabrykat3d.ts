/*
  Bryły półfabrykatu w 3D (paczka „wygląd symulatora”, 2026-12-29): płytka z mapy wysokości z dokładnymi krawędziami
  (heightmap.ts, `Ostre`) i wałek z profilu (latheStock.ts). Obie odświeżają tylko to, co się zmieniło, więc materiał
  znika płynnie razem z ruchem narzędzia. Obrobiona powierzchnia jest jaśniejsza i gładsza od surowej, jak na stronie głównej.
*/
import * as THREE from "three";
import { wezel, type MillMeta, type Ostre } from "./heightmap";
import type { LatheProfile } from "./latheStock";

/** Ile ciemniejsza i bardziej matowa jest powierzchnia surowa od obrobionej. */
const SUROWA = { kolor: 0.7, matowa: 0.2 };

/** Ile śladów kolizji naraz widać na detalu (ostatnie). */
export const ILE_SLADOW = 6;
/** Uniformy śladów: `uKa` początek i promień, `uKb` koniec i siła (1 błąd), `uKs` kształt. Współrzędne w układzie bryły detalu. */
export const sladyKolizji = () => ({ uKa: { value: Array.from({ length: ILE_SLADOW }, () => new THREE.Vector4()) }, uKb: { value: Array.from({ length: ILE_SLADOW }, () => new THREE.Vector4()) }, uKn: { value: 0 }, uKs: { value: 0 } });
export type SladyKolizji = ReturnType<typeof sladyKolizji>;

/**
  Materiał półfabrykatu: ściany i płaszczyzny z ostrym załamaniem światła bez powielania wierzchołków. Normalna z siatki
  obowiązuje tam, gdzie zgadza się ze ścianą, w innym miejscu liczy się z samej ściany. `aS.x`: 0 surowa, 1 obrobiona,
  2 otwór na wylot (dna nie widać); `aS.y`: węzeł na krawędzi ściany po narzędziu.
*/
export function materialPolfabrykatu(par: THREE.MeshStandardMaterialParameters, kol: SladyKolizji = sladyKolizji()): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ ...par, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, kol);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aS; varying vec2 vS; varying vec3 vPd;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS = aS; vPd = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 vS; varying vec3 vPd; uniform vec4 uKa[${ILE_SLADOW}], uKb[${ILE_SLADOW}]; uniform int uKn, uKs;
      // czerwony ślad kolizji: 0 — walec narzędzia nad torem, 1 — pierścień na wałku, 2 — kula wokół ostrza (5 osi)
      float slad() {
        float w = 0.;
        for (int i = 0; i < ${ILE_SLADOW}; i++) {
          if (i >= uKn) break;
          vec3 a = uKa[i].xyz, b = uKb[i].xyz, k = b - a; float r = uKa[i].w, d;
          if (uKs == 0) { float t = clamp(dot(vPd.xz - a.xz, k.xz) / max(dot(k.xz, k.xz), 1e-6), 0., 1.); d = max(distance(vPd.xz, a.xz + k.xz * t) - r, a.y + k.y * t - vPd.y - .3); }
          else if (uKs == 1) d = max(max(min(a.x, b.x) - r - vPd.x, vPd.x - max(a.x, b.x) - r), min(a.y, b.y) - .3 - length(vPd.yz));
          else { float t = clamp(dot(vPd - a, k) / max(dot(k, k), 1e-6), 0., 1.); d = distance(vPd, a + k * t) - r; }
          w = max(w, (1. - smoothstep(-.1, .35, d)) * uKb[i].w);
        }
        return w;
      }`).replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      {
        vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        vec3 sN = dot(vNormal, vNormal) > .25 ? normalize(vNormal) : fN;
        if (dot(sN, fN) < 0.) sN = -sN;
        float poziom = abs(dot(fN, (viewMatrix * vec4(0., 1., 0., 0.)).xyz));
        // trójkąt dna albo wierzchu dotykający ściany ma w węźle normalną ściany, więc liczy się tylko sama płaszczyzna
        normal = (vS.y > .001 && poziom > .3) || dot(sN, fN) < (vS.y > .001 ? .7 : .9) ? fN : sN;
        nonPerturbedNormal = normal;
        if (vS.x > 1.98 && poziom > .9) discard;
        float obr = max(smoothstep(.0, .6, vS.x), step(.5, vS.y) * step(poziom, .8));
        diffuseColor.rgb *= mix(${SUROWA.kolor.toFixed(2)}, 1., obr);
        roughnessFactor = min(1., roughnessFactor + ${SUROWA.matowa.toFixed(2)} * (1. - obr));
        float kol = uKn > 0 ? slad() : 0.;
        if (kol > 0.) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .05, .04), kol * .85); metalnessFactor *= 1. - .7 * kol; roughnessFactor = mix(roughnessFactor, .55, kol); }
      }`);
  };
  return mat;
}

/** Oprawka gaśnie ku górze, jak trzon freza na stronie głównej: widać, co trzyma narzędzie, a detal nie jest zasłonięty. x, y — początek i koniec gaśnięcia, z — dokąd sięga sama głębia, `os` — oś narzędzia. */
export interface Znika { value: THREE.Vector3; os: { value: THREE.Vector3 } }
export function materialZnikajacy(par: THREE.MeshStandardMaterialParameters, zn: Znika, glebia = false): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ ...par, transparent: true });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uZn = zn; sh.uniforms.uOs = zn.os;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vWys; uniform vec3 uOs;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWys = dot(position, uOs);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vWys; uniform vec3 uZn;").replace("#include <opaque_fragment>", `${glebia ? "if (vWys > uZn.z) discard;" : "diffuseColor.a *= 1. - smoothstep(uZn.x, uZn.y, vWys); if (diffuseColor.a < .01) discard;"}\n#include <opaque_fragment>`);
  };
  return mat;
}

/** Sama głębia oprawki, rysowana przed nią: przez gasnącą i niewidoczną część nie widać jej własnego wnętrza. */
export function glebiaOprawki(zn: Znika): THREE.MeshStandardMaterial { const m = materialZnikajacy({}, zn, true); m.customProgramCacheKey = () => "glebia-oprawki"; m.colorWrite = false; return m; }

/* ───────────── płytka z mapy wysokości ───────────── */

export class PlytkaMapy {
  readonly geo = new THREE.BufferGeometry();
  readonly spod: THREE.BufferGeometry;
  private pos: Float32Array; private nor: Float32Array; private st: Float32Array;
  /** wierzchołki boków: numer węzła mapy; −1 — dolny brzeg */
  private bok: Int32Array; private G: number;
  constructor(readonly h: Float32Array, readonly os: Ostre, readonly m: MillMeta) {
    const { nx, ny } = m, W = nx + 1, G = (this.G = W * (ny + 1)), B = 4 * (W + ny + 1);
    this.pos = new Float32Array((G + B) * 3); this.nor = new Float32Array((G + B) * 3); this.st = new Float32Array((G + B) * 2); this.bok = new Int32Array(B);
    const idx = new Uint32Array((nx * ny + 2 * (nx + ny)) * 6); let q = 0, v = G;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * W + i, c = a + W; idx[q++] = a; idx[q++] = a + 1; idx[q++] = c; idx[q++] = a + 1; idx[q++] = c + 1; idx[q++] = c; }
    const pas = (n: number, k: (t: number) => number, nx3: number, nz3: number) => {
      for (let t = 0; t < n; t++) {
        for (const w of [0, 1]) { this.bok[v + w - G] = w ? -1 - k(t) : k(t); this.nor[(v + w) * 3] = nx3; this.nor[(v + w) * 3 + 2] = nz3; }
        if (t) { idx[q++] = v - 2; idx[q++] = v - 1; idx[q++] = v; idx[q++] = v; idx[q++] = v - 1; idx[q++] = v + 1; }
        v += 2;
      }
    };
    pas(W, (t) => t, 0, 1); pas(W, (t) => ny * W + t, 0, -1); pas(ny + 1, (t) => t * W, -1, 0); pas(ny + 1, (t) => t * W + nx, 1, 0);
    const at = (a: Float32Array, n: number) => { const b = new THREE.BufferAttribute(a, n); b.setUsage(THREE.DynamicDrawUsage); return b; };
    this.geo.setAttribute("position", at(this.pos, 3)); this.geo.setAttribute("normal", at(this.nor, 3)); this.geo.setAttribute("aS", at(this.st, 2)); this.geo.setIndex(new THREE.BufferAttribute(idx, 1));
    // spód widać tylko od dołu, dlatego przez otwór na wylot widać podłogę
    this.spod = new THREE.PlaneGeometry(m.maxX - m.minX, m.maxY - m.minY); this.spod.rotateX(Math.PI / 2); this.spod.translate((m.minX + m.maxX) / 2, m.bottom, -(m.minY + m.maxY) / 2);
    this.geo.boundingBox = new THREE.Box3(new THREE.Vector3(m.minX, m.bottom, -m.maxY), new THREE.Vector3(m.maxX, m.top, -m.minY));
    this.geo.boundingSphere = this.geo.boundingBox.getBoundingSphere(new THREE.Sphere());
    this.przepisz(0, 0, nx, ny); os.brudne = null;
  }
  /** Przepisuje zmienioną część siatki; false — nic się nie zmieniło. */
  aktualizuj(): boolean {
    const b = this.os.brudne; if (!b) return false;
    this.os.brudne = null;
    // normalna węzła zależy od sąsiadów, stąd zapas jednego oczka
    this.przepisz(Math.max(0, b[0] - 1), Math.max(0, b[1] - 1), Math.min(this.m.nx, b[2] + 1), Math.min(this.m.ny, b[3] + 1));
    return true;
  }
  private przepisz(i0: number, j0: number, i1: number, j1: number) {
    const { m, h, os, pos, nor, st, G } = this, W = m.nx + 1, p = [0, 0, 0, 0, 0];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k = j * W + i, sciana = wezel(h, os, m, i, j, p), o = k * 3;
      pos[o] = p[0]; pos[o + 1] = p[2]; pos[o + 2] = -p[1];
      if (sciana && (p[3] || p[4])) { nor[o] = p[3]; nor[o + 1] = 0; nor[o + 2] = -p[4]; }
      else {
        // frez kulisty, faza, stożek wiertła: pochylenie znane z zarysu narzędzia; płaskie dno i zjazd po skosie: z różnic wysokości
        // (przy uskoku różnica w tę stronę się nie liczy)
        const r = (a: number, b: number, c: number, d: number) => { const x = (h[a] - h[b]) / d, y = (h[b] - h[c]) / d; return Math.abs(x) > 0.6 ? (Math.abs(y) > 0.6 ? 0 : y) : Math.abs(y) > 0.6 ? x : (x + y) / 2; };
        const zn = os.gx[k] !== 0 || os.gy[k] !== 0, sx = zn ? os.gx[k] : i && i < m.nx ? r(k + 1, k, k - 1, m.cx) : 0, sy = zn ? os.gy[k] : j && j < m.ny ? r(k + W, k, k - W, m.cy) : 0, l = Math.hypot(sx, sy, 1);
        nor[o] = -sx / l; nor[o + 1] = 1 / l; nor[o + 2] = sy / l;
      }
      st[k * 2] = h[k] <= m.bottom + 1e-3 ? 2 : h[k] < m.top - 1e-3 ? 1 : 0; st[k * 2 + 1] = sciana;
    }
    let bokow = false;
    if (i0 === 0 || j0 === 0 || i1 === m.nx || j1 === m.ny) {
      bokow = true;
      for (let b = 0; b < this.bok.length; b++) {
        const n = this.bok[b], k = n < 0 ? -1 - n : n, o = (G + b) * 3;
        pos[o] = pos[k * 3]; pos[o + 1] = n < 0 ? m.bottom : pos[k * 3 + 1]; pos[o + 2] = pos[k * 3 + 2];
      }
    }
    for (const [naz, n] of [["position", 3], ["normal", 3], ["aS", 2]] as const) {
      const a = this.geo.getAttribute(naz) as THREE.BufferAttribute, od = j0 * W + i0;
      a.addUpdateRange(od * n, (j1 * W + i1 - od + 1) * n); if (bokow) a.addUpdateRange(G * n, this.bok.length * n);
      a.needsUpdate = true;
    }
  }
  zwolnij() { this.geo.dispose(); this.spod.dispose(); }
}

/* ───────────── wałek z profilu ───────────── */

type P2 = [number, number, number]; // z, r, obrobiony 0/1
/** Uproszczenie łamanej (Douglas–Peucker): zostają tylko punkty odchylone od cięciwy o więcej niż `tol`. */
function uprosc(p: P2[], tol: number): P2[] {
  if (p.length < 3) return p;
  const zost = new Uint8Array(p.length); zost[0] = zost[p.length - 1] = 1;
  const stos: [number, number][] = [[0, p.length - 1]];
  while (stos.length) {
    const [a, b] = stos.pop()!, dz = p[b][0] - p[a][0], dr = p[b][1] - p[a][1], l = Math.hypot(dz, dr) || 1; let mx = tol, im = -1;
    for (let i = a + 1; i < b; i++) { const d = p[i][2] !== p[a][2] && p[i][2] !== p[i - 1][2] ? tol * 2 : Math.abs(dz * (p[i][1] - p[a][1]) - dr * (p[i][0] - p[a][0])) / l; if (d > mx) { mx = d; im = i; } }
    if (im > 0) { zost[im] = 1; stos.push([a, im], [im, b]); }
  }
  return p.filter((_, i) => zost[i]);
}

/**
  Zarys wałka jako zamknięte pętle (z, promień): tylko tam, gdzie został materiał. Uskok między sąsiednimi kolumnami staje
  się pionowym czołem, a łuki i stożki odcinkami w granicy 0,003 mm.
*/
export function zarysWalka(pr: LatheProfile): P2[][] {
  const n = pr.rout.length - 1, zk = (k: number) => pr.z0 + k * pr.dz, jest = (k: number) => pr.rout[k] - pr.rin[k] > 0.02, petle: P2[][] = [];
  const linia = (k0: number, k1: number, t: Float32Array, sur: number) => {
    const p: P2[] = [];
    for (let k = k0; k <= k1; k++) {
      const c = Math.abs(t[k] - sur) > 1e-3 ? 1 : 0;
      if (k > k0 && Math.abs(t[k] - t[k - 1]) > 4 * pr.dz) { const z = zk(k) - pr.dz / 2, o = Math.max(c, p[p.length - 1][2]); p.push([z, t[k - 1], o], [z, t[k], o]); }
      p.push([zk(k), t[k], c]);
    }
    return uprosc(p, 0.003);
  };
  for (let k = 0; k <= n; k++) {
    if (!jest(k)) continue;
    let e = k; while (e < n && jest(e + 1)) e++;
    if (e > k) {
      const zew = linia(k, e, pr.rout, pr.R0), wew = linia(k, e, pr.rin, 0).reverse();
      // czoło: obrobione, gdy materiał kończy się przed końcem pręta
      const czP = e < n ? 1 : 0, czL = k > 0 ? 1 : 0;
      petle.push([...zew, [zew[zew.length - 1][0], zew[zew.length - 1][1], czP], [wew[0][0], wew[0][1], czP], ...wew, [wew[wew.length - 1][0], wew[wew.length - 1][1], czL], [zew[0][0], zew[0][1], czL]]);
    }
    k = e;
  }
  return petle;
}

/** Bryła obrotowa z pętli zarysu; oś wałka wzdłuż X sceny. Bufory rosną tylko wtedy, gdy zarys ma więcej punktów. */
export class WalekProfilu {
  readonly geo = new THREE.BufferGeometry();
  private poj = 0;
  constructor(private podzial: number) {}
  /** `wUchwycie` — za początkiem profilu biegnie dalej pręt, więc pełnego czoła w tym miejscu nie ma (przy przekroju prześwitywało cienką kreską). */
  aktualizuj(petle: P2[][], wUchwycie = false) {
    const S = this.podzial, odc: [P2, P2, number, number, number, number, number][] = [];
    for (const cala of petle) {
      const k = cala.length, p = wUchwycie && !cala[k - 1][2] && cala[k - 2][1] < 0.01 ? cala.slice(0, -1) : cala;
      const o = p.slice(1).flatMap((b, i) => { const a = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return l > 1e-6 ? [{ a, b, l, n: [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] as [number, number] }] : []; });
      o.forEach((q, i) => {
        // wspólna normalna w punkcie styku, gdy zarys skręca łagodnie; dłuższy odcinek waży więcej, więc walec zostaje walcem
        const styk = (s: typeof q | undefined): [number, number] => { if (!s || s.n[0] * q.n[0] + s.n[1] * q.n[1] < 0.9) return q.n; const x = s.n[0] * s.l + q.n[0] * q.l, y = s.n[1] * s.l + q.n[1] * q.l, l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
        const A = styk(o[i - 1]), B = styk(o[i + 1]);
        odc.push([q.a, q.b, A[0], A[1], B[0], B[1], q.a[2] && q.b[2] ? 1 : 0]);
      });
    }
    const n = odc.length, V = n * 2 * (S + 1);
    if (n > this.poj) {
      this.poj = Math.ceil(n * 1.4) + 16; const N = this.poj * 2 * (S + 1), idx = new Uint32Array(this.poj * S * 6); let q = 0;
      for (let k = 0; k < this.poj; k++) for (let i = 0; i < S; i++) { const a = (k * 2 * (S + 1)) + i, b = a + S + 1; idx[q++] = a; idx[q++] = a + 1; idx[q++] = b; idx[q++] = b; idx[q++] = a + 1; idx[q++] = b + 1; }
      this.geo.dispose();
      for (const [naz, w] of [["position", 3], ["normal", 3], ["aS", 2]] as const) { const at = new THREE.BufferAttribute(new Float32Array(N * w), w); at.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute(naz, at); }
      this.geo.setIndex(new THREE.BufferAttribute(idx, 1));
    }
    const pos = this.geo.getAttribute("position").array as Float32Array, nor = this.geo.getAttribute("normal").array as Float32Array, st = this.geo.getAttribute("aS").array as Float32Array;
    let v = 0;
    for (const [a, b, az, ar, bz, br, ob] of odc) for (const [p, nz, nr] of [[a, az, ar], [b, bz, br]] as const) for (let i = 0; i <= S; i++) {
      const f = (i / S) * Math.PI * 2, c = Math.cos(f), s = Math.sin(f);
      pos[v * 3] = p[0]; pos[v * 3 + 1] = p[1] * c; pos[v * 3 + 2] = p[1] * s; nor[v * 3] = nz; nor[v * 3 + 1] = nr * c; nor[v * 3 + 2] = nr * s; st[v * 2] = ob; v++;
    }
    for (const naz of ["position", "normal", "aS"]) { const at = this.geo.getAttribute(naz) as THREE.BufferAttribute; at.addUpdateRange(0, V * at.itemSize); at.needsUpdate = true; }
    this.geo.setDrawRange(0, n * S * 6); this.geo.boundingSphere = null; this.geo.boundingBox = null;
    return n > 0;
  }
}
