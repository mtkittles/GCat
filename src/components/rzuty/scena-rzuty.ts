/*
  Scena three.js „miska i kopuła” (Rzuty3D.tsx), ładowana dynamicznie. Klocek leży na biegunie półkuli i ślizga się po niej
  o 90°; kamera patrzy z góry, więc po przesunięciu widać następną ścianę. Miska (trzeci kąt): klocek w środku, kopuła
  (pierwszy kąt): klocek na wierzchu. „Prosto z góry” to rzut równoległy: widać tylko ścianę, na którą się patrzy. Osie klocka: X w prawo, Y od patrzącego, Z do góry (rzut główny patrzy w kamerę).
*/
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { KLOCEK, siatka, widziane, type Kier, type Metoda, type Strona } from "@/lib/rzuty";

export type WidokR = "skos" | "gora";
export interface ScenaR {
  metoda(m: Metoda): void; przesun(k: Kier | null): void; widok(w: WidokR): void; motyw(): void; zwolnij(): void;
}
const RB = 92, MS = 620;
/** Powiększenie klocka; w misce leży narożami na ściance, stąd uniesienie nad dno. */
const KL = 1.3, UNIES = RB - Math.sqrt(RB * RB - (Math.hypot(KLOCEK.w[0], KLOCEK.w[1]) * KL / 2) ** 2);
/** Pół wysokości kadru: sama półkula, klocek z boku miski w widoku skośnym, klocek z boku kopuły. Dalej tangens połowy kąta kamery: skos (28°) i z góry (prawie 0°, czyli rzut równoległy). */
const KADR = { sam: 108, miska: 136, kopula: 140 }, TG = [Math.tan((14 * Math.PI) / 180), 0.004];
const isLight = () => document.documentElement.dataset.theme === "light";
const css = (n: string, f: number) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : f; };
const KIER: Record<Kier, [number, number]> = { lewo: [-1, 0], prawo: [1, 0], gora: [0, 1], dol: [0, -1] };
const SCIANY: Strona[] = ["prawo", "lewo", "gora", "dol", "przod", "tyl"];
const ease = (t: number) => t * t * (3 - 2 * t);

export function utworz(el: HTMLElement, start: { metoda: Metoda; spokoj: boolean }, onStan: (k: Kier | null) => void): ScenaR | null {
  let renderer: THREE.WebGLRenderer;
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return null;
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  renderer.setSize(el.clientWidth, el.clientHeight);
  renderer.domElement.setAttribute("aria-hidden", "true");
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  scene.environment = env; scene.environmentIntensity = 0.75;
  const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(-120, 260, 120); scene.add(dl);
  const camera = new THREE.PerspectiveCamera(28, el.clientWidth / el.clientHeight, 10, 4000);

  // ── półkula: biegun w początku układu, środek kuli w (0, RB, 0); obrót o 180° robi z miski kopułę
  const polkula = new THREE.Group(); scene.add(polkula);
  const gP = new THREE.SphereGeometry(RB, 56, 28, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); gP.translate(0, RB, 0);
  const mP = new THREE.MeshStandardMaterial({ color: 0x8b93a0, metalness: 0.1, roughness: 0.6, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
  const mL = new LineMaterial({ color: 0x9aa2ad, linewidth: 1.5, transparent: true, opacity: 0.8 });
  polkula.add(new THREE.Mesh(gP, mP));
  const linie: THREE.Vector3[] = [];
  for (const f of [30, 60, 90]) for (let i = 0; i < 72; i++) for (const q of [i, i + 1]) {
    const a = (q / 72) * 2 * Math.PI, s = (f * Math.PI) / 180; linie.push(new THREE.Vector3(RB * Math.sin(s) * Math.cos(a), RB - RB * Math.cos(s), RB * Math.sin(s) * Math.sin(a)));
  }
  for (const a of [0, Math.PI / 2]) for (let i = -18; i < 18; i++) for (const q of [i, i + 1]) {
    const s = (q * 5 * Math.PI) / 180; linie.push(new THREE.Vector3(RB * Math.sin(s) * Math.cos(a), RB - RB * Math.cos(s), RB * Math.sin(s) * Math.sin(a)));
  }
  const gL = new LineSegmentsGeometry().setPositions(linie.flatMap((v) => [v.x, v.y, v.z])); polkula.add(new LineSegments2(gL, mL));

  // ── klocek ze ścian siatki; każda strona ma własną grupę materiału, żeby podświetlić tę widzianą z góry
  const S = siatka(KLOCEK), zaj = (i: number, j: number, k: number) => !!S.zajete[i]?.[j]?.[k];
  const pos: number[] = [], nor: number[] = []; const gK = new THREE.BufferGeometry();
  const [cx, cy] = [KLOCEK.w[0] / 2, KLOCEK.w[1] / 2];
  const N: Record<Strona, [number, number, number]> = { prawo: [1, 0, 0], lewo: [-1, 0, 0], gora: [0, 1, 0], dol: [0, -1, 0], przod: [0, 0, 1], tyl: [0, 0, -1] };
  SCIANY.forEach((s, m) => {
    const n = N[s], od = pos.length / 3, os = n.findIndex((v) => v !== 0), a = (os + 1) % 3, b = (os + 2) % 3;
    for (let i = 0; i < S.X.length - 1; i++) for (let j = 0; j < S.Y.length - 1; j++) for (let k = 0; k < S.Z.length - 1; k++) {
      if (!zaj(i, j, k) || zaj(i + n[0], j + n[1], k + n[2])) continue;
      const lo = [S.X[i], S.Y[j], S.Z[k]], hi = [S.X[i + 1], S.Y[j + 1], S.Z[k + 1]];
      const p = (u: number, w: number) => { const q = [0, 0, 0]; q[os] = n[os] > 0 ? hi[os] : lo[os]; q[a] = u ? hi[a] : lo[a]; q[b] = w ? hi[b] : lo[b]; return [q[0] - cx, q[2], -(q[1] - cy)]; };
      const r = [p(0, 0), p(1, 0), p(1, 1), p(0, 1)]; if (n[os] < 0) r.reverse();
      for (const t of [0, 1, 2, 0, 2, 3]) { pos.push(...r[t]); nor.push(n[0], n[2], -n[1]); }
    }
    gK.addGroup(od, pos.length / 3 - od, m);
  });
  gK.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gK.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  const mS = SCIANY.map(() => new THREE.MeshStandardMaterial({ color: 0xb9bfc7, metalness: 0.45, roughness: 0.42, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  const klocek = new THREE.Group(); klocek.scale.setScalar(KL); scene.add(klocek);
  klocek.add(new THREE.Mesh(gK, mS));
  const mE = new LineMaterial({ color: 0x16181c, linewidth: 2.6 }), gE = new THREE.EdgesGeometry(gK, 25), gE2 = new LineSegmentsGeometry().fromEdgesGeometry(gE); klocek.add(new LineSegments2(gE2, mE));

  // ── stan: obrót półkuli 0 (miska) … 1 (kopuła), kierunek i kąt klocka 0 … 1 (= 90°)
  let met = start.metoda, obr = met === "pierwszy" ? 1 : 0, kier: Kier = "prawo", fi = 0, wid: WidokR = "skos", kamera = 0;
  const gora = new THREE.Vector3(0, 1, 0);
  function ustaw() {
    polkula.rotation.x = obr * Math.PI;
    const s = met === "trzeci" ? 1 : -1, a = fi * Math.PI / 2, d = KIER[kier], dir = new THREE.Vector3(d[0], 0, -d[1]);
    // punkt styku i normalna (oś Z klocka): w misce do środka kuli, na kopule od środka
    const ds = Math.sin(a), dc = Math.cos(a), odst = s === 1 ? UNIES : 0.5;
    const n = dir.clone().multiplyScalar(-s * ds).addScaledVector(gora, dc);
    klocek.position.copy(dir).multiplyScalar(RB * ds).addScaledVector(gora, s * RB * (1 - dc)).addScaledVector(n, odst).addScaledVector(gora, 64 * Math.sin(Math.PI * obr));
    klocek.quaternion.setFromUnitVectors(gora, n);
    const st = fi > 0.5 ? widziane(met, kier) : "przod", acc = css("--accent", 0xf97316);
    SCIANY.forEach((x, i) => { const on = x === st; mS[i].color.setHex(on ? acc : isLight() ? 0xb9bfc7 : 0x7b838f); mS[i].metalness = on ? 0 : 0.45; mS[i].envMapIntensity = on ? 0.55 : 1; });
    const c = new THREE.Vector3(0, (1 - 2 * obr) * RB * 0.42, 0), sk = 0.4 * (1 - kamera);
    // kadr rośnie tylko tyle, ile trzeba: ruch w bok mieści się w szerokości, ruch w górę i w dół wymaga wysokości
    const asp = camera.aspect, baza = KADR.sam * Math.max(1, 1.15 / asp), pion = d[1] !== 0, bok = (KADR.miska * (1 - kamera) + KADR.sam * kamera) * (1 - obr) + KADR.kopula * obr;
    const H = baza + (Math.max(baza, pion ? bok : bok / asp) - baza) * fi, tg = TG[0] + (TG[1] - TG[0]) * kamera, D = H / tg;
    camera.fov = (2 * Math.atan(tg) * 180) / Math.PI; camera.near = Math.max(10, D - 500); camera.far = D + 500; camera.updateProjectionMatrix();
    camera.position.copy(c).addScaledVector(new THREE.Vector3(0, 1, sk).normalize(), D);
    camera.up.set(0, 0, -1); camera.lookAt(c);
  }
  let raf = 0;
  const render = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; ustaw(); renderer.render(scene, camera); }); };
  // osobne klatki dla modelu i dla kamery: zmiana widoku nie przerywa ruchu klocka
  let anim = 0, animK = 0;
  function tween(ms: number, f: (u: number) => void, po?: () => void, co: "model" | "kamera" = "model") {
    const stop = () => cancelAnimationFrame(co === "model" ? anim : animK), zapisz = (x: number) => { if (co === "model") anim = x; else animK = x; };
    stop();
    if (start.spokoj) { f(1); render(); po?.(); return; }
    const t0 = performance.now();
    const k = (t: number) => { const u = Math.min(1, (t - t0) / ms); f(ease(u)); render(); if (u < 1) zapisz(requestAnimationFrame(k)); else po?.(); };
    zapisz(requestAnimationFrame(k));
  }
  /** Metoda wybrana przyciskiem; ruch kliknięty w trakcie odwracania czeka na jego koniec, inaczej półkula stanęłaby w połowie. */
  let chce = met;
  const celObr = () => (chce === "pierwszy" ? 1 : 0), stoi = () => met === chce && obr === celObr();
  function odwroc(po?: () => void) {
    const od = fi, o = obr, cel = celObr();
    const obroc = () => { met = chce; onStan(null); tween(900 * Math.max(0.2, Math.abs(cel - o)), (u) => { obr = u < 1 ? o + (cel - o) * u : cel; }, po); };
    if (od > 0) tween(MS * 0.7 * od, (u) => { fi = od * (1 - u); }, obroc); else obroc();
  }
  function przesun(k: Kier | null) {
    if (!stoi()) { odwroc(() => przesun(k)); return; }
    const od = fi;
    if (k === null) { tween(MS * Math.max(0.3, od), (u) => { fi = od * (1 - u); }, () => onStan(null)); return; }
    const jedz = () => { const p = fi; kier = k; tween(MS * Math.max(0.3, 1 - p), (u) => { fi = p + (1 - p) * u; }, () => onStan(k)); };
    if (od > 0 && kier !== k) tween(MS * 0.7 * od, (u) => { fi = od * (1 - u); }, jedz); else jedz();
  }

  // ── przeciąganie klocka: kierunek z większej składowej, puszczony dojeżdża do ściany albo wraca
  let g0: { x: number; y: number } | null = null;
  const cv = renderer.domElement;
  const down = (e: PointerEvent) => { if (!stoi()) return; cancelAnimationFrame(anim); g0 = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!g0) return;
    const dx = e.clientX - g0.x, dy = e.clientY - g0.y, m = Math.max(Math.abs(dx), Math.abs(dy)); if (m < 5) return;
    kier = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "prawo" : "lewo") : dy > 0 ? "dol" : "gora";
    fi = Math.min(1, m / (el.clientHeight * 0.34)); render();
  };
  const up = () => { if (!g0) return; g0 = null; przesun(fi > 0.4 ? kier : null); };
  cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);
  function motyw() { renderer.setClearColor(css("--paper", isLight() ? 0xf4efe4 : 0x0a0a0b)); mP.color.setHex(isLight() ? 0x7c8592 : 0x98a1ae); mL.color.setHex(isLight() ? 0x4b5563 : 0xaab2be); mE.color.setHex(isLight() ? 0x16181c : 0xf4f4f5); render(); }
  motyw();

  return {
    metoda(m) { if (m !== chce) { chce = m; odwroc(); } },
    przesun,
    widok(w) { const o = kamera, cel = w === "gora" ? 1 : 0; if (w === wid) return; wid = w; tween(500, (u) => { kamera = o + (cel - o) * u; }, undefined, "kamera"); },
    motyw,
    zwolnij() {
      cancelAnimationFrame(raf); cancelAnimationFrame(anim); cancelAnimationFrame(animK); ro.disconnect();
      [gP, gL, gK, gE, gE2].forEach((x) => x.dispose()); [mP, mL, mE, ...mS].forEach((x) => x.dispose()); env.dispose(); renderer.dispose(); cv.remove();
    },
  };
}
