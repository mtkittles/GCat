/*
  Scena three.js modelu freza trzpieniowego w artykule (S2). Bryła wspólna z symulatorem: geometria-frez.ts.
  Ładowana dynamicznie w widoku; render na żądanie; obrysy krawędzi przez krawedzie() (obrysy.ts), jak w symulatorze.
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { krawedzie } from "@/components/simulator/obrysy";
import { frezGeometria, type FrezParam } from "./geometria-frez";

export type WidokFrez = "izo" | "bok" | "czolo";
export interface KotwicaF { nr: number; x: number; y: number; widoczna: boolean }
export interface ScenaFrez { ustaw(p: FrezParam): void; widok(w: WidokFrez): void; kotwice(): KotwicaF[]; motyw(): void; zwolnij(): void }

const isLight = () => document.documentElement.dataset.theme === "light";
const tloStrony = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : isLight() ? 0xF4EFE4 : 0x111113;
};
/** numer części (lista oznaczeń artykułu) → klucz punktu bryły */
const NUMERY: [number, keyof ReturnType<typeof frezGeometria>["punkty"]][] = [
  [1, "chwyt"], [2, "szyjka"], [3, "robocza"], [4, "obwodowe"], [5, "czolowe"], [6, "rowek"], [7, "linia"],
];

export function utworzFrez(el: HTMLElement, start: FrezParam, onRender: () => void): ScenaFrez | null {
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
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose();
  scene.environment = env; scene.environmentIntensity = 0.9;
  const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(-60, 120, -80); scene.add(dl);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444a55, 0.35));
  const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 1, 3000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 15; controls.maxDistance = 600;

  const mat = new THREE.MeshStandardMaterial({ color: 0xc6cbd2, metalness: 0.9, roughness: 0.24, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const lin = new THREE.LineBasicMaterial({ color: 0x2a2e34, transparent: true, opacity: 0.6 });
  let p = start;
  let mesh: THREE.Mesh | null = null;
  let punkty = frezGeometria(start).punkty;
  let wys = 0;

  function buduj() {
    if (mesh) { scene.remove(mesh); mesh.geometry.dispose(); (mesh.children[0] as THREE.LineSegments | undefined)?.geometry.dispose(); }
    const f = frezGeometria(p);
    punkty = f.punkty; wys = f.wysokosc;
    mesh = new THREE.Mesh(f.geometria, mat);
    const e = new THREE.LineSegments(krawedzie(f.geometria, 45), lin);
    e.raycast = () => {};
    mesh.add(e);
    // frez leży poziomo (oś wzdłuż x) — czytelniej w ramce artykułu
    mesh.rotation.z = Math.PI / 2;
    mesh.position.x = wys / 2;
    scene.add(mesh);
  }
  const srodek = () => new THREE.Vector3(0, 0, 0);
  let biezacyWidok: WidokFrez = "izo";
  function widok(w: WidokFrez) {
    biezacyWidok = w;
    const d = Math.max(wys, p.d * 4) * 1.6;
    const c = srodek();
    camera.up.set(0, 1, 0);
    if (w === "izo") camera.position.set(-d * 0.25, d * 0.45, -d * 0.85);
    if (w === "bok") camera.position.set(0, 0, -d);
    if (w === "czolo") { c.set(wys / 2, 0, 0); camera.position.set(wys / 2 + p.d * 3.4, p.d * 0.5, -p.d * 0.5); }
    controls.target.copy(c); camera.lookAt(c); controls.update(); render();
  }
  let raf = 0;
  function render() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; renderer.render(scene, camera); onRender(); }); }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);
  const ray = new THREE.Raycaster();

  function motyw() { renderer.setClearColor(tloStrony()); lin.color.setHex(isLight() ? 0x2a2e34 : 0x000000); render(); }
  motyw(); buduj(); widok("izo");

  return {
    ustaw(np) { const zmianaD = np.d !== p.d; p = np; buduj(); if (zmianaD) widok("izo"); else render(); },
    widok, motyw,
    kotwice() {
      if (!mesh) return [];
      mesh.updateMatrixWorld();
      const w = el.clientWidth, h = el.clientHeight;
      // od czoła widać tylko ostrza i rowki — numery chwytu i szyjki nakładałyby się na czoło
      return NUMERY.filter(([nr]) => biezacyWidok !== "czolo" || nr === 4 || nr === 5 || nr === 6).map(([nr, k]) => {
        // z kandydatów (po jednym na ostrze) wybierz widoczny i najbliższy kamery
        let best: { v: THREE.Vector3; d: number } | null = null;
        for (const lp of punkty[k]) {
          const wp = lp.clone().applyMatrix4(mesh!.matrixWorld);
          const dir = wp.clone().sub(camera.position), dist = dir.length();
          ray.set(camera.position, dir.normalize());
          const hit = ray.intersectObject(mesh!, false)[0];
          if (hit && hit.distance < dist - 0.4) continue;
          if (!best || dist < best.d) best = { v: wp, d: dist };
        }
        if (!best) return { nr, x: 0, y: 0, widoczna: false };
        const v = best.v.clone().project(camera);
        return { nr, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, widoczna: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 };
      });
    },
    zwolnij() { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); mesh?.geometry.dispose(); mat.dispose(); lin.dispose(); env.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
