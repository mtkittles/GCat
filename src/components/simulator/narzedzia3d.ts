/*
  Bryła narzędzia w symulatorze (wydzielona z Sim3D.tsx 2026-12-29): ostrze z brył artykułów (narzedzie3d/), oprawka z oprawki3d.ts.
  Frezarka: wierzchołek w y = 0, oś +y. Tokarka: punkt P ostrza w zerze, x sceny = Z programu, y = promień.
*/
import * as THREE from "three";
import { frezGeometria } from "@/components/narzedzie3d/geometria-frez";
import { fazowy, frez, glowica, GLOWICA_KORPUS, gwint, nawiertak, rozwiertak, tarczowy, wiertlo, type Bryla } from "@/components/narzedzie3d/bryly";
import { odbij } from "@/components/narzedzie3d/prawe";
import { odsun, otoczka } from "@/lib/narzedzie3d/noz";
import { nozGwint, przecinak, wytaczak } from "@/components/narzedzie3d/noze";
import { latheOutline } from "./latheInsert";
import { oprawkaER, oprawkaGwintownika, oprawkaWeldon, trzpienFrezarski, type Czesc, type Oprawka } from "./oprawki3d";
import { cuttingRadius, type Tool } from "./setup";
import { wWeldonie, WYTACZAK } from "./wysieg";
import type { SimMode } from "./Simulator";

export interface Bryla3 {
  geo: THREE.BufferGeometry;
  /** gaśnięcie oprawki wzdłuż `os`: x — od, y — do, z — koniec zapisu głębi */
  znika: THREE.Vector3; os: THREE.Vector3;
  /** nóż tokarski: po której stronie płytki (oś z sceny) leży oprawka; z tej strony zasłania ostrze i prześwituje (`krycieOprawki`). 0 — nie zasłania */
  strona: -1 | 0 | 1;
  /** liczba ostrzy (tempo obrotu na podglądzie), promień, wysokość czoła oprawki nad wierzchołkiem */
  z: number; r: number; wys: number;
}
/** Wartość spoza sensownego zakresu zastępuje domyślna: wadliwa geometria potrafi wywrócić sterownik GPU. */
export const safe = (v: number | undefined, def: number, lo = 0.01, hi = 1e4) => (Number.isFinite(v) && (v as number) >= lo && (v as number) <= hi ? (v as number) : def);
const BEZ = new THREE.Vector3(1e5, 1e6, 1e6), OY = new THREE.Vector3(0, 1, 0), OX = new THREE.Vector3(1, 0, 0);

/**
  Części z materiałem → jedna siatka nieindeksowana z grupami. Na ostrzu narożnik trójkąta, którego ściana odchyla się od normalnej
  wygładzonej o więcej niż ok. 32°, dostaje normalną ściany: krawędź skrawająca jest wtedy ostra, a rowek zostaje gładki.
*/
export function zGrupami(czesci: Czesc[]): THREE.BufferGeometry {
  const ng = czesci.map(([g, m]) => { const n = g.index ? g.toNonIndexed() : g; if (!n.getAttribute("normal")) n.computeVertexNormals(); return [n, m] as const; });
  let cnt = 0; for (const [g] of ng) cnt += g.getAttribute("position").count;
  const pos = new Float32Array(cnt * 3), nor = new Float32Array(cnt * 3), out = new THREE.BufferGeometry(); let o = 0;
  for (const [g, m] of [...ng].sort((a, b) => a[1] - b[1])) {
    const c = g.getAttribute("position").count, p = g.getAttribute("position").array, n = g.getAttribute("normal").array;
    pos.set(p as Float32Array, o * 3); nor.set(n as Float32Array, o * 3);
    if (m === 0) for (let i = o * 3; i < (o + c) * 3; i += 9) {
      const ax = pos[i + 3] - pos[i], ay = pos[i + 4] - pos[i + 1], az = pos[i + 5] - pos[i + 2], bx = pos[i + 6] - pos[i], by = pos[i + 7] - pos[i + 1], bz = pos[i + 8] - pos[i + 2];
      const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.hypot(x, y, z); if (l < 1e-12) continue;
      for (let k = i; k < i + 9; k += 3) if ((nor[k] * x + nor[k + 1] * y + nor[k + 2] * z) / l < 0.85) { nor[k] = x / l; nor[k + 1] = y / l; nor[k + 2] = z / l; }
    }
    const gr = out.groups[out.groups.length - 1]; if (gr && gr.materialIndex === m) gr.count += c; else out.addGroup(o, c, m); // jedna grupa na materiał
    o += c;
  }
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  return out;
}

/** Narzędzie obrotowe z oprawką: części w układzie narzędzia (oś +y, wierzchołek w zerze). */
function obrotowe(tool: Tool): { czesci: Czesc[]; op: Oprawka | null; wys: number; z: number; r: number } {
  const r = Math.max(0.15, safe(cuttingRadius(tool) * 2, 10) / 2), d = r * 2, cut = Math.max(2, safe(tool.len, 30, 1, 400)), k = tool.kind;
  const z = (lo: number, hi: number, def: number) => Math.max(lo, Math.min(hi, Math.round(safe(tool.flutes, def, lo, hi)))), kat = (def: number) => Math.min(170, Math.max(30, safe(tool.angle, def, 30, 179)));
  if (k === "endmill" || k === "ballnose" || k === "bullnose") {
    const zz = z(1, 8, 3), fr = frezGeometria({ d, z: zz, beta: 30, czolo: k === "ballnose" ? "kuliste" : k === "bullnose" ? "naroze" : "plaskie", re: safe(tool.corner, 1, 0.01, 50), lc: cut, szyjka: 0, chwyt: Math.max(8, r * 1.6) });
    return { czesci: [[fr.geometria, 0]], op: wWeldonie({ kind: k, d }) ? oprawkaWeldon(d) : oprawkaER(d), wys: fr.wysokosc, z: zz, r };
  }
  let b: Bryla, zz = 2;
  switch (k) {
    case "chamfer": b = fazowy({ d, kat: kat(90), z: (zz = z(1, 4, 2)) }); break;
    case "vbit": b = fazowy({ d, kat: kat(60), z: (zz = z(1, 4, 2)), ostry: true }); break;
    case "facemill": b = glowica({ d: Math.max(20, d), z: (zz = z(2, 10, 5)), kr: 45 }); break;
    case "tslot": b = tarczowy({ rodzaj: "teowy", d, b: Math.max(1, safe(tool.len, 6, 0.5, 60)), z: (zz = z(4, 12, 6)) }); break;
    case "drill": b = wiertlo({ d, kat: kat(118), lc: cut }); break;
    case "spotdrill": b = nawiertak({ rodzaj: "nc", d, kat: kat(90) }); break;
    case "reamer": b = rozwiertak({ d, z: (zz = z(3, 8, 6)), lc: cut }); break;
    case "tap": b = gwint({ rodzaj: "gwintownik", d, skok: Math.max(0.2, safe(tool.flutes, 1.5, 0.2, 12)), lc: cut, rowki: "srubowe" }); zz = 3; break;
    case "threadmill": b = gwint({ rodzaj: "frez", d, skok: Math.max(0.2, safe(tool.flutes, 1.5, 0.2, 12)), lc: cut }); zz = 3; break;
    default: b = frez({ d, z: (zz = z(1, 8, 4)), beta: 30, czolo: "plaskie", lc: cut });
  }
  const MAT = { ostrze: 0, korpus: 4, plytka: 2 } as const;
  // chwyt narzędzia monolitycznego jest z tego samego materiału co ostrze i nie gaśnie z oprawką; korpus głowicy (4) to stal oprawki, też bez gaśnięcia
  const czesci: Czesc[] = b.czesci.map(([g, m]) => [g, k !== "facemill" && m === "korpus" ? 0 : MAT[m]]);
  const kp = GLOWICA_KORPUS[45], D = Math.max(20, d);
  const op = k === "facemill" ? trzpienFrezarski({ piasta: (kp.piasta * D) / 2, otwor: (kp.dcon * D) / 2, rowek: kp.kww * D, glRowka: kp.l8 * D })
    : !b.dChwytu ? null : k === "tap" ? oprawkaGwintownika(b.dChwytu) : k === "tslot" ? oprawkaWeldon(b.dChwytu) : oprawkaER(b.dChwytu);
  return { czesci, op, wys: b.wysokosc, z: zz, r };
}
const zOprawka = (n: ReturnType<typeof obrotowe>): Czesc[] => { if (n.op) for (const [g] of n.op.czesci) g.translate(0, n.wys, 0); return [...n.czesci, ...(n.op?.czesci ?? [])]; };

/** Nóż tokarski płytką do patrzącego (natarcie w stronę +z sceny), czyli układ dla M04 przy głowicy za osią. */
function noz(tool: Tool): Czesc[] {
  const o = latheOutline(tool);
  if (tool.kind === "turning" && o.holder) {
    // nóż zewnętrzny jak model z artykułu: płytka z otworem (natarcie w z = 0), podkładka, dźwignia w otworze,
    // łeb oprawki pod gniazdem i trzonek 25 mm w głąb (pod osią, poza przedmiotem); wymiary poza płytką poglądowe
    const s = 4.76, t = 3.2, naroza = o.insert.length > 6 ? o.insert.slice(-3) : o.insert, ctr: [number, number] = [0, 0], otw = 2.4;
    for (const p of [o.insert[4] ?? o.insert[0], ...naroza]) { ctr[0] += p[0] / (naroza.length + 1); ctr[1] += p[1] / (naroza.length + 1); }
    const bryla = (pts: [number, number][], z0: number, z1: number, hole?: number) => {
      const sh = new THREE.Shape(pts.map(([zz, xx]) => new THREE.Vector2(zz, xx)));
      if (hole) { const h = new THREE.Path(); h.absarc(ctr[0], ctr[1], hole, 0, Math.PI * 2, true); sh.holes.push(h); }
      const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false, curveSegments: 20 }); g.translate(0, 0, z0); return g;
    };
    const pin = new THREE.CylinderGeometry(otw * 0.72, otw * 0.72, s + t - 0.6, 20); pin.rotateX(Math.PI / 2); pin.translate(ctr[0], ctr[1], -(s + t) / 2 - 0.3);
    const [h0, h1, h2, h3] = o.holder;
    return [[bryla(o.insert, -s, 0, otw), 2], [bryla(odsun(o.insert, -0.6), -s - t, -s, otw * 0.8), 1], [pin, 0], [bryla(otoczka([...odsun(o.insert, -1), ...(o.head ?? [h0, h1])]), -25, -s - t - 0.4), 1], [bryla([h0, h1, h2, h3], -25, 0), 1]];
  }
  // wytaczak, przecinak i nóż do gwintów: bryły z modeli artykułów (noze.ts); obrys płytki wytaczaka z latheOutline
  const MAT = { ostrze: 0, korpus: 1, plytka: 2 } as const, ksz = tool.shape ?? "D";
  const b = tool.kind === "boring" && (ksz === "C" || ksz === "D") ? wytaczak({ ksztalt: ksz, re: Math.max(0.05, tool.d), kr: tool.angle || 93, D: WYTACZAK.D, L: WYTACZAK.L })
    : tool.kind === "grooving" ? przecinak({ w: tool.d > 0 ? tool.d : 3 })
      : tool.kind === "threading" ? nozGwint({ wewn: tool.tip === 6, kat: tool.angle || 60, pelny: false, P: 1.5, hV: 3 }) : null;
  if (b) return b.czesci.map(([g, m]) => [g, MAT[m]]);
  const plaska = (pts: [number, number][], gr: number) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([zz, xx]) => new THREE.Vector2(zz, xx))), { depth: gr, bevelEnabled: false }); g.translate(0, 0, -gr / 2); return g; };
  const cz: Czesc[] = [[plaska(o.insert, 4.8), 2]];
  if (o.holder) { const h = plaska(o.holder, 7); h.translate(0, 0, -6); cz.push([h, 1]); }
  return cz;
}

/** Najmniejsze krycie oprawki noża: ma wyglądać jak metal, a ostrze i miejsce skrawania mają być pod nią widoczne (Łukasz, 2026-12-29). */
export const KRYCIE = { jasny: 0.55, ciemny: 0.62 } as const;
/** Krycie oprawki dla kierunku patrzenia: `kz` — składowa z kierunku od noża do kamery (−1…1). Od strony ostrza oprawka jest pełna. */
export function krycieOprawki(strona: -1 | 0 | 1, kz: number, jasny: boolean): number {
  if (!strona) return 1;
  const t = Math.min(1, Math.max(0, (kz * strona + 0.1) / 0.3)); return 1 - (1 - KRYCIE[jasny ? "jasny" : "ciemny"]) * t * t * (3 - 2 * t);
}

const zakresOprawki = (g: THREE.BufferGeometry, k: "x" | "y") => {
  const p = g.getAttribute("position") as THREE.BufferAttribute; let a = Infinity, b = -Infinity;
  for (const q of g.groups) if (q.materialIndex === 1) for (let i = q.start; i < q.start + q.count; i++) { const v = k === "x" ? p.getX(i) : p.getY(i); if (v < a) a = v; if (v > b) b = v; }
  return [a, b];
};

/**
  Narzędzie do sceny. `kier` — obroty, z którymi pracuje: na tokarce z głowicą za osią przy M03 (cw) płytka jest zwrócona w dół,
  od patrzącego, a przy M04 do patrzącego (MMS „Right-Hand Or Left-Hand Tools For Turning?”, DMG MORI „MT solution” v15).
*/
export function narzedzie3d(tool: Tool, mode: SimMode, kier: "cw" | "ccw" = "cw"): Bryla3 {
  if (mode === "lathe" && tool.kind !== "drill") {
    const czesci = noz(tool), dol = kier === "cw"; if (dol) for (const g of new Set(czesci.map(([g]) => g))) odbij(g);
    const geo = zGrupami(czesci), wzdluz = tool.kind === "boring" || (tool.kind === "threading" && tool.tip === 6), [a, b] = zakresOprawki(geo, wzdluz ? "x" : "y");
    const jest = b > a, h = b - a;
    return { geo, os: wzdluz ? OX : OY, znika: !jest ? BEZ.clone() : wzdluz ? new THREE.Vector3(b - 16, b - 1, 1e6) : new THREE.Vector3(a + Math.min(20, h * 0.35), a + Math.min(46, h * 0.9), 1e6), strona: !jest || wzdluz ? 0 : dol ? 1 : -1, z: 1, r: 1, wys: 0 };
  }
  const n = obrotowe(tool), geo = zGrupami(zOprawka(n)), zn = n.op?.znika, v = zn ? new THREE.Vector3(n.wys + zn.od, n.wys + zn.do, n.wys + zn.glebia) : BEZ.clone();
  if (mode === "lathe") { geo.rotateZ(-Math.PI / 2); return { geo, os: OX, znika: v, strona: 0, z: n.z, r: n.r, wys: n.wys }; } // wiertło w osi wałka, wierzchołkiem ku uchwytowi
  return { geo, os: OY, znika: v, strona: 0, z: n.z, r: n.r, wys: n.wys };
}
