/*
  Wycinanie wypukłych kieszeni z bryły obrotowej (przebudowa głowicy 2026-12-30). Bryła to łamana profilu obrócona wokół +y,
  a kieszeń i gniazdo to części wspólne półprzestrzeni. Wynik: płaskie ściany i ostre krawędzie jak po frezowaniu,
  bez próbkowania promienia (dawny model miał przez nie poszarpane gniazda).
  Ściany bryły = ściany obrotowe poza wycięciami + ściany wycięć wewnątrz bryły. Na końcu `zszyj` dopisuje wierzchołki
  leżące na cudzych krawędziach, więc siatka jest ciągła, a obrys (obrysy.ts) nie ma przypadkowych linii.
*/
import * as THREE from "three";

export type V3 = [number, number, number];
/** normalna powierzchni w punkcie (gładka na walcach i zaokrągleniach) */
export type Normalna = (p: V3) => V3;
/** półprzestrzeń n·p ≤ d; `nf` — normalna ściany wycięcia, skierowana w wycięcie */
export interface Plaszczyzna { n: V3; d: number; nf?: Normalna }
export interface Sciana { p: V3[]; nf: Normalna; wycieta: boolean }

const EPS = 1e-7;
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Podział wielokąta wypukłego płaszczyzną: [część n·p ≤ d, część n·p ≥ d]; brak części — null. */
function podziel(p: V3[], { n, d }: Plaszczyzna): [V3[] | null, V3[] | null] {
  const s = p.map((q) => dot(n, q) - d);
  if (s.every((v) => v <= EPS)) return [p, null];
  if (s.every((v) => v >= -EPS)) return [null, p];
  const w: V3[] = [], z: V3[] = [];
  for (let i = 0; i < p.length; i++) {
    const j = (i + 1) % p.length, a = s[i], b = s[j];
    if (a <= EPS) w.push(p[i]); if (a >= -EPS) z.push(p[i]);
    if ((a < -EPS && b > EPS) || (a > EPS && b < -EPS)) {
      // punkt przecięcia liczony zawsze od strony wewnętrznej, więc sąsiednie ściany dostają ten sam
      const [u, v, su, sv] = a < 0 ? [p[i], p[j], a, b] : [p[j], p[i], b, a], t = su / (su - sv);
      const q: V3 = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t]; w.push(q); z.push(q);
    }
  }
  return [w.length > 2 ? w : null, z.length > 2 ? z : null];
}
export function czescWspolna(p: V3[], pl: Plaszczyzna[]): V3[] | null {
  let q: V3[] | null = p; for (const x of pl) { q = podziel(q, x)[0]; if (!q) return null; } return q;
}
/** Kawałki wielokąta poza wycięciem. Bez części wspólnej wielokąt wraca w całości, żeby nie dzielić go niepotrzebnie. */
export function poza(p: V3[], pl: Plaszczyzna[]): V3[][] {
  if (!czescWspolna(p, pl)) return [p];
  const out: V3[][] = []; let r: V3[] | null = p;
  for (const x of pl) { const [w, z]: [V3[] | null, V3[] | null] = podziel(r, x); if (z) out.push(z); r = w; if (!r) break; }
  return out;
}

/** Profil bryły: kolejne punkty [promień, y]; powierzchnia patrzy w prawo od kierunku obiegu (dół na zewnątrz, bok w górę, góra do osi). */
export type Profil = [number, number][];
const naKole = (r: number, y: number, a: number): V3 => [Math.cos(a) * r, y, Math.sin(a) * r];
function normalnaProfilu(a: [number, number], b: [number, number]): Normalna {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nr = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
  return (p) => { const h = Math.hypot(p[0], p[2]) || 1; return [(nr * p[0]) / h, ny, (nr * p[2]) / h]; };
}
/** Ściany odcinka profilu na kątach a0 + i·da, i = 0…n−1. */
export function scianyProfilu(pr: Profil, n: number, a0: number, da: number): Sciana[] {
  const out: Sciana[] = [];
  for (let k = 0; k + 1 < pr.length; k++) {
    const [r0, y0] = pr[k], [r1, y1] = pr[k + 1], nf = normalnaProfilu(pr[k], pr[k + 1]);
    for (let i = 0; i < n; i++) {
      const a = a0 + i * da, b = a + da;
      out.push({ p: [naKole(r0, y0, a), naKole(r1, y1, a), naKole(r1, y1, b), naKole(r0, y0, b)], nf, wycieta: false });
    }
  }
  return out;
}
/** Plastry wypukłe wypełniające bryłę między sąsiednimi wysokościami boku (od osi do powierzchni). */
function plastry(bok: Profil, n: number, a0: number, da: number): Plaszczyzna[][] {
  const out: Plaszczyzna[][] = [];
  for (let k = 0; k + 1 < bok.length; k++) {
    const [r0, y0] = bok[k], [r1, y1] = bok[k + 1]; if (y1 - y0 < 1e-6) continue;
    const pl: Plaszczyzna[] = [{ n: [0, -1, 0], d: -y0 }, { n: [0, 1, 0], d: y1 }];
    for (let i = 0; i < n; i++) {
      const s = a0 + (i + 0.5) * da, c = Math.cos(da / 2), l = Math.hypot(y1 - y0, (r0 - r1) * c), nn: V3 = [(Math.cos(s) * (y1 - y0)) / l, ((r0 - r1) * c) / l, (Math.sin(s) * (y1 - y0)) / l];
      pl.push({ n: nn, d: dot(nn, naKole(r0, y0, a0 + i * da)) });
    }
    out.push(pl);
  }
  return out;
}

/** Podział obwodu wspólny dla całej bryły: boków jest ok. 120, parzyście, a wierzchołki leżą symetrycznie względem osi x i z. */
export function podzialObwodu(z: number) { let n = Math.ceil(120 / z); if ((n * z) % 2) n++; const da = (Math.PI * 2) / (n * z); return { n, da, a0: -Math.round(0.75 * n) * da }; }

/**
  Bryła obrotowa z wycięciami powtarzanymi `z` razy po obwodzie. `profil`: cały zarys poza otworem w osi; `bok`: jego część
  z rosnącym y; `wyciecia(i)`: wypukłe wycięcia zęba i. Liczy się jeden ząb, reszta to obroty.
*/
export function wytnij(o: { profil: Profil; bok: Profil; z: number; wyciecia: (i: number) => Plaszczyzna[][] }): Sciana[] {
  const { n, da, a0 } = podzialObwodu(o.z), sektor = (Math.PI * 2) / o.z;
  const sasiedzi = [-2, -1, 0, 1, 2].filter((i, k, t) => o.z > 2 || t.findIndex((j) => (j - i) % o.z === 0) === k), wyc = sasiedzi.map(o.wyciecia), wszystkie = wyc.flat();
  const zab: Sciana[] = [];
  for (const s of scianyProfilu(o.profil, n, a0, da)) {
    let cz = [s.p]; for (const w of wszystkie) cz = cz.flatMap((p) => poza(p, w));
    for (const p of cz) zab.push({ p, nf: s.nf, wycieta: false });
  }
  const pl = plastry(o.bok, n * o.z, a0, da), moje = wyc[sasiedzi.indexOf(0)];
  for (const w of moje) for (const [k, s] of w.entries()) {
    const u = unit(cross(s.n, Math.abs(s.n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), v = cross(s.n, u), c: V3 = [s.n[0] * s.d, s.n[1] * s.d, s.n[2] * s.d], B = 400;
    const start = ([[-B, -B], [-B, B], [B, B], [B, -B]] as const).map(([a, b]): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, c[2] + u[2] * a + v[2] * b]);
    const q = czescWspolna(start, w.filter((_, j) => j !== k)); if (!q) continue;
    const nf = s.nf ?? (() => [-s.n[0], -s.n[1], -s.n[2]] as V3);
    for (const plaster of pl) {
      const r = czescWspolna(q, plaster); if (!r) continue;
      let cz = [r]; for (const inne of wszystkie) if (inne !== w) cz = cz.flatMap((p) => poza(p, inne));
      for (const p of cz) zab.push({ p, nf, wycieta: true });
    }
  }
  const obrot = (a: number) => { const c = Math.cos(a), s = Math.sin(a), f = (p: V3): V3 => [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c], w = (p: V3): V3 => [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; return (t: Sciana): Sciana => ({ p: t.p.map(f), nf: (p) => f(t.nf(w(p))), wycieta: t.wycieta }); };
  // styki z sąsiednimi zębami też wymagają wspólnych wierzchołków
  const obok = o.z > 1 ? [obrot(sektor), obrot(-sektor)].flatMap((f) => zab.map(f)) : [], gotowy = zszyj(zab, obok);
  return Array.from({ length: o.z }, (_, i) => (i ? gotowy.map(obrot(i * sektor)) : gotowy)).flat();
}

/** Dopisuje do krawędzi ścian wierzchołki innych ścian, które na nich leżą, i scala wierzchołki w tym samym miejscu (z dokładnością rachunku). */
export function zszyj(sciany: Sciana[], obok: Sciana[] = []): Sciana[] {
  const OCZKO = 2, TOL = 2e-5, siatka = new Map<string, V3[]>(), kl = (x: number, y: number, z: number) => `${x},${y},${z}`, c = (v: number) => Math.floor(v / OCZKO);
  const wspolny = (p: V3): V3 => {
    for (let i = c(p[0] - TOL); i <= c(p[0] + TOL); i++) for (let j = c(p[1] - TOL); j <= c(p[1] + TOL); j++) for (let k = c(p[2] - TOL); k <= c(p[2] + TOL); k++)
      for (const q of siatka.get(kl(i, j, k)) ?? []) if (Math.abs(q[0] - p[0]) < TOL && Math.abs(q[1] - p[1]) < TOL && Math.abs(q[2] - p[2]) < TOL) return q;
    const g = kl(c(p[0]), c(p[1]), c(p[2])), t = siatka.get(g); if (t) t.push(p); else siatka.set(g, [p]); return p;
  };
  const wsp = (s: Sciana): Sciana => { const p = s.p.map(wspolny); return { ...s, p: p.filter((q, i) => q !== p[(i + 1) % p.length]) }; };
  const moje = sciany.map(wsp).filter((s) => s.p.length > 2); for (const s of obok) s.p.forEach(wspolny);
  return moje.map((s) => {
    const p: V3[] = [];
    s.p.forEach((a, i) => {
      const b = s.p[(i + 1) % s.p.length], v: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = dot(v, v), na: [number, V3][] = [], byly = new Set<string>();
      p.push(a);
      const kroki = Math.ceil(Math.sqrt(l2) / OCZKO) + 1;
      for (let k = 0; k <= kroki; k++) {
        const t = k / kroki, x = a[0] + v[0] * t, y = a[1] + v[1] * t, z = a[2] + v[2] * t;
        for (let i1 = c(x - OCZKO / 2); i1 <= c(x + OCZKO / 2); i1++) for (let j1 = c(y - OCZKO / 2); j1 <= c(y + OCZKO / 2); j1++) for (let k1 = c(z - OCZKO / 2); k1 <= c(z + OCZKO / 2); k1++) {
          const g = kl(i1, j1, k1); if (byly.has(g)) continue; byly.add(g);
          for (const q of siatka.get(g) ?? []) {
            if (q === a || q === b) continue;
            const w: V3 = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], u = dot(w, v) / l2; if (u <= 0 || u >= 1) continue;
            if (Math.hypot(w[0] - v[0] * u, w[1] - v[1] * u, w[2] - v[2] * u) < TOL) na.push([u, q]);
          }
        }
      }
      na.sort((m, n) => m[0] - n[0]).forEach(([, q]) => p.push(q));
    });
    return { ...s, p };
  });
}

const pole3 = (a: V3, b: V3, c: V3) => Math.hypot(...cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]));
/** Ściany → siatka bez indeksów z normalnymi; każdy trójkąt zwrócony zgodnie z normalną powierzchni. */
export function siatkaScian(s: Sciana[]): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [];
  const tri = (a: V3, b: V3, c: V3, nf: Normalna) => {
    const g = cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]); if (Math.hypot(...g) < 1e-9) return;
    const t = dot(g, nf([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3])) >= 0 ? [a, b, c] : [a, c, b];
    for (const p of t) { pos.push(...p); nor.push(...unit(nf(p))); }
  };
  for (const { p, nf } of s) {
    if (p.length === 3) { tri(p[0], p[1], p[2], nf); continue; }
    // czworokąt po przekątnej, przy której żaden trójkąt nie jest odcinkiem (wierzchołek dopisany na krawędzi musi zostać w siatce)
    if (p.length === 4) { const i = [0, 1].find((q) => pole3(p[q], p[q + 1], p[q + 2]) > 1e-6 && pole3(p[q], p[q + 2], p[(q + 3) % 4]) > 1e-6); if (i !== undefined) { tri(p[i], p[i + 1], p[i + 2], nf); tri(p[i], p[i + 2], p[(i + 3) % 4], nf); continue; } }
    const m: V3 = [0, 0, 0]; for (const q of p) for (let i = 0; i < 3; i++) m[i] += q[i] / p.length;
    p.forEach((a, i) => tri(m, a, p[(i + 1) % p.length], nf));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  return g;
}
