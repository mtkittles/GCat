import { arcParams, pointAt, type Program, stateOf } from "@/lib/parser";
import { toolProfile } from "./cylinder";
import type { PieceBox } from "./pieces";
import { cuttingRadius, toolOf, type Setup } from "./setup";

/*
  Mapa wysokości półfabrykatu frezarki (widok z góry): wspólna dla bryły 3D
  i miniatur detali w galerii, więc oba miejsca pokazują ten sam obrobiony detal.
  Kształt czoła narzędzia (kulisty, z promieniem naroża, V/fazownik, wiertło) — z `toolProfile`.
*/
export interface MillMeta { minX: number; maxX: number; minY: number; maxY: number; top: number; bottom: number; nx: number; ny: number; cx: number; cy: number }

const CELL_TARGET = 0.35;   // największa komórka mapy wysokości [mm]
const CELL_MIN = 0.15;      // najmniejsza komórka — na mocnych urządzeniach
const GRID_MIN = 100;

/**
 * Siatka mapy wysokości dla jednego detalu (prostopadłościan z `stockBoxes`);
 * `cap` — górny limit punktów na bok (zależny od urządzenia), budżet dzielony między detale.
 * `coarse` — miniatura: dowolnie duże oczko, tylko tyle punktów, ile ma obrazek.
 */
export function millMeta(box: PieceBox, count: number, cap: number, coarse = false): MillMeta {
  const { x0: minX, x1: maxX, y0: minY, y1: maxY, top, bottom } = box;
  const spanX = Math.max(1e-6, maxX - minX), spanY = Math.max(1e-6, maxY - minY);
  const budget = (cap * cap) / Math.max(1, count);
  const raw = Math.sqrt((spanX * spanY) / budget);
  const cell = coarse ? Math.max(raw, CELL_MIN) : Math.max(CELL_MIN, Math.min(CELL_TARGET, raw));
  const nx = Math.max(coarse ? 20 : GRID_MIN, Math.min(Math.round(cap * 1.8), Math.round(spanX / cell)));
  const ny = Math.max(coarse ? 12 : 40, Math.min(Math.round(cap * 1.8), Math.round(nx * spanY / spanX)));
  return { minX, maxX, minY, maxY, top, bottom, nx, ny, cx: (maxX - minX) / nx, cy: (maxY - minY) / ny };
}

/**
 * Dokładne krawędzie obróbki (paczka „wygląd symulatora”, 2026-12-29). Sama mapa wysokości ma ściany schodkowe, co oczko siatki.
 * Dla węzłów leżących bliżej krawędzi narzędzia niż jedno oczko zapamiętujemy, o ile dosunąć je w planie, żeby stanęły dokładnie
 * na tej krawędzi: węzeł dna i węzeł wierzchu trafiają w to samo miejsce, więc ściana wychodzi pionowa i gładka.
 *   s  — odległość węzła od brzegu śladu na jego poziomie (im dalej, tym głębiej w dnie); ix, iy — dosunięcie na zewnątrz, iz — wysokość tam
 *   o  — odległość (≤ 0) nieskrawanego węzła od najbliższego niższego śladu; ox, oy — dosunięcie do niego, oz — poziom śladu
 *   gx, gy — pochylenie powierzchni w węźle (faza, stożek wiertła), żeby dosunięty węzeł został na tej samej powierzchni
 */
export interface Ostre {
  s: Float32Array; ix: Float32Array; iy: Float32Array; iz: Float32Array;
  o: Float32Array; ox: Float32Array; oy: Float32Array; oz: Float32Array;
  gx: Float32Array; gy: Float32Array;
  /** zmieniony prostokąt siatki od ostatniego odczytu: i0, j0, i1, j1 */
  brudne: [number, number, number, number] | null;
}
export function ostre(m: MillMeta): Ostre {
  const n = (m.nx + 1) * (m.ny + 1), f = (v = 0) => new Float32Array(n).fill(v);
  return { s: f(Infinity), ix: f(), iy: f(), iz: f(), o: f(-Infinity), ox: f(), oy: f(), oz: f(), gx: f(), gy: f(), brudne: null };
}
const EPS = 1e-3, SKOK = 0.15;
/** Węzeł leżący dokładnie na brzegu śladu zawsze należy do śladu (błąd zaokrąglenia nie może decydować), a pas dosuwania obejmuje pełne oczko. */
const NA_BRZEGU = 1e-6, OCZKO = 1.0001;

/**
 * Położenie węzła na rysowanej bryle: `p` = x, y, z (mm). Zwraca rodzaj: 0 — płaszczyzna albo powierzchnia z pochyleniem,
 * 1 — węzeł na krawędzi ściany; wtedy `p[3], p[4]` to normalna ściany w planie (od materiału).
 */
export function wezel(h: Float32Array, os: Ostre, m: MillMeta, i: number, j: number, p: number[]): 0 | 1 {
  const W = m.nx + 1, k = j * W + i, hk = h[k];
  let dx = 0, dy = 0, z = hk, sciana: 0 | 1 = 0;
  /** Sąsiedzi w kierunku (x, y): czy któryś leży wyżej (`zn` 1) albo niżej (−1) niż powierzchnia tego węzła przedłużona do sąsiada. */
  const uskok = (x: number, y: number, z0: number, zn: 1 | -1) => {
    const a = x > 1e-9 ? 1 : x < -1e-9 ? -1 : 0, b = y > 1e-9 ? 1 : y < -1e-9 ? -1 : 0;
    for (const [u, v] of [[a, 0], [0, b], [a, b]]) {
      const ii = i + u, jj = j + v; if ((!u && !v) || ii < 0 || jj < 0 || ii > m.nx || jj > m.ny) continue;
      if (zn * (h[jj * W + ii] - z0 - (zn < 0 ? os.gx[k] * u * m.cx + os.gy[k] * v * m.cy : 0)) > 0.01) return true;
    }
    return false;
  };
  if (os.o[k] > -Infinity && os.oz[k] < hk - EPS && uskok(os.ox[k], os.oy[k], hk, -1)) {
    dx = os.ox[k]; dy = os.oy[k]; z += os.gx[k] * dx + os.gy[k] * dy; sciana = 1;
  } else if (os.s[k] < Infinity && (os.ix[k] || os.iy[k]) && uskok(os.ix[k], os.iy[k], hk + os.iz[k], 1)) { dx = os.ix[k]; dy = os.iy[k]; z += os.iz[k]; sciana = 1; }
  p[3] = 0; p[4] = 0;
  if (sciana) {
    const zn = dx === os.ox[k] && dy === os.oy[k] ? 1 : -1, l = Math.hypot(dx, dy);
    // wierzch dosuwa się do narzędzia (kierunek normalnej), dno — od narzędzia (przeciwny)
    if (l > 1e-9) { p[3] = (zn * dx) / l; p[4] = (zn * dy) / l; }
    // na brzegu półfabrykatu węzeł zostaje na boku: przesuwa się tylko wzdłuż niego, do tej samej krawędzi
    const bx = i === 0 || i === m.nx, by = j === 0 || j === m.ny;
    if (bx && by) { dx = 0; dy = 0; }
    else if (bx) { dy = Math.abs(p[4]) > 0.35 ? (l / p[4]) * zn : 0; dx = 0; }
    else if (by) { dx = Math.abs(p[3]) > 0.35 ? (l / p[3]) * zn : 0; dy = 0; }
  }
  p[0] = m.minX + i * m.cx + dx; p[1] = m.minY + j * m.cy + dy; p[2] = Math.min(m.top, Math.max(m.bottom, z));
  return sciana;
}

/**
 * Nanosi na mapę wysokości ubytek z podanego zakresu postępu. `deadline` (performance.now()) —
 * długie programy z CAM liczone porcjami: zwraca postęp, do którego zdążyło. `os` — dokładne krawędzie do widoku 3D
 * (miniatury i testy liczą samą mapę).
 */
export function carve(h: Float32Array, m: MillMeta, program: Program, lengths: number[], setup: Setup, mode: "mill" | "lathe", from: number, to: number, deadline = Infinity, os?: Ostre): number {
  let acc = 0;
  for (let i = 0; i < program.segments.length; i++) {
    const sg = program.segments[i];
    const len = lengths[i];
    const segStart = acc, segEnd = acc + len;
    acc = segEnd;
    if (sg.kind === "rapid" || sg.kind === "dwell" || segEnd <= from || segStart >= to) continue;
    if (deadline !== Infinity && performance.now() > deadline) return Math.max(from, segStart);
    const t0 = Math.max(0, (from - segStart) / (len || 1));
    const t1 = Math.min(1, (to - segStart) / (len || 1));
    if (t1 <= t0) continue;
    const tl = toolOf(setup, stateOf(program, sg)?.tool ?? null, mode);
    const r = cuttingRadius(tl), prof = toolProfile(tl);
    const p0 = pointAt(sg, t0), p1 = pointAt(sg, t1), poziomo = Math.abs(p1.z - p0.z) < 1e-6;
    // Ruch na stałej wysokości i zagłębianie w osi: każdy węzeł liczony raz, z najbliższego punktu toru. Ślad jest wtedy dokładny,
    // a praca nie rośnie z długością ruchu. Zjazd po skosie i linia śrubowa idą krokami.
    if (sg.kind === "linear" && (poziomo || Math.hypot(p1.x - p0.x, p1.y - p0.y) < 1e-6)) {
      const vx = p1.x - p0.x, vy = p1.y - p0.y, l2 = vx * vx + vy * vy;
      odcisk(h, m, os, r, prof, Math.min(p0.z, p1.z), Math.min(p0.x, p1.x), Math.min(p0.y, p1.y), Math.max(p0.x, p1.x), Math.max(p0.y, p1.y), (x, y, q) => {
        const t = l2 > 1e-12 ? Math.min(1, Math.max(0, ((x - p0.x) * vx + (y - p0.y) * vy) / l2)) : 0; q[0] = p0.x + vx * t; q[1] = p0.y + vy * t;
      });
      continue;
    }
    if (sg.kind === "arc" && poziomo && sg.plane === 17) {
      const { start, sweep, r: ra } = arcParams(sg), a0 = start + sweep * t0, da = sweep * (t1 - t0), zn = Math.sign(da), kat = Math.abs(da), cx = sg.center.x, cy = sg.center.y;
      odcisk(h, m, os, r, prof, p0.z, cx - ra, cy - ra, cx + ra, cy + ra, (x, y, q) => {
        // kąt węzła liczony od początku łuku w stronę ruchu; poza łukiem najbliższy jest jeden z końców
        let u = (Math.atan2(y - cy, x - cx) - a0) * zn; u -= Math.floor(u / (2 * Math.PI)) * 2 * Math.PI;
        if (u > kat) { const e = (p1.x - x) ** 2 + (p1.y - y) ** 2 < (p0.x - x) ** 2 + (p0.y - y) ** 2 ? p1 : p0; q[0] = e.x; q[1] = e.y; return; }
        const w = a0 + zn * u; q[0] = cx + ra * Math.cos(w); q[1] = cy + ra * Math.sin(w);
      });
      continue;
    }
    // krok: grzbiet między sąsiednimi położeniami narzędzia nie przekracza 0,005 mm
    const steps = Math.max(1, Math.ceil((len * (t1 - t0)) / Math.max(Math.min(m.cx, m.cy) * 0.7, Math.min(0.6, Math.sqrt(0.04 * r)))));
    for (let k = 0; k <= steps; k++) { const p = pointAt(sg, t0 + ((t1 - t0) * k) / steps); odcisk(h, m, os, r, prof, p.z, p.x, p.y, p.x, p.y, (_x, _y, q) => { q[0] = p.x; q[1] = p.y; }); }
  }
  return to;
}

/**
 * Ślad narzędzia na wysokości `z`: węzły w prostokącie toru (`x0…y1`) powiększonym o promień. `blisko` podaje najbliższy punkt toru.
 * Z krawędziami pas jest o jedno oczko szerszy, bo dosuwają się też węzły tuż za brzegiem śladu.
 */
function odcisk(h: Float32Array, m: MillMeta, os: Ostre | undefined, r: number, prof: ((d: number) => number) | null, z: number, x0: number, y0: number, x1: number, y1: number, blisko: (x: number, y: number, q: number[]) => void) {
  if (z >= m.top) return;
  const R = r + (os ? m.cx + m.cy : 0), W = m.nx + 1, q = [0, 0];
  const i0 = Math.max(0, Math.floor((x0 - R - m.minX) / m.cx)), i1 = Math.min(m.nx, Math.ceil((x1 + R - m.minX) / m.cx));
  const j0 = Math.max(0, Math.floor((y0 - R - m.minY) / m.cy)), j1 = Math.min(m.ny, Math.ceil((y1 + R - m.minY) / m.cy));
  if (i0 > i1 || j0 > j1) return;
  if (os) { const b = os.brudne; os.brudne = b ? [Math.min(b[0], i0), Math.min(b[1], j0), Math.max(b[2], i1), Math.max(b[3], j1)] : [i0, j0, i1, j1]; }
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const x = m.minX + i * m.cx, y = m.minY + j * m.cy; blisko(x, y, q);
    const dx = x - q[0], dy = y - q[1], d2 = dx * dx + dy * dy;
    if (d2 > R * R) continue;
    const k = j * W + i;
    if (d2 <= (r + NA_BRZEGU) ** 2) {
      const zt = Math.max(prof ? z + prof(Math.sqrt(d2)) : z, m.bottom);
      if (zt < h[k] || (os && zt <= h[k] + EPS)) {
        if (os) skrawany(os, k, h[k] - zt, dx, dy, d2, r, zt, z, prof, m);
        if (zt < h[k]) h[k] = zt;
        continue;
      }
    }
    if (os) obok(os, k, h[k], dx, dy, d2, r, z, prof, m);
  }
}

/** Węzeł zdjęty przez narzędzie: zapamiętaj najgłębsze położenie w śladzie na tym poziomie; przy brzegu — dosunięcie do krawędzi. */
function skrawany(os: Ostre, k: number, spadek: number, dx: number, dy: number, d2: number, r: number, z: number, tip: number, prof: ((d: number) => number) | null, m: MillMeta) {
  const d = Math.sqrt(d2);
  if (spadek > SKOK) os.s[k] = -1; // nowy poziom: krawędzie poprzedniego przejścia już nie obowiązują
  if (os.oz[k] >= z - EPS) os.o[k] = -Infinity;
  if (prof) { const e = 0.02, n = d > 1e-6 ? (prof(Math.min(r, d + e)) - prof(Math.max(0, d - e))) / (Math.min(r, d + e) - Math.max(0, d - e)) / d : 0, g = Math.min(40 / (d || 1), n); os.gx[k] = z > m.bottom ? g * dx : 0; os.gy[k] = z > m.bottom ? g * dy : 0; }
  else { os.gx[k] = 0; os.gy[k] = 0; }
  const s = r - d;
  if (os.s[k] !== Infinity && s <= os.s[k]) return;
  os.s[k] = s; os.ix[k] = 0; os.iy[k] = 0; os.iz[k] = 0;
  if (d < 1e-9) return;
  const ux = dx / d, uy = dy / d, zk = Math.max(m.bottom, prof ? tip + prof(r) : tip);
  // ściana jest tylko wtedy, gdy narzędzie na pełnym promieniu wchodzi pod wierzch materiału
  if (s < (Math.abs(ux) * m.cx + Math.abs(uy) * m.cy) * OCZKO && zk < m.top - EPS) { os.ix[k] = ux * s; os.iy[k] = uy * s; os.iz[k] = zk - z; }
}

/**
 * Węzeł nietknięty tuż za brzegiem śladu: zapamiętaj najbliższą krawędź niższej powierzchni. Dla zarysu kulistego i stożkowego to
 * miejsce, w którym powierzchnia węzła przecina się z powierzchnią narzędzia; łagodne grzbiety między przejściami krawędzią nie są.
 */
function obok(os: Ostre, k: number, hk: number, dx: number, dy: number, d2: number, r: number, tip: number, prof: ((d: number) => number) | null, m: MillMeta) {
  if (tip >= hk - EPS) return;
  const d = Math.sqrt(d2); if (d < 1e-9) return;
  const ux = dx / d, uy = dy / d, pas = Math.abs(ux) * m.cx + Math.abs(uy) * m.cy;
  let s = r - d;
  if (prof) {
    const g = os.gx[k] * ux + os.gy[k] * uy, f = (t: number) => (d - t > r ? -1 : hk - t * g - tip - prof(Math.max(0, d - t)));
    if (f(pas) <= 0) return;
    let a = 0, b = pas; for (let q = 0; q < 14; q++) { const c = (a + b) / 2; if (f(c) < 0) a = c; else b = c; }
    // krawędź jest tam, gdzie obie powierzchnie schodzą się pod kątem większym niż 15°; to samo przejście oglądane z innego punktu toru nią nie jest
    const e = 0.02, re = d - b, n = b < d - r + 1e-6 ? 40 : (prof(re) - prof(Math.max(0, re - e))) / Math.min(re || e, e), ax = os.gx[k], ay = os.gy[k];
    if ((ax * n * ux + ay * n * uy + 1) / Math.sqrt((ax * ax + ay * ay + 1) * (n * n + 1)) > 0.966) return;
    s = -b;
  }
  if (s > 0 || s <= os.o[k] || -s >= pas * OCZKO) return;
  os.o[k] = s; os.ox[k] = ux * s; os.oy[k] = uy * s; os.oz[k] = Math.max(tip, m.bottom);
}
