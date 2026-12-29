"use client";

import { mono } from "./canvasFont";
import { ink, isLight } from "./simTheme";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { initLatheProfile, latheProfileCached, type LatheCache, latheChuck } from "./latheStock";
import { latheOutline } from "./latheInsert";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { circleOf, distOf, m3Text, snapAxis, v3, type M3, type P3, type Pick3, type Tool3 } from "./measure3d";
import { STLExporter } from "three/examples/jsm/exporters/STLExporter.js";
import { parseProgram, playLength, pointAt, tableMat, type Kin, type Rot3, type Segment, type Vec3, stateOf } from "@/lib/parser";
import { axisAt, rotAt, type PartSeg } from "./multiaxis";
import { allChunks, voxCarve, voxChunkMesh, voxInit, voxMeta, type VoxMeta } from "./voxel";
import { stockBoxes } from "./pieces";
import { carve, millMeta, ostre } from "./heightmap";
import { glebiaOprawki, materialPolfabrykatu, materialZnikajacy, PlytkaMapy, WalekProfilu, zarysWalka } from "./polfabrykat3d";
import { kadr, osie, otoczenie, podloga, swiatlo } from "./scena3d";
import { tor3d, type Tor3D } from "./tor3d";
import { DOJAZD, innyProgram, poZmianieOkna, tlumienie, zapamietaj, zapamietana, type Okno } from "./kamera3d";
import { uchwyt3d } from "./uchwyt3d";
import { angleAt, carveCyl, cylInit, cylMesh, cylMeta, cylUpdate, fixtureOf, isCyl, type CylMeta } from "./cylinder";
import type { SimMode } from "./Simulator";
import { cuttingRadius, toolOf, type Setup, type Tool } from "./setup";
import { threadHoles, type ThreadHole } from "./gwint3d";
import { pathWindow, toolColor, toolSpanAt, type ColorBy, type PathMode } from "./pathView";
import { dotyk, parametryJakosci, WYGLAD, WYGLAD_OPRAWKA, WYGLAD_OPRZYRZAD, WYGLAD_OSTRZE, WYGLAD_PLYTKA, type MaterialPolf } from "./wyglad3d";
import { frezGeometria, oprawkaER } from "@/components/narzedzie3d/geometria-frez";
import { fazowy, frez, glowica, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "@/components/narzedzie3d/bryly";
import { odsun, otoczka } from "@/lib/narzedzie3d/noz";
import { nozGwint, przecinak, wytaczak } from "@/components/narzedzie3d/noze";

export interface Sim3DApi { exportStl: () => Blob | null }
interface Props { /** jakość grafiki (wyglad3d.ts): pełna — obrysy krawędzi półfabrykatu, gęstsze piksele */ jakosc?: "pelna" | "lekka"; /** materiał półfabrykatu — kolor i połysk */ material?: MaterialPolf; source: string; mode: SimMode; progress: number; setup: Setup; segments?: Segment[]; fill?: boolean; ticks?: boolean; /** Zero aktywnego układu programu w maszynie — mały układ osi z etykietą; null = brak. */ zeroMark?: Vec3 | null; onApi?: (api: Sim3DApi | null) => void; /** Półfabrykat widoczny (false = sam tor i narzędzie). */ showStock?: boolean; /** Kinematyka stołu 4/5 osi — do widoku ruchu stołu. */ kin?: Kin; /** Tor narzędzia widoczny. */ showPath?: boolean; onTogglePath?: () => void; /** Zakres toru, G00, kolor (warstwy jak w 2D); domyślnie cały tor. */ pathMode?: PathMode; rapid?: boolean; colorBy?: ColorBy; /** start z materiałem przezroczystym (pokaz wiercenia: widać otwór i tor w środku) */ ghostStart?: boolean; /** podpis „Obracaj palcem…” pod widokiem (w pokazie bez niego) */ hint?: boolean }


/**
 * Górny limit rozdzielczości mapy wysokości (punkty na bok). Krawędzie są dokładne przy każdej siatce (heightmap.ts, `Ostre`),
 * więc gęstość decyduje tylko o powierzchniach kulistych i o czasie liczenia; telefon ma mniej pamięci.
 */
function gridMax() {
  if (typeof window === "undefined") return 240;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (window.innerWidth < 900) return mem <= 4 ? 170 : 220;
  return mem < 4 ? 240 : 340;
}

export default function Sim3D({ jakosc = "pelna", material = "stal", source, mode, progress, setup, segments: segs, fill, ticks = false, zeroMark = null, onApi, showStock = true, kin = "AC", showPath = true, onTogglePath, pathMode = "all", rapid = true, colorBy = "move", ghostStart = false, hint = true }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const showStockRef = useRef(showStock);
  const showPathRef = useRef(showPath);
  const parsed = useMemo(() => parseProgram(source, { diameterX: mode === "lathe" }), [source, mode]);
  const program = useMemo(() => {
    if (!segs) return parsed;
    // 4/5 osi: tor w układzie detalu — kadr z jego obrysu, nie z osi maszyny
    if (!segs.some((sg) => (sg as PartSeg).tax)) return { ...parsed, segments: segs };
    const min = { x: 0, y: 0, z: 0 }, max = { x: 0, y: 0, z: 0 };
    for (const sg of segs) for (const p of [sg.from, sg.to]) for (const k of ["x", "y", "z"] as const) { min[k] = Math.min(min[k], p[k]); max[k] = Math.max(max[k], p[k]); }
    return { ...parsed, segments: segs, bounds: { min, max } };
  }, [parsed, segs]);
  // Frezowanie 4/5-osiowe na prostopadłościanie: ubytek objętościowy, narzędzie pochylone, stół obrotowy.
  const multi = mode === "mill" && !isCyl(setup, mode) && program.segments.some((sg) => !!(sg as PartSeg).tax);
  // widok maszyny (obraca się stół) domyślnie — tak pracuje frezarka stół–stół
  const [machineView, setMachineView] = useState(true);
  const lengths = useMemo(() => program.segments.map(playLength), [program]);
  // narzędzie aktywne w bieżącym miejscu programu
  const activeToolNo = useMemo(() => {
    let acc = 0; let no: number | null = null;
    program.segments.forEach((sg, i) => { if (progress >= acc) no = stateOf(program, sg)?.tool ?? no; acc += lengths[i]; });
    return no;
  }, [program, lengths, progress]);
  const tool: Tool = toolOf(setup, activeToolNo, mode);
  const toolD = cuttingRadius(tool) * 2;

  // scena
  const [failed, setFailed] = useState<null | "no-webgl" | "error">(null);
  const [ghost, setGhost] = useState(ghostStart);
  const ghostRef = useRef(ghostStart);
  useEffect(() => { ghostRef.current = ghost; }, [ghost]);
  // Bufor mapy wysokości — pozwala dokładać tylko nowe odcinki zamiast liczyć
  // cały program przy każdej klatce.
  const latheRef = useRef<LatheCache | null>(null);
  // Jeden bufor na detal (G54, G55… mają własne półfabrykaty).
  const hmRef = useRef<{ key: string; parts: PlytkaMapy[]; progress: number } | null>(null);
  const walekRef = useRef<WalekProfilu | null>(null);
  // Walec na 4. osi: mapa promienia i siatka (grupa obracana o kąt A).
  const voxRef = useRef<{ key: string; f: Float32Array; meta: VoxMeta; progress: number; dirty: Set<number>; meshes: Map<number, THREE.Mesh>; group: THREE.Group | null; fx: Trunnion | null } | null>(null);
  const cylRef = useRef<{ key: string; h: Float32Array; meta: CylMeta; progress: number; geo: THREE.BufferGeometry | null; group: THREE.Group | null } | null>(null);
  const lastMeshT = useRef(0);
  /** palec albo mysz obraca widok — obraz w niższej gęstości pikseli */
  const ruchKamery = useRef(false);
  const znika = useRef({ value: new THREE.Vector3(40, 70, 1e6) });
  const trailT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [meshTick, setMeshTick] = useState(0);
  const threadKey = useRef("");
  /** inny program: widok ustawiony przez użytkownika przestaje obowiązywać */
  const innyRef = useRef<(() => void) | null>(null);
  const zrodlo = useRef(source);
  /** podłoga, światło i kadr dopasowane do tego, co stoi na scenie: `calosc` z uchwytem albo stołem, `y` — poziom podłogi */
  const frameRef = useRef<((calosc: THREE.Box3, y: number, punkty?: THREE.Vector3[]) => void) | null>(null);
  const lastFrameKey = useRef<string | null>(null);
  /** scena, do której należą policzone bryły */
  const brylyDla = useRef<object | null>(null);
  const voxMeshT = useRef(0);
  const viewApi = useRef<((v: "iso" | "top" | "front" | "side" | "fit") => void) | null>(null);
  // pomiar w 3D: kliknięcia na powierzchni detalu (współrzędne w grupie detalu — obracają się razem ze stołem)
  const [measure, setMeasure] = useState(false);
  const [tool3, setTool3] = useState<Tool3>("dist");
  const [meas, setMeas] = useState<M3[]>([]);
  const [picks, setPicks] = useState<Pick3[]>([]);
  const measureRef = useRef(false);
  const pickRef = useRef<((p: Pick3) => void) | null>(null);
  // środki zmierzonych okręgów — do wymiaru „od środka otworu” (wskazanie blisko środka na ekranie)
  const centersRef = useRef<{ c: P3; ax: P3 }[]>([]);
  const measGrp = useRef<THREE.Group | null>(null);
  const [prevSrc, setPrevSrc] = useState(source);
  if (prevSrc !== source) { setPrevSrc(source); setMeas([]); setPicks([]); }
  useEffect(() => {
    measureRef.current = measure;
    centersRef.current = meas.filter((m): m is Extract<M3, { kind: "circ" }> => m.kind === "circ").map((m) => ({ c: m.c, ax: m.ax }));
    pickRef.current = (p) => {
      const need = tool3 === "circ" ? 3 : 2;
      const next = [...picks, p];
      if (next.length < need) { setPicks(next); return; }
      setPicks([]);
      const m: M3 | null = tool3 === "circ" ? circleOf(next) : tool3 === "ang" ? { kind: "ang", a: next[0], b: next[1] } : { kind: "dist", a: next[0], b: next[1] };
      if (m) setMeas((ms) => [...ms.slice(-7), m]);
    };
  }, [measure, tool3, picks, meas]);
  const toolRef = useRef<Tool>(tool);
  const programRef = useRef(program);
  useEffect(() => { toolRef.current = tool; programRef.current = program; }, [tool, program]);
  const sceneRef = useRef<{ scene: THREE.Scene; part: THREE.Group; stock: THREE.Object3D | null; threads: THREE.Group | null; path: Tor3D | null; tool: THREE.Mesh; render: () => void; stockMat: THREE.MeshStandardMaterial; spodMat: THREE.MeshStandardMaterial } | null>(null);
  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    if (!webglAvailable()) { queueMicrotask(() => setFailed("no-webgl")); return; }
    const W = el.clientWidth, H = el.clientHeight;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "default", failIfMajorPerformanceCaveat: false });
    } catch {
      queueMicrotask(() => setFailed("no-webgl"));
      return;
    }
    // Utrata kontekstu GPU (np. przy przełączeniu karty) nie może wywracać strony.
    renderer.domElement.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); queueMicrotask(() => setFailed("error")); });
    // gęstość pikseli: pełna w spoczynku, niższa podczas obracania i przybliżania (telefon liczy wtedy kilka razy mniej pikseli)
    const pikseleSpoczynek = Math.min(parametryJakosci(jakosc).pikseleMax, window.devicePixelRatio);
    const pikseleRuch = Math.min(pikseleSpoczynek, dotyk() ? 1 : 1.25);
    renderer.setPixelRatio(pikseleSpoczynek); renderer.setSize(W, H); renderer.setClearColor(0x000000, 0); // tło daje CSS (.sim-canvas-3d), to samo co przy modelach strony głównej
    const jasny = isLight(), { cienie } = parametryJakosci(jakosc);
    renderer.shadowMap.enabled = cienie; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, W / H, 1, 8000);
    const controls = new OrbitControls(camera, renderer.domElement);
    const envTex = otoczenie(renderer, jasny);
    scene.environment = envTex; scene.environmentIntensity = jasny ? 0.92 : 0.95;
    const lampa = swiatlo(scene, jasny, cienie), ziemia = podloga(scene, jasny, cienie);
    // znacznik zera detalu
    // detal (półfabrykat, tor, znacznik zera) w jednej grupie — w widoku maszyny 5-osiowej obraca się ze stołem
    const part = new THREE.Group(); scene.add(part);
    const om = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0xF97316 }));
    part.add(om);

    // narzędzie
    const toolLen = 30;
    let toolGeo: THREE.BufferGeometry;
    try {
      toolGeo = buildToolGeometry(tool, toolD, toolLen, mode);
      const arr = toolGeo.getAttribute("position")?.array as Float32Array | undefined;
      if (!arr || !arr.length || !Number.isFinite(arr[0])) throw new Error("zła geometria narzędzia");
    } catch {
      toolGeo = new THREE.CylinderGeometry(toolD / 2 || 3, toolD / 2 || 3, toolLen, 20);
      toolGeo.translate(0, toolLen / 2, 0);
    }
    // materiały narzędzia: 0 — ostrze (węglik, stal szybkotnąca), 1 — oprawka, 2 — płytka wymienna (ciemny węglik)
    const toolMesh = new THREE.Mesh(toolGeo, [new THREE.MeshStandardMaterial({ ...WYGLAD_OSTRZE }), materialZnikajacy(WYGLAD_OPRAWKA, znika.current), new THREE.MeshStandardMaterial({ ...WYGLAD_PLYTKA })]);
    znika.current.value.copy(gdzieZnika(toolGeo, mode));
    const nic = new THREE.MeshBasicMaterial({ visible: false }), glebia = new THREE.Mesh(toolGeo, [nic, glebiaOprawki(znika.current), nic]); glebia.renderOrder = 4; glebia.raycast = () => {}; toolMesh.add(glebia); toolMesh.renderOrder = 5;
    toolMesh.castShadow = true; toolMesh.receiveShadow = true;
    // cień rzuca samo narzędzie; oprawka zakryłaby nim pół detalu (korpus głowicy frezowej to narzędzie, nie oprawka)
    toolMesh.onBeforeShadow = (_r, _o, _c, _s, _g, glebia, grupa) => { glebia.depthWrite = (grupa as unknown as { materialIndex?: number } | null)?.materialIndex !== 1 || (mode === "mill" && znika.current.value.z > 1e5); };
    toolMesh.onAfterShadow = (_r, _o, _c, _s, _g, glebia) => { glebia.depthWrite = true; };
    if (mode === "mill") {
      toolMesh.rotation.z = -(safe(tool.tiltB, 0, -90, 90) * Math.PI) / 180;
      toolMesh.rotation.x = (safe(tool.tiltA, 0, -90, 90) * Math.PI) / 180;
    }
    scene.add(toolMesh);

    const stockMat = materialPolfabrykatu(WYGLAD[material]), spodMat = new THREE.MeshStandardMaterial({ ...WYGLAD[material] }); // spód płytki, widoczny tylko od dołu
    // materiał przezroczysty od startu (ghostStart) i po przebudowie sceny — jak przełącznik „Materiał przezroczysty”
    if (ghostRef.current) { stockMat.transparent = true; stockMat.opacity = 0.28; stockMat.depthWrite = false; }
    stockMat.visible = spodMat.visible = showStockRef.current;
    // Renderowanie na żądanie: klatka powstaje tylko po zmianie (ruch kamery, postęp, widok).
    // Bezczynna scena nie obciąża karty graficznej ani wątku strony.
    let dirty = true;
    const st = { scene, part, stock: null as THREE.Object3D | null, threads: null as THREE.Group | null, path: null as Tor3D | null, tool: toolMesh, render: () => { dirty = true; renderer.shadowMap.needsUpdate = true; }, stockMat, spodMat };
    sceneRef.current = st;

    // Kadr: półfabrykat, uchwyt i miejsce na narzędzie nad nim, z marginesem na przyciski leżące na widoku.
    let punkty: THREE.Vector3[] = [new THREE.Vector3(-25, -10, -25), new THREE.Vector3(25, 30, 25)];
    let lastView: Widok3 = "iso";
    const apply = (v: Widok3) => {
      lastView = v;
      const w = el.clientWidth || W, h = el.clientHeight || H, waski = w < 560, tok = mode === "lathe";
      const dir = v === "top" ? new THREE.Vector3(0, 1, 0.001) : v === "front" ? new THREE.Vector3(0, 0.15, 1) : v === "side" ? new THREE.Vector3(1, 0.15, 0)
        : tok ? new THREE.Vector3(0.46, 0.34, 0.84) : new THREE.Vector3(0.374, 0.659, 0.653); // te same kierunki co modele strony głównej
      const k = kadr(punkty, dir, camera.fov, camera.aspect, [Math.min(0.2, 54 / h), waski ? Math.min(0.17, 58 / w) : 0.05, 0.05, 0.05]);
      camera.position.copy(k.poz); controls.target.copy(k.cel); controls.update(); dirty = true;
    };
    // pomiar: stuknięcie/kliknięcie bez przeciągania — punkt na powierzchni półfabrykatu
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    let downAt: { x: number; y: number; t: number } | null = null;
    const onDown = (e: PointerEvent) => { downAt = e.isPrimary ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; };
    const toPart = new THREE.Matrix4();
    const castAt = (cx: number, cy: number, r: DOMRect) => {
      ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.intersectObject(part, true).find((h) => (h.object as THREE.Mesh).material === stockMat && !!h.face);
    };
    const onUp = (e: PointerEvent) => {
      const d = downAt; downAt = null;
      if (!measureRef.current || !d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6 || performance.now() - d.t > 700) return;
      const r = renderer.domElement.getBoundingClientRect();
      // środek zmierzonego okręgu pod kursorem (14 px) — punkt „od środka otworu”
      for (const k of centersRef.current) {
        const w = part.localToWorld(new THREE.Vector3(k.c.x, k.c.y, k.c.z)).project(camera);
        const sx = r.left + (w.x + 1) / 2 * r.width, sy = r.top + (1 - w.y) / 2 * r.height;
        if (Math.hypot(sx - e.clientX, sy - e.clientY) < 14) { pickRef.current?.({ p: k.c, n: k.ax, center: true }); return; }
      }
      if (!stockMat.visible) return;
      const hit = castAt(e.clientX, e.clientY, r);
      if (!hit) return;
      // normalna ściany: średnia z kilku promieni wokół wskazania (siatka z wokseli jest schodkowa)
      toPart.copy(part.matrixWorld).invert();
      const n = new THREE.Vector3();
      const tol = 1.5 + hit.distance * 0.01;
      for (const [ox, oy] of [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]]) {
        const h = ox || oy ? castAt(e.clientX + ox, e.clientY + oy, r) : hit;
        if (!h?.face || h.point.distanceTo(hit.point) > tol) continue;
        const nw = h.face.normal.clone().transformDirection(h.object.matrixWorld);
        if (nw.dot(ray.ray.direction) > 0) nw.negate();     // normalna w stronę patrzącego
        n.add(nw);
      }
      n.transformDirection(toPart);
      const lp = part.worldToLocal(hit.point.clone());
      pickRef.current?.({ p: { x: lp.x, y: lp.y, z: lp.z }, n: snapAxis({ x: n.x, y: n.y, z: n.z }) });
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    // Dopóki użytkownik nie ustawił widoku, zmiana okna i detalu kadruje od nowa. Potem kamera stoi (kamera3d.ts):
    // nowy kadr daje tylko przycisk widoku albo inny program.
    let touched = false, okno: Okno = { w: W, h: H }, puszczona = 0;
    controls.addEventListener("start", () => {
      touched = true; ruchKamery.current = true; puszczona = 0; controls.enableDamping = true;
      if (renderer.getPixelRatio() !== pikseleRuch) { renderer.setPixelRatio(pikseleRuch); dirty = true; } // zmiana gęstości czyści płótno
    });
    controls.addEventListener("end", () => { ruchKamery.current = false; koniecRuchu = true; puszczona = performance.now(); });
    const odNowa = () => { touched = false; zapamietaj(null); okno = poZmianieOkna(camera, okno, el.clientWidth || W, el.clientHeight || H, false); };
    viewApi.current = (v) => { odNowa(); apply(v); };
    innyRef.current = odNowa;
    const zapisz = () => zapamietaj({ program: zrodlo.current, tryb: mode, poz: camera.position.toArray(), cel: controls.target.toArray() });
    let osieGr: THREE.Group | null = null;
    frameRef.current = (bb, y, pkt) => {
      lampa.ustaw(bb); ziemia.ustaw(bb, y);
      punkty = pkt ?? naroza(bb);
      const dl = Math.min(70, Math.max(16, bb.getSize(new THREE.Vector3()).length() * 0.2));
      if (osieGr) { scene.remove(osieGr); osieGr.traverse((o) => { const m = (o as THREE.Sprite).material as THREE.SpriteMaterial | undefined; m?.map?.dispose(); m?.dispose(); }); }
      osieGr = osie(OSIE[mode].map(({ kier, kolor }) => ({ kier, kolor: parseInt(ink(kolor, jasny).slice(1), 16) })), dl); om.scale.setScalar(dl * 0.036);
      for (const { n, kier, kolor } of OSIE[mode]) osieGr.add(makeLabel(n, new THREE.Vector3(...kier).multiplyScalar(dl * 1.18), kolor, dl / 32));
      scene.add(osieGr);
      if (!touched) apply(lastView);
      st.render();
    };
    apply("iso");
    const wraca = zapamietana(zrodlo.current, mode);
    if (wraca) { touched = true; camera.position.fromArray(wraca.poz); controls.target.fromArray(wraca.cel); controls.update(); }

    let raf = 0, klatka = 0;
    let koniecRuchu = false;
    const loop = (t = 0) => {
      try {
        controls.dampingFactor = tlumienie(klatka ? (t - klatka) / 1000 : 1 / 60); klatka = t;
        // koniec dojazdu: reszta bezwładności znika i od tej chwili nic już nie rusza kamery
        if (puszczona && performance.now() - puszczona > DOJAZD) { puszczona = 0; controls.enableDamping = false; controls.update(); zapisz(); dirty = true; }
        const moved = controls.update();
        // po puszczeniu i wygaszeniu bezwładności — z powrotem pełna gęstość pikseli, jedna ostra klatka
        if (koniecRuchu && !moved && !ruchKamery.current) { koniecRuchu = false; if (renderer.getPixelRatio() !== pikseleSpoczynek) { renderer.setPixelRatio(pikseleSpoczynek); dirty = true; } }
        if (dirty || moved) { dirty = false; renderer.render(scene, camera); }
      } catch { queueMicrotask(() => setFailed("error")); return; }
      raf = requestAnimationFrame(loop);
    };
    loop();
    const onResize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (w < 8 || h < 8) return;
      renderer.setSize(w, h); okno = poZmianieOkna(camera, okno, w, h, touched);
      if (!touched) apply(lastView);
      // zmiana rozmiaru czyści płótno, więc obraz od razu, bez pustej klatki
      dirty = false; renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(el);
    return () => {
      if (touched) zapisz();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      ro?.disconnect();
      scene.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry) m.geometry.dispose(); });
      envTex.dispose(); lampaCien(scene);
      renderer.dispose();
      el.innerHTML = "";
      sceneRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Inny program kadruje się od nowa; poprawka w kodzie i wymiana narzędzia zostawiają kamerę w spokoju. (Przed efektami, które kadrują.)
  useEffect(() => { if (innyProgram(zrodlo.current, source)) innyRef.current?.(); zrodlo.current = source; }, [source]);

  // Wymiana bryły narzędzia — bez dotykania renderera i kontekstu WebGL.
  useEffect(() => {
    const st = sceneRef.current; if (!st || failed) return;
    try {
      const geo = buildToolGeometry(tool, cuttingRadius(tool) * 2, 30, mode);
      st.tool.geometry.dispose();
      st.tool.geometry = geo; (st.tool.children[0] as THREE.Mesh).geometry = geo; znika.current.value.copy(gdzieZnika(geo, mode));
      if (mode === "mill") {
        st.tool.rotation.z = -(safe(tool.tiltB, 0, -90, 90) * Math.PI) / 180;
        st.tool.rotation.x = (safe(tool.tiltA, 0, -90, 90) * Math.PI) / 180;
      }
    } catch { /* wadliwa geometria nie może gasić podglądu */ }
  }, [tool, mode, failed, jakosc]);

  // Przebudowa toru narzędzia po zmianie programu, G00 albo kolorów. Każdy kawałek toru zna swoje
  // położenie na drodze programu (pathAt) — zakres widoczny (wykonany, ślad, narzędzie) to zakres rysowania.
  const pathAt = useRef<{ s: Float32Array; e: Float32Array } | null>(null);
  useEffect(() => {
    const st = sceneRef.current; if (!st || failed) return;
    if (st.path) { st.part.remove(st.path.obj); st.path.zwolnij(); st.path = null; }
    pathAt.current = null;
    const pts: number[] = []; const cols: number[] = []; const ps: number[] = []; const pe: number[] = [];
    const c = { rapid: new THREE.Color(ink("#F59E0B")), linear: new THREE.Color(ink("#22C55E")), arc: new THREE.Color(ink("#38BDF8")) };
    const tc = new Map<string, THREE.Color>();
    let acc = 0;
    program.segments.forEach((sg, si) => {
      const len = lengths[si] ?? 0, s0 = acc; acc += len;
      if (sg.kind === "dwell") return;   // bez ruchu — nic do narysowania na torze 3D
      if (sg.kind === "rapid" && !rapid) return;
      let col = c[sg.kind];
      if (colorBy === "tool" && sg.kind !== "rapid") {
        const hex = toolColor(stateOf(program, sg)?.tool ?? null, isLight());
        col = tc.get(hex) ?? (tc.set(hex, new THREE.Color(hex)), tc.get(hex)!);
      }
      // proste dzielone co ~2 mm drogi — żeby wykonana część kończyła się tam, gdzie narzędzie
      const n = sg.kind === "arc" ? 32 : Math.min(64, Math.max(1, Math.ceil(len / 2)));
      for (let i = 0; i < n; i++) {
        const a = pointAt(sg, i / n), b = pointAt(sg, (i + 1) / n);
        pts.push(...toW(a, mode).toArray(), ...toW(b, mode).toArray());
        cols.push(...col.toArray(), ...col.toArray());
        ps.push(s0 + (len * i) / n); pe.push(s0 + (len * (i + 1)) / n);
      }
    });
    if (!pts.length) return;
    // gęsty program z CAM: tor przygaszony, żeby było widać powierzchnię detalu
    const tor = tor3d(Float32Array.from(pts), Float32Array.from(cols), program.segments.length > 2500 ? 0.3 : 0.9);
    tor.obj.visible = showPathRef.current;
    pathAt.current = { s: Float32Array.from(ps), e: Float32Array.from(pe) };
    st.path = tor;
    st.part.add(tor.obj);
    st.render();
  }, [program, mode, failed, lengths, rapid, colorBy]);

  // Widoczny zakres toru (cały / wykonany / ślad / bieżące narzędzie) — tylko zakres rysowania, bez przebudowy.
  // Efekt stoi po przebudowie toru i ma jej zależności: po nowym torze zakres liczy się w tej samej klatce.
  const total3d = useMemo(() => lengths.reduce((a, b) => a + b, 0), [lengths]);
  const toolSpan = useMemo(() => (pathMode === "tool" ? toolSpanAt(lengths, (i) => stateOf(program, program.segments[i])?.tool ?? null, progress) : null), [pathMode, lengths, program, progress]);
  useEffect(() => {
    const st = sceneRef.current, at = pathAt.current; if (!st || !st.path || !at) return;
    const w = pathWindow(pathMode, progress, total3d, toolSpan);
    const r = w.ghost ?? w.done;
    const n = at.s.length;
    let a = 0, b = -1;
    if (r) {
      while (a < n && at.e[a] <= r[0]) a++;
      b = a - 1;
      while (b + 1 < n && at.s[b + 1] < r[1]) b++;
    }
    st.path.okno(a, Math.max(0, b - a + 1));
    st.render();
  }, [pathMode, progress, total3d, toolSpan, program, mode, failed, lengths, rapid, colorBy]);

  // ubytek materiału + pozycja narzędzia
  useEffect(() => {
    const st = sceneRef.current; if (!st || failed) return;
    let broke = false;
    try {
    // nowa scena (inny tryb, motyw, jakość): bryły i kadr liczą się od nowa
    if (brylyDla.current !== st) { brylyDla.current = st; hmRef.current = null; walekRef.current = null; voxRef.current = null; cylRef.current = null; lastFrameKey.current = null; }
    const cut = program.segments.filter((s) => s.kind !== "rapid" && s.kind !== "dwell");
    // pozycja
    let acc = 0; let pos: Vec3 = program.segments[0]?.from ?? { x: 0, y: 0, z: 0 };
    let curSeg: Segment | null = program.segments[0] ?? null, curT = 0;
    let fxAng: Rot3 | null = null;   // kąty stołu do ustawienia kołyski (widok maszyny)
    program.segments.forEach((sg, i) => { const len = lengths[i]; const d = Math.min(1, Math.max(0, (progress - acc) / (len || 1))); if (d > 0) { pos = d < 1 ? pointAt(sg, d) : sg.to; curSeg = sg; curT = d; } acc += len; });
    if (multi && curSeg) {
      // 5 osi: oś narzędzia z kątów stołu. Widok detalu — pochylone narzędzie; widok maszyny — obraca się stół.
      const seg: Segment = curSeg;
      const fx = voxRef.current?.fx;
      if (machineView) {
        const ang = rotAt(seg, curT);
        const R = tableMat(kin, ang);
        st.part.quaternion.copy(machineQuat(R));
        fxAng = ang;
        if (fx) poseTrunnion(fx, kin, ang);
        st.tool.quaternion.identity();
        st.tool.position.copy(toW({ x: R[0] * pos.x + R[1] * pos.y + R[2] * pos.z, y: R[3] * pos.x + R[4] * pos.y + R[5] * pos.z, z: R[6] * pos.x + R[7] * pos.y + R[8] * pos.z }, mode));
      } else {
        const ax = axisAt(seg as PartSeg, curT);
        st.part.quaternion.identity();
        if (fx) poseTrunnion(fx, kin, null);
        st.tool.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), toW(ax, mode).normalize());
        st.tool.position.copy(toW(pos, mode));
      }
    } else {
      st.part.quaternion.identity();
      if (mode === "mill") st.tool.rotation.set((safe(tool.tiltA, 0, -90, 90) * Math.PI) / 180, 0, -(safe(tool.tiltB, 0, -90, 90) * Math.PI) / 180);
      st.tool.position.copy(toW(pos, mode));
    }

    // Dławienie: walec na 4. osi i bryła 4/5 osi odświeżają się co ~70 ms (pozycja narzędzia — co klatkę); płytka i wałek w każdej klatce.
    // Ostatni stan zawsze się dorysuje (zegar końcowy), więc po pauzie widok jest aktualny.
    const now = performance.now();
    const sameRun = multi ? voxRef.current && progress >= voxRef.current.progress : isCyl(setup, mode) && cylRef.current && progress >= cylRef.current.progress;
    if (sameRun && now - lastMeshT.current < 70) {
      if (!trailT.current) trailT.current = setTimeout(() => { trailT.current = null; lastMeshT.current = 0; setMeshTick((t) => t + 1); }, 80);
      st.render();
      return;
    }
    lastMeshT.current = now;

    let obj: THREE.Object3D | null = null;
    let fresh = true;
    if (!multi && voxRef.current) { if (voxRef.current.fx) disposeTrunnion(st.scene, voxRef.current.fx); voxRef.current = null; }
    if (isCyl(setup, mode)) {
      const key = JSON.stringify([source, setup.stock, Object.entries(setup.tools).map(([n, t]) => [n, t.kind, t.d, t.corner])]);
      let c = cylRef.current;
      if (!c || c.key !== key || progress < c.progress) {
        const meta = cylMeta(setup, gridMax());
        c = { key, h: cylInit(meta), meta, progress: 0, geo: null, group: null };
      }
      if (progress > c.progress) { carveCyl(c.h, c.meta, program, lengths, setup, c.progress, progress); c.progress = progress; }
      cylRef.current = c;
      if (c.geo && c.group && st.stock && c.group.parent === st.stock) {
        const attr = c.geo.getAttribute("position") as THREE.BufferAttribute;
        cylUpdate(attr.array as Float32Array, c.geo.userData.map as Int32Array, c.h, c.meta);
        attr.needsUpdate = true; c.geo.computeVertexNormals();
        fresh = false;
      } else {
        const mg = cylMesh(c.h, c.meta);
        const geo = new THREE.BufferGeometry();
        const attr = new THREE.BufferAttribute(mg.pos, 3); attr.setUsage(THREE.DynamicDrawUsage);
        geo.setAttribute("position", attr); geo.setIndex(mg.idx); geo.computeVertexNormals(); geo.userData.map = mg.map; obrobiona(geo);
        const g = new THREE.Group(), walec = new THREE.Mesh(geo, st.stockMat); walec.castShadow = walec.receiveShadow = true; g.add(walec);
        // uchwyt obraca się razem z detalem
        const fx = fixtureOf(setup), dlK = 26, chwyt = Math.max(6, fx.grip);
        const uch = uchwyt3d({ x: fx.x0 + fx.grip, chwyt, R: fx.R, jawR: fx.jawR, bodyR: fx.jawR + 13, bodyLen: dlK });
        uch.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; }); g.add(uch);
        // oś walca leży na wysokości axisZ — grupa stoi na osi, więc obrót stołu to obrót grupy wokół X
        g.position.y = c.meta.axisZ;
        // kieł konika nie obraca się ze stołem — osobny obiekt w grupie zewnętrznej
        const outer = new THREE.Group(); outer.add(g);
        if (fx.tail) {
          const tm = new THREE.MeshStandardMaterial({ ...WYGLAD_OPRZYRZAD, color: 0x6b7280 });
          const cone = new THREE.Mesh(new THREE.ConeGeometry(fx.tail.r * 0.6, 14, 32), tm);
          cone.rotation.z = Math.PI / 2; cone.position.set(fx.x1 + 7, c.meta.axisZ, 0); outer.add(cone);
          const quill = new THREE.Mesh(new THREE.CylinderGeometry(fx.tail.r, fx.tail.r, fx.tail.x1 - fx.tail.x0 - 14, 32), tm);
          quill.rotation.z = Math.PI / 2; quill.position.set((fx.tail.x0 + 14 + fx.tail.x1) / 2, c.meta.axisZ, 0); outer.add(quill);
        }
        c.geo = geo; c.group = g; obj = outer;
        if (key !== lastFrameKey.current) {
          lastFrameKey.current = key;
          const Rk = fx.jawR + 13, xk = fx.x0 + fx.grip - chwyt - dlK, xp = fx.tail ? fx.tail.x1 : fx.x1, y = c.meta.axisZ;
          frameRef.current?.(new THREE.Box3(new THREE.Vector3(xk, y - Rk, -Rk), new THREE.Vector3(xp, y + Rk, Rk)), y - Rk - 3);
        }
      }
      // obrót stołu A (prawoskrętnie wokół +X maszyny = wokół +X świata)
      const grp = c.group; if (grp) grp.rotation.x = (angleAt(program, lengths, progress) * Math.PI) / 180;
    } else if (multi) {
      const key = JSON.stringify([source, kin, setup.stock, Object.entries(setup.tools).map(([n, t]) => [n, t.kind, t.d, t.corner, t.len, t.angle])]);
      let v = voxRef.current;
      if (!v || v.key !== key || progress < v.progress) {
        const boxes = stockBoxes(program, cut.length ? cut : program.segments, setup);
        const box = boxes.length ? boxes.reduce((a, b) => ({ ...a, x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1), y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1), top: Math.max(a.top, b.top), bottom: Math.min(a.bottom, b.bottom) }))
          : { x0: -25, x1: 25, y0: -25, y1: 25, top: 0, bottom: -25, origin: { x: 0, y: 0, z: 0 } };
        const meta = voxMeta(box, voxBudget());
        if (v?.group) for (const m of v.meshes.values()) m.geometry.dispose();
        const prevFx = v?.fx ?? null;
        v = { key, f: voxInit(meta, box), meta, progress: 0, dirty: allChunks(meta), meshes: new Map(), group: null, fx: prevFx };
        // mocowanie: stół uchylny (kołyska A/B + stół C) albo 4. oś A (konik z tarczą) — patrz makeTrunnion
        const g = new THREE.Group();
        if (v.fx) disposeTrunnion(st.scene, v.fx);
        const fx = makeTrunnion(kin, box, g);
        st.scene.add(fx.fixed); if (fx.cradle) st.scene.add(fx.cradle);
        poseTrunnion(fx, kin, fxAng);
        v.fx = fx;
        if (v.key !== lastFrameKey.current) {
          lastFrameKey.current = v.key;
          const bb = new THREE.Box3().setFromObject(fx.fixed).expandByObject(fx.cradle ?? fx.fixed); bb.max.y = Math.max(bb.max.y, box.top + 40);
          frameRef.current?.(bb, fx.floorY - 0.5);
        }
        v.group = g; obj = g;
      } else fresh = false;
      if (progress > v.progress) {
        // porcja ~25 ms na klatkę — skok na koniec długiego programu nie zamraża strony
        v.progress = voxCarve(v.f, v.meta, program.segments as PartSeg[], lengths, program, setup, v.progress, progress, v.dirty, performance.now() + 25);
        if (v.progress < progress && !trailT.current) trailT.current = setTimeout(() => { trailT.current = null; lastMeshT.current = 0; setMeshTick((t) => t + 1); }, 0);
      }
      // w trakcie liczenia porcjami siatka odświeża się co ~200 ms, na końcu — zawsze
      const carving = v.progress < progress;
      if (carving && v.meshes.size && performance.now() - voxMeshT.current < 200) { voxRef.current = v; st.render(); return; }
      voxMeshT.current = performance.now();
      for (const k of v.dirty) {
        const old = v.meshes.get(k);
        if (old) { v.group!.remove(old); old.geometry.dispose(); v.meshes.delete(k); }
        const cm = voxChunkMesh(v.f, v.meta, k);
        if (!cm) continue;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(cm.pos, 3));
        geo.setAttribute("normal", new THREE.BufferAttribute(cm.nrm, 3));
        geo.setIndex(new THREE.BufferAttribute(cm.idx, 1));
        const mesh = new THREE.Mesh(obrobiona(geo), st.stockMat); mesh.castShadow = mesh.receiveShadow = true;
        v.group!.add(mesh); v.meshes.set(k, mesh);
      }
      v.dirty.clear();
      voxRef.current = v;
    } else if (mode === "mill") {
      if (cut.length) {
        const key = JSON.stringify([source, setup.stock, Object.entries(setup.tools).map(([n, t]) => [n, t.kind, t.d, t.corner])]);
        let buf = hmRef.current;
        if (!buf || buf.key !== key || progress < buf.progress) {
          const boxes = stockBoxes(program, cut, setup), nowe = !buf || buf.key !== key;
          buf?.parts.forEach((p) => p.zwolnij());
          const parts = boxes.map((b) => { const m = millMeta(b, boxes.length, gridMax()); return new PlytkaMapy(new Float32Array((m.nx + 1) * (m.ny + 1)).fill(m.top), ostre(m), m); });
          buf = { key, parts, progress: 0 };
          const g = new THREE.Group();
          for (const p of parts) { const q = new THREE.Mesh(p.geo, st.stockMat); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; g.add(q, new THREE.Mesh(p.spod, st.spodMat)); }
          obj = g;
          if (nowe && parts.length) {
            const bb = new THREE.Box3(); parts.forEach((p) => bb.union(p.geo.boundingBox!));
            // miejsce na narzędzie: słupek nad środkiem detalu
            const c = bb.getCenter(new THREE.Vector3()), t = Math.min(64, Math.max(26, program.bounds.max.z - bb.max.y + 12)); // wierzchołek narzędzia widać też na wysokości bezpiecznej
            frameRef.current?.(bb, bb.min.y - 0.05, [...naroza(bb), new THREE.Vector3(c.x - 10, bb.max.y + t, c.z), new THREE.Vector3(c.x + 10, bb.max.y + t, c.z)]);
          }
        } else fresh = false;
        if (progress > buf.progress) {
          // porcja ~25 ms na klatkę (pierwszy detal wyznacza, dokąd doszło; reszta dociąga do tego miejsca)
          let reach = progress;
          buf.parts.forEach((p, k) => { reach = carve(p.h, p.m, program, lengths, setup, mode, buf!.progress, reach, k === 0 ? performance.now() + 25 : Infinity, p.os); });
          buf.progress = reach;
          if (reach < progress && !trailT.current) trailT.current = setTimeout(() => { trailT.current = null; lastMeshT.current = 0; setMeshTick((t) => t + 1); }, 0);
        }
        buf.parts.forEach((p) => p.aktualizuj());
        hmRef.current = buf;
      }
    } else {
      const pr = latheProfileCached(latheRef, program, program.segments, lengths, progress, setup), petle = pr ? zarysWalka(pr) : [];
      const w = (walekRef.current ??= new WalekProfilu(window.innerWidth < 900 ? 96 : 144));
      if (w.aktualizuj(petle)) {
        if (st.stock?.userData.walek === w) fresh = false;
        else { const q = new THREE.Mesh(w.geo, st.stockMat); q.userData.walek = w; q.castShadow = q.receiveShadow = true; q.frustumCulled = false; obj = q; }
      }
    }
    if (fresh) {
      if (st.stock) { st.part.remove(st.stock); disposeTree(st.stock); st.stock = null; }
      if (obj) {
        st.stock = obj;
        st.part.add(obj);
      }
    }

    // zarys gwintu w otworach — przebudowa tylko, gdy zmienił się zestaw lub głębokość otworów
    if (mode === "mill" && !multi) {
      const holes = threadHoles(program, lengths, progress, setup, mode);
      const hk = JSON.stringify(holes.map((h) => [h.x.toFixed(2), h.y.toFixed(2), h.bottom.toFixed(1), h.r.toFixed(2)]));
      if (hk !== threadKey.current || !st.threads !== !holes.length) {
        threadKey.current = hk;
        if (st.threads) { st.part.remove(st.threads); disposeTree(st.threads); st.threads = null; }
        const tg = holes.length ? threadGroup(holes) : null;
        if (tg) { st.threads = tg; st.part.add(tg); }
      }
    } else if (st.threads) { st.part.remove(st.threads); disposeTree(st.threads); st.threads = null; threadKey.current = ""; }
    st.render();
    } catch { broke = true; }
    if (broke) queueMicrotask(() => setFailed("error"));
  }, [program, lengths, progress, mode, toolD, setup, tool, failed, source, meshTick, multi, machineView, kin]);
  useEffect(() => () => { if (trailT.current) clearTimeout(trailT.current); }, []);

  // Materiał półfabrykatu (ustawienie albo komentarz programu) — kolor i połysk bez przebudowy sceny.
  useEffect(() => {
    const st = sceneRef.current; if (!st) return;
    const w = WYGLAD[material];
    st.stockMat.color.setHex(w.color); st.stockMat.metalness = w.metalness; st.stockMat.roughness = w.roughness;
    st.render();
  }, [material]);

  // Eksport bryły półfabrykatu po obróbce (mapa wysokości / profil) do STL w milimetrach.
  useEffect(() => {
    if (!onApi) return;
    onApi({
      exportStl: () => {
        const st = sceneRef.current; if (!st?.stock) return null;
        // walec na 4. osi: tylko detal, bez uchwytu i konika
        const cg = cylRef.current?.group;
        const target = cg && cg.parent === st.stock ? cg.children[0] : st.stock;
        const text = new STLExporter().parse(target, { binary: false }) as string;
        return new Blob([text], { type: "model/stl" });
      },
    });
    return () => onApi(null);
  }, [onApi]);

  // „Materiał” wył. — chowamy bryłę półfabrykatu, zostaje tor i narzędzie (jak warstwa materiału w 2D)
  useEffect(() => {
    showStockRef.current = showStock;
    const st = sceneRef.current; if (!st) return;
    st.stockMat.visible = st.spodMat.visible = showStock;
    st.render();
  }, [showStock]);

  useEffect(() => {
    showPathRef.current = showPath;
    const st = sceneRef.current; if (!st) return;
    if (st.path) st.path.obj.visible = showPath;
    st.render();
  }, [showPath]);

  const toggleGhost = () => {
    const st = sceneRef.current; if (!st) return;
    const next = !ghost;
    setGhost(next);
    st.stockMat.transparent = next;
    st.stockMat.opacity = next ? 0.28 : 1;
    st.stockMat.depthWrite = !next;
    st.stockMat.needsUpdate = true;
    st.render();
  };

  const setView = (v: "iso" | "top" | "front" | "side" | "fit") => {
    const api = viewApi.current; if (api) api(v);
  };

  // Podziałka współrzędnych w 3D: liczby wzdłuż osi (co „ładny” krok), w układzie G-kodu.
  useEffect(() => {
    const st = sceneRef.current; if (!st) return;
    const old = st.scene.getObjectByName("ticks");
    if (old) { st.scene.remove(old); old.traverse((o) => { const m = (o as THREE.Sprite).material as THREE.SpriteMaterial | undefined; if (m) { m.map?.dispose(); m.dispose(); } }); }
    if (ticks) {
      const b = parsed.bounds, g = new THREE.Group(); g.name = "ticks";
      const span = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z, 10);
      const raw = span / 10, p10 = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((k) => k * p10).find((v) => v >= raw) ?? 10 * p10;
      const add = (txt: string, v: THREE.Vector3, col: string) => { const sp = makeLabel(txt, v, col, 0.55); g.add(sp); };
      const range = (a: number, c: number) => { const out: number[] = []; for (let v = Math.ceil(a / step) * step; v <= c + 1e-6; v += step) out.push(Math.round(v * 1000) / 1000); return out; };
      if (mode === "mill") {
        for (const x of range(Math.min(0, b.min.x), b.max.x)) if (x !== 0) add(`${x}`, new THREE.Vector3(x, 0, 4), "#FCA5A5");
        for (const y of range(Math.min(0, b.min.y), b.max.y)) if (y !== 0) add(`${y}`, new THREE.Vector3(-4, 0, -y), "#86EFAC");
        for (const z of range(Math.min(0, b.min.z), Math.max(0, b.max.z))) if (z !== 0) add(`${z}`, new THREE.Vector3(-4, z, 4), "#7DD3FC");
      } else {
        for (const z of range(Math.min(0, b.min.z), Math.max(0, b.max.z))) if (z !== 0) add(`${z}`, new THREE.Vector3(z, -4, 0), "#7DD3FC");
        for (const x of range(0, b.max.x)) if (x !== 0) add(`⌀${Math.round(x * 2 * 1000) / 1000}`, new THREE.Vector3(4, x, 0), "#FCA5A5");
      }
      st.scene.add(g);
    }
    st.render();
  }, [ticks, parsed, mode]);

  // Tokarka: uchwyt trójszczękowy za końcem wysięgu pręta (oś obrotu wzdłuż X świata).
  useEffect(() => {
    const st = sceneRef.current; if (!st) return;
    const old = st.scene.getObjectByName("chuck");
    if (old) { st.scene.remove(old); disposeTree(old); }
    if (mode === "lathe") {
      const pr = initLatheProfile(program, program.segments, setup);
      if (pr) {
        const ch = latheChuck(pr, program.segments, setup.stock.auto), dlK = 26, x0 = ch.zFace - ch.jawLen;
        const g = uchwyt3d({ x: ch.zFace, chwyt: ch.jawLen, R: ch.R0, jawR: ch.jawR, bodyR: ch.bodyR, bodyLen: dlK }); g.name = "chuck";
        // pręt od końca liczonego profilu przez szczęki do otworu uchwytu
        const pret = new THREE.CylinderGeometry(ch.R0, ch.R0, pr.z0 - x0 + 14, 96, 1, true); pret.rotateZ(Math.PI / 2); pret.translate((pr.z0 + x0 - 14) / 2, 0, 0);
        g.add(new THREE.Mesh(pret, st.stockMat));
        g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = o.receiveShadow = true; } });
        st.scene.add(g);
        const bb = new THREE.Box3(new THREE.Vector3(x0 - dlK, -ch.bodyR, -ch.bodyR), new THREE.Vector3(Math.max(pr.z1, 0) + 2, ch.bodyR, ch.bodyR)), koniec = Math.max(pr.z1, 0);
        const okr = (x: number, r: number) => Array.from({ length: 12 }, (_, i) => new THREE.Vector3(x, r * Math.cos((i * Math.PI) / 6), r * Math.sin((i * Math.PI) / 6)));
        // miejsce na nóż: nad czołem i kawałek za nim
        frameRef.current?.(bb, -ch.bodyR - 3, [...okr(x0 - dlK, ch.bodyR), ...okr(x0, ch.bodyR), ...okr(koniec, ch.R0), new THREE.Vector3(koniec + 18, ch.R0 + 26, 0), new THREE.Vector3(koniec + Math.min(84, bb.getSize(new THREE.Vector3()).length() * 0.25), 0, 0)]);
      }
    }
    st.render();
  }, [mode, program, setup]);

  // Znacznik zera aktywnego układu (G54–G59/G54.1/G505 + G52 + G92 + TRANS): osie 12 mm i etykieta.
  useEffect(() => {
    const st = sceneRef.current; if (!st) return;
    const old = st.scene.getObjectByName("zero");
    if (old) { st.scene.remove(old); old.traverse((o) => { const m = (o as THREE.Sprite).material as THREE.SpriteMaterial | undefined; if (m?.map) { m.map.dispose(); m.dispose(); } }); }
    if (zeroMark) {
      const g = new THREE.Group(); g.name = "zero";
      // Mapowanie jak dla toru: frezarka (x, z, −y), tokarka (z, x, 0).
      const p = mode === "mill" ? new THREE.Vector3(zeroMark.x, zeroMark.z, -zeroMark.y) : new THREE.Vector3(zeroMark.z, zeroMark.x, 0);
      const ax = new THREE.AxesHelper(12); ax.position.copy(p); g.add(ax);
      g.add(makeLabel("zero układu", p.clone().add(new THREE.Vector3(0, 6, 0)), "#FBBF24", 0.55));
      st.scene.add(g);
    }
    st.render();
  }, [zeroMark, mode]);

  // wymiary 3D: punkty, linia i opis odległości (stały rozmiar na ekranie, zawsze na wierzchu)
  useEffect(() => {
    const st = sceneRef.current; if (!st || failed) return;
    if (measGrp.current) {
      st.part.remove(measGrp.current);
      measGrp.current.traverse((o) => {
        const m = o as THREE.Mesh; m.geometry?.dispose();
        const mat = m.material as (THREE.Material & { map?: THREE.Texture | null }) | undefined;
        mat?.map?.dispose(); mat?.dispose();
      });
      measGrp.current = null;
    }
    if (!meas.length && !picks.length) { st.render(); return; }
    const g = new THREE.Group(); g.renderOrder = 999;
    const YEL = isLight() ? 0xa16207 : 0xfacc15;
    const V = (p: P3) => new THREE.Vector3(p.x, p.y, p.z);
    const lineMat = new THREE.LineBasicMaterial({ color: YEL, depthTest: false, transparent: true });
    const dashMat = new THREE.LineDashedMaterial({ color: YEL, depthTest: false, transparent: true, dashSize: 1.5, gapSize: 1.2, opacity: 0.8 });
    const line = (pts: P3[], dashed = false, loop = false) => {
      const lg = new THREE.BufferGeometry().setFromPoints(pts.map(V));
      const o = loop ? new THREE.LineLoop(lg, lineMat) : new THREE.Line(lg, dashed ? dashMat : lineMat);
      if (dashed) o.computeLineDistances();
      o.renderOrder = 999; g.add(o);
    };
    const dots: number[] = [];
    const dot = (p: P3) => dots.push(p.x, p.y, p.z);
    const lathe = mode === "lathe";
    for (const m of meas) {
      const t = m3Text(m, lathe);
      let at: P3;
      if (m.kind === "dist") {
        const r = distOf(m.a, m.b);
        dot(m.a.p); dot(m.b.p);
        if (r.par) { line([m.a.p, r.foot]); if (v3.len(v3.sub(r.foot, m.b.p)) > 1e-3) line([r.foot, m.b.p], true); at = v3.mul(v3.add(m.a.p, r.foot), 0.5); }
        else { line([m.a.p, m.b.p]); at = v3.mul(v3.add(m.a.p, m.b.p), 0.5); }
      } else if (m.kind === "ang") {
        const L = Math.max(4, v3.len(v3.sub(m.b.p, m.a.p)) * 0.35);
        dot(m.a.p); dot(m.b.p);
        line([m.a.p, v3.add(m.a.p, v3.mul(m.a.n, L))]); line([m.b.p, v3.add(m.b.p, v3.mul(m.b.n, L))]);
        line([m.a.p, m.b.p], true);
        at = v3.mul(v3.add(v3.add(m.a.p, v3.mul(m.a.n, L)), v3.add(m.b.p, v3.mul(m.b.n, L))), 0.5);
      } else {
        // okrąg w płaszczyźnie prostopadłej do osi + krzyż w środku
        const u = v3.unit(Math.abs(m.ax.y) < 0.9 ? v3.cross(m.ax, { x: 0, y: 1, z: 0 }) : v3.cross(m.ax, { x: 1, y: 0, z: 0 }));
        const w = v3.cross(m.ax, u);
        const ring: P3[] = [];
        for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; ring.push(v3.add(m.c, v3.add(v3.mul(u, m.r * Math.cos(a)), v3.mul(w, m.r * Math.sin(a))))); }
        line(ring, false, true);
        const k = Math.max(1, m.r * 0.25);
        line([v3.add(m.c, v3.mul(u, -k)), v3.add(m.c, v3.mul(u, k))]); line([v3.add(m.c, v3.mul(w, -k)), v3.add(m.c, v3.mul(w, k))]);
        line([v3.add(m.c, v3.mul(u, -m.r)), v3.add(m.c, v3.mul(u, m.r))], true);
        for (const p of m.pts) dot(p);
        at = v3.add(m.c, v3.mul(u, m.r));
      }
      g.add(screenLabel(t.main, V(at)));
    }
    for (const p of picks) dot(p.p);
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: YEL, size: 8, sizeAttenuation: false, depthTest: false, transparent: true }));
    pts.renderOrder = 1000; g.add(pts);
    st.part.add(g); measGrp.current = g;
    st.render();
  }, [meas, picks, mode, failed]);

  if (failed) {
    return (
      <div className="sim-3d-fallback">
        <strong>Widok 3D jest niedostępny w tej przeglądarce.</strong>
        {failed === "no-webgl" ? (
          <p>Przeglądarka nie udostępnia WebGL. W Brave sprawdź <code className="inline-code">brave://settings/system</code> i włącz akcelerację sprzętową, albo obniż poziom Shields dla tej strony. Symulacja 2D działa niezależnie i pokazuje ten sam tor.</p>
        ) : (
          <p>Renderowanie zostało przerwane. Spróbuj odświeżyć stronę albo zmniejszyć złożoność programu. Symulacja 2D działa niezależnie.</p>
        )}
      </div>
    );
  }

  return (
    <div className={fill ? "grid h-full" : "grid gap-1"}>
      <div className={`view3d ${fill ? "is-fill" : ""}`}>
        <div ref={mountRef} className="sim-canvas sim-canvas-3d" style={fill ? { height: "100%" } : { height: 360 }} />
        {/* telefon: jedno menu „Widok” zamiast rzędu przycisków na całą szerokość */}
        <details className="view3d-menu">
          <summary aria-label="Widok 3D">Widok ▾</summary>
          <div className="view3d-pop">
            {([["iso", "Izometria"], ["top", "Z góry"], ["front", "Z przodu"], ["side", "Z boku"], ["fit", "Dopasuj"]] as const).map(([k, l]) => (
              <button key={k} onClick={(e) => { setView(k); (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open"); }}>{l}</button>
            ))}
            <button onClick={toggleGhost} aria-pressed={ghost}>{ghost ? "Materiał pełny" : "Materiał przezroczysty"}</button>
            {multi && <button onClick={() => setMachineView((v) => !v)} aria-pressed={machineView}>{machineView ? "Detal nieruchomy, narzędzie pochylone" : "Ruch stołu (jak na maszynie)"}</button>}
            {onTogglePath && <button onClick={onTogglePath} aria-pressed={!showPath}>{showPath ? "Ukryj tor narzędzia" : "Pokaż tor narzędzia"}</button>}
            <button onClick={(e) => { setMeasure((v) => !v); (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open"); }} aria-pressed={measure}>{measure ? "Zakończ pomiar" : "Pomiar (odległość, kąt, ⌀)"}</button>
          </div>
        </details>
        <div className="view3d-bar">
          {([["iso", "Izo"], ["top", "Góra"], ["front", "Przód"], ["side", "Bok"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setView(k)}>{l}</button>
          ))}
          <button onClick={() => setView("fit")} title="Dopasuj widok">Dopasuj</button>
          <button onClick={toggleGhost} aria-pressed={ghost} title="Półfabrykat półprzezroczysty — widać gotowy detal w jego wnętrzu">
            Przezroczysty
          </button>
          {multi && <button onClick={() => setMachineView((v) => !v)} aria-pressed={machineView} title="Widok maszyny stół–stół: obraca się detal, wrzeciono stoi pionowo">Stół</button>}
          {onTogglePath && <button onClick={onTogglePath} aria-pressed={showPath} title="Tor narzędzia na podglądzie">Tor</button>}
          <button onClick={() => setMeasure((v) => !v)} aria-pressed={measure} title="Pomiar jak w CAD: odległość ścian (prostopadle), kąt między ścianami, średnica z 3 punktów; obracanie widoku działa dalej">Miara</button>
        </div>
        {(measure || meas.length > 0) && (
          <div className="m3d" aria-live="polite">
            {measure && (
              <div className="m3d-tools" role="tablist" aria-label="Rodzaj pomiaru">
                {([["dist", "Odległość"], ["ang", "Kąt ścian"], ["circ", "⌀ z 3 pkt"]] as const).map(([k, l]) => (
                  <button key={k} type="button" role="tab" aria-selected={tool3 === k} onClick={() => { setTool3(k); setPicks([]); }}>{l}</button>
                ))}
              </div>
            )}
            {meas.map((m, i) => {
              const t = m3Text(m, mode === "lathe");
              return <div key={i} className="m3d-row"><b>{i + 1}.</b> <span className="m3d-l">{t.main}</span> <span>{t.sub}</span></div>;
            })}
            {measure && <div className="m3d-row m3d-hint">{tool3 === "circ"
              ? `Wskaż 3 punkty na krawędzi albo ściance otworu (${picks.length}/3)`
              : tool3 === "ang" ? (picks.length ? "Druga ściana" : "Pierwsza ściana")
              : picks.length ? "Drugi punkt / ściana (równoległa — wymiar prostopadły)" : "Punkt na ścianie albo środek zmierzonego okręgu"}</div>}
            <div className="m3d-act">
              {(meas.length > 0 || picks.length > 0) && <button type="button" onClick={() => { setMeas([]); setPicks([]); }}>Wyczyść</button>}
              {measure && <button type="button" onClick={() => { setMeasure(false); setPicks([]); }}>Zakończ</button>}
            </div>
          </div>
        )}
      </div>
      {!fill && hint && <p className="text-xs text-muted">Obracaj palcem lub myszą, przybliżaj szczypcami. Widok jest zsynchronizowany z symulacją 2D — sterowanie znajdziesz powyżej.</p>}
    </div>
  );
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

type Widok3 = "iso" | "top" | "front" | "side" | "fit";
/** Osie układu programu w scenie (three: Y w górę): frezarka X, Y od patrzącego, Z w górę; tokarka Z wzdłuż wałka, X w górę. */
const OSIE: Record<SimMode, { n: string; kier: [number, number, number]; kolor: string }[]> = {
  mill: [{ n: "X", kier: [1, 0, 0], kolor: "#EF4444" }, { n: "Y", kier: [0, 0, -1], kolor: "#22C55E" }, { n: "Z", kier: [0, 1, 0], kolor: "#38BDF8" }],
  lathe: [{ n: "Z", kier: [1, 0, 0], kolor: "#38BDF8" }, { n: "X", kier: [0, 1, 0], kolor: "#EF4444" }],
};
const naroza = (b: THREE.Box3) => [b.min.x, b.max.x].flatMap((x) => [b.min.y, b.max.y].flatMap((y) => [b.min.z, b.max.z].map((z) => new THREE.Vector3(x, y, z))));
/** Od jakiej wysokości oprawka (grupa 1) zaczyna gasnąć i gdzie znika; chwyt narzędzia pod oprawką ER (104,8 mm) zostaje cały. */
function gdzieZnika(g: THREE.BufferGeometry, mode: SimMode): THREE.Vector3 {
  const y = g.getAttribute("position"); let a = Infinity, b = -Infinity;
  for (const q of g.groups) if (q.materialIndex === 1) for (let i = q.start; i < q.start + q.count; i++) { const v = y.getY(i); if (v < a) a = v; if (v > b) b = v; }
  if (b <= a) return new THREE.Vector3(1e5, 1e6, 1e6);
  a = Math.max(a, b - 104.8); const er = b - a > 104;
  if (!er && mode === "mill") return new THREE.Vector3(b - 30, b - 3, 1e6); // głowica: korpus cały, gaśnie tylko trzpień
  // głębia oprawki ER kończy się pod kołnierzem (48,8 mm)
  return new THREE.Vector3(a + Math.min(20, (b - a) * 0.35), a + Math.min(46, (b - a) * 0.9), er ? a + 48.81 : 1e6);
}
/** Mapa cieni zajmuje pamięć karty graficznej także po usunięciu sceny. */
const lampaCien = (s: THREE.Scene) => s.traverse((o) => { const l = o as THREE.DirectionalLight; if (l.isDirectionalLight) l.shadow.dispose(); });
/** Bryły bez rozróżnienia powierzchni surowej i obrobionej: cała powierzchnia jak obrobiona. */
const obrobiona = (g: THREE.BufferGeometry) => { const n = g.getAttribute("position").count, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) a[i * 2] = 1; g.setAttribute("aS", new THREE.BufferAttribute(a, 2)); return g; };

/** Napis z płótna w kolorach takich, jak narysowane (bez tego wychodzą wyblakłe). */
const napis = (cv: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };

function makeLabel(text: string, pos: THREE.Vector3, color: string, size = 1) {
  // płótno dopasowane do długości tekstu — liczby podziałki mają po kilka znaków
  const w = Math.max(64, 28 * text.length + 16);
  const cv = document.createElement("canvas"); cv.width = w; cv.height = 64;
  const c = cv.getContext("2d")!;
  c.fillStyle = ink(color); c.font = mono(44, "bold"); c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(text, w / 2, 32);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: napis(cv), transparent: true, depthTest: false }));
  sp.position.copy(pos); sp.scale.set(9 * size * (w / 64), 9 * size, 1);
  return sp;
}

/** Zabezpiecza wartość liczbową przed NaN i wartościami spoza sensownego zakresu —
    wadliwa geometria potrafi wywrócić sterownik GPU. */
function safe(v: number, fallback: number, min = 0.01, max = 1e4) {
  return Number.isFinite(v) && v >= min && v <= max ? v : fallback;
}

/** Bryły narzędzi odwzorowujące rzeczywistą geometrię. */
function buildToolGeometry(tool: Tool, toolD: number, defLen: number, mode: SimMode): THREE.BufferGeometry {
  const g = buildToolGeometryRaw(tool, toolD, defLen, mode);
  // każda bryła ma grupy materiałów (0 — ostrze, 1 — oprawka, 2 — płytka): siatka narzędzia ma tablicę materiałów
  if (!g.groups.length) g.addGroup(0, g.index ? g.index.count : g.getAttribute("position").count, 0);
  return g;
}

/** Bryły z przypisanym materiałem → jedna siatka nieindeksowana z grupami (normalne zachowane). */
function zGrupami(czesci: [THREE.BufferGeometry, number][]): THREE.BufferGeometry {
  const ng = czesci.map(([g, m]) => { const n = g.index ? g.toNonIndexed() : g; if (!n.getAttribute("normal")) n.computeVertexNormals(); return [n, m] as const; });
  let cnt = 0; for (const [g] of ng) cnt += g.getAttribute("position").count;
  const pos = new Float32Array(cnt * 3), nor = new Float32Array(cnt * 3);
  const out = new THREE.BufferGeometry();
  let o = 0;
  for (const [g, m] of ng) {
    const c = g.getAttribute("position").count;
    pos.set(g.getAttribute("position").array as Float32Array, o * 3);
    nor.set(g.getAttribute("normal").array as Float32Array, o * 3);
    out.addGroup(o, c, m);
    o += c;
  }
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  return out;
}

function buildToolGeometryRaw(tool: Tool, toolD: number, defLen: number, mode: SimMode): THREE.BufferGeometry {
  if (mode === "lathe") return latheToolGeo(tool);
  const r = Math.max(0.15, safe(toolD, 10) / 2);
  const cut = Math.max(2, safe(tool.len, 30, 1, 400));
  const k = tool.kind;

  // frezy trzpieniowe (S2): bryła z rowkami wiórowymi wspólna z modelem w artykule, w oprawce ER (poglądowej)
  if (k === "endmill" || k === "ballnose" || k === "bullnose") {
    const fr = frezGeometria({
      d: r * 2, z: Math.max(1, Math.min(8, Math.round(safe(tool.flutes, 3, 1, 8)))), beta: 30,
      czolo: k === "ballnose" ? "kuliste" : k === "bullnose" ? "naroze" : "plaskie",
      re: safe(tool.corner, 1, 0.01, 50), lc: cut, szyjka: 0, chwyt: Math.max(8, r * 1.6),
    });
    const op = oprawkaER(r * 2);
    op.geometria.translate(0, fr.wysokosc, 0);
    return zGrupami([[fr.geometria, 0], [op.geometria, 1]]);
  }
  // pozostałe narzędzia frezarki (S3a): bryły z bryly.ts — te same co w artykułach
  const d = r * 2, z = (lo: number, hi: number, def: number) => Math.max(lo, Math.min(hi, Math.round(safe(tool.flutes, def, lo, hi))));
  const kat = (def: number) => Math.min(170, Math.max(30, safe(tool.angle, def, 30, 179)));
  let b: Bryla;
  switch (k) {
    case "chamfer": b = fazowy({ d, kat: kat(90), z: z(1, 4, 2) }); break;
    case "vbit": b = fazowy({ d, kat: kat(60), z: z(1, 4, 2), ostry: true }); break;
    case "facemill": b = glowica({ d: Math.max(20, d), z: z(2, 10, 5), kr: 45 }); break;
    case "tslot": b = tarczowy({ rodzaj: "teowy", d, b: Math.max(1, safe(tool.len, 6, 0.5, 60)), z: z(4, 12, 6) }); break;
    case "drill": b = wiertlo({ d, kat: kat(118), lc: cut }); break;
    case "spotdrill": b = nawiertak({ rodzaj: "nc", d, kat: kat(90) }); break;
    case "reamer": b = rozwiertak({ d, z: z(3, 8, 6), lc: cut }); break;
    case "tap": b = gwint({ rodzaj: "gwintownik", d, skok: Math.max(0.2, safe(tool.flutes, 1.5, 0.2, 12)), lc: cut, rowki: "srubowe" }); break;
    case "threadmill": b = gwint({ rodzaj: "frez", d, skok: Math.max(0.2, safe(tool.flutes, 1.5, 0.2, 12)), lc: cut }); break;
    default: b = frez({ d, z: z(1, 8, 4), beta: 30, czolo: "plaskie", lc: cut });
  }
  const MAT_IDX = { ostrze: 0, korpus: 1, plytka: 2 } as const;
  const czesci: [THREE.BufferGeometry, number][] = b.czesci.map(([g, m]) => [g, MAT_IDX[m]]);
  if (k === "facemill") {
    // trzpień frezarski nad korpusem głowicy (poglądowo)
    const t = new THREE.CylinderGeometry(r * 0.3, r * 0.3, 40, 32); t.translate(0, b.wysokosc + 20, 0);
    czesci.push([t, 1]);
  } else if (b.dChwytu) {
    const op = oprawkaER(b.dChwytu);
    op.geometria.translate(0, b.wysokosc, 0);
    czesci.push([op.geometria, 1]);
  }
  return zGrupami(czesci);
}

/** Nóż tokarski: płytka o kształcie ISO z oprawką, w płaszczyźnie ZX (three X = Z, three Y = X). */
function latheToolGeo(tool: Tool): THREE.BufferGeometry {
  const o = latheOutline(tool);
  const extrude = (pts: [number, number][], depth: number) => {
    const sh = new THREE.Shape();
    pts.forEach(([z, x], k) => (k ? sh.lineTo(z, x) : sh.moveTo(z, x)));
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
    g.translate(0, 0, -depth / 2);
    return g;
  };
  if (tool.kind === "turning" && o.holder) {
    // S2: nóż zewnętrzny jak model z artykułu — płytka z otworem (powierzchnia natarcia w z = 0), podkładka, dźwignia w otworze,
    // łeb oprawki pod gniazdem i trzonek 25 mm w głąb (pod osią, poza przedmiotem). Wymiary poza płytką poglądowe.
    const s = 4.76, t = 3.2;
    const naroza = o.insert.length > 6 ? o.insert.slice(-3) : o.insert;
    const ctr: [number, number] = [0, 0];
    for (const p of [o.insert[4] ?? o.insert[0], ...naroza]) { ctr[0] += p[0] / (naroza.length + 1); ctr[1] += p[1] / (naroza.length + 1); }
    const otw = 2.4;
    const bryla = (pts: [number, number][], z0: number, z1: number, hole?: number) => {
      const sh = new THREE.Shape(pts.map(([zz, xx]) => new THREE.Vector2(zz, xx)));
      if (hole) { const h = new THREE.Path(); h.absarc(ctr[0], ctr[1], hole, 0, Math.PI * 2, true); sh.holes.push(h); }
      const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false, curveSegments: 20 });
      g.translate(0, 0, z0);
      return g;
    };
    const plytka = bryla(o.insert, -s, 0, otw);
    const podkl = bryla(odsun(o.insert, -0.6), -s - t, -s, otw * 0.8);
    const pin = new THREE.CylinderGeometry(otw * 0.72, otw * 0.72, s + t - 0.6, 20); pin.rotateX(Math.PI / 2); pin.translate(ctr[0], ctr[1], -(s + t) / 2 - 0.3);
    const [h0, h1, h2, h3] = o.holder;
    const leb = bryla(otoczka([...odsun(o.insert, -1), ...(o.head ?? [h0, h1])]), -25, -s - t - 0.4);
    const trzonek = bryla([h0, h1, h2, h3], -25, 0);
    return zGrupami([[plytka, 2], [podkl, 1], [pin, 0], [leb, 1], [trzonek, 1]]);
  }
  // C1: wytaczak, przecinak i nóż do gwintów — bryły z modeli artykułów (noze.ts); obrys płytki wytaczaka z latheOutline
  const MAT_IDX = { ostrze: 0, korpus: 1, plytka: 2 } as const;
  const ksz = tool.shape ?? "D";
  const bryla = tool.kind === "boring" && (ksz === "C" || ksz === "D") ? wytaczak({ ksztalt: ksz, re: Math.max(0.05, tool.d), kr: tool.angle || 93, D: 12, L: 36 })
    : tool.kind === "grooving" ? przecinak({ w: tool.d > 0 ? tool.d : 3 })
      : tool.kind === "threading" ? nozGwint({ wewn: tool.tip === 6, kat: tool.angle || 60, pelny: false, P: 1.5, hV: 3 })
        : null;
  if (bryla) return zGrupami(bryla.czesci.map(([g, m]) => [g, MAT_IDX[m]]));
  // Płytka na przedzie, oprawka (trzonek albo wytaczak) cofnięta za płytkę — nie zasłania jej kształtu.
  const ins = extrude(o.insert, 4.8);
  if (!o.holder) return ins;
  const hold = extrude(o.holder, 7);
  hold.translate(0, 0, -6);
  return zGrupami([[ins, 2], [hold, 1]]);
}

/** Obrót stołu (macierz w osiach maszyny) jako kwaternion sceny: świat = T·R·Tᵀ, T: (x, y, z) → (x, z, −y). */
function machineQuat(R: number[]): THREE.Quaternion {
  // kolumny R w osiach maszyny → kolumny w świecie
  const col = (j: number) => new THREE.Vector3(R[j], R[6 + j], -R[3 + j]);
  const ex = col(0), ey = col(1), ez = col(2);           // obraz osi X, Y, Z maszyny
  // oś świata X = maszyna X, oś świata Y = maszyna Z, oś świata Z = −maszyna Y
  const m = new THREE.Matrix4().makeBasis(ex, ez, ey.clone().negate());
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

/** Stół 4/5 osi: `fixed` — podpory (nieruchome), `cradle` — kołyska A/B, `table` — stół C (w kołysce). */
type Trunnion = { fixed: THREE.Group; cradle: THREE.Group | null; table: THREE.Group | null; floorY: number };

/**
 * Model stołu uchylnego dla widoku maszyny. Oś pochylania (A wzdłuż X, B wzdłuż Y) i oś stołu C
 * przechodzą przez zero maszyny — tak jak w kinematyce symulatora. Przy samej osi A: konik z tarczą,
 * tarcza obraca się z detalem (dodana do `part`).
 */
function makeTrunnion(kin: Kin, box: { x0: number; x1: number; y0: number; y1: number; top: number; bottom: number }, part: THREE.Group): Trunnion {
  const steel = new THREE.MeshStandardMaterial({ ...WYGLAD_OPRZYRZAD });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2f3742, metalness: 0.4, roughness: 0.6 });
  const fixed = new THREE.Group(); fixed.name = "fx-fixed";
  // u — wzdłuż osi pochylania, v — w poprzek, w — w górę (oś Z maszyny)
  const BC = kin === "BC";
  const M = (u: number, v: number, w: number) => (BC ? new THREE.Vector3(v, w, -u) : new THREE.Vector3(u, w, -v));
  const block = (mat: THREE.Material, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number) => {
    const du = Math.abs(u1 - u0), dv = Math.abs(v1 - v0), dw = Math.abs(w1 - w0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(BC ? dv : du, dw, BC ? du : dv), mat);
    m.position.copy(M((u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2));
    return m;
  };
  const axisCyl = (mat: THREE.Material, r: number, u0: number, u1: number) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.abs(u1 - u0), 32), mat);
    if (BC) c.rotation.x = Math.PI / 2; else c.rotation.z = Math.PI / 2;
    c.position.copy(M((u0 + u1) / 2, 0, 0));
    return c;
  };
  if (kin === "A") {
    // 4. oś: wrzeciennik (nieruchomy) i tarcza na lewym czole detalu, oś obrotu wzdłuż X przez zero
    const Rp = 0.6 * Math.hypot(box.y1 - box.y0, box.top - box.bottom) + 6;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(Rp, Rp, 10, 64), steel);
    plate.rotation.z = Math.PI / 2; plate.position.set(box.x0 - 5.05, 0, 0);
    part.add(plate);
    const floor = -Rp - 22;
    fixed.add(block(dark, box.x0 - 58, box.x0 - 10.1, -Rp * 0.8, Rp * 0.8, floor, Rp * 0.7));
    fixed.add(block(dark, box.x0 - 70, box.x1 + 30, -Rp * 1.1, Rp * 1.1, floor - 8, floor));
    fixed.add(makeLabel("A", M(box.x0 - 34, 0, Rp * 0.7 + 8), "#FCA5A5", 1.1));
    return { fixed, cradle: null, table: null, floorY: floor - 8 };
  }
  // stół C: środek na osi obrotu (zero), promień obejmuje cały detal
  const corners = [[box.x0, box.y0], [box.x1, box.y0], [box.x0, box.y1], [box.x1, box.y1]];
  const R = Math.max(...corners.map(([x, y]) => Math.hypot(x, y))) + 6;
  const tTop = box.bottom - 0.05, tBot = tTop - 10;
  const table = new THREE.Group(); table.name = "fx-table";
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 10, 64), steel);
  disc.position.set(0, (tTop + tBot) / 2, 0); table.add(disc);
  // rowki teowe na stole — widać obrót C
  for (const k of [-1, 0, 1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(2 * R * 0.92 * Math.sqrt(1 - (k * 0.45) ** 2), 0.6, 3), dark); sl.position.set(0, tTop + 0.1, k * R * 0.45); table.add(sl); }
  table.add(makeLabel("C", new THREE.Vector3(R + 6, tTop + 2, 0), "#7DD3FC", 1.1));
  // kołyska: płyta pod stołem i dwie ścianki do osi pochylania (w = 0)
  const cradle = new THREE.Group(); cradle.name = "fx-cradle";
  const W = R + 6, pb = tBot - 14;
  cradle.add(block(steel, -W - 12, W + 12, -R * 0.75, R * 0.75, pb, tBot - 2));
  for (const sgn of [-1, 1]) cradle.add(block(steel, sgn * W, sgn * (W + 12), -R * 0.5, R * 0.5, pb, 12));
  cradle.add(table);
  // podpory z łożyskami osi pochylania i podstawa (nie ruszają się)
  const swing = Math.hypot(Math.abs(pb), R * 0.75) + 6, floor = -swing;
  for (const sgn of [-1, 1]) {
    fixed.add(block(dark, sgn * (W + 22), sgn * (W + 46), -R * 0.55, R * 0.55, floor, 22));
    fixed.add(axisCyl(steel, 9, sgn * (W + 12), sgn * (W + 22)));
  }
  fixed.add(block(dark, -(W + 46), W + 46, -R * 0.9, R * 0.9, floor - 10, floor));
  fixed.add(makeLabel(BC ? "B" : "A", M(W + 34, 0, 34), BC ? "#86EFAC" : "#FCA5A5", 1.1));
  return { fixed, cradle, table, floorY: floor - 10 };
}

/** Kołyska obrócona o A (albo B), stół w niej o C; null — położenie podstawowe (widok detalu). */
function poseTrunnion(fx: Trunnion, kin: Kin, ang: Rot3 | null) {
  if (!ang) { fx.cradle?.quaternion.identity(); fx.table?.quaternion.identity(); return; }
  fx.cradle?.quaternion.copy(machineQuat(kin === "BC" ? tableMat("BC", { b: ang.b, c: 0 }) : tableMat("A", { a: ang.a })));
  fx.table?.quaternion.copy(machineQuat(tableMat("AC", { a: 0, c: ang.c })));
}

function disposeTrunnion(scene: THREE.Scene, fx: Trunnion) {
  scene.remove(fx.fixed); disposeTree(fx.fixed);
  if (fx.cradle) { scene.remove(fx.cradle); disposeTree(fx.cradle); }
}

/** Budżet punktów siatki objętościowej — telefon oszczędnie, komputer gęściej. */
function voxBudget() {
  if (typeof window === "undefined") return 300_000;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (window.innerWidth < 900) return mem <= 4 ? 220_000 : 380_000;
  return mem < 8 ? 500_000 : 750_000;
}

/** G-kod: X w prawo, Y od siebie, Z w górę → three: X, Y(up)=Z, Z=-Y. Tokarka: Z wzdłuż osi obrotu → three X, X promień → three Y. */
function toW(p: Vec3, mode: SimMode) {
  return mode === "mill" ? new THREE.Vector3(p.x, p.z, -p.y) : new THREE.Vector3(p.z, p.x, 0);
}


function disposeTree(o: THREE.Object3D) {
  o.traverse((c) => {
    const m = c as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
  });
}

/**
 * Gwint jest powierzchnią z podcięciem, więc mapa wysokości go nie odwzoruje.
 * Dokładamy więc osobną geometrię: spiralę o zarysie gwintu w miejscu każdego
 * otworu obrobionego gwintownikiem albo frezem do gwintów.
 * Miejsca, średnice i głębokości liczy `threadHoles` (gwint3d.ts).
 */
function threadGroup(holes: ThreadHole[]) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ ...WYGLAD.stal, side: THREE.DoubleSide });
  // Ścianka gwintu: zarys piłowy 60° na obwodzie otworu, wtopiony w ściankę (od średnicy
  // rdzenia do średnicy nominalnej), z fazą linii śrubowej — wygląda jak prawdziwy gwint.
  for (const h of holes) {
    const depth = Math.max(0.5, h.top - h.bottom);
    const hDepth = Math.min(h.r * 0.35, 0.5413 * h.pitch);
    const rMin = Math.max(0.2, h.r - hDepth);
    const segA = 72, perPitch = 10;
    const segZ = Math.max(4, Math.min(1400, Math.round((depth / h.pitch) * perPitch)));
    const pos: number[] = [], idx: number[] = [];
    for (let j = 0; j <= segZ; j++) {
      const z = h.top - (j / segZ) * depth;
      for (let i = 0; i <= segA; i++) {
        const a = (i / segA) * Math.PI * 2;
        const ph = (((h.top - z) / h.pitch + i / segA) % 1 + 1) % 1;
        const tri = 1 - Math.abs(2 * ph - 1);
        const r = rMin + hDepth * tri;
        pos.push(h.x + r * Math.cos(a), z, -(h.y + r * Math.sin(a)));
      }
    }
    for (let j = 0; j < segZ; j++) for (let i = 0; i < segA; i++) {
      const a = j * (segA + 1) + i, b = a + 1, c = a + segA + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    group.add(new THREE.Mesh(g, mat));
  }
  return group;
}

/** Napis o stałym rozmiarze na ekranie (nie maleje przy oddalaniu), zawsze na wierzchu. */
function screenLabel(text: string, pos: THREE.Vector3) {
  const w = Math.max(96, 26 * text.length + 28);
  const cv = document.createElement("canvas"); cv.width = w; cv.height = 64;
  const c = cv.getContext("2d")!;
  const light = isLight();
  c.fillStyle = light ? "rgba(255,255,255,0.94)" : "rgba(5,7,10,0.88)"; c.fillRect(0, 0, w, 64);
  c.strokeStyle = light ? "rgba(161,98,7,0.7)" : "rgba(250,204,21,0.8)"; c.lineWidth = 3; c.strokeRect(1.5, 1.5, w - 3, 61);
  c.fillStyle = ink("#FACC15", light); c.font = mono(40, 600); c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(text, w / 2, 33);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: napis(cv), transparent: true, depthTest: false, sizeAttenuation: false }));
  const h = 0.03;
  sp.position.copy(pos); sp.scale.set(h * (w / 64), h, 1); sp.center.set(0.5, -0.25);
  sp.renderOrder = 1001;
  return sp;
}
