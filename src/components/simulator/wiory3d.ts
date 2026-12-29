/*
  Wióry w symulatorze (paczka 2, decyzja Łukasza z 2026-12-29: odlatują i znikają, na początku włączone, z przełącznikiem).
  Lecą tylko wtedy, gdy narzędzie naprawdę usuwa materiał i wrzeciono się kręci. Kształty z atlasu wiórów (lib/wiory.ts):
  frezowanie to krótkie łuki z jednego zęba, wiercenie stożkowe spirale, toczenie krótkie spirale, żeliwo odłamki.
  Wielkość, liczba i lot są poglądowe. Ruch liczy zwykła balistyka z odbiciem od detalu, całość to jedna siatka InstancedMesh.
*/
import * as THREE from "three";
import { KSZTALTY_W, przekroje, type KsztaltW } from "@/lib/wiory";
import type { ToolKind } from "./setup";
import { WYGLAD, type MaterialPolf } from "./wyglad3d";

/** Kształt wióra dla narzędzia i materiału. Żeliwo szare łamie się samo na odłamki (atlas: wpis „k”), mosiądz daje drobne kawałki. */
export function ksztaltWiora(k: ToolKind, mat: MaterialPolf): KsztaltW {
  if (mat === "zeliwo") return "odlamki";
  if (mat === "mosiadz" || k === "reamer" || k === "tap") return "drobny";
  if (k === "drill" || k === "spotdrill") return "stozek";
  if (k === "turning" || k === "boring") return "krotka";
  if (k === "grooving" || k === "threading") return "jeden";
  return "przecinek";
}
/** Promień wióra na podglądzie [mm]: rośnie ze średnicą narzędzia, w granicach, w których widać go na telefonie. */
export const wielkoscWiora = (k: ToolKind, r: number) => k === "turning" || k === "boring" ? 3.4 : k === "grooving" || k === "threading" ? 2.4 : k === "drill" || k === "spotdrill" ? Math.min(3.4, Math.max(1.3, r * 0.55)) : Math.min(2.4, Math.max(1, r * 0.3));

/** Pierwsza wstęga wpisu atlasu jako siatka o promieniu 1 ze środkiem w zerze. */
function bryla(k: KsztaltW): THREE.BufferGeometry {
  const s = KSZTALTY_W[k]()[0], br = przekroje(s, 0), pos: number[] = [], idx: number[] = [];
  br.forEach(([a, b], i) => { pos.push(...a, ...b); if (i) { const q = i * 2; idx.push(q - 2, q - 1, q, q, q - 1, q + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  g.computeBoundingSphere(); const { center: c, radius } = g.boundingSphere!; g.translate(-c.x, -c.y, -c.z); g.scale(1 / radius, 1 / radius, 1 / radius); g.computeVertexNormals();
  return g;
}

export interface Zrodlo { /** punkt startu */ p: [number, number, number]; /** prędkość [mm/s] */ v: [number, number, number] }
/** Skąd i dokąd leci wiór. `a`, `b`, `c` — liczby losowe 0…1. Układ sceny: y w górę, oś wałka wzdłuż x. */
export interface Miejsce3 {
  mode: "mill" | "lathe"; rodzaj: ToolKind; /** wierzchołek narzędzia */ tip: [number, number, number]; r: number;
  /** kierunek posuwu w płaszczyźnie poziomej (frezarka) */ kier: [number, number]; /** 1 — M03, −1 — M04 */ znak: 1 | -1;
  /** frezarka: wysokość powierzchni obok narzędzia; tokarka z wiertłem: x czoła przedmiotu */ gora: number;
}
const OTWOR: ToolKind[] = ["drill", "spotdrill", "reamer", "tap"];
export function zrodloWiora(m: Miejsce3, a: number, b: number, c: number): Zrodlo {
  const [x, y, z] = m.tip, f = a * Math.PI * 2;
  if (m.mode === "lathe") {
    if (m.rodzaj === "drill") return { p: [Math.max(m.gora, x) + 0.5, y + m.r * 0.8 * Math.sin(f), z + m.r * 0.8 * Math.cos(f)], v: [60 + 70 * b, 55 * Math.sin(f) + 25 * c, 55 * Math.cos(f)] };
    // wytaczak: wiór wychodzi z otworu wzdłuż osi
    if (m.rodzaj === "boring") return { p: [x + 1, y - 1.5, z - m.znak * 1.5], v: [120 + 90 * b, -10 - 25 * a, -m.znak * 30 * c] };
    // wiór spływa po natarciu: przy M03 powierzchnia natarcia jest po stronie −z, przy M04 po stronie +z
    return { p: [x + (a - 0.5) * 1.5, y + 0.8, z - m.znak * 1.2], v: [25 + 65 * b, 70 + 75 * c, -m.znak * (45 + 65 * a)] };
  }
  if (OTWOR.includes(m.rodzaj)) return { p: [x + m.r * Math.cos(f), Math.max(m.gora, y) + 0.4, z + m.r * Math.sin(f)], v: [(35 + 45 * b) * Math.cos(f), 70 + 60 * c, (35 + 45 * b) * Math.sin(f)] };
  // frez: ząb wychodzi z materiału po przedniej stronie posuwu i rzuca wiór stycznie do obwodu, zgodnie z obrotami (M03 w prawo, z góry)
  const kf = Math.atan2(m.kier[1], m.kier[0]) + (a - 0.5) * Math.PI * 0.9, cs = Math.cos(kf), sn = Math.sin(kf), vt = (45 + 60 * b) * m.znak, vr = 25 + 30 * c;
  return { p: [x + m.r * cs, y + c * Math.min(3, Math.max(0.4, m.gora - y)), z + m.r * sn], v: [cs * vr - sn * vt, 75 + 70 * c, sn * vr + cs * vt] };
}

const G = 330;
export class Wiory {
  readonly siatka: THREE.InstancedMesh;
  private mat: THREE.MeshStandardMaterial; private geo = new Map<KsztaltW, THREE.BufferGeometry>();
  private p: Float32Array; private v: Float32Array; private os: Float32Array; private dane: Float32Array; // dane: wiek, życie, promień, obrót na sekundę
  private zalegle = 0; private nast = 0; zywe = 0;
  constructor(private max: number, material: MaterialPolf) {
    this.mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide }); this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.os = new Float32Array(max * 3); this.dane = new Float32Array(max * 4);
    this.siatka = new THREE.InstancedMesh(this.kszt("przecinek"), this.mat, max); this.siatka.frustumCulled = false; this.siatka.raycast = () => {}; this.siatka.name = "wiory";
    const k = new THREE.Color(); for (let i = 0; i < max; i++) { this.dane[i * 4 + 1] = -1; this.siatka.setColorAt(i, k.setScalar(0.82 + 0.3 * ((i * 7919) % 97) / 97)); }
    this.ustawMaterial(material); this.czysc();
  }
  private kszt(k: KsztaltW) { return this.geo.get(k) ?? (this.geo.set(k, bryla(k)), this.geo.get(k)!); }
  /** Wiór błyszczy mocniej niż detal, bo to świeża powierzchnia. */
  ustawMaterial(m: MaterialPolf) { const w = WYGLAD[m]; this.mat.color.setHex(w.color).lerp(new THREE.Color(0xffffff), 0.25); this.mat.metalness = Math.max(0.55, w.metalness); this.mat.roughness = Math.min(0.32, w.roughness); }
  ustawKsztalt(k: KsztaltW) { this.siatka.geometry = this.kszt(k); }
  czysc() { for (let i = 0; i < this.max; i++) this.dane[i * 4 + 1] = -1; this.zalegle = 0; this.zywe = 0; this.siatka.visible = false; }
  /** `naSek` — ile wiórów na sekundę wychodzi spod ostrza. */
  emituj(dt: number, naSek: number, m: Miejsce3, rozmiar: number, los: () => number = Math.random) {
    this.zalegle = Math.min(4, this.zalegle + dt * naSek);
    while (this.zalegle >= 1) {
      this.zalegle--; const i = this.nast; this.nast = (this.nast + 1) % this.max;
      const s = zrodloWiora(m, los(), los(), los()), o = new THREE.Vector3(los() - 0.5, los() - 0.5, los() - 0.5).normalize();
      this.p.set(s.p, i * 3); this.v.set(s.v, i * 3); this.os.set([o.x || 1, o.y, o.z], i * 3); this.dane.set([0, 0.8 + 0.5 * los(), rozmiar * (0.75 + 0.5 * los()), 5 + 11 * los()], i * 4);
    }
  }
  /** `podloze(x, z)` — wysokość, od której wiór się odbija. true — coś jeszcze leci. */
  krok(dt: number, podloze: (x: number, z: number) => number): boolean {
    const { p, v, dane, os } = this, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), O = new THREE.Vector3(); let zywe = 0;
    for (let i = 0; i < this.max; i++) {
      const k = i * 3, d = i * 4; if (dane[d + 1] < 0) { m4.makeScale(0, 0, 0); this.siatka.setMatrixAt(i, m4); continue; }
      dane[d] += dt; const u = dane[d] / dane[d + 1];
      if (u >= 1) { dane[d + 1] = -1; m4.makeScale(0, 0, 0); this.siatka.setMatrixAt(i, m4); continue; }
      v[k + 1] -= G * dt; for (let j = 0; j < 3; j++) p[k + j] += v[k + j] * dt;
      const y = podloze(p[k], p[k + 2]) + dane[d + 2] * 0.5;
      if (p[k + 1] < y && v[k + 1] < 0) { p[k + 1] = y; v[k + 1] *= -0.28; v[k] *= 0.55; v[k + 2] *= 0.55; dane[d + 3] *= 0.5; }
      const s = dane[d + 2] * Math.min(1, dane[d] / 0.05) * Math.min(1, (1 - u) / 0.3);
      m4.compose(P.set(p[k], p[k + 1], p[k + 2]), q.setFromAxisAngle(O.set(os[k], os[k + 1], os[k + 2]), dane[d] * dane[d + 3]), S.setScalar(s)); this.siatka.setMatrixAt(i, m4); zywe++;
    }
    const byly = this.zywe > 0; this.zywe = zywe; this.siatka.visible = zywe > 0; this.siatka.instanceMatrix.needsUpdate = true;
    return zywe > 0 || byly;
  }
  zwolnij() { for (const g of this.geo.values()) g.dispose(); this.mat.dispose(); this.siatka.dispose(); }
}
