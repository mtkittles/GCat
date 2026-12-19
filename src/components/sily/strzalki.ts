import * as THREE from "three";
import { podstawa, type V } from "@/components/tolerancje3d/scena-wspolna";
import type { EtykietaR } from "@/components/tolerancje3d/scena-relacje";

/* Strzałki sił wspólne dla scen toczenia i frezowania: stałe kolory z raportu (Fc czerwona, Ff zielona, Fp niebieska, F pomarańczowa) i podpis przy grocie. */
export type KolorS = "c" | "f" | "p" | "r";
const HEX: Record<KolorS, [string, number, number]> = { c: ["fc", 0xc81e2b, 0xff5a5a], f: ["ff", 0x15803d, 0x4ade80], p: ["fp", 0x0369a1, 0x38bdf8], r: ["fr", 0xd9580a, 0xff9a3d] };
export interface Strzalka { od: V; wek: V; k: KolorS; t: string }
type Podst = NonNullable<ReturnType<typeof podstawa>>;

export function strzalki(S: Podst) {
  const gT = S.D(new THREE.CylinderGeometry(1, 1, 1, 18)), gG = S.D(new THREE.ConeGeometry(1, 1, 22)), gora = new THREE.Vector3(0, 1, 0);
  const mat = Object.fromEntries((Object.keys(HEX) as KolorS[]).map((k) => [k, S.D(new THREE.MeshBasicMaterial({ color: HEX[k][1], depthTest: false, transparent: true }))])) as Record<KolorS, THREE.MeshBasicMaterial>;
  const pula: { g: THREE.Group; t: THREE.Mesh; h: THREE.Mesh }[] = []; let lista: Strzalka[] = [];
  const nowa = () => { const g = new THREE.Group(), t = new THREE.Mesh(gT), h = new THREE.Mesh(gG); t.renderOrder = 20; h.renderOrder = 21; g.add(t, h); S.grupa.add(g); const o = { g, t, h }; pula.push(o); return o; };
  return {
    ustaw(l: Strzalka[]) {
      lista = l.filter((s) => Math.hypot(...s.wek) > 2);
      while (pula.length < lista.length) nowa();
      pula.forEach((o, i) => {
        const s = lista[i]; o.g.visible = !!s; if (!s) return;
        const w = new THREE.Vector3(...s.wek), L = w.length(), gr = s.k === "r" ? 1.5 : 1.15, hl = Math.min(9, L * 0.45);
        o.g.position.set(...s.od); o.g.quaternion.setFromUnitVectors(gora, w.normalize());
        o.t.material = o.h.material = mat[s.k]; o.t.scale.set(gr, L - hl, gr); o.t.position.y = (L - hl) / 2; o.h.scale.set(gr * 2.5, hl, gr * 2.5); o.h.position.y = L - hl / 2;
      });
    },
    motyw() { const l = document.documentElement.dataset.theme === "light"; for (const k of Object.keys(HEX) as KolorS[]) mat[k].color.setHex(HEX[k][l ? 1 : 2]); },
    etykiety: (): EtykietaR[] => lista.map((s) => { const L = Math.hypot(...s.wek) || 1, p = S.naEkran(s.od.map((x, i) => x + s.wek[i] * (1 + 13 / L)) as V); return { ...p, t: s.t, k: HEX[s.k][0] as EtykietaR["k"] }; }),
  };
}
