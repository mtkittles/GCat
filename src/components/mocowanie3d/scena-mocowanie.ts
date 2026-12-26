/*
  Scena three.js lekcji 08.07 (raport 01–09, E4b): mocowanie noża zewnętrznego i wytaczaka w głowicy tokarki.
  Bryły narzędzi te same co w modelach kart 04.15 i 04.16 (latheOutline, noze.ts); blok, wycinek głowicy, uchwyt
  i przedmiot są uproszczone. Przedmiot: pręt ⌀40 z tulei E8 (wysięg 60), przy wytaczaku z otworem ⌀26 do Z−30.
  Układ: x = oś Z tokarki (czoło przedmiotu w x = 0, uchwyt w −x), y = oś X (promień, po stronie narzędzia), z = pion.
  Ostrze na wysokości osi (odchyłkę Δh pokazuje rysunek od czoła). Render na żądanie.
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { latheOutline } from "@/components/simulator/latheInsert";
import type { Tool } from "@/components/simulator/setup";
import { wytaczak } from "@/components/narzedzie3d/noze";
import { odsun, otoczka } from "@/lib/narzedzie3d/noz";
import { wariantWyt, ZAD_WYT } from "@/lib/mocowanie";

export type NarzedzieM = "zew" | "wyt";
export type WidokM = "izo" | "czolo" | "gora";
export interface StanM { n: NarzedzieM; p: number }
export interface EtykietaM { tekst: string; x: number; y: number; widoczna: boolean }
export interface ScenaM { ustaw(s: StanM): void; widok(w: WidokM): void; motyw(): void; zwolnij(): void; etykiety(): EtykietaM[] }

const isLight = () => document.documentElement.dataset.theme === "light";
const css = (n: string, f: number) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : f; };
const narz = (t: Partial<Tool> & Pick<Tool, "kind">): Tool => ({ d: 0, flutes: 0, angle: 0, corner: 0, len: 0, tiltA: 0, tiltB: 0, ...t });

/** graniastosłup z wielokąta w (x, y) od z0 do z1 */
function pryzmat(pts: [number, number][], z0: number, z1: number) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0); return g;
}
/** bryła obrotowa wokół osi x z profilu (x, r) */
function obrotowa(prof: [number, number][], seg = 64) {
  const g = new THREE.LatheGeometry(prof.map(([x, r]) => new THREE.Vector2(r, x)), seg);
  g.rotateZ(-Math.PI / 2); return g; // oś y → oś x
}
const pudlo = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g;
};

export function utworzM(el: HTMLElement, start: StanM, onRender: () => void): ScenaM | null {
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
  scene.environment = env; scene.environmentIntensity = 0.85;
  const dl = new THREE.DirectionalLight(0xffffff, 1.0); dl.position.set(80, 140, 160); scene.add(dl);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444a55, 0.4));
  const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 1, 6000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 60; controls.maxDistance = 1400;
  // układ tokarki (x = Z, y = X, z = pion) → three (y w górę)
  const swiat = new THREE.Group(); swiat.rotation.x = -Math.PI / 2; scene.add(swiat);

  const M = (color: number, metal = 0.6, rough = 0.38, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...extra });
  const mats = {
    uchwyt: M(0x4a4f57, 0.6, 0.45), szczeka: M(0x6c727b), przedmiot: M(0xc9ced5, 0.7, 0.3, { side: THREE.DoubleSide }),
    glowica: M(0x5b6068, 0.55, 0.5), blok: M(0x8a9099), korpus: M(0x9aa1aa, 0.75, 0.32), plytka: M(0x33373d, 0.6, 0.4),
    ostrze: M(0xc6cbd2, 0.9, 0.24), krawedz: new THREE.MeshStandardMaterial({ color: css("--accent", 0xf97316), emissive: css("--accent", 0xf97316), emissiveIntensity: 0.4 }),
  };
  const mLin = new THREE.LineBasicMaterial({ color: 0x23272d, transparent: true, opacity: 0.55 });
  const mOs = new THREE.LineDashedMaterial({ color: css("--accent", 0xf97316), dashSize: 6, gapSize: 4 });
  let s = start;
  let grupa = new THREE.Group(); swiat.add(grupa);
  let etyk: { tekst: string; p: THREE.Vector3 }[] = [];
  const srodek = new THREE.Vector3();
  let zasieg = 200;

  const dodaj = (g: THREE.BufferGeometry, m: THREE.Material, krawedzie = true) => {
    const mesh = new THREE.Mesh(g, m); grupa.add(mesh);
    if (krawedzie) grupa.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 28), mLin));
    return mesh;
  };

  function przebuduj() {
    swiat.remove(grupa);
    grupa.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Line) o.geometry.dispose(); });
    grupa = new THREE.Group(); swiat.add(grupa);
    etyk = [];
    const wyt = s.n === "wyt";
    // uchwyt i trzy szczęki (wysięg 60)
    dodaj(obrotowa([[-92, 0], [-92, 56], [-60, 56], [-60, 0]]), mats.uchwyt);
    for (const k of [0, 1, 2]) {
      const a = Math.PI / 2 + (k * 2 * Math.PI) / 3;
      const g = pudlo(-60, -44, 20, 40, -9, 9); g.rotateX(a - Math.PI / 2);
      dodaj(g, mats.szczeka);
    }
    // przedmiot: pręt ⌀40, przy wytaczaku z otworem ⌀26 do Z−30
    dodaj(obrotowa(wyt ? [[-60, 0], [-60, 20], [0, 20], [0, 13], [-30, 13], [-30, 0]] : [[-60, 0], [-60, 20], [0, 20], [0, 0]]), mats.przedmiot);
    const os = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-150, 0, 0), new THREE.Vector3(60, 0, 0)]), mOs);
    os.computeLineDistances(); grupa.add(os);
    etyk.push({ tekst: "oś wrzeciona", p: new THREE.Vector3(50, 0, 6) }, { tekst: "szczęki", p: new THREE.Vector3(-50, -30, 30) });

    let yBlok: number, xBlok: [number, number], zBlok: [number, number];
    if (!wyt) {
      // nóż zewnętrzny CNMG z oprawką: punkt P na czole, 10 mm od osi (planowanie), powierzchnia natarcia w z = 0
      const o = latheOutline(narz({ kind: "turning", d: 0.8, shape: "C", angle: 95, tip: 3 }));
      const ins = o.insert, [h0, h1, h2, h3] = o.holder!;
      const T = new THREE.Matrix4().makeTranslation(0, 10, 0);
      const ps = 4.76, pt = 3.2;
      dodaj(pryzmat(ins, -ps, 0).applyMatrix4(T), mats.plytka);
      dodaj(pryzmat(odsun(ins, -0.6), -ps - pt, -ps).applyMatrix4(T), mats.korpus);
      // gniazdo płytki (łeb) i trzonek 25 × 25 wydłużony w głąb bloku
      dodaj(pryzmat(otoczka([...odsun(ins, -1), ...(o.head ?? [h0, h1])]), -25, -ps - pt - 0.4).applyMatrix4(T), mats.korpus);
      const dl0 = Math.min(h2[1], h3[1]), dl1 = Math.max(h2[1], h3[1]);
      const zx = [Math.min(h0[0], h1[0], h2[0], h3[0]), Math.max(h0[0], h1[0], h2[0], h3[0])] as const;
      dodaj(pudlo(zx[0], zx[1], Math.min(h0[1], h1[1]) + 10, dl1 + 10 + 70, -25, 0), mats.korpus);
      // punkt P czynnej krawędzi — akcent
      grupa.add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 12).translate(0, 10, 0.6), mats.krawedz));
      yBlok = dl0 + 10 + 30; xBlok = [zx[0] - 14, zx[1] + 14]; zBlok = [-40, 12];
      etyk.push({ tekst: "płytka i czynna krawędź", p: new THREE.Vector3(-2, 10, 10) }, { tekst: "gniazdo płytki", p: new THREE.Vector3(8, 18, -10) }, { tekst: "trzonek 25 × 25", p: new THREE.Vector3(zx[1] + 6, yBlok - 18, 4) });
    } else {
      // wytaczak ⌀16 (A16R jak w E8a): ostrze na dnie otworu, przy ściance; tuleja rozcięta o długości Lz w bloku
      const v = wariantWyt(s.p);
      const b = wytaczak({ ksztalt: "D", re: 0.4, D: ZAD_WYT.D, L: v.L, lz: v.Lz });
      const T = new THREE.Matrix4().makeTranslation(-ZAD_WYT.H, 13, 0);
      b.czesci.forEach(([g, m], i) => { const mesh = dodaj(g.clone().applyMatrix4(T), m === "plytka" ? mats.plytka : m === "ostrze" ? mats.ostrze : mats.korpus); if (i === 4) mesh.material = mats.blok; g.dispose(); });
      grupa.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12).translate(-ZAD_WYT.H, 13, 0.6), mats.krawedz));
      const yOs = 13 - (ZAD_WYT.D / 2 + Math.max(1.5, 0.2 * ZAD_WYT.D));
      const x0 = -ZAD_WYT.H + v.L, x1 = x0 + v.Lz;
      yBlok = yOs + 22; xBlok = [x0, x1]; zBlok = [-24, 24];
      dodaj(pudlo(x0, x1, yOs - 20, yBlok + 20, -24, 24), new THREE.MeshStandardMaterial({ color: 0x8a9099, metalness: 0.5, roughness: 0.4, transparent: true, opacity: 0.35, depthWrite: false }), true);
      etyk.push({ tekst: "płytka i czynna krawędź", p: new THREE.Vector3(-ZAD_WYT.H + 2, 13, 8) }, { tekst: "trzonek ⌀16", p: new THREE.Vector3(x0 - 12, yOs, 12) }, { tekst: `tuleja rozcięta, Lz ${v.Lz}`, p: new THREE.Vector3((x0 + x1) / 2, yOs, 28) });
    }
    // blok narzędziowy i wycinek głowicy rewolwerowej (oś głowicy równoległa do osi wrzeciona)
    if (!wyt) dodaj(pudlo(xBlok[0], xBlok[1], yBlok, yBlok + 44, zBlok[0], zBlok[1]), mats.blok);
    // wycinek głowicy: płyta za blokiem (uproszczenie, bez rzeczywistego kształtu tarczy)
    const xm = (xBlok[0] + xBlok[1]) / 2, sz = Math.max(70, xBlok[1] - xBlok[0] + 30);
    dodaj(pudlo(xm - sz / 2, xm + sz / 2, yBlok + 44, yBlok + 60, -40, 40), mats.glowica);
    etyk.push({ tekst: "blok", p: new THREE.Vector3(xBlok[1] + 4, yBlok + 22, zBlok[1] + 4) }, { tekst: "głowica rewolwerowa", p: new THREE.Vector3((xBlok[0] + xBlok[1]) / 2, yBlok + 70, 30) });
    const bb = new THREE.Box3().setFromObject(grupa);
    bb.getCenter(srodek); zasieg = bb.getSize(new THREE.Vector3()).length();
    render();
  }

  let raf = 0;
  function render() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; renderer.render(scene, camera); onRender(); }); }
  let wid: WidokM = "izo";
  function widok(w: WidokM) {
    wid = w;
    const c = srodek.clone().applyMatrix4(swiat.matrixWorld), d = zasieg * 1.05;
    camera.up.set(0, 1, 0);
    // three: x = Z tokarki, y = pion, z = −X (promień narzędzia od strony −z)
    const dir = w === "izo" ? new THREE.Vector3(1, 0.95, -0.3) : w === "czolo" ? new THREE.Vector3(1, 0.02, 0) : new THREE.Vector3(0, 1, 0.0001);
    if (w === "gora") camera.up.set(1, 0, 0);
    camera.position.copy(c).addScaledVector(dir.normalize(), d);
    controls.target.copy(c); camera.lookAt(c); controls.update(); render();
  }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);
  function motyw() {
    renderer.setClearColor(css("--paper", isLight() ? 0xf4efe4 : 0x0a0a0b));
    mLin.color.setHex(isLight() ? 0x23272d : 0x0b0c0e);
    const a = css("--accent", 0xf97316); mats.krawedz.color.setHex(a); mats.krawedz.emissive.setHex(a); mOs.color.setHex(a);
    render();
  }
  swiat.updateMatrixWorld();
  motyw(); przebuduj(); swiat.updateMatrixWorld(); widok("izo");

  return {
    ustaw(ns) { s = ns; przebuduj(); widok(wid); },
    widok, motyw,
    etykiety() {
      swiat.updateMatrixWorld();
      const w = el.clientWidth, h = el.clientHeight;
      return etyk.map((e) => {
        const q = e.p.clone().applyMatrix4(swiat.matrixWorld).project(camera);
        return { tekst: e.tekst, x: ((q.x + 1) / 2) * w, y: ((1 - q.y) / 2) * h, widoczna: q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02 };
      });
    },
    zwolnij() {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose();
      scene.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Line) { o.geometry.dispose(); const m = o.material as THREE.Material | THREE.Material[]; (Array.isArray(m) ? m : [m]).forEach((mm) => mm.dispose()); } });
      Object.values(mats).forEach((m) => m.dispose());
      env.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
