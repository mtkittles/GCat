/*
  Scena three.js pola tolerancji (Tolerancja3D.tsx), ładowana dynamicznie. Element z błędem kształtu, przezroczyste pole,
  miejsca poza polem na czerwono, kulka pomiarowa idąca po elemencie. Błąd i pole powiększone tak samo (SK jednostek na µm).
  Osie: wałek wzdłuż X, płyta w XZ, Y do góry. Geometria liczona od nowa przy zmianie stanu (kilka tysięcy punktów).
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { droga, ksztalt, poza, type Element, type Rodzaj } from "./logika";

export interface StanT { ksz: string; e: number; t: number; el: Element; przekroj: number; pochyl: number; s: number | null }
export interface ScenaT { ustaw(s: StanT): void; reset(): void; motyw(): void; etykieta(): { x: number; y: number }; zwolnij(): void }
/** Rozmiar modelu: promień i połowa długości wałka, połowy boków płyty; SK — jednostek sceny na mikrometr (1 jedn. = 1 mm, błąd ×200). */
const R = 30, HL = 62, PX = 62, PZ = 40, SK = 0.2, T2 = Math.PI * 2;
const isLight = () => document.documentElement.dataset.theme === "light";
const css = (n: string, f: number) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : f; };
type V = [number, number, number];

/** Siatka nu × nv punktów z kolorem w wierzchołkach. */
class Pow {
  g = new THREE.BufferGeometry();
  private p: THREE.BufferAttribute; private c: THREE.BufferAttribute;
  constructor(private nu: number, private nv: number) {
    const n = (nu + 1) * (nv + 1), idx: number[] = [];
    this.p = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.c = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    this.g.setAttribute("position", this.p); this.g.setAttribute("color", this.c); this.g.setIndex(idx);
  }
  licz(f: (u: number, v: number) => { p: V; c?: THREE.Color }) {
    for (let i = 0, k = 0; i <= this.nu; i++) for (let j = 0; j <= this.nv; j++, k++) { const o = f(i / this.nu, j / this.nv), c = o.c; this.p.setXYZ(k, ...o.p); this.c.setXYZ(k, c?.r ?? 1, c?.g ?? 1, c?.b ?? 1); }
    this.p.needsUpdate = true; this.c.needsUpdate = true; this.g.computeVertexNormals(); this.g.computeBoundingSphere();
  }
}

export function utworz(el: HTMLElement, r: Rodzaj, po: () => void): ScenaT | null {
  let renderer: THREE.WebGLRenderer;
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return null;
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio)); renderer.setSize(el.clientWidth, el.clientHeight);
  renderer.domElement.setAttribute("aria-hidden", "true"); el.prepend(renderer.domElement);
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  scene.environment = env; scene.environmentIntensity = 0.7;
  const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(90, 220, 140); scene.add(dl);
  const camera = new THREE.PerspectiveCamera(26, el.clientWidth / el.clientHeight, 5, 3000);
  const controls = new OrbitControls(camera, renderer.domElement); controls.enablePan = false; controls.enableZoom = false; controls.minPolarAngle = 0.15; controls.maxPolarAngle = Math.PI * 0.62;
  renderer.domElement.style.touchAction = "pan-y"; // pion przewija stronę, poziom obraca model
  const smieci: { dispose(): void }[] = []; const D = <T extends { dispose(): void }>(x: T) => { smieci.push(x); return x; };

  const K = { czesc: new THREE.Color(), zle: new THREE.Color(), acc: new THREE.Color() };
  const mCz = D(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.45, side: THREE.DoubleSide }));
  const mBok = D(new THREE.MeshStandardMaterial({ color: 0x9aa2ad, metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 1 }));
  const mPole = D(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
  const mKr = D(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.95 }));
  const mProf = D(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  const mCien = D(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.35 }));
  const grupa = new THREE.Group(); scene.add(grupa); // element i pole pochylają się razem
  const siatki: Pow[] = [];
  const pow = (nu: number, nv: number, m: THREE.Material, ord = 0) => { const p = new Pow(nu, nv); siatki.push(p); D(p.g); const o = new THREE.Mesh(p.g, m); o.renderOrder = ord; o.frustumCulled = false; grupa.add(o); return p; };
  const linie = (m: THREE.LineBasicMaterial, ord = 5) => { const g = D(new THREE.BufferGeometry()), o = new THREE.LineSegments(g, m); o.renderOrder = ord; o.frustumCulled = false; grupa.add(o); return (p: V[]) => { g.setAttribute("position", new THREE.Float32BufferAttribute(p.flat(), 3)); }; };
  const okrag = (x: number, q: number, n = 72): V[] => Array.from({ length: n }, (_, i) => [i, i + 1].map((k): V => [x, q * Math.sin((k / n) * T2), q * Math.cos((k / n) * T2)])).flat();

  const kulka = new THREE.Group(); grupa.add(kulka);
  const gK = D(new THREE.SphereGeometry(3.2, 24, 16)), mK = D(new THREE.MeshStandardMaterial({ color: 0xc2253a, roughness: 0.2 })); kulka.add(new THREE.Mesh(gK, mK));
  const gT = D(new THREE.CylinderGeometry(1.1, 1.1, 26, 16)), mT = D(new THREE.MeshStandardMaterial({ color: 0xd5d9de, metalness: 0.7, roughness: 0.3 })), trz = new THREE.Mesh(gT, mT); kulka.add(trz);
  // przejście na czerwień na odcinku 3 µm, żeby granica nie szła po ząbkach siatki
  const mix = new THREE.Color();
  const kol = (d: number, t: number, z = K.czesc) => (poza(d, t) ? mix.copy(z).lerp(K.zle, Math.min(1, (Math.abs(d) - t / 2) / 3)) : z);
  /** Wstęga (cienka rurka) wzdłuż krzywej — linia profilu o stałej grubości. */
  const wstega = (p: Pow, f: (u: number) => { p: V; d: number; n1: V; n2: V }, t: number, gr = 0.75) =>
    p.licz((u, v) => { const o = f(u), c = Math.cos(v * T2) * gr, s = Math.sin(v * T2) * gr; return { p: [0, 1, 2].map((i) => o.p[i] + c * o.n1[i] + s * o.n2[i]) as V, c: kol(o.d, t, K.acc) }; });
  let label = new THREE.Vector3();
  const sonda = (p: V, n: V) => { const N = new THREE.Vector3(...n).normalize(); kulka.position.set(...p).addScaledVector(N, 3.2); trz.position.copy(N).multiplyScalar(13); trz.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), N); };

  let licz: (s: StanT) => void;
  if (r === "plaskosc") {
    const gora = pow(96, 64, mCz), boki = [0, 1, 2, 3].map(() => pow(40, 1, mBok)), pole = [0, 1].map(() => pow(1, 1, mPole, 3)), kr = linie(mKr), zmCien = linie(mCien);
    licz = (s) => {
      const f = ksztalt(r, s.ksz).f, h = (a: number, b: number) => f(a, b) * s.e * SK, q = (s.t * SK) / 2, P = 4;
      gora.licz((u, v) => { const a = 2 * u - 1, b = 2 * v - 1; return { p: [a * PX, h(a, b), -b * PZ], c: kol(f(a, b) * s.e, s.t) }; });
      boki.forEach((b, i) => b.licz((u, v) => { const w = 2 * u - 1, [a, c] = i === 0 ? [w, -1] : i === 1 ? [w, 1] : i === 2 ? [-1, w] : [1, w]; return { p: [a * PX, v ? h(a, c) : -26, -c * PZ] }; }));
      pole.forEach((p, i) => p.licz((u, v) => ({ p: [(2 * u - 1) * (PX + P), i ? q : -q, (1 - 2 * v) * (PZ + P)] })));
      const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): [number, number] => [a * (PX + P), b * (PZ + P)]), L: V[] = [];
      for (let i = 0; i < 4; i++) { const [a, b] = [c[i], c[(i + 1) % 4]]; for (const y of [-q, q]) L.push([a[0], y, a[1]], [b[0], y, b[1]]); L.push([a[0], -q, a[1]], [a[0], q, a[1]]); }
      kr(L); zmCien([]);
      grupa.rotation.z = (s.pochyl * Math.PI) / 180; label.set(PX + P, q, PZ + P);
      const [a, b] = droga(r, s.s ?? 0); sonda([a * PX, h(a, b), -b * PZ], [0, 1, 0]);
    };
  } else {
    const bok = pow(120, 72, mCz), czola = [0, 1].map(() => pow(96, 1, mBok)), prof = pow(192, 8, mProf, 6), pole = [0, 1, 2, 3].map(() => pow(96, 1, mPole, 3)), kr = linie(mKr), cien = linie(mCien, 2);
    const zuz = (p: Pow) => p.licz(() => ({ p: [0, 0, 0] }));
    licz = (s) => {
      const f = ksztalt(r, s.ksz).f, q = (s.t * SK) / 2, os = r === "prostoliniowosc" && s.el === "os", tw = r === "prostoliniowosc" && !os, okr = r === "okraglosc";
      // okrągłość: średnica celowo zmienia się wzdłuż wałka, a pole idzie za nią
      const r0 = (b: number) => (okr ? R + 5 * b : R), d = (a: number, b: number) => f(a, b) * s.e, c0 = (b: number) => (os ? f(0, b) * s.e * SK : 0);
      const pkt = (a: number, b: number, x = b * HL): V => { const ra = r0(b) + (os ? 0 : d(a, b) * SK); return [x, c0(b) + ra * Math.sin(a * T2), ra * Math.cos(a * T2)]; };
      const bk = okr ? s.przekroj : 1;
      bok.licz((u, v) => { const b = -1 + (bk + 1) * v; return { p: pkt(u, b), c: r === "walcowosc" ? kol(d(u, b), s.t) : K.czesc }; });
      czola.forEach((p, i) => { const b = i ? bk : -1; p.licz((u, v) => ({ p: v ? pkt(u, b) : [b * HL, c0(b), 0] })); });
      mBok.opacity = os ? 0.2 : 1; mCz.transparent = os; mCz.opacity = os ? 0.2 : 1; mCz.depthWrite = !os;
      mPole.depthTest = !tw; mKr.depthTest = !tw; mProf.depthTest = !tw;
      pole.forEach(zuz); cien([]);
      if (tw) {
        const y = R, X = HL + 5;
        pole[0].licz((u, v) => ({ p: [(2 * u - 1) * X, y + (v ? q : -q), 0] }));
        kr([[-X, y - q, 0], [X, y - q, 0], [-X, y + q, 0], [X, y + q, 0]]);
        wstega(prof, (u) => { const b = 2 * u - 1; return { p: pkt(0.25, b), d: d(0.25, b), n1: [0, 1, 0], n2: [0, 0, 1] }; }, s.t);
        label.set(X, y + q, 0);
      } else if (os) {
        const X = HL + 5;
        pole[0].licz((u, v) => ({ p: [(2 * v - 1) * X, q * Math.sin(u * T2), q * Math.cos(u * T2)] }));
        kr([...okrag(-X, q), ...okrag(X, q)]);
        wstega(prof, (u) => { const b = 2 * u - 1; return { p: [b * HL, c0(b), 0], d: d(0, b), n1: [0, 1, 0], n2: [0, 0, 1] }; }, s.t, 1);
        label.set(X, q, 0);
      } else if (okr) {
        const x = s.przekroj * HL + 0.4, R0 = r0(s.przekroj);
        pole[0].licz((u, v) => { const w = R0 + (v ? q : -q); return { p: [x, w * Math.sin(u * T2), w * Math.cos(u * T2)] }; });
        kr([...okrag(x, R0 - q), ...okrag(x, R0 + q)]);
        wstega(prof, (u) => { const p = pkt(u, s.przekroj, x + 0.5), A = u * T2; return { p, d: d(u, s.przekroj), n1: [0, Math.sin(A), Math.cos(A)], n2: [1, 0, 0] }; }, s.t);
        cien([...okrag(HL, r0(1)), ...[0.25, 0.5, 0.75, 1].flatMap((a): V[] => [s.przekroj, 1].map((b): V => [b * HL, r0(b) * Math.sin(a * T2), r0(b) * Math.cos(a * T2)]))]);
        label.set(x, (R0 + q) * 0.82, (R0 + q) * 0.57);
      } else {
        // walcowość: pole rozcięte, żeby było widać element (otwarte od strony kamery)
        const X = HL + 5, A0 = 0.36 * T2, A1 = 1.05 * T2, kat = (u: number) => A0 + (A1 - A0) * u;
        [q, -q].forEach((z, i) => pole[i].licz((u, v) => ({ p: [(2 * v - 1) * X, (R + z) * Math.sin(kat(u)), (R + z) * Math.cos(kat(u))] })));
        [-X, X].forEach((x, i) => pole[2 + i].licz((u, v) => { const w = R + (v ? q : -q); return { p: [x, w * Math.sin(u * T2), w * Math.cos(u * T2)] }; }));
        const w = (x: number, z: number, A: number): V => [x, (R + z) * Math.sin(A), (R + z) * Math.cos(A)];
        kr([...[-X, X].flatMap((x) => [...okrag(x, R - q), ...okrag(x, R + q)]), ...[A0, A1].flatMap((A) => [w(-X, q, A), w(X, q, A)])]);
        zuz(prof); label.set(X, (R + q) * 0.82, (R + q) * 0.57);
      }
      const [a, b] = droga(r, s.s ?? 0, s.przekroj), p = pkt(tw || os ? 0.25 : a, b);
      sonda(p, [0, p[1] - c0(b), p[2]]);
    };
  }

  let st: StanT | null = null, raf = 0;
  const render = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (!st) return; kulka.visible = st.s !== null; licz(st); renderer.render(scene, camera); po(); }); };
  function reset() {
    const d = r === "okraglosc" ? [250, 90, 190] : r === "plaskosc" ? [170, 130, 260] : [150, 120, 270];
    const k = Math.max(1, 1.36 / camera.aspect) * (r === "plaskosc" ? 1.02 : 1.06);
    controls.target.set(0, r === "plaskosc" ? -6 : 0, 0); camera.position.set(d[0] * k, d[1] * k, d[2] * k); controls.update(); render();
  }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);
  function motyw() {
    const l = isLight(); renderer.setClearColor(css("--paper", l ? 0xf4efe4 : 0x0a0a0b));
    K.czesc.setHex(l ? 0xaab1bb : 0xb4bac3); K.zle.setHex(l ? 0xd11f2d : 0xff4b4b); K.acc.setHex(css("--accent", 0xf97316));
    mPole.color.setHex(l ? 0x0369a1 : 0x38bdf8); mKr.color.setHex(l ? 0x0369a1 : 0x7dd3fc); mCien.color.setHex(l ? 0x374151 : 0xcbd5e1); render();
  }
  motyw(); reset();
  return {
    ustaw(s) { st = s; render(); }, reset, motyw,
    etykieta() { const v = label.clone().applyEuler(grupa.rotation).project(camera); return { x: ((v.x + 1) / 2) * el.clientWidth, y: ((1 - v.y) / 2) * el.clientHeight }; },
    zwolnij() { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); smieci.forEach((x) => x.dispose()); env.dispose(); renderer.dispose(); renderer.domElement.remove(); label = new THREE.Vector3(); },
  };
}
