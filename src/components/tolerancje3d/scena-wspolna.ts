/*
  Wspólna część scen pola tolerancji (scena-tolerancje.ts: kształt, scena-relacje.ts: kierunek i położenie): renderer, światło,
  kamera z obracaniem, materiały, siatki liczone z funkcji, motyw, sprzątanie. Ładowana dynamicznie razem ze sceną.
*/
import { chwytModelu } from "@/lib/ui/chwyt";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { poza } from "./logika";

export const T2 = Math.PI * 2;
/** Jednostek sceny na mikrometr: 1 jednostka = 1 mm, błąd i pole ×200. */
export const SK = 0.2;
export type V = [number, number, number];
const isLight = () => document.documentElement.dataset.theme === "light";
const css = (n: string, f: number) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : f; };

/** Siatka nu × nv punktów z kolorem w wierzchołkach. */
export class Pow {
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

export function podstawa(el: HTMLElement) {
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
  renderer.domElement.style.touchAction = "pan-y"; // pion przewija stronę, bok i ukos obracają model
  const pusc = chwytModelu(el);
  const smieci: { dispose(): void }[] = []; const D = <T extends { dispose(): void }>(x: T) => { smieci.push(x); return x; };

  const K = { czesc: new THREE.Color(), zle: new THREE.Color(), acc: new THREE.Color() };
  const mCz = D(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.45, side: THREE.DoubleSide }));
  const mBok = D(new THREE.MeshStandardMaterial({ color: 0x9aa2ad, metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 1 }));
  /** Materiał przezroczystej bryły (element, w którego wnętrzu widać oś i pole). */
  const mSzk = D(new THREE.MeshStandardMaterial({ color: 0xaab1bb, metalness: 0.2, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.2, depthWrite: false }));
  const mPole = D(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
  const mKr = D(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.95 }));
  /** Zasłonięta część krawędzi pola: ta sama linia, słabiej, żeby było ją widać na całej długości. */
  const mKrU = D(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.38, depthTest: false }));
  const mProf = D(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  const mCien = D(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.35 }));
  const grupa = new THREE.Group(); scene.add(grupa);
  const pow = (nu: number, nv: number, m: THREE.Material, ord = 0) => { const p = new Pow(nu, nv); D(p.g); const o = new THREE.Mesh(p.g, m); o.renderOrder = ord; o.frustumCulled = false; grupa.add(o); return p; };
  const linie = (m: THREE.LineBasicMaterial, ord = 5) => { const g = D(new THREE.BufferGeometry()), o = new THREE.LineSegments(g, m); o.renderOrder = ord; o.frustumCulled = false; grupa.add(o); if (m === mKr) { const u = new THREE.LineSegments(g, mKrU); u.renderOrder = ord - 1; u.frustumCulled = false; grupa.add(u); } return (p: V[]) => { g.setAttribute("position", new THREE.Float32BufferAttribute(p.flat(), 3)); }; };

  const kulka = (x = grupa) => {
    const k = new THREE.Group(); x.add(k);
    const gK = D(new THREE.SphereGeometry(3.2, 24, 16)), mK = D(new THREE.MeshStandardMaterial({ color: 0xc2253a, roughness: 0.2 })); k.add(new THREE.Mesh(gK, mK));
    const gT = D(new THREE.CylinderGeometry(1.1, 1.1, 26, 16)), mT = D(new THREE.MeshStandardMaterial({ color: 0xd5d9de, metalness: 0.7, roughness: 0.3 })), trz = new THREE.Mesh(gT, mT); k.add(trz);
    return { o: k, ustaw(p: V, n: V) { const N = new THREE.Vector3(...n).normalize(); k.position.set(...p).addScaledVector(N, 3.2); trz.position.copy(N).multiplyScalar(13); trz.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), N); } };
  };
  // przejście na czerwień na odcinku 3 µm, żeby granica nie szła po ząbkach siatki
  const mix = new THREE.Color();
  const kol = (d: number, t: number, z = K.czesc) => (poza(d, t) ? mix.copy(z).lerp(K.zle, Math.min(1, (Math.abs(d) - t / 2) / 3)) : z);
  /** Wstęga (cienka rurka) wzdłuż krzywej — linia profilu o stałej grubości. */
  const wstega = (p: Pow, f: (u: number) => { p: V; d: number; n1: V; n2: V }, t: number, gr = 0.75) =>
    p.licz((u, v) => { const o = f(u), c = Math.cos(v * T2) * gr, s = Math.sin(v * T2) * gr; return { p: [0, 1, 2].map((i) => o.p[i] + c * o.n1[i] + s * o.n2[i]) as V, c: kol(o.d, t, K.acc) }; });

  let rysuj: (() => boolean) | null = null, po = () => {}, raf = 0, widok: { poz: V; cel: V; k: number } = { poz: [150, 120, 270], cel: [0, 0, 0], k: 1 };
  const render = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (!rysuj?.()) return; renderer.render(scene, camera); po(); }); };
  function reset() { const k = Math.max(1, 1.36 / camera.aspect) * widok.k; controls.target.set(...widok.cel); camera.position.set(...(widok.poz.map((x) => x * k) as V)); controls.update(); render(); }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);
  function motyw() {
    const l = isLight(); renderer.setClearColor(css("--paper", l ? 0xf4efe4 : 0x0a0a0b));
    K.czesc.setHex(l ? 0xaab1bb : 0xb4bac3); K.zle.setHex(l ? 0xd11f2d : 0xff4b4b); K.acc.setHex(css("--accent", 0xf97316));
    mPole.color.setHex(l ? 0x6d4bc3 : 0xa78bfa); mKr.color.setHex(l ? 0x6d4bc3 : 0xc4b5fd); mKrU.color.copy(mKr.color); mCien.color.setHex(l ? 0x374151 : 0xcbd5e1); render();
  }
  motyw();
  return {
    grupa, D, K, mCz, mBok, mSzk, mPole, mKr, mProf, mCien, pow, linie, kulka, kol, wstega, render, reset, motyw,
    /** Podłącza scenę: funkcja liczenia (false = nic do narysowania), widok początkowy, wywołanie po klatce. */
    start(f: () => boolean, w: { poz: V; cel: V; k: number }, poKlatce: () => void) { rysuj = f; widok = w; po = poKlatce; reset(); },
    naEkran(p: V) { const v = new THREE.Vector3(...p).applyEuler(grupa.rotation).project(camera); return { x: ((v.x + 1) / 2) * el.clientWidth, y: ((1 - v.y) / 2) * el.clientHeight }; },
    zwolnij() { pusc(); cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); smieci.forEach((x) => x.dispose()); env.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
