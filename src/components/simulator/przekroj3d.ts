/*
  Przekrój detalu w scenie 3D (paczka 3 symulatora, decyzje Łukasza z 2026-12-29). Płytka i detal 4/5 osi: płaszczyzna prostopadła
  do X albo Y z suwakiem. Wałek i 4. oś: półprzekrój, czyli pionowa płaszczyzna przez oś, oglądana z boku jak na rysunku
  (po próbie na telefonie zamiast wycinka z suwakiem kąta). Narzędzie i uchwyt zostają całe. Znika zawsze część bliżej patrzącego.
  Materiał ucina karta graficzna (płaszczyzna odcinania), a pole przekroju z kreskowaniem budujemy z tych samych danych co bryłę,
  więc krawędzie kieszeni i otworów trafiają dokładnie w ściany.
*/
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { cylIndex, type CylMeta } from "./cylinder";
import type { MillMeta } from "./heightmap";
import type { VoxMeta } from "./voxel";

export type Przekroj = { rodzaj: "plaszczyzna"; os: "x" | "y"; poz: number } | { rodzaj: "polowa" };

/** Trójkąty pola przekroju w układzie sceny, ich położenie w płaszczyźnie cięcia [mm] (do kreskowania) i odcinki konturu. */
export interface Pole { pos: number[]; uv: number[]; kontur: number[] }
export const pustePole = (): Pole => ({ pos: [], uv: [], kontur: [] });
type Rzut = (u: number, v: number) => [number, number, number];
const linia = (o: Pole, P: Rzut, u1: number, v1: number, u2: number, v2: number) => { o.kontur.push(...P(u1, v1), ...P(u2, v2)); };

/** Czworokąt między dwiema krawędziami pionowymi: u1, od dołu d1 do góry g1, i u2, od d2 do g2. */
function pas(o: Pole, P: Rzut, u1: number, d1: number, g1: number, u2: number, d2: number, g2: number) {
  for (const [u, v] of [[u1, d1], [u2, d2], [u2, g2], [u1, d1], [u2, g2], [u1, g1]]) { o.pos.push(...P(u, v)); o.uv.push(u, v); }
}

/**
 * Płytka: `pos` to wierzchołki siatki z `PlytkaMapy` (węzły dosunięte do krawędzi narzędzia). Trójkąty wierzchu przecięte płaszczyzną
 * dają zarys, a pod każdym jego odcinkiem leży materiał aż do spodu.
 */
export function czoloPlytki(o: Pole, pos: ArrayLike<number>, m: MillMeta, os: "x" | "y", poz: number) {
  const x = os === "x", W = m.nx + 1, c = (x ? poz : -poz) + 1e-5, ku = x ? 0 : 2, ps = x ? 2 : 0; // współrzędna sceny: X = x, Y = −z
  const n = x ? m.nx : m.ny, mm = x ? m.minX : m.minY, oczko = x ? m.cx : m.cy, s = Math.floor((poz - mm) / oczko), dl = x ? m.ny : m.nx;
  if (poz <= mm || poz >= (x ? m.maxX : m.maxY)) return;
  const P: Rzut = (u, v) => (x ? [poz, v, u] : [u, v, -poz]), a: [number, number][] = [], skraj = [Infinity, 0, -Infinity, 0], dno = m.bottom;
  // węzeł przesuwa się najwyżej o jedno oczko, więc wystarczy pas pięciu rzędów
  for (let q = Math.max(0, s - 2); q <= Math.min(n - 1, s + 2); q++) for (let t = 0; t < dl; t++) {
    const i = x ? q : t, j = x ? t : q, k = j * W + i;
    for (const tr of [[k, k + 1, k + W], [k + 1, k + W + 1, k + W]]) {
      a.length = 0;
      for (let e = 0; e < 3; e++) {
        const A = tr[e] * 3, B = tr[(e + 1) % 3] * 3, da = pos[A + ku] - c, db = pos[B + ku] - c; if (da > 0 === db > 0) continue;
        const w = da / (da - db); a.push([pos[A + ps] + (pos[B + ps] - pos[A + ps]) * w, pos[A + 1] + (pos[B + 1] - pos[A + 1]) * w]);
      }
      if (a.length !== 2 || Math.max(a[0][1], a[1][1]) <= dno + 1e-3) continue;
      const [[u1, g1], [u2, g2]] = a; if (Math.hypot(u1 - u2, g1 - g2) > 1e-6) linia(o, P, u1, g1, u2, g2);
      for (const [u, g] of a) { if (u < skraj[0]) { skraj[0] = u; skraj[1] = g; } if (u > skraj[2]) { skraj[2] = u; skraj[3] = g; } }
      if (Math.abs(u1 - u2) > 1e-6) { pas(o, P, u1, dno, g1, u2, dno, g2); linia(o, P, u1, dno, u2, dno); }
    }
  }
  if (skraj[0] < Infinity) { linia(o, P, skraj[0], dno, skraj[0], skraj[1]); linia(o, P, skraj[2], dno, skraj[2], skraj[3]); }
}

/** Detal 4/5 osi: pole odległości przecięte płaszczyzną, obszar dodatni z krawędzią interpolowaną między węzłami. */
export function czoloPola(o: Pole, f: Float32Array, m: VoxMeta, os: "x" | "y", poz: number) {
  const x = os === "x", g = (poz - (x ? m.x0 : m.y0)) / m.h, q = Math.floor(g), t = g - q; if (q < 0 || q >= (x ? m.nx : m.ny) - 1) return;
  const nu = x ? m.ny : m.nx, F = (u: number, k: number) => { const a = x ? q + m.nx * (u + m.ny * k) : u + m.nx * (q + m.ny * k), b = a + (x ? 1 : m.nx); return f[a] * (1 - t) + f[b] * t; };
  const P: Rzut = (u, v) => (x ? [poz, v, -u] : [u, v, -poz]), u0 = x ? m.y0 : m.x0;
  for (let k = 0; k < m.nz - 1; k++) for (let u = 0; u < nu - 1; u++) {
    const w = [F(u, k), F(u + 1, k), F(u + 1, k + 1), F(u, k + 1)]; if (w.every((v) => v <= 0)) continue;
    const r: [number, number][] = [[u, k], [u + 1, k], [u + 1, k + 1], [u, k + 1]], wiel: [number, number][] = [], brzeg: [number, number][] = [];
    for (let e = 0; e < 4; e++) {
      const n = (e + 1) % 4; if (w[e] > 0) wiel.push(r[e]);
      if (w[e] > 0 !== w[n] > 0) { const s = w[e] / (w[e] - w[n]); const q: [number, number] = [r[e][0] + (r[n][0] - r[e][0]) * s, r[e][1] + (r[n][1] - r[e][1]) * s]; wiel.push(q); brzeg.push(q); }
    }
    if (brzeg.length === 2) linia(o, P, u0 + brzeg[0][0] * m.h, m.z0 + brzeg[0][1] * m.h, u0 + brzeg[1][0] * m.h, m.z0 + brzeg[1][1] * m.h);
    for (let e = 1; e < wiel.length - 1; e++) for (const [a, b] of [wiel[0], wiel[e], wiel[e + 1]]) { const U = u0 + a * m.h, V = m.z0 + b * m.h; o.pos.push(...P(U, V)); o.uv.push(U, V); }
  }
}

/** Połowy pola przekroju wałka: nad osią i pod osią. */
type Strona = 1 | -1;
/** Punkt pola w pionowej płaszczyźnie przez oś (oś wałka wzdłuż X sceny, na wysokości `y0`). */
const promien = (st: Strona, y0: number) => (x: number, r: number): [number, number, number] => [x, y0 + r * st, 0];

/** Połowa pod osią: promień ze znakiem minus, więc kreski przechodzą przez oś bez załamania. */
const lustro = (o: Pole, od: number) => { for (let i = od + 1; i < o.uv.length; i += 2) o.uv[i] = -o.uv[i]; };

/** Wałek: pętle zarysu (z, promień) z `zarysWalka` i pręt w uchwycie od `x0` do początku profilu. */
export function czoloWalka(o: Pole, petle: ArrayLike<number>[][], pret: { x0: number; x1: number; R: number } | null, st: Strona) {
  const P = promien(st, 0), od = o.uv.length;
  for (const p of petle) {
    const k = p.slice(0, -1).map((q) => new THREE.Vector2(q[0], q[1])); if (k.length < 3) continue;
    for (const tr of THREE.ShapeUtils.triangulateShape(k, [])) for (const i of tr) { o.pos.push(...P(k[i].x, k[i].y)); o.uv.push(k[i].x, k[i].y); }
    // bez odcinka na osi i bez granicy z prętem w uchwycie: to ten sam materiał
    for (let i = 0; i < k.length; i++) { const a = k[i], b = k[(i + 1) % k.length]; if (Math.max(a.y, b.y) > 1e-3 && !(pret && Math.max(a.x, b.x) < pret.x1 + 0.02)) linia(o, P, a.x, a.y, b.x, b.y); }
  }
  if (pret && pret.x1 > pret.x0) { pas(o, P, pret.x0, 0, pret.R, pret.x1 + 0.05, 0, pret.R); linia(o, P, pret.x0, pret.R, pret.x1, pret.R); }
  if (st < 0) lustro(o, od);
}

/** Walec na 4. osi obrócony o `A` [rad]: promienie detalu prosto w górę albo prosto w dół w układzie maszyny. */
export function czoloWalca(o: Pole, h: Float32Array, m: CylMeta, A: number, st: Strona) {
  const od = o.uv.length, P = promien(st, m.axisZ), g = ((Math.PI / 2) * st - A) / m.ct, i = Math.floor(g), t = g - i, r = (j: number) => h[cylIndex(m, j, i)] * (1 - t) + h[cylIndex(m, j, i + 1)] * t;
  for (let j = 0; j < m.nx; j++) pas(o, P, m.x0 + j * m.cx, 0, r(j), m.x0 + (j + 1) * m.cx, 0, r(j + 1));
  for (let j = 0; j < m.nx; j++) linia(o, P, m.x0 + j * m.cx, r(j), m.x0 + (j + 1) * m.cx, r(j + 1));
  for (const j of [0, m.nx]) linia(o, P, m.x0 + j * m.cx, 0, m.x0 + j * m.cx, r(j));
  if (st < 0) lustro(o, od);
}

/** Pole przekroju [mm²], do testów. */
export function powierzchnia(o: Pole): number {
  let s = 0; for (let i = 0; i < o.uv.length; i += 6) s += Math.abs((o.uv[i + 2] - o.uv[i]) * (o.uv[i + 5] - o.uv[i + 1]) - (o.uv[i + 4] - o.uv[i]) * (o.uv[i + 3] - o.uv[i + 1])) / 2;
  return s;
}

const KOLORY = { jasny: { tlo: 0xebeff4, kreska: 0x6b7583, kontur: 0x1f2630 }, ciemny: { tlo: 0x6b7480, kreska: 0x14171b, kontur: 0xdde3ea } } as const;
/** Kreskowanie pod kątem 45°: podziałka w milimetrach detalu, grubość linii stała na ekranie. */
function kreskowany(jasny: boolean): THREE.ShaderMaterial {
  const k = KOLORY[jasny ? "jasny" : "ciemny"], kol = (h: number) => new THREE.Color(h);
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { uTlo: { value: kol(k.tlo) }, uKr: { value: kol(k.kreska) }, uCo: { value: 3 } }, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 vU; uniform vec3 uTlo, uKr; uniform float uCo;
      void main() {
        float s = (vU.x - vU.y) * .70710678 / uCo, px = fwidth(s), d = abs(fract(s) - .5);
        float lin = smoothstep(.5 - max(px * 1.25, .05), .5 - max(px * .5, .02), d);
        gl_FragColor = vec4(mix(uTlo, uKr, lin * clamp(.42 / px, 0., 1.)), 1.);
        #include <colorspace_fragment>
      }`,
  });
}

/** Z czego powstaje pole przekroju w tej klatce. */
export type ZrodloPola = (o: Pole, p: Przekroj) => void;

/** Kontur pola: linie o stałej grubości na ekranie, bufor rośnie tylko wtedy, gdy odcinków jest więcej. */
class Kontur {
  readonly obj: LineSegments2; private g = new LineSegmentsGeometry(); private b: THREE.InstancedInterleavedBuffer | null = null; private m: LineMaterial;
  constructor(kolor: number) {
    this.m = new LineMaterial({ color: kolor, linewidth: 1.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    this.obj = new LineSegments2(this.g, this.m); this.obj.frustumCulled = false; this.obj.raycast = () => {}; this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Infinity);
  }
  ustaw(k: number[]) {
    const n = k.length / 6; this.obj.visible = n > 0; if (!n) return;
    if (!this.b || this.b.array.length < k.length) {
      this.g.dispose(); this.b = new THREE.InstancedInterleavedBuffer(new Float32Array(Math.ceil(n * 1.4 + 32) * 6), 6, 1); this.b.setUsage(THREE.DynamicDrawUsage);
      this.g.setAttribute("instanceStart", new THREE.InterleavedBufferAttribute(this.b, 3, 0)); this.g.setAttribute("instanceEnd", new THREE.InterleavedBufferAttribute(this.b, 3, 3));
    }
    (this.b.array as Float32Array).set(k); this.b.clearUpdateRanges(); this.b.addUpdateRange(0, k.length); this.b.needsUpdate = true; this.g.instanceCount = n;
  }
  zwolnij() { this.g.dispose(); this.m.dispose(); }
}

export class Ciecie {
  readonly siatka: THREE.Mesh; readonly mat: THREE.ShaderMaterial; private kontur: Kontur;
  private geo = new THREE.BufferGeometry(); private poj = 0; private strona: Strona = 1;
  private plan = new THREE.Plane(); private p: Przekroj | null = null; private zrodlo: ZrodloPola | null = null;
  /** materiały cięte razem z detalem */
  private ciete = new Set<THREE.Material>();
  constructor(jasny: boolean) { this.mat = kreskowany(jasny); this.siatka = new THREE.Mesh(this.geo, this.mat); this.siatka.frustumCulled = false; this.siatka.visible = false; this.siatka.name = "przekroj"; this.kontur = new Kontur(KOLORY[jasny ? "jasny" : "ciemny"].kontur); this.siatka.add(this.kontur.obj); }
  get aktywne() { return !!this.p; }
  /** `co` — podziałka kreskowania [mm]. */
  ustaw(p: Przekroj | null, co: number) { this.p = p; this.mat.uniforms.uCo.value = co; this.naMaterialy(); this.przebuduj(); }
  /** Materiał detalu, który ma być cięty (wołać po dodaniu nowych brył). */
  dodaj(...m: THREE.Material[]) { let nowy = false; for (const x of m) if (!this.ciete.has(x)) { this.ciete.add(x); nowy = true; } if (nowy) this.naMaterialy(); }
  /** Dane bryły w tej klatce. */
  dane(z: ZrodloPola | null) { this.zrodlo = z; if (this.p) this.przebuduj(); }
  private naMaterialy() { for (const m of this.ciete) { m.clippingPlanes = this.p ? [this.plan] : null; m.clipShadows = true; } }
  /** Buduje pole od nowa z ostatnich danych. */
  przebuduj() {
    this.siatka.visible = !!this.p && !!this.zrodlo; if (!this.p || !this.zrodlo) return;
    const o = pustePole(); this.zrodlo(o, this.p);
    this.kontur.ustaw(o.kontur); const n = o.pos.length / 3;
    if (n > this.poj) {
      this.poj = Math.ceil(n * 1.4) + 64; this.geo.dispose();
      for (const [naz, w] of [["position", 3], ["uv", 2]] as const) { const a = new THREE.BufferAttribute(new Float32Array(this.poj * w), w); a.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute(naz, a); }
    }
    if (this.poj) for (const [naz, t] of [["position", o.pos], ["uv", o.uv]] as const) { const a = this.geo.getAttribute(naz) as THREE.BufferAttribute; (a.array as Float32Array).set(t); a.clearUpdateRanges(); a.addUpdateRange(0, t.length); a.needsUpdate = true; }
    this.geo.setDrawRange(0, n); this.geo.boundingSphere = null; this.geo.boundingBox = null;
  }
  /** Przed rysowaniem: płaszczyzny w układzie świata i strona, z której patrzy kamera. `detal` — grupa, w której leży bryła. */
  przedKlatka(kamera: THREE.Vector3, detal: THREE.Object3D) {
    const p = this.p; if (!p) return;
    detal.updateWorldMatrix(true, false);
    const k = detal.worldToLocal(kamera.clone()), x = p.rodzaj === "plaszczyzna" && p.os === "x", c = p.rodzaj === "polowa" ? 0 : x ? p.poz : -p.poz, d = (x ? k.x : k.z) - c;
    // przejście kamery na drugą stronę odsłania drugą połowę; zapas, żeby nie skakała przy patrzeniu wzdłuż płaszczyzny
    if (Math.abs(d) > 4) this.strona = d > 0 ? 1 : -1;
    // pole wałka o włos przed płaszczyzną: czoło profilu stykające się z prętem nie prześwituje wtedy cienką kreską
    this.siatka.position.z = p.rodzaj === "polowa" ? 0.04 * this.strona : 0;
    this.plan.set(x ? new THREE.Vector3(-this.strona, 0, 0) : new THREE.Vector3(0, 0, -this.strona), c * this.strona).applyMatrix4(detal.matrixWorld);
  }
  /** Czy punkt świata leży w odciętej części. */
  odciety(w: THREE.Vector3) { return !!this.p && this.plan.distanceToPoint(w) < -1e-4; }
  zwolnij() { this.geo.dispose(); this.mat.dispose(); this.kontur.zwolnij(); }
}
