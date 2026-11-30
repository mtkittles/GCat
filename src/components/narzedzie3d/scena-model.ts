/*
  Scena three.js modelu narzędzia frezarki w artykule (S2, S3a). Bryła z bryly.ts — ta sama co w symulatorze.
  Ładowana dynamicznie w widoku; render na żądanie; obrysy krawędzi przez krawedzie() (obrysy.ts).
  Narzędzie leży poziomo (oś wzdłuż x), wierzchołek po lewej; numery części wybierają punkt widoczny z kamery.
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { krawedzie } from "@/components/simulator/obrysy";
import type { Bryla, Mat } from "./bryly";

export type WidokModelu = "izo" | "bok" | "czolo";
export interface KotwicaM { nr: number; x: number; y: number; widoczna: boolean }
export interface ScenaModelu { ustaw(b: Bryla): void; widok(w: WidokModelu): void; kotwice(): KotwicaM[]; motyw(): void; zwolnij(): void }

const isLight = () => document.documentElement.dataset.theme === "light";
const tloStrony = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : isLight() ? 0xF4EFE4 : 0x111113;
};
/** wygląd jak w symulatorze (wyglad3d.ts): ostrze węglik/HSS, korpus stal, płytka ciemny węglik */
const MAT: Record<Mat, THREE.MeshStandardMaterialParameters> = {
  ostrze: { color: 0xc6cbd2, metalness: 0.9, roughness: 0.24 },
  korpus: { color: 0x8a9099, metalness: 0.8, roughness: 0.35 },
  plytka: { color: 0x33373d, metalness: 0.6, roughness: 0.4 },
};

export function utworzModel(el: HTMLElement, start: Bryla, onRender: () => void): ScenaModelu | null {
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
  const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 1, 5000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 10; controls.maxDistance = 1500;

  const mats = Object.fromEntries((Object.keys(MAT) as Mat[]).map((k) => [k, new THREE.MeshStandardMaterial({ ...MAT[k], polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })])) as Record<Mat, THREE.MeshStandardMaterial>;
  const lin = new THREE.LineBasicMaterial({ color: 0x2a2e34, transparent: true, opacity: 0.6 });
  const grupa = new THREE.Group();
  grupa.rotation.z = Math.PI / 2; // oś narzędzia poziomo
  scene.add(grupa);
  let b = start;
  let siatki: THREE.Mesh[] = [];
  let rozmiar = 50, promien = 5;

  function buduj() {
    for (const m of siatki) { grupa.remove(m); m.geometry.dispose(); (m.children[0] as THREE.LineSegments | undefined)?.geometry.dispose(); }
    siatki = b.czesci.map(([g, k]) => {
      const m = new THREE.Mesh(g, mats[k]);
      const e = new THREE.LineSegments(krawedzie(g, 40), lin); e.raycast = () => {}; m.add(e);
      grupa.add(m); return m;
    });
  }
  /** kadr do bieżącej bryły — tylko przy starcie i po wyborze widoku; zmiana parametru nie rusza kamery ani położenia wierzchołka */
  function dopasuj() {
    const box = new THREE.Box3();
    for (const m of siatki) { m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox!); }
    grupa.position.set((box.min.y + box.max.y) / 2, 0, 0); // po obrocie oś y bryły leży wzdłuż −x
    rozmiar = Math.max(box.getSize(new THREE.Vector3()).length(), 20);
    promien = Math.max(box.max.x, -box.min.x, box.max.z, -box.min.z); // przekątna: mieszczą się też narzędzia szerokie (tarcza, głowica)
  }
  let biezacy: WidokModelu = "izo";
  function widok(w: WidokModelu) {
    biezacy = w;
    dopasuj();
    const d = rozmiar * 1.7;
    const c = new THREE.Vector3(0, 0, 0);
    camera.up.set(0, 1, 0);
    if (w === "izo") camera.position.set(-d * 0.25, d * 0.45, -d * 0.85);
    if (w === "bok") camera.position.set(0, 0, -d);
    if (w === "czolo") {
      // wierzchołek narzędzia leży w +x świata (w kadrze izometrii po lewej): kamera przed czołem, lekko z ukosa
      grupa.updateMatrixWorld();
      const tip = new THREE.Vector3(0, 0, 0).applyMatrix4(grupa.matrixWorld);
      const r = Math.max(4, promien);
      c.copy(tip).add(new THREE.Vector3(-r * 0.4, 0, 0));
      camera.position.set(tip.x + r * 4.6, r * 1.6, -r * 2.2);
    }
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
    ustaw(nb) { b = nb; buduj(); render(); },
    widok, motyw,
    kotwice() {
      grupa.updateMatrixWorld();
      const w = el.clientWidth, h = el.clientHeight;
      return Object.entries(b.punkty)
        // od czoła: tylko numery części przy wierzchołku (bez chwytu i szyjki)
        .filter(([, pts]) => biezacy !== "czolo" || pts.some((p) => p.y < rozmiar * 0.25))
        .map(([nrS, pts]) => {
          const nr = Number(nrS);
          let best: { v: THREE.Vector3; d: number } | null = null;
          for (const lp of pts) {
            const wp = lp.clone().applyMatrix4(grupa.matrixWorld);
            const dir = wp.clone().sub(camera.position), dist = dir.length();
            ray.set(camera.position, dir.normalize());
            const hit = ray.intersectObjects(siatki, false)[0];
            if (hit && hit.distance < dist - 0.4) continue;
            if (!best || dist < best.d) best = { v: wp, d: dist };
          }
          if (!best) return { nr, x: 0, y: 0, widoczna: false };
          const v = best.v.clone().project(camera);
          return { nr, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, widoczna: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 };
        });
    },
    zwolnij() { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); for (const m of siatki) m.geometry.dispose(); Object.values(mats).forEach((m) => m.dispose()); lin.dispose(); env.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
