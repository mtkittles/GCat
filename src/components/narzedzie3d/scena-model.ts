/*
  Scena three.js modelu narzędzia frezarki w artykule (S2, S3a). Bryła z bryly.ts — ta sama co w symulatorze.
  Ładowana dynamicznie w widoku; render na żądanie; obrysy krawędzi przez krawedzie() (obrysy.ts).
  Narzędzie leży poziomo (oś wzdłuż x), wierzchołek po lewej; numery części wybierają punkt widoczny z kamery.
  Paczka A: podświetlenie części (strefy bryły → nakładka w kolorze akcentu) i wymiary PMI (linie + etykiety HTML).
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { krawedzie } from "@/components/simulator/obrysy";
import type { Bryla, Mat, Wymiar } from "./bryly";

export type WidokModelu = "izo" | "bok" | "czolo" | "gora";
export interface KotwicaM { nr: number; x: number; y: number; widoczna: boolean }
export interface EtykietaM { tekst: string; x: number; y: number; widoczna: boolean }
export interface ScenaModelu {
  ustaw(b: Bryla): void; widok(w: WidokModelu): void; kotwice(): KotwicaM[]; motyw(): void; zwolnij(): void;
  /** podświetla część o numerze z listy oznaczeń (null — bez podświetlenia) */ podswietl(nr: number | null): void;
  /** pokazuje albo ukrywa wymiary PMI */ wymiary(pokaz: boolean): void;
  /** etykiety wymiarów w pikselach okna (puste, gdy wymiary ukryte) */ etykiety(): EtykietaM[];
}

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
  const akcent = () => { const v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : 0xf97316; };
  const matPodsw = new THREE.MeshStandardMaterial({ color: akcent(), emissive: akcent(), emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const matPmi = new THREE.LineBasicMaterial({ color: 0x3b4048, depthTest: false, transparent: true });
  const grupa = new THREE.Group();
  grupa.rotation.z = Math.PI / 2; // oś narzędzia poziomo
  scene.add(grupa);
  let b = start;
  let siatki: THREE.Mesh[] = [];
  let rozmiar = 50, promien = 5;
  let nakladka: THREE.Group | null = null, aktywny: number | null = null;
  let pmi: THREE.LineSegments | null = null, pokazPmi = false;
  let etyk: { tekst: string; p: THREE.Vector3 }[] = [];

  /** nakładka na trójkąty, których wszystkie wierzchołki leżą w strefie części (kopie atrybutów — bryła bez zmian) */
  function zbudujNakladke() {
    if (nakladka) { grupa.remove(nakladka); nakladka.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); nakladka = null; }
    const f = aktywny ? b.strefy?.[aktywny] : undefined;
    if (!f) return;
    const g = new THREE.Group(), v = new THREE.Vector3();
    siatki.forEach((m, i) => {
      const geo = m.geometry, pos = geo.getAttribute("position") as THREE.BufferAttribute, nor = geo.getAttribute("normal") as THREE.BufferAttribute;
      const ok = new Uint8Array(pos.count);
      for (let k = 0; k < pos.count; k++) ok[k] = f(v.fromBufferAttribute(pos, k), i) ? 1 : 0;
      const idx = geo.index ? geo.index.array : null, n = idx ? idx.length : pos.count, out: number[] = [];
      for (let t = 0; t + 2 < n; t += 3) {
        const a = idx ? idx[t] : t, bb = idx ? idx[t + 1] : t + 1, c = idx ? idx[t + 2] : t + 2;
        if (ok[a] && ok[bb] && ok[c]) out.push(a, bb, c);
      }
      if (!out.length) return;
      const hg = new THREE.BufferGeometry();
      hg.setAttribute("position", pos.clone()); if (nor) hg.setAttribute("normal", nor.clone());
      hg.setIndex(out);
      const hm = new THREE.Mesh(hg, matPodsw); hm.raycast = () => {}; hm.renderOrder = 2; g.add(hm);
    });
    nakladka = g; grupa.add(g);
  }

  /** linie wymiarów PMI: pomocnicze, wymiarowe ze strzałkami, łuki kątów; etykiety jako punkty do rzutowania */
  function zbudujPmi() {
    if (pmi) { grupa.remove(pmi); pmi.geometry.dispose(); pmi = null; }
    etyk = [];
    if (!pokazPmi || !b.wymiary?.length) return;
    const box = new THREE.Box3(); for (const m of siatki) { m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox!); }
    const sk = Math.max(box.getSize(new THREE.Vector3()).length() * 0.016, 0.6);  // wielkość grotu i wydłużenie linii pomocniczych
    const p: number[] = [], seg = (a: THREE.Vector3, c: THREE.Vector3) => p.push(a.x, a.y, a.z, c.x, c.y, c.z);
    const grot = (czubek: THREE.Vector3, kier: THREE.Vector3, bok: THREE.Vector3) => {
      for (const sg of [1, -1]) seg(czubek, czubek.clone().addScaledVector(kier, sk).addScaledVector(bok, sg * sk * 0.35));
    };
    for (const w of b.wymiary as Wymiar[]) {
      if (w.typ === "lin") {
        for (const [a, q] of [[w.p1, w.q1], [w.p2, w.q2]] as const) {
          const d = q.clone().sub(a); const len = d.length();
          if (len > 1e-6) seg(a, q.clone().addScaledVector(d.normalize(), sk * 0.8));
        }
        seg(w.q1, w.q2);
        const k = w.q2.clone().sub(w.q1).normalize(), bok = new THREE.Vector3(-k.y, k.x, 0);
        grot(w.q1, k, bok); grot(w.q2, k.clone().negate(), bok);
        const off = w.q1.clone().sub(w.p1); off.z = 0; if (off.lengthSq() > 1e-9) off.normalize(); else off.set(0, 0, 0);
        etyk.push({ tekst: w.tekst, p: w.q1.clone().add(w.q2).multiplyScalar(0.5).addScaledVector(off, sk * 1.6) });
      } else {
        // ramiona kąta: na zewnątrz — przedłużenia tworzących za wierzchołkiem; wewnątrz — odcinki od wierzchołka do p1, p2
        const zn = w.wewnatrz ? -1 : 1;
        const k1 = w.s.clone().sub(w.p1).normalize().multiplyScalar(zn), k2 = w.s.clone().sub(w.p2).normalize().multiplyScalar(zn);
        if (w.wewnatrz) { seg(w.s, w.p1); seg(w.s, w.p2); }
        else { seg(w.p1, w.s.clone().addScaledVector(k1, w.r + sk)); seg(w.p2, w.s.clone().addScaledVector(k2, w.r + sk)); }
        // łuk w płaszczyźnie ramion: e1 = k1, e2 ⟂ e1 w stronę k2
        const kat = Math.acos(Math.min(1, Math.max(-1, k1.dot(k2))));
        const e2 = k2.clone().addScaledVector(k1, -k1.dot(k2)).normalize();
        let prev: THREE.Vector3 | null = null;
        for (let i = 0; i <= 32; i++) { const a = (kat * i) / 32, q = w.s.clone().addScaledVector(k1, Math.cos(a) * w.r).addScaledVector(e2, Math.sin(a) * w.r); if (prev) seg(prev, q); prev = q; }
        const dw = k1.clone().add(k2).normalize();
        etyk.push({ tekst: w.tekst, p: w.s.clone().addScaledVector(dw, w.r + sk * 2.2) });
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    pmi = new THREE.LineSegments(g, matPmi); pmi.renderOrder = 5; pmi.raycast = () => {};
    grupa.add(pmi);
  }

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
    const bryla = box.clone();
    // kadr obejmuje też wymiary PMI (włączenie wymiarów nie przesuwa kamery, a etykiety mieszczą się w oknie)
    for (const w of b.wymiary ?? []) {
      if (w.typ === "lin") { box.expandByPoint(w.q1); box.expandByPoint(w.q2); continue; }
      const zn = w.wewnatrz ? -1 : 1;
      for (const p of [w.p1, w.p2]) box.expandByPoint(w.s.clone().addScaledVector(w.s.clone().sub(p).normalize(), zn * w.r * 1.3));
    }
    grupa.position.set((box.min.y + box.max.y) / 2, 0, 0); // po obrocie oś y bryły leży wzdłuż −x
    rozmiar = Math.max(box.getSize(new THREE.Vector3()).length(), 20);
    promien = Math.max(bryla.max.x, -bryla.min.x, bryla.max.z, -bryla.min.z); // przekątna: mieszczą się też narzędzia szerokie (tarcza, głowica)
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
    if (w === "gora") { camera.up.set(1, 0, 0); camera.position.set(0, d, 0); }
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

  function motyw() {
    renderer.setClearColor(tloStrony()); lin.color.setHex(isLight() ? 0x2a2e34 : 0x000000);
    matPmi.color.setHex(isLight() ? 0x2f343b : 0xd4d6da); matPodsw.color.setHex(akcent()); matPodsw.emissive.setHex(akcent());
    render();
  }
  motyw(); buduj(); widok("izo");

  return {
    ustaw(nb) { b = nb; buduj(); zbudujNakladke(); zbudujPmi(); render(); },
    widok, motyw,
    podswietl(nr) { if (nr === aktywny) return; aktywny = nr; zbudujNakladke(); render(); },
    wymiary(pokaz) { pokazPmi = pokaz; zbudujPmi(); render(); },
    etykiety() {
      if (!pokazPmi) return [];
      grupa.updateMatrixWorld();
      const w = el.clientWidth, h = el.clientHeight;
      return etyk.map(({ tekst, p }) => {
        const v = p.clone().applyMatrix4(grupa.matrixWorld).project(camera);
        return { tekst, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, widoczna: v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 };
      });
    },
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
    zwolnij() { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); for (const m of siatki) m.geometry.dispose(); Object.values(mats).forEach((m) => m.dispose()); lin.dispose(); matPodsw.dispose(); matPmi.dispose(); nakladka?.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); pmi?.geometry.dispose(); env.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
