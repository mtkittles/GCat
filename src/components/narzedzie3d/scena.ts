/*
  Scena three.js modelu narzędzia (V3.5c). Ładowana dynamicznie dopiero, gdy model wchodzi w widok — three.js
  nie trafia do paczki strony artykułu. Geometria z src/lib/narzedzie3d/noz.ts (dane ISO 1832, ISO 5608, Kyocera).
  Renderowanie na żądanie: klatka tylko po ruchu kamery, zmianie parametrów, motywu albo rozmiaru.
  Przekrój: płaszczyzna prostopadła do krawędzi głównej (płaszczyzna ortogonalna Po z ISO 3002-1) przez jej środek;
  wnętrze brył widać jako zakreskowany kolor (druga strona ścian, BackSide).
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { katNaroza, POCHYLENIE, uklad, type PlytkaOpcja, type Pt, type Uklad } from "@/lib/narzedzie3d/noz";
import type { Wymiar } from "./bryly";
import { liniePmi, type EtykietaPmi } from "./pmi";

export type Widok = "izo" | "gora" | "bok" | "czolo";
export interface Stan { opcja: PlytkaOpcja; r: number; przekroj: boolean }
export interface Kotwica { nr: number; x: number; y: number; widoczna: boolean }
export interface Pomiar { gamma: number; alfa: number }
export interface EtykietaN { tekst: string; x: number; y: number; widoczna: boolean }
export interface Scena {
  ustaw(s: Stan): void;
  widok(w: Widok): void;
  kotwice(): Kotwica[];
  pomiar(): Pomiar;
  /** podświetla część o numerze z listy oznaczeń (null — bez podświetlenia); paczka A */
  podswietl(nr: number | null): void;
  motyw(): void;
  zwolnij(): void;
  /** wymiary PMI (C1): κr, εr, rε, przekrój trzonka */
  wymiary(pokaz: boolean): void;
  etykiety(): EtykietaN[];
}

const isLight = () => document.documentElement.dataset.theme === "light";
/** tło = --paper strony (papier techniczny w jasnym motywie), żeby kanwa nie odcinała się od ramki */
const tloStrony = (fallback: number) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : fallback;
};
const KOLORY = () => isLight()
  ? { tlo: 0xF4EFE4, oprawka: 0x9aa0a8, plytka: 0x3d4249, podkladka: 0x6b7178, docisk: 0xc9ccd1, krawedz: 0xC2410C, linia: 0x2b2f35, przekroj: 0xD9CFBB, przekrojPlytki: 0x8E8270, ref: 0x6B6258 }
  : { tlo: 0x111113, oprawka: 0x6f757e, plytka: 0x2f343a, podkladka: 0x50565e, docisk: 0xaeb3ba, krawedz: 0xF97316, linia: 0x0b0c0e, przekroj: 0x4a505a, przekrojPlytki: 0x8a8f98, ref: 0x9A9CA3 };

const deg = (a: number) => (a * Math.PI) / 180;

/** Wyciągnięcie konturu (x, z) w dół: od yGora do yGora − h. */
function bryla(pts: Pt[], yGora: number, h: number, otwor?: { c: Pt; r: number }) {
  const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z)));
  if (otwor) { const p = new THREE.Path(); p.absarc(otwor.c[0], otwor.c[1], otwor.r, 0, Math.PI * 2, true); sh.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 24 });
  g.rotateX(Math.PI / 2); // (x, z_kształtu, głębokość) → (x, −głębokość, z)
  g.translate(0, yGora, 0);
  return g;
}

export function utworz(el: HTMLElement, start: Stan, onRender: () => void): Scena | null {
  let renderer: THREE.WebGLRenderer;
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return null;
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "default", failIfMajorPerformanceCaveat: false });
  } catch { return null; }
  renderer.localClippingEnabled = true;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  renderer.setSize(el.clientWidth, el.clientHeight);
  renderer.domElement.setAttribute("aria-hidden", "true");
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 1, 2000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = false;
  controls.minDistance = 20; controls.maxDistance = 400;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444a55, 1.1));
  const dl = new THREE.DirectionalLight(0xffffff, 1.4); dl.position.set(-60, 120, -80); scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xffffff, 0.5); dl2.position.set(80, 40, 60); scene.add(dl2);

  const root = new THREE.Group(); scene.add(root);
  const ciecie = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  let stan = start;
  let u: Uklad = uklad(stan.opcja, stan.r);
  let kaseta = new THREE.Group();
  let refLinie = new THREE.Group();
  const mats: THREE.Material[] = [];
  const geos: THREE.BufferGeometry[] = [];

  const mat = (color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...opts });
    mats.push(m); return m;
  };
  /** Bryła z obrysem krawędzi (wygląd rysunku technicznego) i wypełnieniem przekroju. */
  const bryly: THREE.Mesh[] = [];
  const czesc = (g: THREE.BufferGeometry, color: number, parent: THREE.Object3D, capColor?: number) => {
    const k = KOLORY();
    geos.push(g);
    const m = new THREE.Mesh(g, mat(color));
    bryly.push(m);
    const cap = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: capColor ?? k.przekroj, side: THREE.BackSide }));
    mats.push(cap.material as THREE.Material);
    const eg = new THREE.EdgesGeometry(g, 25); geos.push(eg);
    const lm = new THREE.LineBasicMaterial({ color: k.linia }); mats.push(lm);
    parent.add(m, cap, new THREE.LineSegments(eg, lm));
  };

  const pochyl = () => new THREE.Euler(deg(POCHYLENIE.lambda), 0, deg(-POCHYLENIE.gamma), "XYZ");

  // podświetlenie części (paczka A): całe bryły w kolorze akcentu, naroże (5) jako nakładka na płytce
  let aktywny: number | null = null;
  let podmienione: { m: THREE.Mesh; mat: THREE.Material | THREE.Material[] }[] = [];
  let nakladka: THREE.Mesh | null = null;
  const akcent = () => { const v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : 0xf97316; };
  /** numer z listy oznaczeń → indeksy brył w kolejności budowy: łeb, ścianka, trzonek, płytka, podkładka, docisk */
  const BRYLY_CZESCI: Record<number, number[]> = { 1: [0, 1, 2], 2: [3], 3: [5], 4: [4] };
  function zastosujPodswietlenie() {
    for (const { m, mat: mm } of podmienione) m.material = mm;
    podmienione = [];
    if (nakladka) { nakladka.parent?.remove(nakladka); nakladka = null; }
    if (!aktywny) return;
    const a = akcent(), planes = stan.przekroj ? [ciecie] : [];
    const mp = mat(a, { emissive: a, emissiveIntensity: 0.35 }); mp.clippingPlanes = planes;
    for (const i of BRYLY_CZESCI[aktywny] ?? []) { const m = bryly[i]; if (!m) continue; podmienione.push({ m, mat: m.material }); m.material = mp; }
    if (aktywny === 5 && bryly[3]) {
      // naroże: trójkąty płytki w promieniu 3 · rε od wierzchołka naroża (początek układu płytki)
      const g = bryly[3].geometry, pos = g.getAttribute("position") as THREE.BufferAttribute, idx = g.index?.array, n = idx ? idx.length : pos.count;
      const ok = (k: number) => Math.hypot(pos.getX(k), pos.getZ(k)) < 3 * u.r + 0.8, out: number[] = [];
      for (let t = 0; t + 2 < n; t += 3) { const tri = [0, 1, 2].map((q) => (idx ? idx[t + q] : t + q)); if (tri.every(ok)) out.push(...tri); }
      const hg = new THREE.BufferGeometry(); hg.setAttribute("position", pos.clone()); if (g.getAttribute("normal")) hg.setAttribute("normal", (g.getAttribute("normal") as THREE.BufferAttribute).clone());
      hg.setIndex(out); geos.push(hg);
      const mo = mat(a, { emissive: a, emissiveIntensity: 0.35, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mo.clippingPlanes = planes;
      nakladka = new THREE.Mesh(hg, mo); nakladka.raycast = () => {};
      bryly[3].parent?.add(nakladka);
    }
  }

  // wymiary PMI (C1): linie bez przycinania przekrojem i bez testu głębokości, etykiety HTML w komponencie
  const matPmi = new THREE.LineBasicMaterial({ color: 0x3b4048, depthTest: false, transparent: true });
  let pokazPmi = false, etyk: EtykietaPmi[] = [];
  function wymiaryNoza(): Wymiar[] {
    const v = u.wierz, l = Math.hypot(v[1][0], v[1][1]), er = katNaroza(u.opcja.k), T = u.trzonek;
    const P = (x: number, z: number) => new THREE.Vector3(x, 0.05, z).applyEuler(pochyl());
    const e1: Pt = [v[1][0] / l, v[1][1] / l], ost = v[v.length - 1], l2 = Math.hypot(ost[0], ost[1]), e2: Pt = [ost[0] / l2, ost[1] / l2];
    const b = new THREE.Vector2(e1[0] + e2[0], e1[1] + e2[1]).normalize();
    const dm = u.r / Math.sin(((er / 2) * Math.PI) / 180) - u.r, mid = P(b.x * dm, b.y * dm), lid = P(b.x * (dm - 0.25 * l), b.y * (dm - 0.25 * l));
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const zb = T.z0 + 12, zh = T.z0 + 22;
    return [
      { typ: "kat", s: P(0, 0), p1: P(e1[0] * 0.75 * l, e1[1] * 0.75 * l), p2: P(-0.75 * l, 0), r: 0.55 * l, tekst: `κr ${u.opcja.kr}°`, wewnatrz: true },
      { typ: "kat", s: P(0, 0), p1: P(e1[0] * 0.6 * l, e1[1] * 0.6 * l), p2: P(e2[0] * 0.6 * l, e2[1] * 0.6 * l), r: 0.32 * l, tekst: `εr ${er}°`, wewnatrz: true },
      { typ: "lin", p1: mid, q1: mid, p2: lid, q2: lid, tekst: `rε ${String(u.r).replace(".", ",")}` },
      { typ: "lin", p1: V(T.x0, 0, zb), q1: V(T.x0, 6, zb), p2: V(T.x1, 0, zb), q2: V(T.x1, 6, zb), tekst: "b 25" },
      { typ: "lin", p1: V(T.x0, 0, zh), q1: V(T.x0 - 6, 0, zh), p2: V(T.x0, -25, zh), q2: V(T.x0 - 6, -25, zh), tekst: "h 25" },
    ];
  }
  function zbudujPmi() {
    etyk = [];
    if (!pokazPmi) return;
    const { pozycje, etykiety } = liniePmi(wymiaryNoza(), 1.1);
    etyk = etykiety;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pozycje, 3)); geos.push(g);
    const ls = new THREE.LineSegments(g, matPmi); ls.renderOrder = 5; ls.raycast = () => {};
    root.add(ls);
  }

  function buduj() {
    podmienione = []; nakladka = null;
    for (const c of [...root.children]) root.remove(c);
    mats.splice(0).forEach((m) => m.dispose());
    geos.splice(0).forEach((g) => g.dispose());
    bryly.length = 0;
    const k = KOLORY();
    u = uklad(stan.opcja, stan.r);
    const s = u.grubosc, t = u.podkladkaGrubosc;
    const yLeb = -s - t - 1.6;
    // oprawka: łeb pod gniazdem, ścianki gniazda, trzonek (skrócony)
    czesc(bryla(u.leb, yLeb, 25 + yLeb), k.oprawka, root);
    czesc(bryla(u.scianka, -1.2, -1.2 - yLeb), k.oprawka, root);
    const T = u.trzonek;
    // wierzchołek ostrza na wysokości górnej powierzchni trzonka
    czesc(bryla([[T.x0, T.z0], [T.x1, T.z0], [T.x1, T.z1], [T.x0, T.z1]], 0, 25), k.oprawka, root);
    // kaseta pochylona razem: płytka, podkładka, dźwignia, łamacz, krawędź główna
    kaseta = new THREE.Group();
    kaseta.rotation.copy(pochyl());
    root.add(kaseta);
    czesc(bryla(u.plytka, 0, s, { c: u.srodek, r: u.otwor }), k.plytka, kaseta, k.przekrojPlytki);
    czesc(bryla(u.podkladka, -s, t, { c: u.srodek, r: u.otwor * 0.8 }), k.podkladka, kaseta);
    const pin = new THREE.CylinderGeometry(u.otwor * 0.72, u.otwor * 0.72, s + t - 0.9, 24);
    pin.translate(u.srodek[0], -(s + t) / 2 - 0.45, u.srodek[1]);
    czesc(pin, k.docisk, kaseta);
    const lam = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(u.lamacz.map(([x, z]) => new THREE.Vector3(x, 0.02, z))), new THREE.LineBasicMaterial({ color: k.ref }));
    geos.push(lam.geometry); mats.push(lam.material as THREE.Material);
    kaseta.add(lam);
    // krawędź główna z łukiem naroża — kolor parametru
    const nos = u.plytka.filter(([x, z]) => Math.hypot(x, z) < 3 * u.r + 0.5);
    const kr = [...nos, u.krawedz[1]].sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
    const krCurve = new THREE.CatmullRomCurve3(kr.map(([x, z]) => new THREE.Vector3(x, 0.05, z)));
    const tube = new THREE.TubeGeometry(krCurve, 48, 0.16, 6, false); geos.push(tube);
    const tm = new THREE.MeshBasicMaterial({ color: k.krawedz }); mats.push(tm);
    kaseta.add(new THREE.Mesh(tube, tm));
    // linie odniesienia w przekroju: pion (kierunek prędkości skrawania) i powierzchnia przyłożenia
    refLinie = new THREE.Group(); root.add(refLinie);
    const M = srodekKrawedzi();
    const pion = new THREE.Line(new THREE.BufferGeometry().setFromPoints([M.clone().add(new THREE.Vector3(0, 6, 0)), M.clone().add(new THREE.Vector3(0, -12, 0))]), new THREE.LineDashedMaterial({ color: k.ref, dashSize: 1, gapSize: 0.8 }));
    pion.computeLineDistances();
    const fl = flankDir();
    const flank = new THREE.Line(new THREE.BufferGeometry().setFromPoints([M, M.clone().add(fl.multiplyScalar(12))]), new THREE.LineBasicMaterial({ color: k.krawedz }));
    for (const l of [pion, flank]) { geos.push(l.geometry); mats.push(l.material as THREE.Material); refLinie.add(l); }
    zastosujPrzekroj();
    zbudujPmi();
  }

  /** Punkt przekroju na krawędzi głównej (świat): 25% jej długości od naroża — płaszczyzna omija otwór płytki. */
  function srodekKrawedzi() {
    const [a, b] = u.krawedz;
    return new THREE.Vector3(a[0] + (b[0] - a[0]) * 0.25, 0, a[1] + (b[1] - a[1]) * 0.25).applyEuler(pochyl());
  }
  const kierKrawedzi = () => { const [a, b] = u.krawedz; return new THREE.Vector3(b[0] - a[0], 0, b[1] - a[1]).normalize().applyEuler(pochyl()); };
  /** Kierunek powierzchni przyłożenia pod krawędzią główną: pion płytki (−y w układzie płytki) po pochyleniu. */
  const flankDir = () => new THREE.Vector3(0, -1, 0).applyEuler(pochyl());

  function zastosujPrzekroj() {
    const e = kierKrawedzi(), M = srodekKrawedzi();
    ciecie.set(e.clone().negate(), e.dot(M));
    const planes = stan.przekroj ? [ciecie] : [];
    for (const m of mats) m.clippingPlanes = planes;
    refLinie.visible = stan.przekroj;
    for (const l of refLinie.children) ((l as THREE.Line).material as THREE.Material).clippingPlanes = [];
  }

  const cel = () => new THREE.Vector3(u.srodek[0] + 4, -5, u.srodek[1] + 6);
  function widok(w: Widok) {
    const c = cel();
    camera.up.set(0, 1, 0);
    const d = 95;
    if (w === "izo") camera.position.copy(c).add(new THREE.Vector3(-0.55, 0.72, -0.62).normalize().multiplyScalar(d));
    if (w === "gora") { camera.up.set(0, 0, -1); camera.position.copy(c).add(new THREE.Vector3(0, d, 0)); }
    if (w === "bok") camera.position.copy(c).add(new THREE.Vector3(-d, 0, 0));
    if (w === "czolo") camera.position.copy(c).add(new THREE.Vector3(0, 0, -d));
    if (stan.przekroj && w === "izo") {
      // patrz prostopadle na płaszczyznę przekroju, od strony odciętej części — kąty widać w prawdziwej wielkości
      const M = srodekKrawedzi();
      const e = kierKrawedzi();
      const ctr = new THREE.Vector3(u.srodek[0], 0, u.srodek[1]).applyEuler(pochyl()).sub(M);
      const wglab = ctr.sub(e.clone().multiplyScalar(ctr.dot(e)));
      c.copy(M).add(wglab.multiplyScalar(0.45)).add(new THREE.Vector3(0, -7, 0));
      camera.position.copy(c).add(e.multiplyScalar(d * 0.55));
    }
    controls.target.copy(c);
    camera.lookAt(c);
    controls.update();
    render();
  }

  let raf = 0;
  function render() {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; renderer.render(scene, camera); onRender(); });
  }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render();
  });
  ro.observe(el);
  renderer.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault());

  function motyw() { renderer.setClearColor(tloStrony(KOLORY().tlo)); matPmi.color.setHex(isLight() ? 0x2f343b : 0xd4d6da); buduj(); zastosujPodswietlenie(); render(); }

  renderer.setClearColor(tloStrony(KOLORY().tlo));
  matPmi.color.setHex(isLight() ? 0x2f343b : 0xd4d6da);
  buduj();
  widok("izo");

  return {
    podswietl(nr) { if (nr === aktywny) return; aktywny = nr; zastosujPodswietlenie(); render(); },
    ustaw(s) {
      const zmianaKsztaltu = s.opcja.k !== stan.opcja.k || s.przekroj !== stan.przekroj;
      stan = s; buduj(); zastosujPodswietlenie();
      if (zmianaKsztaltu) widok("izo"); else render();
    },
    widok,
    motyw,
    wymiary(pokaz) { if (pokaz === pokazPmi) return; pokazPmi = pokaz; buduj(); zastosujPodswietlenie(); render(); },
    etykiety() {
      if (!pokazPmi) return [];
      const w = el.clientWidth, h = el.clientHeight;
      return etyk.map(({ tekst, p }) => { const v = p.clone().project(camera); return { tekst, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, widoczna: v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 }; });
    },
    kotwice() {
      const T = u.trzonek, s = u.grubosc, t = u.podkladkaGrubosc;
      const pk = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyEuler(pochyl());
      // podkładka: punkt na boku pod krawędzią pomocniczą (widoczny z izometrii)
      const v = u.wierz, ctr = u.srodek;
      // płytka: między otworem a narożem przeciwległym; podkładka: bok pod środkiem krawędzi pomocniczej
      const daleki = v.length === 4 ? v[2] : [(v[1][0] + v[2][0]) / 2, (v[1][1] + v[2][1]) / 2] as Pt;
      const pl: Pt = [ctr[0] + (daleki[0] - ctr[0]) * 0.7, ctr[1] + (daleki[1] - ctr[1]) * 0.7];
      const ost = v[v.length - 1];
      const pod: Pt = [ost[0] * 0.6 + ctr[0] * 0.05, ost[1] * 0.6 + ctr[1] * 0.05];
      const pts: [number, THREE.Vector3][] = [
        [1, new THREE.Vector3((T.x0 + T.x1) / 2, 0, T.z0 + 25)],
        [2, pk(pl[0], 0, pl[1])],
        [3, pk(u.srodek[0], -0.4, u.srodek[1])],
        [4, pk(pod[0], -s - t / 2, pod[1])],
        [5, pk(0, 0, 0)],
      ];
      const w = el.clientWidth, h = el.clientHeight;
      const ray = new THREE.Raycaster();
      scene.updateMatrixWorld();
      return pts.map(([nr, p]) => {
        // numer zasłonięty przez inną część (np. podkładka w widoku z góry) — ukryty
        const dir = p.clone().sub(camera.position), dist = dir.length();
        ray.set(camera.position, dir.normalize());
        const hit = ray.intersectObjects(bryly, false).find((x) => !stan.przekroj || ciecie.distanceToPoint(x.point) >= 0);
        const odcieta = stan.przekroj && ciecie.distanceToPoint(p) < 0;
        const zaslonieta = odcieta || (!!hit && hit.distance < dist - 1.2);
        const v = p.clone().project(camera);
        return { nr, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, widoczna: !zaslonieta && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 };
      });
    },
    pomiar() {
      // kąty w płaszczyźnie przekroju: natarcia (powierzchnia natarcia a pozioma) i przyłożenia (powierzchnia przyłożenia a pion)
      const e = kierKrawedzi();
      const nUp = new THREE.Vector3(0, 1, 0).applyEuler(pochyl());
      const proj = (v: THREE.Vector3) => v.clone().sub(e.clone().multiplyScalar(v.dot(e))).normalize();
      // oba kierunki rzutowane na płaszczyznę przekroju (prostopadłą do krawędzi): pion = kierunek prędkości skrawania
      const pion = proj(new THREE.Vector3(0, 1, 0));
      const alfa = THREE.MathUtils.radToDeg(Math.acos(Math.min(1, proj(flankDir()).dot(pion.clone().negate()))));
      const gamma = -THREE.MathUtils.radToDeg(Math.acos(Math.min(1, proj(nUp).dot(pion))));
      return { gamma, alfa };
    },
    zwolnij() {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose();
      mats.forEach((m) => m.dispose()); geos.forEach((g) => g.dispose()); matPmi.dispose();
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}
