import type { ReactNode } from "react";

/*
  Biblioteka rysunków skrawania (T-1 v2): płytka w oprawce w przekroju, wiór z łukiem zwijania,
  narost, kąty γ/α/φ, naroże płytki w rzucie aksonometrycznym (formy zużycia).
  Geometria liczona, nie rysowana na oko: wiór powstaje z h, φ i położenia powierzchni natarcia,
  więc grubość wióra hch = h·cos(φ − γ)/sin φ wychodzi sama.
  Wypełnienia kryjące (klasy .ins*, .chip, .wear w technologia.css) — nakładające się części się nie przenikają.
*/

export type Pt = [number, number];
const RAD = Math.PI / 180;
export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
export const dot = (a: Pt, b: Pt) => a[0] * b[0] + a[1] * b[1];
export const len = (a: Pt) => Math.hypot(a[0], a[1]);
export const unit = (a: Pt): Pt => mul(a, 1 / (len(a) || 1));
export const rotV = (v: Pt, deg: number): Pt => { const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
export const ang = (v: Pt) => Math.atan2(v[1], v[0]) / RAD;

export const dp = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Gładka krzywa przez punkty (Catmull-Rom → Bézier). */
export function smooth(pts: Pt[], close = false): string {
  if (pts.length < 3) return dp(pts, close);
  const P = close ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M ${P[1][0].toFixed(1)} ${P[1][1].toFixed(1)}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + (close ? " Z" : "");
}

/** Łuk kąta o środku c, promieniu r, od kierunku v0 do v1 (krótszą drogą). */
export function arcD(c: Pt, r: number, v0: Pt, v1: Pt): string {
  const a = add(c, mul(unit(v0), r)), b = add(c, mul(unit(v1), r));
  const cross = v0[0] * v1[1] - v0[1] * v1[0];
  return `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} A ${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

/* ───────────── płytka w oprawce (przekrój prostopadły do krawędzi) ─────────────
   Układ narzędzia: wierzchołek (0,0), powierzchnia natarcia = lewa ściana płytki (w górę),
   płytka leży na podkładce, a ta w gnieździe oprawki; trzpień przez otwór (system dźwigniowy).
   rot — pochylenie w oprawce (+ = natarcie dodatnie), an — kąt przyłożenia płytki (0 = płytka negatywna). */
export interface NozGeo { tip: Pt; d: Pt; n: Pt; fl: Pt; f: (p: Pt) => Pt; gamma: number; alpha: number }

export function nozGeo(x: number, y: number, k = 1, rot = 0, an = 0): NozGeo {
  const f = (p: Pt): Pt => { const q = rotV(p, rot); return [x + k * q[0], y + k * q[1]]; };
  const tip = f([0, 0]);
  const d = unit(sub(f([0, -1]), tip)), n = unit(sub(f([-1, 0]), tip));
  const fl = unit(sub(f([Math.cos(an * RAD), -Math.sin(an * RAD)]), tip));
  return { tip, d, n, fl, f, gamma: rot, alpha: an - rot };
}

export function Noz({ g, an = 0, groove = true, pin = true, hw = 64, ln = 280, holder = true }: {
  g: NozGeo; an?: number; groove?: boolean; pin?: boolean; hw?: number; ln?: number; holder?: boolean;
}) {
  const H = 100, t = 34, yb = -t * Math.tan(an * RAD);
  const rake: Pt[] = groove
    ? [[0, 0], [0, -3.5], [1.2, -5.8], [4, -10], [5.4, -14.5], [4.9, -19], [2.8, -22.6], [0, -25]]
    : [[0, 0]];
  const ins: Pt[] = [...rake, [0, -H + 1.6], [1.6, -H], [t - 1.6, -H], [t, -H + 1.6], [t, yb + 1.2], [t - 1.4, yb]];
  const shim: Pt[] = [[t + 1.5, yb + 1], [t + 15, yb + 1], [t + 15, -H + 8], [t + 1.5, -H + 8]];
  // trzonek oprawki biegnie równolegle do natarcia (od wierzchołka w górę), pod podkładką; czoło oprawki cofnięte o kąt przyłożenia
  const slope = Math.tan((an + 4) * RAD);
  const hold: Pt[] = [[t + 15, yb + 2], [t + 15 + hw, yb + 2 - hw * slope], [t + 15 + hw, -ln], [-6, -ln], [-6, -H - 2.5], [t + 15, -H - 2.5]];
  const F = (ps: Pt[]) => ps.map(g.f);
  return (
    <g>
      {holder && <path d={dp(F(hold))} className="ins-hold" />}
      {holder && <path d={dp(F(shim))} className="ins-shim" />}
      <path d={dp(F(ins))} className="ins" />
      {groove && <path d={smooth(F(rake.slice(1)))} className="ins-edge" />}
      {pin && <>
        <path d={dp(F([[0.6, -43], [t, -43], [t, -59], [0.6, -59]]))} className="ins-gap" />
        <path d={dp(F([[7, -47.5], [t + 30, -47.5], [t + 30, -54.5], [7, -54.5]]))} className="ins-pin" />
      </>}
    </g>
  );
}

/* ───────────── wiór ───────────── */
export interface ChipOpts {
  tip: Pt; d: Pt; n: Pt;
  /** kierunek wzdłuż powierzchni obrabianej w stronę materiału nieskrawanego i normalna na zewnątrz materiału */
  back?: Pt; up?: Pt;
  h: number; phi: number;
  /** długość styku z natarciem, promień zwijania, kąt zwinięcia */
  lc?: number; r0?: number; sweep?: number;
  /** ząbki wióra schodkowego: amplituda (ułamek hch) */
  teeth?: number; tooth?: number;
  /** wierzchołek ostrza rzeczywistego (np. narost) zamiast tip */
  root?: Pt;
}
export interface ChipGeo { poly: Pt[]; S: Pt; hch: number; lamellae: [Pt, Pt][]; inner: Pt[]; outer: Pt[]; mid: (s: number) => { c: Pt; nn: Pt } }

export function chipGeo(o: ChipOpts): ChipGeo {
  const back = o.back ?? [-1, 0], up = o.up ?? [0, -1];
  const root = o.root ?? o.tip;
  const S = add(add(root, mul(back, o.h / Math.tan(o.phi * RAD))), mul(up, o.h));
  const hch = dot(sub(S, o.tip), o.n);
  const sd = dot(sub(S, o.tip), o.d);
  const lc = o.lc ?? hch * 1.3, r0 = o.r0 ?? hch * 1.7, sweep = o.sweep ?? 230;
  const turn = Math.sign(o.d[0] * o.n[1] - o.d[1] * o.n[0]) || 1;
  const ds = 1.5;
  const total = lc + (sweep * RAD) * r0 * 0.8;
  const cs: { c: Pt; h: Pt; s: number }[] = [];
  let c = add(o.tip, mul(o.n, hch / 2)), hd = o.d, s = 0;
  while (s <= total) {
    cs.push({ c, h: hd, s });
    if (s > lc) { const u = (s - lc) / (total - lc); const r = r0 * (1 - 0.45 * u); hd = rotV(hd, (turn * ds) / r / RAD); }
    c = add(c, mul(hd, ds)); s += ds;
  }
  const nnOf = (h: Pt) => rotV(h, turn * 90);
  const tooth = o.tooth ?? hch * 0.9, amp = (o.teeth ?? 0) * hch;
  const w = (s: number) => hch / 2 + (amp ? amp * ((s / tooth) % 1) - amp / 2 : 0);
  const inner = cs.map(({ c, h }) => add(c, mul(nnOf(h), -hch / 2)));
  const outerAll = cs.map(({ c, h, s }) => ({ p: add(c, mul(nnOf(h), w(s))), s }));
  const outer = outerAll.filter((q) => q.s >= sd).map((q) => q.p);
  const poly: Pt[] = [...(o.root ? [o.root] : []), ...inner, ...outer.slice().reverse(), S];
  const lamellae: [Pt, Pt][] = [];
  for (const { c, h, s } of cs) {
    if (s < sd + 4 || Math.round(s / ds) % 5 !== 0) continue;
    const nn = nnOf(h);
    lamellae.push([add(c, mul(nn, w(s) - 0.4)), add(c, mul(nn, w(s) - hch * 0.3))]);
  }
  const mid = (sq: number) => { const q = cs[Math.min(cs.length - 1, Math.max(0, Math.round(sq / ds)))]; return { c: q.c, nn: nnOf(q.h) }; };
  return { poly, S, hch, lamellae, inner, outer, mid };
}

export function Chip({ g, lam = true, cls = "chip" }: { g: ChipGeo; lam?: boolean; cls?: string }) {
  return (
    <g>
      <path d={dp(g.poly)} className={cls} />
      {lam && g.lamellae.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="chip-l" />)}
    </g>
  );
}

/** Narost: bryłka przyklejona do natarcia przy wierzchołku; zwraca obrys i wierzchołek nowej „krawędzi”. */
export function bueGeo(tip: Pt, d: Pt, n: Pt, h: number) {
  const P = (a: number, b: number): Pt => add(tip, add(mul(d, a * h), mul(n, b * h)));
  const poly: Pt[] = [P(0.02, 0), P(-0.2, 0.1), P(-0.12, 0.36), P(0.12, 0.6), P(0.48, 0.7), P(0.82, 0.55), P(0.95, 0.22), P(0.9, 0)];
  return { poly, edge: P(-0.2, 0.1), top: P(0.9, 0.62) };
}

/* ───────────── naroże płytki w aksonometrii (formy zużycia) ─────────────
   Płaszczyzna natarcia z = 0, naroże z promieniem; krawędź A w lewo, B w prawo; grubość T w dół.
   Zwraca funkcje do nanoszenia śladów zużycia na natarcie i na obie powierzchnie przyłożenia. */
export function corner(ox: number, oy: number, s = 1, eps = 80, re = 7, L = 62, T = 22) {
  const iso = (x: number, y: number, z: number): Pt => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];
  // oś naroża w stronę widza = (+1,+1)/√2; krawędzie od naroża w głąb płytki: obrót osi o ±(180° − ε/2)
  const half = (eps / 2) * RAD;
  const axis: Pt = [Math.SQRT1_2, Math.SQRT1_2];
  const ca = rotV(axis, 180 - eps / 2), cb = rotV(axis, -(180 - eps / 2));
  const cc: Pt = mul(axis, -re / Math.sin(half)); // środek łuku naroża
  const inA = rotV(ca, 90), inB = rotV(cb, -90); // normalne do wnętrza płytki
  const arcPts: Pt[] = [];
  const a0 = ang(mul(inA, -1)), a1 = ang(mul(inB, -1));
  let da = a1 - a0; while (da > 180) da -= 360; while (da < -180) da += 360;
  for (let i = 0; i <= 10; i++) arcPts.push(add(cc, mul(rotV([1, 0], a0 + (da * i) / 10), re)));
  const startA = arcPts[0], startB = arcPts[arcPts.length - 1];
  const endA = add(startA, mul(ca, L)), endB = add(startB, mul(cb, L));
  const top2: Pt[] = [endA, ...arcPts, endB];
  const P = (p: Pt, z = 0) => iso(p[0], p[1], z);
  /** punkt na natarciu: od krawędzi A w odległości u od początku prostej, w głąb płytki v */
  const onTopA = (u: number, v: number, z = 0) => P(add(add(startA, mul(ca, u)), mul(inA, v)), z);
  const onTopB = (u: number, v: number, z = 0) => P(add(add(startB, mul(cb, u)), mul(inB, v)), z);
  /** punkt na przyłożeniu A (u wzdłuż krawędzi, w — w dół od krawędzi) */
  const onFlA = (u: number, w: number) => P(add(startA, mul(ca, u)), -w);
  const onFlB = (u: number, w: number) => P(add(startB, mul(cb, u)), -w);
  const onNose = (i: number, w: number) => P(arcPts[Math.max(0, Math.min(10, i))], -w);
  const topPoly = [...top2.map((p) => P(p)), P(add(endB, mul(inB, L * 0.7))), P(add(endA, mul(inA, L * 0.7)))];
  // przyłożenie widoczne: od naroża w obie strony (ściany zwrócone do widza)
  const flankA = [...[endA, startA].map((p) => P(p)), ...[startA, endA].map((p) => P(p, -T))];
  const nose = [...arcPts.map((p) => P(p)), ...arcPts.slice().reverse().map((p) => P(p, -T))];
  const flankB = [...[startB, endB].map((p) => P(p)), ...[endB, startB].map((p) => P(p, -T))];
  return { topPoly, flankA, flankB, nose, onTopA, onTopB, onFlA, onFlB, onNose, edge: top2.map((p) => P(p)), T, L };
}

export function Naroze({ c, children }: { c: ReturnType<typeof corner>; children?: ReactNode }) {
  return (
    <g>
      <path d={dp(c.topPoly)} className="ins-top" />
      <path d={dp(c.flankA)} className="ins-l" />
      <path d={dp(c.flankB)} className="ins-r" />
      <path d={dp(c.nose)} className="ins-n" />
      <path d={dp(c.edge, false)} className="ins-edge2" />
      {children}
    </g>
  );
}
