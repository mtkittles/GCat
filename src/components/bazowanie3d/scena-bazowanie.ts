/*
  Scena three.js modelu ustalania (Bazowanie3D.tsx). Ładowana dynamicznie, gdy model wchodzi w widok.
  Wszystko budowane w układzie CAD (X, Y w głąb, Z w górę) wewnątrz grupy `swiat` obróconej tak, że Z CAD = Y three.
  Render na żądanie; pętla animacji tylko przy włączonych ruchach.
*/
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BLOK, bladRozstawu, piny, ROZSTAW, wolne, zablokowane, type Dof, type Pin, type Tryb, type V3 } from "./logika";

export type WidokB = "izo" | "gora" | "przod" | "bok";
export interface StanB { tryb: Tryb; krok: number; ruch: boolean }
export interface EtykietaB { tekst: string; x: number; y: number; widoczna: boolean; rodzaj: "pin" | "baza" | "dof" | "sila" }
export interface ScenaB {
  ustaw(s: StanB): void; widok(w: WidokB): void; motyw(): void; zwolnij(): void;
  etykiety(): EtykietaB[]; aktywny(): Dof | null;
}

const isLight = () => document.documentElement.dataset.theme === "light";
const css = (n: string, f: number) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : f; };
const KOLOR_OSI: Record<"X" | "Y" | "Z", number> = { X: 0xe5484d, Y: 0x30a46c, Z: 0x3e8eed };
const v3 = (p: V3) => new THREE.Vector3(...p);
const RAD = Math.PI / 180;

export function utworz(el: HTMLElement, start: StanB, onRender: () => void): ScenaB | null {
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
  const dl = new THREE.DirectionalLight(0xffffff, 1.0); dl.position.set(-80, 160, 60); scene.add(dl);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444a55, 0.4));
  const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 1, 5000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 80; controls.maxDistance = 900;

  const swiat = new THREE.Group(); swiat.rotation.x = -Math.PI / 2; scene.add(swiat);

  // ── materiały
  const mBlok = new THREE.MeshStandardMaterial({ color: 0xb9bfc7, metalness: 0.55, roughness: 0.36, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const mPrzyrzad = new THREE.MeshStandardMaterial({ color: 0x5d636c, metalness: 0.5, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const mPin = new THREE.MeshStandardMaterial({ color: 0x2c3036, metalness: 0.7, roughness: 0.3 });
  const mPinNowy = new THREE.MeshStandardMaterial({ color: css("--accent", 0xf97316), metalness: 0.3, roughness: 0.45, emissive: css("--accent", 0xf97316), emissiveIntensity: 0.25 });
  const mPinZly = new THREE.MeshStandardMaterial({ color: 0xe5484d, metalness: 0.3, roughness: 0.45, emissive: 0xe5484d, emissiveIntensity: 0.25 });
  const mBaza = new THREE.MeshBasicMaterial({ color: css("--accent", 0xf97316), transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  const mLin = new THREE.LineBasicMaterial({ color: 0x23272d, transparent: true, opacity: 0.65 });
  const mDuch = new THREE.LineBasicMaterial({ color: css("--accent", 0xf97316), transparent: true, opacity: 0.9 });
  const mSila = new THREE.MeshStandardMaterial({ color: 0x8e4ec6, metalness: 0.2, roughness: 0.5, emissive: 0x8e4ec6, emissiveIntensity: 0.2 });
  const geos: THREE.BufferGeometry[] = [];
  const g = <T extends THREE.BufferGeometry>(x: T) => { geos.push(x); return x; };

  // ── kostka z rowkiem: profil w (Y, Z) wyciągnięty wzdłuż X
  const { L, B, H, rowekB, rowekH } = BLOK;
  const prof = new THREE.Shape([
    new THREE.Vector2(-B / 2, 0), new THREE.Vector2(B / 2, 0), new THREE.Vector2(B / 2, H), new THREE.Vector2(rowekB / 2, H),
    new THREE.Vector2(rowekB / 2, H - rowekH), new THREE.Vector2(-rowekB / 2, H - rowekH), new THREE.Vector2(-rowekB / 2, H), new THREE.Vector2(-B / 2, H),
  ]);
  const gBlok = g(new THREE.ExtrudeGeometry(prof, { depth: L, bevelEnabled: false }));
  gBlok.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, -L / 2, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  gBlok.computeVertexNormals();
  const blok = new THREE.Group(); blok.matrixAutoUpdate = false; swiat.add(blok);
  const meshBlok = new THREE.Mesh(gBlok, mBlok); blok.add(meshBlok);
  blok.add(new THREE.LineSegments(g(new THREE.EdgesGeometry(gBlok, 25)), mLin));
  // płaszczyzny baz A, B, C (podświetlane po skompletowaniu podpór)
  const plaszcz = (w: number, h: number, m: THREE.Matrix4) => { const pg = g(new THREE.PlaneGeometry(w, h)); pg.applyMatrix4(m); const mesh = new THREE.Mesh(pg, mBaza); mesh.renderOrder = 3; blok.add(mesh); return mesh; };
  const bazaA = plaszcz(L, B, new THREE.Matrix4().makeTranslation(0, 0, -0.15));
  const bazaB = plaszcz(L, H, new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(0, -B / 2 - 0.15, H / 2)));
  const bazaC = plaszcz(B, H, new THREE.Matrix4().makeRotationY(Math.PI / 2).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).premultiply(new THREE.Matrix4().makeTranslation(-L / 2 - 0.15, 0, H / 2)));
  // duch: położenie nominalne (tryb „podpory blisko”)
  const duch = new THREE.LineSegments(g(new THREE.EdgesGeometry(gBlok, 25)), mDuch); duch.visible = false; swiat.add(duch);

  // ── przyrząd: płyta, listwa boczna, zderzak czołowy
  const box = (sx: number, sy: number, sz: number, c: V3, m = mPrzyrzad) => {
    const bg = g(new THREE.BoxGeometry(sx, sy, sz)); const mesh = new THREE.Mesh(bg, m); mesh.position.set(...c);
    mesh.add(new THREE.LineSegments(g(new THREE.EdgesGeometry(bg)), mLin)); swiat.add(mesh); return mesh;
  };
  const plyta = box(130, 96, 8, [0, -4, -18]);
  // słupki pod oparciami bazy B i C (zamiast pełnej listwy — widać podpory pod spodem)
  const slupek = (x: number, y: number, sx: number, sy: number) => box(sx, sy, 40, [x, y, 6]);
  const sl4 = slupek(0, -B / 2 - 19, 12, 10), sl5 = slupek(0, -B / 2 - 19, 12, 10);
  const zderzak = slupek(-L / 2 - 19, 0, 10, 12);

  // ── podpory i oparcia: walec + czasza; czubek w punkcie styku
  const R = 3.4, LEN = 12;
  const gCyl = g(new THREE.CylinderGeometry(R, R, LEN, 24)), gKula = g(new THREE.SphereGeometry(R, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2));
  const pinGrupa = new THREE.Group(); swiat.add(pinGrupa);
  function zbudujPin(p: Pin, m: THREE.Material, uniesienie = 0) {
    const n = v3(p.n), tip = v3(p.p).addScaledVector(n, uniesienie);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    const kula = new THREE.Mesh(gKula, m); kula.quaternion.copy(q); kula.position.copy(tip).addScaledVector(n, -R);
    const cyl = new THREE.Mesh(gCyl, m); cyl.quaternion.copy(q); cyl.position.copy(tip).addScaledVector(n, -R - LEN / 2);
    pinGrupa.add(kula, cyl);
  }

  // ── strzałki stopni swobody: przesuw (strzałka dwustronna) + obrót (łuk z grotem), w kolorach osi
  const strz = new Map<Dof, THREE.Group>();
  const srodek = new THREE.Vector3(0, 0, H / 2);
  function strzalka(os: "X" | "Y" | "Z", od: THREE.Vector3, dir: THREE.Vector3, dl: number) {
    const m = new THREE.MeshStandardMaterial({ color: KOLOR_OSI[os], metalness: 0.2, roughness: 0.45, emissive: KOLOR_OSI[os], emissiveIntensity: 0.15 });
    const gr = new THREE.Group();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const trzon = new THREE.Mesh(g(new THREE.CylinderGeometry(0.9, 0.9, dl - 8, 12)), m); trzon.quaternion.copy(q); trzon.position.copy(od).addScaledVector(dir, dl / 2);
    const g1 = new THREE.Mesh(g(new THREE.ConeGeometry(2.6, 6, 16)), m); g1.quaternion.copy(q); g1.position.copy(od).addScaledVector(dir, dl - 3);
    const g2 = new THREE.Mesh(g(new THREE.ConeGeometry(2.6, 6, 16)), m); g2.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().negate())); g2.position.copy(od).addScaledVector(dir, 3);
    gr.add(trzon, g1, g2); swiat.add(gr); return gr;
  }
  function luk(os: "X" | "Y" | "Z", c: THREE.Vector3, dir: THREE.Vector3, r: number) {
    const m = new THREE.MeshStandardMaterial({ color: KOLOR_OSI[os], metalness: 0.2, roughness: 0.45, emissive: KOLOR_OSI[os], emissiveIntensity: 0.15 });
    const gr = new THREE.Group();
    const arc = 1.45 * Math.PI;
    const t = new THREE.Mesh(g(new THREE.TorusGeometry(r, 0.85, 10, 40, arc)), m); gr.add(t);
    const grot = new THREE.Mesh(g(new THREE.ConeGeometry(2.4, 5.5, 16)), m);
    grot.position.set(r * Math.cos(arc), r * Math.sin(arc), 0); grot.rotation.z = arc; gr.add(grot);
    gr.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); gr.position.copy(c); swiat.add(gr); return gr;
  }
  strz.set("Tx", strzalka("X", new THREE.Vector3(L / 2 + 6, 0, H / 2), new THREE.Vector3(1, 0, 0), 30));
  strz.set("Ty", strzalka("Y", new THREE.Vector3(0, B / 2 + 6, H / 2), new THREE.Vector3(0, 1, 0), 30));
  strz.set("Tz", strzalka("Z", new THREE.Vector3(-18, 0, H + 6), new THREE.Vector3(0, 0, 1), 30));
  strz.set("Rx", luk("X", new THREE.Vector3(L / 2 + 22, 0, H / 2), new THREE.Vector3(1, 0, 0), 9));
  strz.set("Ry", luk("Y", new THREE.Vector3(0, B / 2 + 22, H / 2), new THREE.Vector3(0, 1, 0), 9));
  strz.set("Rz", luk("Z", new THREE.Vector3(-18, 0, H + 22), new THREE.Vector3(0, 0, 1), 9));
  const konceStrzalek: Record<Dof, THREE.Vector3> = {
    Tx: new THREE.Vector3(L / 2 + 44, 0, H / 2), Ty: new THREE.Vector3(0, B / 2 + 44, H / 2), Tz: new THREE.Vector3(-18, 0, H + 44),
    Rx: new THREE.Vector3(L / 2 + 22, 0, H / 2 + 15), Ry: new THREE.Vector3(14, B / 2 + 22, H / 2 + 12), Rz: new THREE.Vector3(-4, 0, H + 26),
  };

  // ── docisk: trzy strzałki w stronę oparć
  const sily = new THREE.Group(); swiat.add(sily);
  function sila(dir: THREE.Vector3, tip: THREE.Vector3) {
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const trzon = new THREE.Mesh(g(new THREE.CylinderGeometry(1.4, 1.4, 14, 12)), mSila); trzon.quaternion.copy(q); trzon.position.copy(tip).addScaledVector(dir, -13);
    const grot = new THREE.Mesh(g(new THREE.ConeGeometry(3.6, 7, 16)), mSila); grot.quaternion.copy(q); grot.position.copy(tip).addScaledVector(dir, -3.5);
    sily.add(trzon, grot);
  }
  sila(new THREE.Vector3(0, 0, -1), new THREE.Vector3(22, 12, H));
  sila(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, B / 2, 20));
  sila(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(L / 2, 0, 20));

  // ── stan i ruch
  let s = start;
  let pins: Pin[] = [];
  let ruchT0 = performance.now(), aktywnyDof: Dof | null = null;
  const OKRES = 1700;

  function przebuduj() {
    pinGrupa.clear();
    pins = s.tryb === "321" ? piny("321").slice(0, s.krok) : piny(s.tryb);
    pins.forEach((p, i) => {
      const nowy = s.tryb === "321" && i === s.krok - 1;
      zbudujPin(p, p.zbedna ? mPinZly : nowy ? mPinNowy : mPin, p.zbedna ? 1.2 : 0);
    });
    const z = zablokowane(s.tryb, s.krok);
    for (const [d, gr] of strz) gr.visible = !z.has(d);
    const nA = pins.filter((p) => p.baza === "A").length, nB = pins.filter((p) => p.baza === "B").length, nC = pins.filter((p) => p.baza === "C").length;
    bazaA.visible = nA >= 3; bazaB.visible = nB >= 2; bazaC.visible = nC >= 1;
    sily.visible = s.tryb !== "321" || s.krok >= 6;
    plyta.visible = true;
    const bp = pins.filter((p) => p.baza === "B");
    sl4.visible = bp.length >= 1; sl5.visible = bp.length >= 2;
    if (bp[0]) sl4.position.x = bp[0].p[0];
    if (bp[1]) sl5.position.x = bp[1].p[0];
    zderzak.visible = pins.some((p) => p.baza === "C");
    duch.visible = s.tryb === "blisko";
    ruchT0 = performance.now();
  }

  /** macierz kostki w chwili t (ruch stopnia swobody albo stałe ustawienie błędu) */
  function polozenie(t: number): THREE.Matrix4 {
    const M = new THREE.Matrix4();
    const obrot = (axis: THREE.Vector3, ang: number, piv: THREE.Vector3) =>
      new THREE.Matrix4().makeTranslation(piv.x, piv.y, piv.z).multiply(new THREE.Matrix4().makeRotationAxis(axis, ang)).multiply(new THREE.Matrix4().makeTranslation(-piv.x, -piv.y, -piv.z));
    aktywnyDof = null;
    if (s.tryb === "przestalenie") {
      // kiwanie po przekątnej 1–4: kostka opiera się raz na podporze 2, raz na 3
      const a = v3([-30, -16, 0]), b = v3([30, 16, 0]);
      const k = s.ruch ? Math.sin((t / OKRES) * 2 * Math.PI) : 1;
      return obrot(b.clone().sub(a).normalize(), k * 2.2 * RAD, a);
    }
    if (s.tryb === "blisko") {
      // zadzior pod oparciem 5: obrót wokół osi pionowej przez oparcie 4 (kąt powiększony 10 ×, żeby był widoczny)
      const kat = (bladRozstawu(0.05, ROZSTAW.zly).kat * 25) * RAD;
      const k = s.ruch ? 0.5 - 0.5 * Math.cos((t / OKRES) * 2 * Math.PI) : 1;
      return obrot(new THREE.Vector3(0, 0, 1), k * kat, v3([-ROZSTAW.zly / 2, -B / 2, 0]));
    }
    if (!s.ruch) return M;
    const fr = wolne("321", s.krok);
    if (!fr.length) return M;
    const okres = Math.floor(t / OKRES), faza = (t % OKRES) / OKRES;
    const d = fr[okres % fr.length]; aktywnyDof = d;
    const bez = s.krok === 0;
    const amp = bez ? Math.sin(faza * 2 * Math.PI) : Math.sin(faza * Math.PI);
    const p1 = v3([-30, -16, 0]);
    switch (d) {
      case "Tx": return M.makeTranslation(7 * amp, 0, 0);
      case "Ty": return M.makeTranslation(0, 7 * amp, 0);
      case "Tz": return M.makeTranslation(0, 0, 7 * amp);
      case "Rx": return obrot(new THREE.Vector3(1, 0, 0), 8 * RAD * amp, s.krok >= 1 ? p1 : srodek);
      case "Ry": return obrot(new THREE.Vector3(0, 1, 0), -8 * RAD * amp, s.krok >= 1 ? p1 : srodek);
      case "Rz": return obrot(new THREE.Vector3(0, 0, 1), 10 * RAD * amp, s.krok >= 4 ? v3([-30, -B / 2, 0]) : srodek);
    }
  }

  let raf = 0, petla = 0;
  function klatka() {
    const t = performance.now() - ruchT0;
    blok.matrix.copy(polozenie(t)); blok.matrixWorldNeedsUpdate = true;
    for (const [d, gr] of strz) gr.scale.setScalar(d === aktywnyDof ? 1.25 : 1);
    renderer.render(scene, camera); onRender();
  }
  function render() { if (raf || petla) return; raf = requestAnimationFrame(() => { raf = 0; klatka(); }); }
  function animuj() {
    const potrzeba = s.ruch && !(s.tryb === "321" && wolne("321", s.krok).length === 0);
    if (potrzeba && !petla) { const krok = () => { klatka(); petla = requestAnimationFrame(krok); }; petla = requestAnimationFrame(krok); }
    if (!potrzeba && petla) { cancelAnimationFrame(petla); petla = 0; render(); }
    if (!potrzeba) render();
  }

  function widok(w: WidokB) {
    const c = new THREE.Vector3(4, H / 2 - 4, 0), d = 245;
    camera.up.set(0, 1, 0);
    // pozycje w three: x = X, y = Z, z = −Y
    const dir = w === "izo" ? new THREE.Vector3(-0.85, 0.62, 1.15) : w === "gora" ? new THREE.Vector3(0, 1, 0.0001) : w === "przod" ? new THREE.Vector3(0, 0.08, 1) : new THREE.Vector3(1, 0.08, 0);
    if (w === "gora") camera.up.set(0, 0, -1);
    camera.position.copy(c).addScaledVector(dir.normalize(), d);
    controls.target.copy(c); camera.lookAt(c); controls.update(); render();
  }
  controls.addEventListener("change", render);
  const ro = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); });
  ro.observe(el);

  function motyw() {
    renderer.setClearColor(css("--paper", isLight() ? 0xf4efe4 : 0x0a0a0b));
    mLin.color.setHex(isLight() ? 0x23272d : 0x0b0c0e);
    const a = css("--accent", 0xf97316); mPinNowy.color.setHex(a); mPinNowy.emissive.setHex(a); mBaza.color.setHex(a); mDuch.color.setHex(a);
    render();
  }
  motyw(); przebuduj(); widok("izo"); animuj();

  const rzut = (p: THREE.Vector3, w: number, h: number, mat?: THREE.Matrix4) => {
    const q = p.clone(); if (mat) q.applyMatrix4(mat);
    q.applyMatrix4(swiat.matrixWorld).project(camera);
    return { x: ((q.x + 1) / 2) * w, y: ((1 - q.y) / 2) * h, widoczna: q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02 };
  };

  return {
    ustaw(ns) { const zmianaUkladu = ns.tryb !== s.tryb || ns.krok !== s.krok; s = ns; if (zmianaUkladu) przebuduj(); animuj(); },
    widok, motyw,
    aktywny: () => aktywnyDof,
    etykiety() {
      swiat.updateMatrixWorld();
      const w = el.clientWidth, h = el.clientHeight, out: EtykietaB[] = [];
      for (const p of pins) out.push({ tekst: String(p.nr), ...rzut(v3(p.p).addScaledVector(v3(p.n), -22), w, h), rodzaj: "pin" });
      if (bazaA.visible) out.push({ tekst: "A", ...rzut(new THREE.Vector3(8, -B / 2, -4), w, h, blok.matrix), rodzaj: "baza" });
      if (bazaB.visible) out.push({ tekst: "B", ...rzut(new THREE.Vector3(L / 2 - 10, -B / 2, H - 8), w, h, blok.matrix), rodzaj: "baza" });
      if (bazaC.visible) out.push({ tekst: "C", ...rzut(new THREE.Vector3(-L / 2, B / 2 - 8, H - 8), w, h, blok.matrix), rodzaj: "baza" });
      for (const [d, gr] of strz) if (gr.visible) out.push({ tekst: d, ...rzut(konceStrzalek[d], w, h), rodzaj: "dof" });
      if (sily.visible) out.push({ tekst: "docisk", ...rzut(new THREE.Vector3(22, 12, H + 22), w, h), rodzaj: "sila" });
      return out;
    },
    zwolnij() {
      cancelAnimationFrame(raf); cancelAnimationFrame(petla); ro.disconnect(); controls.dispose();
      geos.forEach((x) => x.dispose());
      scene.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) { const m = o.material as THREE.Material | THREE.Material[]; (Array.isArray(m) ? m : [m]).forEach((mm) => mm.dispose()); } });
      env.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}

