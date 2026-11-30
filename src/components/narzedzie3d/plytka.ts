/*
  Bryła płytki wymiennej (paczka B, decyzje Łukasza 2026-11-30) — modele w artykułach działu Płytki ISO.
  Kształt jako wielokąt opisany na okręgu wpisanym d (ISO 1832): kąty naroży z KSZTALTY, naroża zaokrąglone rε,
  kąt przyłożenia α (dół płytki odsunięty do środka o s · tg α), otwór walcowy (litery A, M, G), łamacz wióra
  (M — z jednej strony, G — z obu) jako poglądowy rowek i występ wzdłuż krawędzi (bez geometrii producenta).

  Układ: płaszczyzna płytki (u, v) → lokalne (y, z), wysokość w → lokalne x (scena modelu obraca x do pionu).
  Części: 0 — powierzchnia natarcia (góra), 1 — powierzchnie przyłożenia (boki), 2 — spód, 3 — ścianka otworu.
*/
import * as THREE from "three";
import { KSZTALTY, PRZYLOZENIA, GRUBOSCI } from "@/lib/iso1832";
import type { Bryla, Wymiar } from "./bryly";

export type KsztaltP = "C" | "D" | "S" | "T" | "V" | "W" | "R";
export type TypP = "N" | "A" | "M" | "G";
export interface PlytkaP { k: KsztaltP; re: number; alfa?: "N" | "B" | "C" | "P"; typ?: TypP }

const rad = (d: number) => (d * Math.PI) / 180;
const liczba = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
const dwa = (n: number) => String(n).padStart(2, "0");

/** kąty wewnętrzne naroży (stopnie), zaczynając od naroża skrawającego */
export function katyNaroza(k: KsztaltP): number[] {
  const e = KSZTALTY[k][1];
  if (k === "T") return [60, 60, 60];
  if (k === "S") return [90, 90, 90, 90];
  if (k === "W") return [80, 160, 80, 160, 80, 160];
  return [e, 180 - e, e, 180 - e];            // romby C, D, V
}
/** okrąg wpisany d [mm] w modelu: 12,7 dla C, D, S, W, R; 9,525 dla T i V (jak w przykładach artykułu i noz.ts) */
export const okragWpisany = (k: KsztaltP) => (k === "T" || k === "V" ? 9.525 : 12.7);

/**
  Wielokąt opisany na okręgu o promieniu r. Normalne zewnętrzne boków: φ₋₁ = −ext₀/2, φ₀ = ext₀/2, φj = φj−1 + extj
  (ext = 180° − kąt naroża); naroże j leży na kierunku (φj−1 + φj)/2 w odległości r / sin(θj/2). Naroże 0 na osi +u.
*/
function normalne(katy: number[]) {
  const ext = katy.map((t) => rad(180 - t)), phi: number[] = [ext[0] / 2];
  for (let j = 1; j < katy.length; j++) phi.push(phi[j - 1] + ext[j]);
  const przed = (j: number) => (j === 0 ? -ext[0] / 2 : phi[j - 1]);   // normalna boku przed narożem j
  return { phi, przed };
}
function wielokat(r: number, katy: number[]) {
  const { phi, przed } = normalne(katy), n = katy.length;
  const w = katy.map((t, j): [number, number] => { const a = (przed(j) + phi[j]) / 2, d = r / Math.sin(rad(t) / 2); return [Math.cos(a) * d, Math.sin(a) * d]; });
  return { w, dl: w.map((p, i) => Math.hypot(w[(i + 1) % n][0] - p[0], w[(i + 1) % n][1] - p[1])) };
}

/**
  Obrys płytki w odsunięciu o do środka = wielokąt opisany na okręgu r − o z narożami ρ = max(rε − o, 0,02).
  Środek naroża j: (r − o − ρ) / sin(θj/2) na dwusiecznej; łuk od normalnej boku przed narożem do normalnej boku za nim.
  Ta sama liczba punktów dla każdego o — pierścienie siatki łączą się punkt w punkt. Kierunek przeciwny do wskazówek.
*/
function obrys(k: KsztaltP, d: number, re: number, o: number, NA = 12, NB = 8): [number, number][] {
  if (k === "R") {
    const n = 96, r = d / 2 - o;
    return Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r]);
  }
  const katy = katyNaroza(k), { phi, przed } = normalne(katy), n = katy.length;
  const R = d / 2 - o, rho = Math.max(re - o, 0.02), pts: [number, number][] = [];
  const srodek = (j: number): [number, number] => { const a = (przed(j) + phi[j]) / 2, c = (R - rho) / Math.sin(rad(katy[j]) / 2); return [Math.cos(a) * c, Math.sin(a) * c]; };
  for (let j = 0; j < n; j++) {
    const [cx, cy] = srodek(j), a1 = przed(j), a2 = phi[j];
    for (let i = 0; i < NA; i++) { const a = a1 + ((a2 - a1) * i) / (NA - 1); pts.push([cx + Math.cos(a) * rho, cy + Math.sin(a) * rho]); }
    const [nx, ny] = srodek((j + 1) % n), e: [number, number] = [nx + Math.cos(phi[j]) * rho, ny + Math.sin(phi[j]) * rho], [sx, sy] = pts[pts.length - 1];
    for (let i = 1; i < NB; i++) pts.push([sx + ((e[0] - sx) * i) / NB, sy + ((e[1] - sy) * i) / NB]);
  }
  return pts;
}
const norm2 = ([x, y]: [number, number]): [number, number] => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

/** poglądowy przekrój łamacza od krawędzi do środka: [odsunięcie, obniżenie] (mm) — fazka, rowek, występ */
const LAMACZ: [number, number][] = [[0, 0], [0.18, -0.03], [0.5, -0.28], [0.95, -0.34], [1.45, -0.12], [1.75, 0.1], [2.0, 0.12]];
const PLASKI: [number, number][] = [[0, 0], [2.0, 0]];

export function plytka(p: PlytkaP): Bryla {
  const k = p.k, d = okragWpisany(k), s = GRUBOSCI["04"], re = k === "R" ? 0 : p.re;
  const alfa = PRZYLOZENIA[p.alfa ?? "N"] ?? 0, typ = p.typ ?? "M", przes = s * Math.tan(rad(alfa));
  const otwor = typ !== "N", lamGora = typ === "M" || typ === "G", lamDol = typ === "G" && alfa === 0;
  const rh = otwor ? d * 0.2 : 0;                      // otwór poglądowy (ok. 0,4 · d)
  // układ (u, v, w) → lokalne (x = w, y = u, z = v)
  const P3 = (u: number, v: number, w: number) => [w, u, v];

  /** powierzchnia czołowa (góra albo dół): pierścienie łamacza od krawędzi, plateau z otworem */
  function plaszczyzna(wBazy: number, znak: 1 | -1, o0: number, profil: [number, number][], pos: number[], idx: number[]) {
    const ringi = profil.map(([o, dz]) => ({ pts: obrys(k, d, re, o0 + o), w: wBazy + znak * dz }));
    const base = pos.length / 3, N = ringi[0].pts.length;
    for (const r of ringi) for (const [u, v] of r.pts) pos.push(...P3(u, v, r.w));
    for (let q = 0; q < ringi.length - 1; q++) for (let i = 0; i < N; i++) {
      const a = base + q * N + i, b = base + q * N + ((i + 1) % N), c = base + (q + 1) * N + i, e = base + (q + 1) * N + ((i + 1) % N);
      if (znak > 0) idx.push(a, b, c, b, e, c); else idx.push(a, c, b, b, c, e);
    }
    // plateau: ostatni pierścień + otwór
    const last = ringi[ringi.length - 1], pb = pos.length / 3;
    const kont = last.pts.map(([u, v]) => new THREE.Vector2(u, v));
    const dziura = otwor ? Array.from({ length: 48 }, (_, i) => new THREE.Vector2(Math.cos((-i / 48) * Math.PI * 2) * rh, Math.sin((-i / 48) * Math.PI * 2) * rh)) : [];
    for (const v of [...kont, ...dziura]) pos.push(...P3(v.x, v.y, last.w));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(kont, otwor ? [dziura] : [])) {
      if (znak > 0) idx.push(pb + a, pb + b, pb + c); else idx.push(pb + a, pb + c, pb + b);
    }
    return last.w;
  }
  const geo = (pos: number[], idx: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };

  // 0 — góra (natarcie)
  const gp: number[] = [], gi: number[] = [];
  const wGory = plaszczyzna(s, 1, 0, lamGora ? LAMACZ : PLASKI, gp, gi);
  // 2 — spód
  const dp: number[] = [], di: number[] = [];
  const wDolu = plaszczyzna(0, -1, przes, lamDol ? LAMACZ : PLASKI, dp, di);
  // 1 — boki: krawędź górna (o = 0) → dolna (o = s · tg α); osobne wierzchołki, ostre krawędzie
  const bp: number[] = [], bi: number[] = [];
  const gora = obrys(k, d, re, 0), dol = obrys(k, d, re, przes), N = gora.length;
  for (const [u, v] of gora) bp.push(...P3(u, v, s));
  for (const [u, v] of dol) bp.push(...P3(u, v, 0));
  for (let i = 0; i < N; i++) { const a = i, b = (i + 1) % N, c = N + i, e = N + ((i + 1) % N); bi.push(a, c, b, b, c, e); }
  // 3 — otwór
  const czesci: Bryla["czesci"] = [[geo(gp, gi), "plytka"], [geo(bp, bi), "plytka"], [geo(dp, di), "plytka"]];
  if (otwor) {
    const op: number[] = [], oi: number[] = [], M = 48;
    for (const w of [wDolu, wGory]) for (let i = 0; i < M; i++) { const a = (-i / M) * Math.PI * 2; op.push(...P3(Math.cos(a) * rh, Math.sin(a) * rh, w)); }
    for (let i = 0; i < M; i++) { const a = i, b = (i + 1) % M, c = M + i, e = M + ((i + 1) % M); oi.push(a, b, c, b, e, c); }
    czesci.push([geo(op, oi), "plytka"]);
  }

  // geometria do numerów, stref i wymiarów (w płaszczyźnie płytki)
  const katy = k === "R" ? [] : katyNaroza(k);
  const wk = k === "R" ? null : wielokat(d / 2, katy);
  const eps = katy[0] ?? 0, l = wk ? wk.dl[0] : d;
  const v0: [number, number] = wk ? wk.w[0] : [d / 2, 0], v1: [number, number] = wk ? wk.w[1] : [0, d / 2];
  const srodekNaroza: [number, number] = (() => { if (!wk) return [0, 0]; const dl = Math.hypot(...v0), t = (dl - re / Math.sin(rad(eps) / 2)) / dl; return [v0[0] * t, v0[1] * t]; })();
  const V3 = (u: number, v: number, w: number) => new THREE.Vector3(...P3(u, v, w));
  const uv = (q: THREE.Vector3): [number, number] => [q.y, q.z];
  const odKrawedzi0 = (q: THREE.Vector3) => {
    // odległość punktu od prostej boku 0 (v0 → v1) i położenie wzdłuż niego (0 przy v0)
    const [u, v] = uv(q), ex = v1[0] - v0[0], ey = v1[1] - v0[1], L = Math.hypot(ex, ey);
    const t = ((u - v0[0]) * ex + (v - v0[1]) * ey) / L, dist = Math.abs((u - v0[0]) * ey - (v - v0[1]) * ex) / L;
    return { t, dist };
  };
  const doNaroza = (q: THREE.Vector3) => Math.hypot(q.y - srodekNaroza[0], q.z - srodekNaroza[1]);

  const strefy: Bryla["strefy"] = {
    1: (_, i) => i === 0,
    2: (_, i) => i === 1,
    3: (q, i) => (i === 0 || i === 1) && (k === "R" ? Math.abs(Math.hypot(q.y, q.z) - d / 2) < 0.4 && q.z > -0.2 && q.y > 0 && q.x > s - 1.2 : (() => { const e = odKrawedzi0(q); return e.dist < 0.4 && e.t > -0.5 && e.t < l * 0.75 && q.x > s - 1.2; })()),
    4: (q, i) => (i === 0 || i === 1) && k !== "R" && doNaroza(q) < re + 0.6 && q.x > s - 2.5,
    5: (_, i) => i === 3,
    6: (q, i) => i === 0 && lamGora && q.x < s - 0.025,
  };
  const pkt = (u: number, v: number, w: number) => [V3(u, v, w)];
  const kat0 = Math.atan2(v1[1] - v0[1], v1[0] - v0[0]);
  const naKrawedzi = (t: number): [number, number] => [v0[0] + Math.cos(kat0) * t, v0[1] + Math.sin(kat0) * t];
  const nOut: [number, number] = [Math.sin(kat0), -Math.cos(kat0)];   // normalna zewnętrzna boku 0
  const punkty: Bryla["punkty"] = {
    1: pkt(-d * 0.18, d * 0.12, s + (lamGora ? 0.12 : 0)),
    2: k === "R" ? pkt(d / 2 - 0.02, -d * 0.2, s * 0.5) : (() => { const [u, v] = naKrawedzi(l * 0.45); return pkt(u + nOut[0] * 0.05, v + nOut[1] * 0.05, s * 0.45); })(),
    3: k === "R" ? pkt((d / 2) * Math.cos(0.5), (d / 2) * Math.sin(0.5), s) : (() => { const [u, v] = naKrawedzi(l * 0.3); return pkt(u, v, s); })(),
  };
  if (k !== "R") { const dl = Math.hypot(...v0), t = dl - re / Math.sin(rad(eps) / 2) + re; punkty[4] = pkt((v0[0] / dl) * t, (v0[1] / dl) * t, s); }
  if (otwor) punkty[5] = pkt(rh * 0.7, -rh * 0.7, s + (lamGora ? 0.12 : 0));
  if (lamGora) { const [u, v] = naKrawedzi(l * 0.55); punkty[6] = pkt(u - nOut[0] * 0.7, v - nOut[1] * 0.7, s - 0.3); }

  // wymiary PMI na powierzchni natarcia i z boku
  const wym: Wymiar[] = [];
  const nad = s + 0.25;
  wym.push({ typ: "lin", p1: V3(-d / 2, 0, nad), q1: V3(-d / 2, 0, nad), p2: V3(d / 2, 0, nad), q2: V3(d / 2, 0, nad), tekst: `d ${liczba(d)}` });
  if (k !== "R") {
    const off = 2.2;
    wym.push({ typ: "lin", p1: V3(v0[0], v0[1], s), q1: V3(v0[0] + nOut[0] * off, v0[1] + nOut[1] * off, s), p2: V3(v1[0], v1[1], s), q2: V3(v1[0] + nOut[0] * off, v1[1] + nOut[1] * off, s), tekst: `l ${liczba(l)}` });
    const back = Math.min(l * 0.45, 6), vn = wk!.w[katy.length - 1];
    const kn = norm2([vn[0] - v0[0], vn[1] - v0[1]]);
    wym.push({ typ: "kat", s: V3(v0[0], v0[1], s), p1: V3(v0[0] + Math.cos(kat0) * back, v0[1] + Math.sin(kat0) * back, s), p2: V3(v0[0] + kn[0] * back, v0[1] + kn[1] * back, s), r: Math.min(3.2, back * 0.8), tekst: `ε ${eps}°`, wewnatrz: true });
    const [cx, cy] = srodekNaroza, dl = Math.hypot(cx, cy) || 1;
    // rε: odnośnik od łuku naroża na zewnątrz, wzdłuż dwusiecznej
    const au = cx + (cx / dl) * re, av = cy + (cy / dl) * re;
    wym.push({ typ: "lin", p1: V3(au, av, s), q1: V3(au, av, s), p2: V3(au + (cx / dl) * 2.6, av + (cy / dl) * 2.6, s), q2: V3(au + (cx / dl) * 2.6, av + (cy / dl) * 2.6, s), tekst: `rε ${liczba(re)}` });
  }
  // grubość: przy boku naprzeciw naroża skrawającego
  const [bu, bv] = k === "R" ? [-d / 2, 0] : (() => { const n = katy.length, a = wk!.w[Math.floor(n / 2)], b = wk!.w[(Math.floor(n / 2) + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; })();
  const bd = Math.hypot(bu, bv), bn: [number, number] = [bu / bd, bv / bd];
  wym.push({ typ: "lin", p1: V3(bu, bv, s), q1: V3(bu + bn[0] * 2.4, bv + bn[1] * 2.4, s), p2: V3(bu - bn[0] * przes, bv - bn[1] * przes, 0), q2: V3(bu + bn[0] * 2.4, bv + bn[1] * 2.4, 0), tekst: `s ${liczba(s)}` });
  if (alfa > 0) {
    const [mu, mv] = k === "R" ? [d / 2, 0] : naKrawedzi(l * 0.55), nn: [number, number] = k === "R" ? [1, 0] : nOut;
    wym.push({ typ: "kat", s: V3(mu, mv, s), p1: V3(mu, mv, 0), p2: V3(mu - nn[0] * przes, mv - nn[1] * przes, 0), r: 1.6, tekst: `α ${alfa}°` });
  }
  return { czesci, wysokosc: s, punkty, strefy, wymiary: wym };
}

/** oznaczenie ISO 1832 modelu (zapis metryczny): kształt, przyłożenie, tolerancja M, typ, wielkość, grubość 04, naroże */
export function kodModelu(p: PlytkaP) {
  const d = okragWpisany(p.k);
  const l = p.k === "R" ? d : wielokat(d / 2, katyNaroza(p.k)).dl[0];
  return `${p.k}${p.alfa ?? "N"}M${p.typ ?? "M"} ${dwa(Math.floor(l + 1e-6))}04${p.k === "R" ? "M0" : dwa(Math.round(p.re * 10))}`;
}
export const dlugoscBoku = (k: KsztaltP) => (k === "R" ? okragWpisany(k) : wielokat(okragWpisany(k) / 2, katyNaroza(k)).dl[0]);
