/*
  Bryły noży tokarskich C1 (S3b, decyzje Łukasza 2026-11-30): wytaczak, przecinak, nóż do gwintów — wspólne dla
  symulatora (Sim3D, tryb tokarki) i modeli w artykułach (modele.ts).

  Układ bryły jak w symulatorze tokarki: x = oś Z tokarki, y = oś X (promień, od osi przedmiotu), z = normalna
  powierzchni natarcia (pion). Punkt P noża (latheOutline) leży w (0, 0, 0), powierzchnia natarcia w z = 0,
  płytka i oprawka pod nią (z < 0). Obrys płytki wytaczaka i jego położenie biorą się z latheOutline — ten sam
  obrys rysuje symulator 2D i liczy obwiednię ubytku.

  Dane ze źródłem: kąt naroża i grubość płytki, kąt przyłożenia C = 7° (ISO 1832, src/lib/iso1832.ts), długość
  krawędzi z okręgu wpisanego (noz.ts), kąty przystawienia wytaczaka 95° i 93° oraz granice wysięgu (artykuł
  „Nóż tokarski wewnętrzny”), wysokość zarysu gwintu metrycznego ≈ 0,614 · P i d2 = d − 0,6495 · P (źródło iso68-1),
  Whitwortha 0,6403 · P (boltscience-whitworth), kąt wzniosu φ = arctg(P / (π · d2)) (artykuł „Nóż do gwintów”).
  Pozostałe proporcje (trzonek, tuleja, ostrze nożowe, oprawka, podkładka, śruba) są poglądowe.
*/
import * as THREE from "three";
import { latheOutline } from "@/components/simulator/latheInsert";
import type { Tool } from "@/components/simulator/setup";
import { GRUBOSCI, PRZYLOZENIA } from "@/lib/iso1832";
import { dlugoscKrawedzi, kontur, odsun, pole, type Pt } from "@/lib/narzedzie3d/noz";
import type { Bryla, Mat, Strefa, Wymiar } from "./bryly";

const rad = (d: number) => (d * Math.PI) / 180;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const liczba = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
const ccw = (p: Pt[]) => (pole(p) > 0 ? p : [...p].reverse());

/** Graniastosłup z wielokąta w płaszczyźnie (x, y) od z0 do z1, z otworami okrągłymi. */
function graniastoslup(pts: Pt[], z0: number, z1: number, otwory: { c: Pt; r: number }[] = [], seg = 28) {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const o of otwory) { const p = new THREE.Path(); p.absarc(o.c[0], o.c[1], o.r, 0, Math.PI * 2, true); sh.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false, curveSegments: seg });
  g.translate(0, 0, z0);
  return g;
}
/** (x, y, z) → (z, x, y): przekrój w płaszczyźnie (y, z), wyciągnięcie wzdłuż x. */
const DO_X = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1);
/** Graniastosłup wzdłuż osi x (od x0 do x1) z przekroju w płaszczyźnie (y, z). */
function wzdluzX(przekroj: Pt[], x0: number, x1: number, otwory: { c: Pt; r: number }[] = [], seg = 40) {
  return graniastoslup(przekroj, x0, x1, otwory, seg).applyMatrix4(DO_X);
}
/** Koło (środek c, promień r) przycięte do v ≤ vMax — przekrój pręta z płaszczyzną gniazda płytki. */
export function kolo(c: Pt, r: number, n = 48, vMax = Infinity): Pt[] {
  if (vMax >= c[1] + r) return Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i / n) * Math.PI * 2), c[1] + r * Math.sin((i / n) * Math.PI * 2)] as Pt);
  const t = Math.asin(Math.max(-1, (vMax - c[1]) / r)), a0 = Math.PI - t, a1 = 2 * Math.PI + t;
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt; });
}
/** Środek ciężkości wielokąta (środek płytki i otworu). */
export function srodekPola(p: Pt[]): Pt {
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], k = x0 * y1 - x1 * y0;
    A += k; cx += (x0 + x1) * k; cy += (y0 + y1) * k;
  }
  return [cx / (3 * A), cy / (3 * A)];
}

/**
  Płytka: kontur górny w z = 0 i dolny w z = −s (ta sama liczba punktów, ta sama kolejność — przyłożenie przez
  odsunięcie spodu), otwór stożkowy (rG u góry, rD u dołu). Ściany boczne płaskie (ostre krawędzie), ściana otworu gładka.
*/
function plytkaBryla(gora: Pt[], dol: Pt[], s: number, otw?: { c: Pt; rG: number; rD: number }, n = 28) {
  const pos: number[] = [], idx: number[] = [];
  const dodaj = (x: number, y: number, z: number) => { pos.push(x, y, z); return pos.length / 3 - 1; };
  const tr = (a: number, b: number, c: number, nz: THREE.Vector3) => {
    const p = (i: number) => V(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    const nn = p(b).sub(p(a)).cross(p(c).sub(p(a)));
    if (nn.dot(nz) >= 0) idx.push(a, b, c); else idx.push(a, c, b);
  };
  const N = gora.length;
  const kolko = (r: number) => Array.from({ length: n }, (_, i) => [otw!.c[0] + r * Math.cos((-i / n) * Math.PI * 2), otw!.c[1] + r * Math.sin((-i / n) * Math.PI * 2)] as Pt);
  for (const [kont, z, nz] of [[gora, 0, V(0, 0, 1)], [dol, -s, V(0, 0, -1)]] as const) {
    const dziura = otw ? kolko(z === 0 ? otw.rG : otw.rD) : null;
    const b0 = pos.length / 3;
    for (const [x, y] of kont) dodaj(x, y, z);
    if (dziura) for (const [x, y] of dziura) dodaj(x, y, z);
    const tri = THREE.ShapeUtils.triangulateShape(kont.map(([x, y]) => new THREE.Vector2(x, y)), dziura ? [dziura.map(([x, y]) => new THREE.Vector2(x, y))] : []);
    for (const [a, b, c] of tri) tr(b0 + a, b0 + b, b0 + c, nz);
  }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    const a = dodaj(gora[i][0], gora[i][1], 0), b = dodaj(gora[j][0], gora[j][1], 0), c = dodaj(dol[i][0], dol[i][1], -s), d = dodaj(dol[j][0], dol[j][1], -s);
    const sr = srodekPola(gora), mid = V((gora[i][0] + gora[j][0]) / 2 - sr[0], (gora[i][1] + gora[j][1]) / 2 - sr[1], 0);
    tr(a, c, b, mid); tr(b, c, d, mid);
  }
  if (otw) {
    const b0 = pos.length / 3;
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; dodaj(otw.c[0] + otw.rG * Math.cos(t), otw.c[1] + otw.rG * Math.sin(t), 0); dodaj(otw.c[0] + otw.rD * Math.cos(t), otw.c[1] + otw.rD * Math.sin(t), -s); }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, t = ((i + 0.5) / n) * Math.PI * 2, doOsi = V(-Math.cos(t), -Math.sin(t), 0);
      tr(b0 + 2 * i, b0 + 2 * i + 1, b0 + 2 * j, doOsi); tr(b0 + 2 * j, b0 + 2 * i + 1, b0 + 2 * j + 1, doOsi);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/** Walec wzdłuż osi z (od z0 do z1), promienie na dole i u góry — śruba, łeb śruby. */
function walecZ(c: Pt, rDol: number, rGora: number, z0: number, z1: number, seg = 24) {
  const g = new THREE.CylinderGeometry(rGora, rDol, z1 - z0, seg);
  g.rotateX(Math.PI / 2); g.translate(c[0], c[1], (z0 + z1) / 2);
  return g;
}

/* ───────────────────────────── wytaczak ───────────────────────────── */

export type KsztaltWyt = "C" | "D";
/** kąt przystawienia wytaczaka: C — 95°, D — 93° (artykuł „Nóż tokarski wewnętrzny”: 91–95° przy odsadzeniu, płytka D) */
export const KR_WYT: Record<KsztaltWyt, number> = { C: 95, D: 93 };
/** okrąg wpisany płytki wytaczaka: 6,35 mm (symbol 06/07) dla trzonka do ⌀12, przy płytce D do ⌀16 (A16R-SDUCR 07), 9,525 mm (09/11) dla większych — poglądowo */
export const icWytaczaka = (D: number, k: KsztaltWyt = "C") => (D <= (k === "D" ? 16 : 12) ? 6.35 : 9.525);
export const grubosc = (ic: number) => (ic < 7 ? GRUBOSCI["02"] : GRUBOSCI.T3);
const symbolGrubosci = (ic: number) => (ic < 7 ? "02" : "T3");
/** Oznaczenie ISO 1832 płytki pozytywowej wytaczaka: CCMT 09T304 (C = 7°, M, T — otwór z pogłębieniem i łamacz z jednej strony). */
export function kodWytaczaka(k: KsztaltWyt, D: number, re: number) {
  const ic = icWytaczaka(D, k), l = dlugoscKrawedzi(k, ic);
  return `${k}CMT ${String(Math.floor(l)).padStart(2, "0")}${symbolGrubosci(ic)}${String(Math.round(re * 10)).padStart(2, "0")}`;
}
/** odległość wierzchołka od osi trzonka (poglądowo: D/2 plus zapas na płytkę) */
export const fWytaczaka = (D: number) => D / 2 + Math.max(1.5, 0.2 * D);

export interface WytaczakP {
  ksztalt: KsztaltWyt; re: number;
  /** średnica trzonka [mm] */ D: number;
  /** wysięg od tulei do wierzchołka [mm] */ L: number;
  /** długość krawędzi płytki; brak — jak w symulatorze (latheOutline) */ l?: number;
  kr?: number;
  /** długość tulei (odcinek trzonka objęty mocowaniem) [mm]; brak — 1,6 · D (lekcja 08.07 podaje Lz) */ lz?: number;
}
const narzedzie = (t: Partial<Tool> & Pick<Tool, "kind">): Tool => ({ d: 0, flutes: 0, angle: 0, corner: 0, len: 0, tiltA: 0, tiltB: 0, ...t });

export function wytaczak(p: WytaczakP): Bryla {
  const kr = p.kr ?? KR_WYT[p.ksztalt];
  const ins = latheOutline(narzedzie({ kind: "boring", d: p.re, angle: kr, shape: p.ksztalt, tip: 2 }), { L: p.l }).insert;
  // punkty obrysu: łuk naroża (9), A (koniec krawędzi głównej), F, B; teoretyczny wierzchołek N = A + B − F
  const A = ins[9], F = ins[10], B = ins[11];
  const N: Pt = [A[0] + B[0] - F[0], A[1] + B[1] - F[1]];
  const l = Math.hypot(A[0] - N[0], A[1] - N[1]);
  const ic = l * Math.sin(rad(p.ksztalt === "C" ? 80 : 55));
  const s = grubosc(ic), alfa = PRZYLOZENIA.C ?? 7;
  const gora = ccw(ins), dol = odsun(gora, -s * Math.tan(rad(alfa)));
  const c = srodekPola(gora);
  const otw = { c, rG: ic * 0.24, rD: ic * 0.15 };
  const R = p.D / 2, f = fWytaczaka(p.D);
  const xMax = Math.max(...ins.map((q) => q[0]));
  const x0 = 0.6, x1 = xMax + 2.5, xT = p.L, lT = p.lz ?? 1.6 * p.D, xK = xT + lT + 0.4 * p.D;
  const rh = Math.max(0.6, 0.07 * p.D), zc = -(s + rh + 0.4);
  const kanal = { c: [-f, zc] as Pt, r: rh };
  const przod = wzdluzX(kolo([-f, 0], R, 48, -s), x0, x1, [kanal]);
  const tyl = wzdluzX(kolo([-f, 0], R, 48), x1, xK, [kanal]);
  const plyt = plytkaBryla(gora, dol, s, otw);
  const sruba = walecZ(c, otw.rD * 0.95, otw.rG * 0.9, -s * 0.6, -0.12);
  const Rt = R * 1.55, Rk = R * 1.9;
  const tuleja = wzdluzX(kolo([-f, 0], Rt, 48), xT, xT + lT, [{ c: [-f, 0], r: R }]);
  const kolnierz = wzdluzX(kolo([-f, 0], Rk, 48), xT + lT - 0.35 * p.D, xT + lT, [{ c: [-f, 0], r: R }]);
  const czesci: [THREE.BufferGeometry, Mat][] = [[przod, "korpus"], [tyl, "korpus"], [plyt, "plytka"], [sruba, "ostrze"], [tuleja, "korpus"], [kolnierz, "korpus"]];
  const wKanale = (q: THREE.Vector3) => Math.hypot(q.y + f, q.z - zc) < rh + 0.05;
  const strefy: Record<number, Strefa> = {
    1: (q, i) => (i === 0 || i === 1) && !wKanale(q),
    2: (_, i) => i === 2,
    3: (q, i) => (i === 0 || i === 1) && wKanale(q),
    4: (_, i) => i === 4 || i === 5,
  };
  const xm = (x1 + xT) / 2;
  const punkty: Record<number, THREE.Vector3[]> = {
    1: [V(xm, -f, R), V(xm, -f - R, 0), V(xm, -f + R, 0)],
    2: [V(c[0] * 0.5 + F[0] * 0.5, c[1] * 0.5 + F[1] * 0.5, 0.02)],
    3: [V(x0 - 0.02, -f, zc)],
    4: [V(xT + lT * 0.45, -f, Rt), V(xT + lT * 0.45, -f - Rt, 0), V(xT + lT * 0.45, -f + Rt, 0)],
  };
  // wymiary: D trzonka, wysięg L, κr (krawędź główna a kierunek posuwu −x), rε
  const em = V((A[0] - N[0]) / l, (A[1] - N[1]) / l, 0);
  const mid = ins[4], dd = V(mid[0] - c[0], mid[1] - c[1], 0).normalize();
  const yL = Math.max(Rt - f, 0) + 0.45 * p.D;
  const wymiary: Wymiar[] = [
    { typ: "lin", p1: V(xm, -f, R), q1: V(xm, -f - R - 0.5 * p.D, R), p2: V(xm, -f, -R), q2: V(xm, -f - R - 0.5 * p.D, -R), tekst: `D ${liczba(p.D)}` },
    { typ: "lin", p1: V(0, 0, 0), q1: V(0, yL, 0), p2: V(xT, Rt - f, 0), q2: V(xT, yL, 0), tekst: `L ${liczba(p.L)}` },
    { typ: "kat", s: V(N[0], N[1], 0), p1: V(N[0], N[1], 0).addScaledVector(em, 0.8 * l), p2: V(N[0] - 0.8 * l, N[1], 0), r: 0.55 * l, tekst: `κr ${kr}°`, wewnatrz: true },
    { typ: "lin", p1: V(mid[0], mid[1], 0), q1: V(mid[0], mid[1], 0), p2: V(mid[0], mid[1], 0).addScaledVector(dd, 0.3 * l), q2: V(mid[0], mid[1], 0).addScaledVector(dd, 0.3 * l), tekst: `rε ${liczba(p.re)}` },
  ];
  return { czesci, punkty, strefy, wymiary, wysokosc: xK, izo: [0.35, 0.6, 0.7] };
}

/* ───────────────────────────── przecinak ───────────────────────────── */

export interface PrzecinakP {
  /** szerokość płytki [mm] */ w: number;
  /** krawędź płytki: płaska (przecinanie, rowki) albo z pełnym promieniem */ krawedz?: "plaska" | "promien";
  /** wysokość ostrza nożowego [mm] (poglądowo) */ h?: number;
}
/** długość płytki wzdłuż y — jak obrys w symulatorze (latheOutline: 12 mm) */
export const DL_PLYTKI_PRZEC = 12;

export function przecinak(p: PrzecinakP): Bryla {
  const w = p.w, li = DL_PLYTKI_PRZEC, hi = 5.5, H = p.h ?? 26, a7 = Math.tan(rad(7));
  const d = Math.min(0.12 * w, 0.35);
  let gora: Pt[];
  if (p.krawedz === "promien") {
    const r = w / 2, luk = Array.from({ length: 17 }, (_, i) => { const t = Math.PI + (Math.PI * i) / 16; return [r + r * Math.cos(t), r + r * Math.sin(t)] as Pt; });
    gora = [...luk, [w - d, li], [d, li]];
  } else gora = [[0, 0], [w, 0], [w - d, li], [d, li]];
  gora = ccw(gora);
  const dol = gora.map(([x, y]) => [x + (x - w / 2) * -0.04, y + hi * a7] as Pt);
  const plyt = plytkaBryla(gora, dol, hi);
  // ostrze nożowe: przekrój w płaszczyźnie (y, z), grubość tb wzdłuż x; gniazdo płytki z dociskiem sprężystym (szczelina)
  const tb = w * 0.78, xa = w / 2 - tb / 2, xb = w / 2 + tb / 2;
  const zD = -0.72 * H, zG = 0.28 * H, yK = 62, yS = li + 10;
  const prof: Pt[] = [
    [2, -hi], [2 + (-hi - zD) * a7, zD], [yK, zD], [yK, zG], [li * 0.55 + 0.6 * zG, zG], [li * 0.55, 0],
    [yS, 0], [yS, -0.7], [li, -0.7], [li, -hi],
  ];
  const ostrze = wzdluzX(prof, xa, xb);
  // oprawka (blok z dociskiem ostrza): ostrze wychodzi z bloku na wysięg l; śruby docisku na górze
  const yB = 34, oa = xa - 3, ob = xb + 16, zb0 = zD - 4, zb1 = zG + 4;
  const blok = graniastoslup([[oa, yB], [ob, yB], [ob, yK + 4], [oa, yK + 4]], zb0, zb1);
  const s1 = walecZ([xb + 7, yB + 8], 3, 3, zb1, zb1 + 1.6), s2 = walecZ([xb + 7, yB + 22], 3, 3, zb1, zb1 + 1.6);
  const czesci: [THREE.BufferGeometry, Mat][] = [[plyt, "plytka"], [ostrze, "ostrze"], [blok, "korpus"], [s1, "korpus"], [s2, "korpus"]];
  const strefy: Record<number, Strefa> = { 1: (_, i) => i >= 2, 2: (_, i) => i === 1, 3: (_, i) => i === 0 };
  const punkty: Record<number, THREE.Vector3[]> = {
    1: [V(ob - 4, yB + 15, zb1), V(oa, yB + 15, (zb0 + zb1) / 2), V(ob, yB + 15, (zb0 + zb1) / 2)],
    2: [V(xa, li + 10, zD * 0.5), V(xb, li + 10, zD * 0.5)],
    3: [V(w / 2, li * 0.3, 0.02)],
  };
  const wymiary: Wymiar[] = [
    { typ: "lin", p1: V(0, 0, 0), q1: V(0, -3, 0), p2: V(w, 0, 0), q2: V(w, -3, 0), tekst: `w ${liczba(w)}` },
    { typ: "lin", p1: V(xa, 24, zG), q1: V(xa - 8, 24, zG), p2: V(xa, 24, zD), q2: V(xa - 8, 24, zD), tekst: "h" },
    { typ: "lin", p1: V(w / 2, 0, -hi), q1: V(w / 2, 0, zD - 6), p2: V(w / 2, yB, zb0), q2: V(w / 2, yB, zD - 6), tekst: "l" },
  ];
  return { czesci, punkty, strefy, wymiary, wysokosc: yK + 4, izo: [0.7, 0.5, -0.5] };
}

/* ───────────────────────────── nóż do gwintów ───────────────────────────── */

export interface NozGwintP {
  wewn: boolean;
  /** kąt zarysu [°]: 60 (metryczny), 55 (Whitwortha); inny — tylko płytka V */ kat: number;
  /** płytka z pełnym zarysem (na jeden skok) albo V */ pelny: boolean;
  /** skok płytki z pełnym zarysem [mm] */ P: number;
  /** pochylenie płytki na podkładce o kąt wzniosu φ [°]; brak — bez pochylenia */ phi?: number;
  /** wysokość zęba płytki V [mm] (poglądowo) */ hV?: number;
}
/** wysokość zarysu gwintu zewnętrznego: metryczny 0,61343 · P (ISO 68-1), Whitwortha 0,640327 · P (BS 84) */
export const wysokoscZarysu = (kat: number, P: number) => (kat === 55 ? 0.640327 : 0.61343) * P;
/** kąt wzniosu φ = arctg(P / (π · d2)) [°] */
export const katWzniosu = (P: number, d2: number) => (Math.atan(P / (Math.PI * d2)) * 180) / Math.PI;
/** płytka gwintowa leżąca (trójkąt, okrąg wpisany 9,525 mm, grubość poglądowa 3,5 mm) */
const IC_G = 9.525, S_G = 3.5;

/** Obrys płytki gwintowej: trójkąt z zębem w każdym narożu; ząb narożnika 0 w (0, 0), skierowany w −y. */
export function obrysGwintowej(p: NozGwintP): { obrys: Pt[]; srodek: Pt; h: number; szer: number } {
  const th = rad(p.kat / 2);
  const h = p.pelny ? wysokoscZarysu(p.kat, p.P) : p.hV ?? 1.3;
  const w = h * Math.tan(th);
  const e = p.pelny ? Math.max(0.1, (p.P - 2 * w) / 2) : 0.15;
  const dl = 0.9, yN = h + dl, t30 = Math.tan(rad(30));
  const ys = yN + (w + e) / t30;
  const naroze: Pt[] = [[-(w + e), ys], [-(w + e), h], [-w, h], [0, 0], [w, h], [w + e, h], [w + e, ys]];
  const yc = yN + IC_G; // wierzchołek trójkąta (przed ścięciem zębem) leży 2 · ri = ic od środka
  const obr = (q: Pt, k: number): Pt => { const a = (k * 2 * Math.PI) / 3, x = q[0], y = q[1] - yc; return [x * Math.cos(a) - y * Math.sin(a), yc + x * Math.sin(a) + y * Math.cos(a)]; };
  // kolejność przeciwna do ruchu wskazówek: ząb dolny, prawy górny, lewy górny
  const obrys = [0, 1, 2].flatMap((k) => naroze.map((q) => obr(q, k)));
  return { obrys, srodek: [0, yc], h, szer: 2 * (w + e) };
}

export function nozGwint(p: NozGwintP): Bryla {
  const { obrys: o0, srodek: c0, h, szer } = obrysGwintowej(p);
  const zn = p.wewn ? -1 : 1; // wewnętrzny: ząb w +y (do ścianki otworu)
  const obrys = ccw(o0.map(([x, y]) => [x, zn * y] as Pt)), c: Pt = [c0[0], zn * c0[1]];
  const s = S_G, t = 2.4, zP = -s - t;
  const plyt = plytkaBryla(obrys, obrys, s, { c, rG: 2.3, rD: 1.6 });
  const tri = [0, 1, 2].map((k) => { const a = -Math.PI / 2 * zn + (k * 2 * Math.PI) / 3; return [c[0] + (IC_G - 0.5) * Math.cos(a), c[1] + (IC_G - 0.5) * Math.sin(a)] as Pt; });
  const podkl = graniastoslup(kontur(ccw(tri), 1.2, 4), zP, -s, [{ c, r: 1.6 }]);
  const leb = walecZ(c, 1.5, 2.1, -1.5, -0.1), trzpien = walecZ(c, 1.0, 1.0, zP - 3, -1.5);
  // pochylenie płytki o kąt wzniosu φ wokół osi y przez wierzchołek zęba (płytka, podkładka, śruba)
  const phi = p.phi ?? 0;
  const Rphi = new THREE.Matrix4().makeRotationY(rad(phi));
  for (const g of [plyt, podkl, leb, trzpien]) g.applyMatrix4(Rphi);
  const czesci: [THREE.BufferGeometry, Mat][] = [[plyt, "plytka"], [podkl, "korpus"], [leb, "ostrze"], [trzpien, "ostrze"]];
  const yT = Math.abs(c[1]) + IC_G / 2; // tylna krawędź trójkąta (od zęba)
  let wysokosc: number;
  const pod = otoczkaPkt(odsunTri(tri, 1.0));
  if (!p.wewn) {
    // nóż zewnętrzny: trzonek 25 × 25 prostopadle do osi; płytka przy narożu od strony uchwytu (−x)
    const xa = -IC_G * 0.95, xb = xa + 25, ya = yT + 1.0, yb = ya + 45;
    czesci.push([graniastoslup([[xa, ya], [xb, ya], [xb, yb], [xa, yb]], -25, 0), "korpus"]);
    czesci.push([graniastoslup(otoczkaPkt([...pod, [xa, ya], [xb, ya]]), -25, zP - 0.01), "korpus"]);
    wysokosc = yb;
  } else {
    // nóż wewnętrzny: okrągły trzonek wzdłuż osi z (jak wytaczak), gniazdo płytki ścięte do spodu podkładki
    const D = 20, R = D / 2, f = Math.abs(c[1]) + 2;
    const xa = -IC_G * 0.95, x1 = IC_G * 1.1, xK = 3 * D + 1.5 * D;
    czesci.push([wzdluzX(kolo([-f, 0], R, 48, zP - 0.01), xa, x1), "korpus"]);
    czesci.push([wzdluzX(kolo([-f, 0], R, 48), x1, xK), "korpus"]);
    czesci.push([graniastoslup(pod, zP - 4, zP - 0.01), "korpus"]);
    wysokosc = xK;
  }
  const P3 = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(Rphi);
  const kat2 = (k: number) => -Math.PI / 2 * zn + (k * 2 * Math.PI) / 3;
  const strefy: Record<number, Strefa> = { 1: (_, i) => i >= 4, 2: (_, i) => i === 0, 3: (_, i) => i === 1, 4: (_, i) => i === 2 || i === 3 };
  const rog1: Pt = [c[0] + IC_G * Math.cos(kat2(1)), c[1] + IC_G * Math.sin(kat2(1))];
  const bok02: Pt = [(tri[0][0] + tri[2][0]) / 2, (tri[0][1] + tri[2][1]) / 2], bok01: Pt = [(tri[0][0] + tri[1][0]) / 2, (tri[0][1] + tri[1][1]) / 2];
  const punkty: Record<number, THREE.Vector3[]> = {
    1: p.wewn ? [V(40, -Math.abs(c[1]) - 2, 10), V(40, -Math.abs(c[1]) - 12, 0)] : [V(10, yT + 25, 0), V(-IC_G * 0.95, yT + 25, -12)],
    2: [P3(c[0] + (rog1[0] - c[0]) * 0.55, c[1] + (rog1[1] - c[1]) * 0.55, 0.02)],
    3: [P3(bok02[0], bok02[1], zP + t / 2), P3(bok01[0], bok01[1], zP + t / 2)],
    4: [P3(c[0], c[1], -0.05)],
  };
  const k = Math.max(1.2, 1.4 * h);
  const w = h * Math.tan(rad(p.kat / 2));
  const wymiary: Wymiar[] = [
    { typ: "kat", s: V(0, 0, 0), p1: V(-w * k / h, zn * k, 0), p2: V(w * k / h, zn * k, 0), r: 0.75 * k, tekst: `${p.kat}°`, wewnatrz: true },
  ];
  if (p.pelny) wymiary.push({ typ: "lin", p1: V(-szer / 2, zn * h, 0), q1: V(-szer / 2, -zn * 1.6, 0), p2: V(szer / 2, zn * h, 0), q2: V(szer / 2, -zn * 1.6, 0), tekst: `P ${liczba(p.P)}` });
  return { czesci, punkty, strefy, wymiary, wysokosc, izo: p.wewn ? [0.35, 0.7, 0.6] : [0.3, 0.75, -0.6] };
}
/** trójkąt podkładki odsunięty na zewnątrz (oparcie w oprawce) */
const odsunTri = (tri: Pt[], d: number) => odsun(ccw(tri), d);
function otoczkaPkt(pts: Pt[]): Pt[] {
  const q = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const r of q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], r) <= 0) lo.pop(); lo.push(r); }
  for (const r of q.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], r) <= 0) up.pop(); up.push(r); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}

/* ─────────────────── układ modelu w artykule ─────────────────── */

/**
  Bryła noża w układzie sceny modelu (scena-model.ts obraca grupę o +90° wokół z, więc oś y bryły leży poziomo).
  Lokalnie (x, y, z) = (z, x, y) noża: po obrocie sceny powierzchnia natarcia jest pozioma (u góry), oś Z tokarki
  biegnie w poziomie (uchwyt po prawej), a przedmiot leży od strony kamery. Obrót właściwy (bez odbicia lustrzanego).
*/
const DO_MODELU = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1);
export function doModelu(b: Bryla): Bryla {
  const m = (v: THREE.Vector3) => v.clone().applyMatrix4(DO_MODELU);
  const odwr = (v: THREE.Vector3) => new THREE.Vector3(v.y, v.z, v.x);
  return {
    ...b,
    czesci: b.czesci.map(([g, k]) => [g.applyMatrix4(DO_MODELU), k]),
    punkty: Object.fromEntries(Object.entries(b.punkty).map(([n, pts]) => [n, pts.map(m)])),
    strefy: b.strefy && Object.fromEntries(Object.entries(b.strefy).map(([n, f]) => [n, (q: THREE.Vector3, i: number) => f(odwr(q), i)])),
    wymiary: b.wymiary?.map((w) => (w.typ === "lin" ? { ...w, p1: m(w.p1), q1: m(w.q1), p2: m(w.p2), q2: m(w.q2) } : { ...w, s: m(w.s), p1: m(w.p1), p2: m(w.p2) })),
  };
}
