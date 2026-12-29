/*
  Bryły narzędzi frezarki (S3a, decyzje Łukasza 2026-11-30) — wspólne dla symulatora (Sim3D) i modeli w artykułach.
  Oś narzędzia +y, wierzchołek w y = 0. Każda bryła to lista części z materiałem (ostrze, korpus, płytka) i punkty numerów.

  Generator `obrotowa()`: pierścienie przekroju na wysokościach ys, promień r(θ, y) i obrót φ(y) (linia śrubowa);
  czoło dolne płaskie albo zbiegające się do punktu, górne zamknięte. Profile przekroju (rowki, łysinki, gwint)
  i proporcje są poglądowe; kąty wierzchołkowe, nakrój 45°, stożek 60°, kąty przystawienia — z parametrów narzędzia.
*/
import * as THREE from "three";
import { frezPrzekroje, type Czolo } from "./geometria-frez";
import { prawe } from "./prawe";
import { czoloBiegunowe, wOstrzu, type CzoloP } from "./czolo";

export type Mat = "ostrze" | "korpus" | "plytka";
/** strefa części do podświetlenia: punkt bryły (układ narzędzia) i numer części siatki w `czesci` */
export type Strefa = (p: THREE.Vector3, czesc: number) => boolean;
/**
  Wymiar PMI w układzie narzędzia (płaszczyzna z = 0): liniowy — linie pomocnicze p1→q1, p2→q2 i linia wymiarowa q1–q2;
  kątowy — dwie tworzące przez wierzchołek s (z punktów p1, p2) i łuk o promieniu r po drugiej stronie wierzchołka.
*/
export type Wymiar =
  | { typ: "lin"; p1: THREE.Vector3; q1: THREE.Vector3; p2: THREE.Vector3; q2: THREE.Vector3; tekst: string }
  | { typ: "kat"; s: THREE.Vector3; p1: THREE.Vector3; p2: THREE.Vector3; r: number; tekst: string; /** łuk między ramionami (od strony p1, p2), nie po drugiej stronie wierzchołka */ wewnatrz?: boolean };
export interface Bryla {
  czesci: [THREE.BufferGeometry, Mat][]; punkty: Record<number, THREE.Vector3[]>; wysokosc: number;
  /** średnica chwytu — do oprawki w symulatorze */ dChwytu?: number;
  /** strefy podświetlenia części (numer jak na liście oznaczeń) */ strefy?: Record<number, Strefa>;
  /** wymiary PMI */ wymiary?: Wymiar[];
  /** kierunek kamery izometrii w układzie sceny (od środka bryły); brak — jak dla narzędzi obrotowych */ izo?: [number, number, number];
}

interface Obrotowa {
  ys: number[]; N: number; r: (th: number, y: number) => number; obrot?: (y: number) => number; dol: "plaskie" | "punkt";
  /** czoło biegunowe (ostrza czołowe, stożek ostrza) zamiast płaskiego dna; pierwszy pierścień leży na ys[0] + h(θ, 1) */
  czolo?: CzoloP;
}
export function obrotowa({ ys, N, r, obrot = () => 0, dol, czolo }: Obrotowa): THREE.BufferGeometry {
  const pos: number[] = [];
  ys.forEach((y, k) => {
    const o = obrot(y);
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2, rr = Math.max(0, r(th, y));
      pos.push(Math.cos(th + o) * rr, y + (k === 0 && czolo ? czolo.h(th, 1) : 0), Math.sin(th + o) * rr);
    }
  });
  const R = ys.length, idx: number[] = [];
  for (let k = 0; k < R - 1; k++) for (let i = 0; i < N; i++) {
    const a = k * N + i, b = k * N + ((i + 1) % N), c = (k + 1) * N + i, d = (k + 1) * N + ((i + 1) % N);
    idx.push(a, c, b, b, c, d);
  }
  const srodek = (y: number) => { pos.push(0, y, 0); return pos.length / 3 - 1; };
  if (czolo) czoloBiegunowe(pos, idx, N, ys[0], czolo);
  else if (dol === "punkt") { const c = srodek(ys[0]); for (let i = 0; i < N; i++) idx.push(c, i, (i + 1) % N); }
  else {
    const pts = Array.from({ length: N }, (_, i) => new THREE.Vector2(pos[i * 3], pos[i * 3 + 2]));
    const b0 = pos.length / 3;
    for (let i = 0; i < N; i++) pos.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) idx.push(b0 + a, b0 + b, b0 + c);
  }
  const t0 = (R - 1) * N, t = pos.length / 3;
  for (let i = 0; i < N; i++) pos.push(pos[(t0 + i) * 3], pos[(t0 + i) * 3 + 1], pos[(t0 + i) * 3 + 2]);
  const ct = srodek(ys[R - 1]);
  for (let i = 0; i < N; i++) idx.push(ct, t + ((i + 1) % N), t + i);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

const rad = (d: number) => (d * Math.PI) / 180;
const zakres = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const gladko = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** Przekrój z rowkami: łysinka (land), grzbiet (rel), rowek do rdzenia (rc), powierzchnia natarcia. Wartości względne do R. */
function rowki(th: number, z: number, rc: number, land = 0.08, grzbiet = 0.97, koniecRowka = 0.8) {
  const s = (Math.PI * 2) / z, u = (((th % s) + s) % s) / s;
  if (u < land) return 1;
  if (u < koniecRowka) { const t = (u - land) / (koniecRowka - land); const k = Math.sin((t * Math.PI) / 2); return grzbiet - (grzbiet - rc) * k * k; }
  return rc + (1 - rc) * Math.pow((u - koniecRowka) / (1 - koniecRowka), 0.55);
}
/** punkty numeru na każdym ostrzu (u — położenie w obrębie ostrza), z obrotem linii śrubowej */
function naOstrzach(z: number, y: number, u: number, r: (th: number) => number, obrot = 0) {
  return Array.from({ length: z }, (_, k) => { const th = ((k + u) * Math.PI * 2) / z; const rr = r(th); return new THREE.Vector3(Math.cos(th + obrot) * rr, y, Math.sin(th + obrot) * rr); });
}
const naObwodzie = (y: number, r: number, n = 8) => Array.from({ length: n }, (_, k) => new THREE.Vector3(Math.cos((k * Math.PI * 2) / n) * r, y, Math.sin((k * Math.PI * 2) / n) * r));
/** chwyt walcowy od y0, długość l, promień r — z fazką na końcu */
function chwyt(y0: number, l: number, r: number) {
  return obrotowa({ ys: [y0, y0 + l - 0.6, y0 + l], N: 48, r: (_, y) => (y > y0 + l - 0.6 ? r - 0.5 : r), dol: "plaskie" });
}

/* ───────────── czoło: stożek ostrza i nakiełek ───────────── */
/**
  Stożek ostrza (wiertło, nawiertak, frez fazowy): punkt o promieniu ρ leży ρ / tg(φ/2) nad wierzchołkiem (ponad
  ścięciem rt), a za każdą krawędzią skrawającą dochodzi przyłożenie α — krawędzie wychodzą jako proste od osi do obwodu.
*/
function czoloStozka(rim: (th: number) => number, z: number, polKata: number, alfa = 10, rt = 0, uMax = 0.45): CzoloP {
  const tgk = Math.tan(polKata), tga = Math.tan(rad(alfa)), s = (Math.PI * 2) / z;
  return { M: 16, h: (th, t) => { const rho = t * rim(th); return Math.max(0, rho - rt) / tgk + tga * Math.min(wOstrzu(th, z), uMax) * s * rho; } };
}
/** Nakiełek w czole (gwintownik, rozwiertak, frez do gwintów): stożkowe wgłębienie 60° o promieniu ro w osi. */
function czoloNakielek(rim: (th: number) => number, ro: number): CzoloP {
  const tg = Math.tan(rad(60));
  return { M: 10, h: (th, t) => Math.max(0, ro - t * rim(th)) * tg };
}
/** najwyższy punkt brzegu czoła — od niego zaczyna się bok bryły */
const brzegMax = (c: CzoloP) => { let m = 0; for (let i = 0; i < 360; i++) m = Math.max(m, c.h((i / 360) * Math.PI * 2, 1)); return m; };
/** punkty numeru na czole (u — położenie w obrębie ostrza, t — ułamek promienia brzegu) */
function naCzole(z: number, u: number, t: number, rim: (th: number) => number, c: CzoloP, y0 = 0) {
  return Array.from({ length: z }, (_, k) => { const th = ((k + u) * Math.PI * 2) / z, rr = t * rim(th); return new THREE.Vector3(Math.cos(th) * rr, y0 + c.h(th, t), Math.sin(th) * rr); });
}

/* ───────────── strefy i wymiary ───────────── */
const V = (x: number, y: number) => new THREE.Vector3(x, y, 0);
const rXZ = (p: THREE.Vector3) => Math.hypot(p.x, p.z);
const liczba = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
/** wymiar liniowy wzdłuż osi narzędzia (od y1 do y2) po stronie +x, linia wymiarowa w odległości x */
const wzdluz = (y1: number, x1: number, y2: number, x2: number, x: number, tekst: string): Wymiar => ({ typ: "lin", p1: V(x1, y1), q1: V(x, y1), p2: V(x2, y2), q2: V(x, y2), tekst });
/** średnica: linie pomocnicze z punktów (±R, y) do linii wymiarowej na wysokości yl */
const srednica = (R: number, y: number, yl: number, tekst: string): Wymiar => ({ typ: "lin", p1: V(-R, y), q1: V(-R, yl), p2: V(R, y), q2: V(R, yl), tekst });
/** kąt wierzchołkowy stożka (pełny kąt φ) z wierzchołkiem w s, łuk po stronie przeciwnej do stożka */
const katStozka = (s: THREE.Vector3, R: number, h: number, r: number, tekst: string): Wymiar => ({ typ: "kat", s, p1: V(-R, s.y + h), p2: V(R, s.y + h), r, tekst });
/** kąt położenia punktu w obrębie ostrza (z obrotem linii śrubowej w danym miejscu) */
const uPunktu = (p: THREE.Vector3, z: number, obrot = 0) => wOstrzu(Math.atan2(p.z, p.x) - obrot, z);

/* ───────────── wiertło kręte ───────────── */
export interface WiertloP { d: number; kat: number; lc?: number; beta?: number }
/** Wiertło kręte: dwa rowki śrubowe, łysinki, rdzeń, ostrze stożkowe o kącie wierzchołkowym φ z przyłożeniem i ścinem. */
export const wiertlo = (p: WiertloP): Bryla => prawe(wiertloObrys(p));
function wiertloObrys(p: WiertloP): Bryla {
  const R = p.d / 2, lc = p.lc ?? 4 * p.d, tg = Math.tan(rad(p.beta ?? 30)), rw = 0.18;
  // przekrój na pół obrotu (dwa ostrza): łysinka, grzbiet za łysinką, rowek do rdzenia, powierzchnia natarcia
  const profil = (th: number) => { const u = wOstrzu(th, 2);
    if (u < 0.06) return 1;
    if (u < 0.42) return 0.94;
    if (u < 0.92) { const k = Math.sin(((u - 0.42) / 0.5) * Math.PI); return 0.94 - (0.94 - rw) * Math.pow(k, 0.7); }
    return rw + (1 - rw) * Math.pow((u - 0.92) / 0.08, 0.6); };
  const rim = (th: number) => profil(th) * R;
  const cz = czoloStozka(rim, 2, rad(p.kat / 2), 10);
  const hTop = brzegMax(cz) + 0.03 * p.d;
  const n = Math.min(360, Math.max(16, Math.ceil(lc / (p.d * 0.15))));
  const L = Math.max(lc, hTop + 1), wybieg = 0.6 * p.d;
  const ys = [0, ...zakres(hTop, L, n)];
  for (let i = 1; i <= 10; i++) ys.push(L + (wybieg * i) / 10);
  const obr = (y: number) => (Math.min(y, L + wybieg) * tg) / R;
  const g = obrotowa({ ys, N: 128, dol: "punkt", obrot: (y) => (y < hTop ? 0 : obr(y)), czolo: cz, r: (th, y) => {
    if (y <= L) return rim(th);
    return Math.max(profil(th), rw + (1 - rw) * gladko((y - L) / wybieg)) * R;
  } });
  const yC = L + wybieg, lch = 3 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(yC - 0.01, lch, R), "korpus"]], wysokosc: yC + lch, dChwytu: p.d,
    strefy: {
      1: (_, i) => i === 1,
      2: (q, i) => i === 0 && q.y > hTop - 1e-6,
      3: (q, i) => i === 0 && q.y > hTop && q.y < L && rXZ(q) < 0.9 * R && rXZ(q) > (rw + 0.08) * R,
      4: (q, i) => i === 0 && q.y < hTop + 1e-6 && uPunktu(q, 2) < 0.1 && rXZ(q) > 0.15 * R,
      5: (q, i) => i === 0 && q.y < 0.3 * hTop && rXZ(q) < 0.22 * R,
      6: (q, i) => i === 0 && q.y > hTop && q.y < L + wybieg && rXZ(q) > 0.97 * R,
      7: (q, i) => i === 0 && q.y > hTop && q.y < L && rXZ(q) < (rw + 0.08) * R,
    },
    wymiary: [
      srednica(R, hTop, -0.45 * R, `⌀${liczba(p.d)}`),
      katStozka(new THREE.Vector3(0, 0, 0), R, R / Math.tan(rad(p.kat / 2)), 2.4 * R, `φ ${p.kat}°`),
      wzdluz(0, 0, yC, R, 2.2 * R, "lc"), wzdluz(0, 0, yC + lch, R, 3.4 * R, "L"),
    ],
    punkty: {
      1: naObwodzie(yC + lch * 0.5, R), 2: naOstrzach(2, L * 0.55, 0.3, () => 0.94 * R, obr(L * 0.55)),
      3: naOstrzach(2, L * 0.4, 0.67, () => 0.45 * R, obr(L * 0.4)), 4: naCzole(2, 0.01, 0.65, rim, cz),
      5: [new THREE.Vector3(0, 0, 0)], 6: naOstrzach(2, L * 0.75, 0.03, () => R, obr(L * 0.75)), 7: naOstrzach(2, L * 0.25, 0.67, () => rw * R, obr(L * 0.25)),
    },
  };
}

/* ───────────── nawiertak ───────────── */
export interface NawiertakP { rodzaj: "nc" | "nakielek"; d: number; kat?: number }
/** NC: krótki, dwa ostrza, stożek o kącie φn. Do nakiełków (DIN 333 forma A): część prowadząca, stożek 60°, chwyt. */
export const nawiertak = (p: NawiertakP): Bryla => prawe(nawiertakObrys(p));
function nawiertakObrys(p: NawiertakP): Bryla {
  const R = p.d / 2;
  if (p.rodzaj === "nc") return wiertloKrotkie(p.d, p.kat ?? 90);
  const rp = R * 0.4, lp = rp * 2.2, hc = (R - rp) / Math.tan(rad(30)); // część prowadząca z ostrzem 118°, stożek 60°
  const rim = (th: number) => rowki(th, 2, 0.35, 0.2, 0.99, 0.7) * rp;
  const cz = czoloStozka(rim, 2, rad(59), 10);
  const kp = brzegMax(cz) + 0.03 * p.d;
  const ys = [0, ...zakres(kp, kp + lp, 8), ...zakres(kp + lp, kp + lp + hc, 14).slice(1)];
  const L = kp + lp + hc;
  const g = obrotowa({ ys, N: 96, dol: "punkt", czolo: cz, r: (th, y) => {
    if (y <= kp + lp) return rim(th);
    const lim = rp + (y - kp - lp) * Math.tan(rad(30)), prof = rowki(th, 2, 0.35, 0.2, 0.99, 0.7);
    return y < kp + lp + hc * 0.6 ? Math.min(lim, prof * lim) : lim;
  } });
  const lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(L - 0.01, lch, R), "korpus"]], wysokosc: L + lch, dChwytu: p.d,
    strefy: { 1: (q, i) => i === 0 && q.y <= kp + lp + 1e-6, 2: (q, i) => i === 0 && q.y > kp + lp - 1e-6 && q.y < L - 1e-6 },
    wymiary: [
      srednica(rp, kp + lp * 0.5, -0.8 * R, `⌀${liczba(2 * rp)}`),
      katStozka(new THREE.Vector3(0, kp + lp - rp / Math.tan(rad(30)), 0), R, R / Math.tan(rad(30)), 1.3 * R, "60°"),
      srednica(R, L, L + lch + 0.9 * R, `⌀${liczba(p.d)}`),
    ],
    punkty: { 1: naObwodzie(kp + lp * 0.5, rp), 2: naObwodzie(kp + lp + hc * 0.5, (rp + R) / 2) },
  };
}
function wiertloKrotkie(d: number, kat: number): Bryla {
  const R = d / 2;
  const rim = (th: number) => rowki(th, 2, 0.3, 0.12, 0.97, 0.82) * R;
  const cz = czoloStozka(rim, 2, rad(kat / 2), 8);
  const hTop = brzegMax(cz) + 0.03 * d, lc = hTop + 0.8 * d;
  const ys = [0, ...zakres(hTop, lc, 10), ...zakres(lc, lc + 0.5 * d, 8).slice(1)];
  const g = obrotowa({ ys, N: 96, dol: "punkt", czolo: cz, obrot: (y) => (y < hTop ? 0 : Math.min(y, lc) * 0.08 / R), r: (th, y) => {
    if (y <= lc) return rim(th);
    const t = gladko((y - lc) / (0.5 * d)); return Math.max(rim(th) / R, 0.3 + 0.7 * t) * R;
  } });
  const y0 = lc + 0.5 * d, lch = 2.5 * d;
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, R), "korpus"]], wysokosc: y0 + lch, dChwytu: d, punkty: {},
    wymiary: [srednica(R, hTop, -0.45 * R, `⌀${liczba(d)}`), katStozka(new THREE.Vector3(0, 0, 0), R, R / Math.tan(rad(kat / 2)), 2.4 * R, `φn ${kat}°`)],
  };
}

/* ───────────── rozwiertak ───────────── */
export interface RozwiertakP { d: number; z: number; lc?: number }
/** Rozwiertak maszynowy: z ostrzy prostych z łysinkami, nakrój 45° na czole, duży rdzeń, nakiełek w czole. */
export const rozwiertak = (p: RozwiertakP): Bryla => prawe(rozwiertakObrys(p));
function rozwiertakObrys(p: RozwiertakP): Bryla {
  const R = p.d / 2, lc = p.lc ?? 3 * p.d, ch = Math.max(0.3, 0.06 * p.d);
  const prof = (th: number) => rowki(th, p.z, 0.72, 0.1, 0.985, 0.85);
  const ys = [...zakres(0, ch, 6), ...zakres(ch, lc, Math.min(200, Math.max(24, Math.ceil(lc / p.d * 6)))).slice(1), ...zakres(lc, lc + 0.5 * p.d, 6).slice(1)];
  const g = obrotowa({ ys, N: p.z * 24, dol: "plaskie", czolo: czoloNakielek((th) => Math.min(prof(th) * R, R - ch), 0.18 * R), r: (th, y) => {
    const lim = y < ch ? R - ch + y : R;                  // nakrój 45°
    if (y <= lc) return Math.min(prof(th) * R, lim);
    return Math.max(prof(th), 0.72 + 0.28 * gladko((y - lc) / (0.5 * p.d))) * R;
  } });
  const y0 = lc + 0.5 * p.d, lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, R * 0.95), "korpus"]], wysokosc: y0 + lch, dChwytu: p.d * 0.95,
    strefy: { 1: (_, i) => i === 1, 2: (q, i) => i === 0 && q.y > ch && q.y < lc, 3: (q, i) => i === 0 && q.y <= ch + 1e-6 && rXZ(q) > 0.6 * R },
    wymiary: [srednica(R, ch, -0.8 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, lc, R, 2 * R, "lc"), wzdluz(0, R, y0 + lch, R * 0.95, 3 * R, "L")],
    punkty: { 1: naObwodzie(y0 + lch * 0.5, R * 0.95), 2: naOstrzach(p.z, lc * 0.5, 0.04, () => R), 3: naOstrzach(p.z, ch * 0.4, 0.04, () => R - ch * 0.6) },
  };
}

/* ───────────── gwintownik i frez do gwintów ───────────── */
const trojkat = (t: number) => 1 - Math.abs(2 * (t - Math.floor(t)) - 1); // 0…1…0 na skok
export interface GwintP { d: number; skok: number; rodzaj: "gwintownik" | "frez"; lc?: number; z?: number; rowki?: "proste" | "srubowe" }
/**
  Gwintownik: zwoje śrubowe (zarys 60°: wysokość ≈ 0,54 · P), nakrój stożkowy na 3 zwojach, rowki proste albo śrubowe.
  Frez do gwintów: zwoje pierścieniowe (bez skoku linii śrubowej) — gwint powstaje z interpolacji śrubowej G02/G03.
*/
export const gwint = (p: GwintP): Bryla => prawe(gwintObrys(p));
function gwintObrys(p: GwintP): Bryla {
  const R = p.d / 2, P = p.skok, h = 0.54 * P, rm = R - h, z = p.z ?? 3;
  const lc = p.lc ?? (p.rodzaj === "frez" ? 2 * p.d : 2.2 * p.d), nakroj = p.rodzaj === "gwintownik" ? 3 * P : 0;
  const tg = p.rowki === "srubowe" ? Math.tan(rad(40)) : p.rodzaj === "frez" ? Math.tan(rad(10)) : 0;
  const ys: number[] = [];
  const krok = Math.max(P / 10, lc / 900);          // limit pierścieni przy drobnym skoku i długiej części roboczej
  for (let y = 0; y <= lc + 1e-6; y += krok) ys.push(y);
  for (let i = 1; i <= 8; i++) ys.push(lc + (0.4 * p.d * i) / 8);
  const rdz = p.rodzaj === "frez" ? 0.55 : 0.6;
  const r = (th: number, y: number) => {
    if (y > lc) return Math.max(rm * 0.98, rm + (R * 0.85 - rm) * gladko((y - lc) / (0.4 * p.d)));
    const fi = th + (Math.min(y, lc) * tg) / R;          // kąt w przestrzeni (θ + obrót rowka): zwoje mają skok P niezależnie od rowków
    const zwoj = p.rodzaj === "gwintownik" ? trojkat(y / P - fi / (Math.PI * 2)) : trojkat(y / P);
    let rr = rm + h * Math.min(1, zwoj * 1.15);
    if (nakroj && y < nakroj) rr = Math.min(rr, rm - h * 0.15 + (y / nakroj) * h * 1.15);
    return Math.min(rr, rowki(th, z, rdz, 0.36, 1, 0.75) * R);
  };
  const g = obrotowa({ ys, N: z * 56, dol: "plaskie", obrot: (y) => (Math.min(y, lc) * tg) / R, r, czolo: czoloNakielek((th) => r(th, 0), 0.2 * rm) });
  const y0 = lc + 0.4 * p.d, lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, Math.max(rm, R * 0.8)), "korpus"]], wysokosc: y0 + lch, dChwytu: 2 * Math.max(rm, R * 0.8),
    strefy: p.rodzaj === "gwintownik"
      ? { 1: (_, i) => i === 1, 2: (q, i) => i === 0 && q.y >= nakroj && q.y < lc, 3: (q, i) => i === 0 && q.y < nakroj + 1e-6, 4: (q, i) => i === 0 && q.y < lc && rXZ(q) < rm - 0.15 * h }
      : { 1: (q, i) => i === 0 && q.y < lc, 2: (q, i) => i === 0 && q.y < lc && rXZ(q) < rm - 0.15 * h, 3: (_, i) => i === 1 },
    wymiary: [
      srednica(R, lc * 0.5, -0.9 * R, p.rodzaj === "gwintownik" ? `M${liczba(p.d)}` : `⌀${liczba(p.d)}`),
      wzdluz(P * 4.5, R, P * 5.5, R, 1.7 * R, `P ${liczba(P)}`),
      wzdluz(0, R, lc, R, 2.6 * R, "lc"), wzdluz(0, R, y0 + lch, R, 3.5 * R, "L"),
    ],
    punkty: {
      ...(p.rodzaj === "gwintownik"
        ? { 1: naObwodzie(y0 + lch * 0.5, Math.max(rm, R * 0.8)), 2: naObwodzie(lc * 0.6, R), 3: naObwodzie(nakroj * 0.5, rm), 4: naObwodzie(lc * 0.4, rm * 0.75, 12) }
        : { 1: naObwodzie(lc * 0.6, R), 2: naObwodzie(lc * 0.4, rm * 0.7, 12), 3: naObwodzie(y0 + lch * 0.5, Math.max(rm, R * 0.8)) }),
    },
  };
}

/* ───────────── frez fazowy ───────────── */
export interface FazowyP { d: number; kat: number; z: number; ostry?: boolean }
/**
  Frez fazowy: proste ostrza na stożku o kącie α z przyłożeniem, głębokie rowki prowadzące wiór w górę i wybiegające
  w chwyt; czubek ścięty (rt) albo ostry (frez grawerski V).
*/
export const fazowy = (p: FazowyP): Bryla => prawe(fazowyObrys(p));
function fazowyObrys(p: FazowyP): Bryla {
  const R = p.d / 2, rt = p.ostry ? 0 : 0.12 * R;
  const prof = (th: number) => rowki(th, p.z, p.z <= 2 ? 0.32 : 0.45, 0.06, 0.96, 0.7);
  const rim = (th: number) => prof(th) * R;
  const cz = czoloStozka(rim, p.z, rad(p.kat / 2), 12, rt, 0.35);
  // rowki kończą się tuż nad stożkiem i krótko wybiegają w chwyt — część robocza to stożek, nie walec z rowkami
  // (uwaga Łukasza 2026-12-14: wcześniej długi walec z rowkami wyglądał jak wiertło)
  const hTop = brzegMax(cz) + 0.02 * p.d, wybieg = 0.45 * p.d, lc = hTop + 0.06 * p.d;
  const ys = [0, ...zakres(hTop, lc, 3), ...zakres(lc, lc + wybieg, 28).slice(1)];
  const rc = p.z <= 2 ? 0.32 : 0.45;
  const g = obrotowa({ ys, N: Math.max(144, p.z * 48), dol: "plaskie", czolo: cz, r: (th, y) => {
    if (y <= lc) return rim(th);
    return Math.max(prof(th), rc + (1 - rc) * gladko((y - lc) / wybieg)) * R;   // rowek wybiega w chwyt
  } });
  const y0 = lc + wybieg, lch = 2 * p.d;
  const sw = -rt / Math.tan(rad(p.kat / 2));             // wierzchołek stożka (przy czole ściętym — pod czołem)
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, R), "korpus"]], wysokosc: y0 + lch, dChwytu: p.d,
    strefy: { 1: (_, i) => i === 1, 2: (q, i) => i === 0 && q.y <= hTop + 1e-6 && rXZ(q) > rt + 0.04 * R, 3: (q, i) => i === 0 && q.y < 0.02 * R + 1e-6 && rXZ(q) <= rt + 0.04 * R },
    wymiary: [
      srednica(R, hTop, -0.45 * R, `⌀${liczba(p.d)}`),
      katStozka(new THREE.Vector3(0, sw, 0), R, R / Math.tan(rad(p.kat / 2)), 2.2 * R, `α ${p.kat}°`),
      wzdluz(0, 0, y0 + lch, R, 2.4 * R, "L"),
    ],
    punkty: Object.assign({ 1: naObwodzie(y0 + lch * 0.5, R), 2: naCzole(p.z, 0.15, 0.7, rim, cz) }, rt > 0 ? { 3: [new THREE.Vector3(0, 0, 0)] } : {}) as Record<number, THREE.Vector3[]>,
  };
}

/* ───────────── frez tarczowy i teowy ───────────── */
export interface TarczowyP { rodzaj: "teowy" | "tarczowy"; d: number; b: number; z?: number }
/** Teowy: tarcza na szyjce i chwycie. Tarczowy: tarcza z otworem na trzpieniu frezarskim. Ostrza na obwodzie i po bokach. */
export const tarczowy = (p: TarczowyP): Bryla => prawe(tarczowyObrys(p));
function tarczowyObrys(p: TarczowyP): Bryla {
  const R = p.d / 2, b = p.b, z = p.z ?? (p.rodzaj === "teowy" ? 8 : 16);
  const tarcza = obrotowa({ ys: zakres(0, b, 6), N: z * 24, dol: "plaskie", r: (th) => rowki(th, z, 0.84, 0.04, 0.985, 0.9) * R });
  // ostrza boczne: naprzemiennie ząbki wystające z obu stron tarczy (poglądowo — krótkie żebra)
  if (p.rodzaj === "teowy") {
    const rn = 0.42 * R, ln = 1.2 * b + 4, lch = Math.max(2.5 * 2 * rn, 20);
    const szyjka = obrotowa({ ys: [b - 0.01, b + 0.6, b + ln], N: 48, r: (_, y) => (y < b + 0.6 ? rn * 1.25 : rn), dol: "plaskie" });
    const rch = Math.max(rn * 1.4, R * 0.55), ch = chwyt(b + ln - 0.01, lch, rch);
    return {
      czesci: [[tarcza, "ostrze"], [szyjka, "korpus"], [ch, "korpus"]], wysokosc: b + ln + lch, dChwytu: 2 * rch,
      strefy: { 1: (_, i) => i === 0, 2: (q, i) => i === 0 && rXZ(q) > 0.97 * R, 3: (q, i) => i === 0 && (q.y < 0.01 || q.y > b - 0.01) && rXZ(q) > 0.86 * R, 5: (_, i) => i === 1 },
      wymiary: [srednica(R, b, b + ln + lch + 0.6 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, b, R, 1.5 * R, `b ${liczba(b)}`)],
      punkty: { 1: naObwodzie(b, R * 0.7), 2: naOstrzach(z, b / 2, 0.05, () => R), 3: naObwodzie(0, R * 0.8), 5: naObwodzie(b + ln * 0.5, rn) },
    };
  }
  const rt = Math.max(8, R * 0.22), lt = b + 2 * R * 0.5;
  const trzpien = obrotowa({ ys: [-lt / 2 + b / 2, lt / 2 + b / 2], N: 48, r: () => rt, dol: "plaskie" });
  const piasta = obrotowa({ ys: [-3, b + 3], N: 48, r: () => rt * 1.6, dol: "plaskie" });
  return {
    czesci: [[tarcza, "ostrze"], [piasta, "korpus"], [trzpien, "korpus"]], wysokosc: lt,
    strefy: { 1: (_, i) => i === 0, 2: (q, i) => i === 0 && rXZ(q) > 0.97 * R, 3: (q, i) => i === 0 && (q.y < 0.01 || q.y > b - 0.01) && rXZ(q) > 0.86 * R, 4: (_, i) => i === 2 },
    wymiary: [srednica(R, b, lt / 2 + b / 2 + 0.3 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, b, R, 1.3 * R, `b ${liczba(b)}`)],
    punkty: { 1: naObwodzie(b, R * 0.6), 2: naOstrzach(z, b / 2, 0.05, () => R), 3: naObwodzie(0, R * 0.85), 4: naObwodzie(-lt / 2 + b / 2 + 4, rt) },
  };
}

/* ───────────── głowica frezowa ───────────── */
export interface GlowicaP { d: number; z: number; kr: 45 | 90 }
/**
  Płytki i kąty natarcia wg katalogu Mitsubishi Materials (źródła `mmc-asx445`, `mmc-semt13t3`, `mmc-apx3000`, `mmc-aomt1236`):
  κr 45° — głowica ASX445, płytka SEMT13T3 (kwadrat 13,4 mm, s 3,97, α 20°, ścinek wygładzający 1,9, rε 1,5); A.R. +20°, R.R. −10°.
  κr 90° — głowica APX3000, płytka AOMT1236 (równoległobok 85°, 12 × 6,6 mm, s 3,6, α 11°, rε 0,8); A.R. +22°, R.R. 27° (katalog bez znaku;
  przyjęte −27°, bo przy dodatnim kącie obwód płytki o α 11° nie miałby przyłożenia — do weryfikacji).
*/
export const GLOWICA_PLYTKI = {
  45: { nazwa: "SEMT13T3", s: 3.97, an: 20, re: 1.5, otw: 4.3, ar: 20, rr: -10 },
  90: { nazwa: "AOMT1236", s: 3.6, an: 11, re: 0.8, otw: 2.95, ar: 22, rr: -27 },
} as const;

type P2 = [number, number];
/** zaokrąglenie wierzchołka wielokąta łukiem o promieniu r (n odcinków) */
function zaokraglij(w: P2[], r: number, n = 4): P2[] {
  const out: P2[] = [];
  w.forEach((c, i) => {
    const a = w[(i + w.length - 1) % w.length], b = w[(i + 1) % w.length];
    const u1 = norm2([a[0] - c[0], a[1] - c[1]]), u2 = norm2([b[0] - c[0], b[1] - c[1]]);
    const kat = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1])));
    if (r <= 0 || kat > Math.PI - 0.05) { out.push(c); return; }
    const t = r / Math.tan(kat / 2), p1: P2 = [c[0] + u1[0] * t, c[1] + u1[1] * t], p2: P2 = [c[0] + u2[0] * t, c[1] + u2[1] * t];
    const bis = norm2([u1[0] + u2[0], u1[1] + u2[1]]), dS = r / Math.sin(kat / 2), sr: P2 = [c[0] + bis[0] * dS, c[1] + bis[1] * dS];
    const a1 = Math.atan2(p1[1] - sr[1], p1[0] - sr[0]); let a2 = Math.atan2(p2[1] - sr[1], p2[0] - sr[0]);
    let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; a2 = a1 + da;
    for (let k = 0; k <= n; k++) { const q = a1 + (da * k) / n; out.push([sr[0] + r * Math.cos(q), sr[1] + r * Math.sin(q)]); }
  });
  return out;
}
const norm2 = (v: P2): P2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
/** pole ze znakiem (dodatnie — wierzchołki przeciwnie do ruchu wskazówek zegara) */
const pole = (w: P2[]) => w.reduce((s, a, i) => { const b = w[(i + 1) % w.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
/** wielokąt wypukły (CCW) odsunięty o d do środka — przecięcia przesuniętych krawędzi */
function odsun(w: P2[], d: number): P2[] {
  const n = w.length, lin = w.map((a, i) => { const b = w[(i + 1) % n], t = norm2([b[0] - a[0], b[1] - a[1]]), nn: P2 = [-t[1], t[0]]; return { a: [a[0] + nn[0] * d, a[1] + nn[1] * d] as P2, t }; });
  return lin.map((l1, i) => {
    const l0 = lin[(i + n - 1) % n], det = l0.t[0] * l1.t[1] - l0.t[1] * l1.t[0];
    if (Math.abs(det) < 1e-9) return l1.a;
    const k = ((l1.a[0] - l0.a[0]) * l1.t[1] - (l1.a[1] - l0.a[1]) * l1.t[0]) / det;
    return [l0.a[0] + l0.t[0] * k, l0.a[1] + l0.t[1] * k];
  });
}
/** płytka: powierzchnia natarcia w z = 0 (obrys w), spód w z = −s, boki z przyłożeniem α (płytka pozytywowa) */
function plytkaPryzma(w: P2[], s: number, an: number): THREE.BufferGeometry {
  const dol = odsun(w, s * Math.tan(rad(an))), n = w.length, pos: number[] = [];
  const tri = (a: number[], b: number[], c: number[]) => pos.push(...a, ...b, ...c);
  const gora = THREE.ShapeUtils.triangulateShape(w.map(([x, y]) => new THREE.Vector2(x, y)), []);
  for (const [a, b, c] of gora) { tri([...w[a], 0], [...w[b], 0], [...w[c], 0]); tri([...dol[a], -s], [...dol[c], -s], [...dol[b], -s]); }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = [...w[i], 0], b = [...w[j], 0], c = [...dol[j], -s], d = [...dol[i], -s];
    tri(a, d, b); tri(b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/**
  Proporcje korpusu do średnicy D z kart katalogowych Mitsubishi (`mmc-asx445`: ASX445-063A05R — DC 63, LF 40, DCON 22, CBDP 20,
  DAH 11, DCSFMS 50, KWW 10,4, L8 6,3; `mmc-apx3000`: APX3000R08009CA — DC 80, LF 50, DCON 25,4, CBDP 26, DAH 13, KWW 9,5, L8 6,
  DHUB 70). Gniazdo łba śruby od spodu, fazka do piasty i kieszenie — poglądowo.
*/
export const GLOWICA_KORPUS = {
  45: { lf: 40 / 63, dcon: 22 / 63, cbdp: 20 / 63, dah: 11 / 63, piasta: 50 / 63, kww: 10.4 / 63, l8: 6.3 / 63 },
  90: { lf: 50 / 80, dcon: 25.4 / 80, cbdp: 26 / 80, dah: 13 / 80, piasta: 70 / 80, kww: 9.5 / 80, l8: 6 / 80 },
} as const;

/**
  bryła obrotowa z otworem: powierzchnia zewnętrzna rOut(θ, y) na kątach `th` (mogą być nierówno rozłożone — gęsto tylko przy płytkach),
  wewnętrzna rIn(y) na Nin równych kątach; pierścienie den u dołu i u góry zszyte po kątach
*/
function rura({ ys, th, Nin, rOut, rIn, dno = true, wieko = true, osiowa = false }: { ys: number[]; th: number[]; Nin: number; rOut: (th: number, y: number) => number; rIn: (y: number) => number; dno?: boolean; wieko?: boolean; osiowa?: boolean }): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [], K = ys.length, No = th.length;
  const thIn = Array.from({ length: Nin }, (_, i) => (i / Nin) * Math.PI * 2);
  ys.forEach((y) => th.forEach((t) => { const rr = rOut(t, y); pos.push(Math.cos(t) * rr, y, Math.sin(t) * rr); }));
  ys.forEach((y) => { const rr = rIn(y); thIn.forEach((t) => pos.push(Math.cos(t) * rr, y, Math.sin(t) * rr)); });
  const o = (kk: number, i: number) => kk * No + (i % No), w = (kk: number, i: number) => K * No + kk * Nin + (i % Nin);
  for (let kk = 0; kk < K - 1; kk++) {
    for (let i = 0; i < No; i++) idx.push(o(kk, i), o(kk + 1, i), o(kk, i + 1), o(kk, i + 1), o(kk + 1, i), o(kk + 1, i + 1));   // zewnątrz
    for (let i = 0; i < Nin; i++) idx.push(w(kk, i), w(kk, i + 1), w(kk + 1, i), w(kk, i + 1), w(kk + 1, i + 1), w(kk + 1, i)); // otwór
  }
  // dna: zszycie pierścienia zewnętrznego (No) z wewnętrznym (Nin) po rosnącym kącie
  const zszyj = (kk: number, gora: boolean) => {
    let i = 0, j = 0;
    const kat = (a: number[], n: number, k: number) => (k < n ? a[k] : a[k - n] + Math.PI * 2);
    while (i < No || j < Nin) {
      const tri = (a: number, b: number, c: number) => (gora ? idx.push(a, c, b) : idx.push(a, b, c));
      if (j >= Nin || (i < No && kat(th, No, i + 1) <= kat(thIn, Nin, j + 1))) { tri(o(kk, i), o(kk, i + 1), w(kk, j)); i++; }
      else { tri(o(kk, i), w(kk, j + 1), w(kk, j)); j++; }
    }
  };
  if (dno) zszyj(0, false);
  if (wieko) zszyj(K - 1, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  if (osiowa) {
    // powierzchnia czysto obrotowa: składowa pozioma normalnej dokładnie promieniowa (bez szumu po kącie)
    const nr = g.getAttribute("normal") as THREE.BufferAttribute;
    for (let i = 0; i < nr.count; i++) {
      const x = pos[i * 3], z = pos[i * 3 + 2], l = Math.hypot(x, z) || 1, hz = Math.hypot(nr.getX(i), nr.getZ(i));
      const sx = (x * nr.getX(i) + z * nr.getZ(i)) >= 0 ? 1 : -1;
      nr.setXYZ(i, (sx * hz * x) / l, nr.getY(i), (sx * hz * z) / l);
    }
  }
  return g;
}
/** połączenie dwóch siatek z indeksami (normalne zostają) */
function polacz(a: THREE.BufferGeometry, b: THREE.BufferGeometry): THREE.BufferGeometry {
  const pa = a.getAttribute("position").array as Float32Array, pb = b.getAttribute("position").array as Float32Array;
  const na = a.getAttribute("normal").array as Float32Array, nb = b.getAttribute("normal").array as Float32Array;
  const n0 = pa.length / 3, ia = Array.from(a.index!.array), ib = Array.from(b.index!.array, (i) => i + n0);
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(pa.length + pb.length); pos.set(pa); pos.set(pb, pa.length);
  const nor = new Float32Array(na.length + nb.length); nor.set(na); nor.set(nb, na.length);
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setIndex([...ia, ...ib]);
  return g;
}
/** dwa występy piasty po bokach rowka zabieraka (szerokość wRow, głębokość gRow), między otworem rOtw a piastą rh */
function wystepyZabieraka(rh: number, rOtw: number, wRow: number, gRow: number, y0: number): THREE.BufferGeometry[] {
  const h = wRow / 2, a0 = Math.asin(Math.min(1, h / rh)), b0 = Math.asin(Math.min(1, h / rOtw));
  const ksz = new THREE.Shape();
  ksz.moveTo(Math.cos(a0) * rh, h);
  ksz.absarc(0, 0, rh, a0, Math.PI - a0, false);
  ksz.lineTo(-Math.cos(b0) * rOtw, h);
  ksz.absarc(0, 0, rOtw, Math.PI - b0, b0, true);
  ksz.closePath();
  return [0, Math.PI].map((obr) => {
    const g = new THREE.ExtrudeGeometry(ksz, { depth: gRow, bevelEnabled: false, curveSegments: 48 });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); g.rotateY(obr);
    return g;
  });
}

/**
  Głowica z płytkami w gniazdach: płytka stoi powierzchnią natarcia w kierunku obrotu (M03), pochylona o osiowy (A.R.) i promieniowy (R.R.)
  kąt natarcia, naroże skrawające jest najniższym i najdalszym od osi punktem narzędzia. Korpus ma szczelinę dokładnie pod płytkę
  (gniazdo) i przed nią kieszeń wiórową. Proporcje korpusu poglądowe.
*/
export function glowica(p: GlowicaP): Bryla {
  const pl = GLOWICA_PLYTKI[p.kr], kp = GLOWICA_KORPUS[p.kr];
  const R = p.d / 2, H = kp.lf * p.d, k = Math.min(1, p.d / 50);
  const rh = (kp.piasta * p.d) / 2, rOtw = (kp.dcon * p.d) / 2, gOtw = kp.cbdp * p.d, rDah = (kp.dah * p.d) / 2;
  const wRow = kp.kww * p.d, gRow = kp.l8 * p.d, rLeb = 1.6 * rDah, gLeb = Math.max(2, H - gOtw - 0.12 * p.d);   // rowek zabieraka; gniazdo łba śruby od spodu
  const s = pl.s * k;
  // obrys płytki w płaszczyźnie natarcia: x ≤ 0 do osi, y ≥ 0 w górę, naroże skrawające przy (0, 0); wierzchołki przeciwnie do zegara
  let obrys: P2[];
  if (p.kr === 45) {
    const h = (13.4 * k) / Math.SQRT2, c = (1.9 * k) / 2;     // kwadrat obrócony o 45°, dolne naroże ścięte ścinkiem wygładzającym bs
    obrys = zaokraglij([[-h + c, c], [0, h], [-h, 2 * h], [-2 * h, h], [-h - c, c]], pl.re * k).map(([x, y]) => [x, y - c]);
  } else {
    const L = 12 * k, W = 6.6 * k, dy = W / Math.tan(rad(85));   // równoległobok 85°: krawędź główna wzdłuż osi, pomocnicza wznosi się do środka
    obrys = zaokraglij([[0, 0], [0, L], [-W, L + dy], [-W, dy]], pl.re * k);
  }
  if (pole(obrys) < 0) obrys.reverse();
  const xMin = Math.min(...obrys.map((q) => q[0])), yMax = Math.max(...obrys.map((q) => q[1]));
  const cx = obrys.reduce((m, q) => m + q[0], 0) / obrys.length, cy = obrys.reduce((m, q) => m + q[1], 0) / obrys.length;
  // ustawienie płytki 0: pochylenia, potem dosunięcie naroża do y = 0 i promienia R
  const M0 = new THREE.Matrix4().makeRotationY(-rad(pl.rr)).multiply(new THREE.Matrix4().makeRotationX(-rad(pl.ar)));
  const wzor = plytkaPryzma(obrys, s, pl.an).applyMatrix4(M0);
  wzor.computeBoundingBox();
  const pz = wzor.getAttribute("position");
  // przesunięcie wzdłuż x, przy którym najdalszy punkt płytki leży dokładnie na promieniu R (bisekcja)
  const rMaxPrzy = (dx: number) => { let m = 0; for (let i = 0; i < pz.count; i++) m = Math.max(m, Math.hypot(pz.getX(i) + dx, pz.getZ(i))); return m; };
  let lo = R - 30, hi = R + 5;
  for (let it = 0; it < 40; it++) { const mid = (lo + hi) / 2; if (rMaxPrzy(mid) > R) hi = mid; else lo = mid; }
  const przes = new THREE.Matrix4().makeTranslation(lo, -wzor.boundingBox!.min.y, 0).multiply(M0);
  const katy = Array.from({ length: p.z }, (_, i) => (i / p.z) * Math.PI * 2);
  const Mi = katy.map((a) => new THREE.Matrix4().makeRotationY(-a).multiply(przes));
  const odwr = Mi.map((m) => m.clone().invert());
  const yTop = yMax + 1.5 * k;                               // górna krawędź gniazda (nad płytką)
  // krawędzie obrysu jako półpłaszczyzny (normalna na zewnątrz) — test „w gnieździe” w układzie płytki
  const kraw = obrys.map((a, i) => { const b = obrys[(i + 1) % obrys.length], t = norm2([b[0] - a[0], b[1] - a[1]]); return { a, n: [t[1], -t[0]] as P2 }; });
  const wPlytce = (q: THREE.Vector3, m: number) => q.z <= m && q.z >= -s - m && kraw.every(({ a, n }) => (q.x - a[0]) * n[0] + (q.y - a[1]) * n[1] <= m);
  const yb = 1.5 * k, rb = R - 2 * k;                        // dno korpusu nad narożem płytki, promień korpusu
  const yZw = H * 0.52, rZw = rb - (yZw - yb) * 0.05, yPi = yZw + Math.max(0, rZw - rh);   // fazka 45° od korpusu do piasty
  const rk = (y: number) => {
    if (y > yPi) return y > H - 0.6 ? rh - (y - (H - 0.6)) : rh;                 // piasta z fazką krawędzi
    if (y > yZw) return Math.max(rh, rZw - (y - yZw));
    const fz = p.kr === 45 ? R + xMin * 0.5 - 1.5 * k + (y - yb) : rb - 1 * k + (y - yb);   // fazka korpusu od spodu (przy 45° wzdłuż krawędzi głównej)
    return Math.min(rb - (y - yb) * 0.05, fz);
  };
  const kieszen = Math.max(5, 0.6 * yMax);                   // długość kieszeni wiórowej przed płytką (po obwodzie) [mm]
  // wewnętrzna krawędź płytki na wysokości y (układ płytki) — do niej sięga kieszeń
  const wewn = (y: number) => {
    let m = 0;
    obrys.forEach((a, i) => { const b = obrys[(i + 1) % obrys.length]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) m = Math.min(m, a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); });
    return y > yMax ? xMin : m;
  };
  const q = new THREE.Vector3(), kier = new THREE.Vector3();
  const promien = (th: number, y: number) => {
    let r = rk(y);
    if (y > yTop + 4 * k) return r;
    for (let i = 0; i < p.z; i++) {
      let da = th - katy[i]; da = ((da % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      if (da < -0.5 || da > (kieszen + 4) / R + 0.2) continue;
      // gniazdo: promień, na którym promień wodzący (θ, y) wchodzi w płytkę z luzem 0,15 mm
      // (przecięcie promienia z pryzmą płytki w jej układzie — półprzestrzenie: natarcie, spód, krawędzie obrysu)
      const o = q.set(0, y, 0).applyMatrix4(odwr[i]).clone(), dr = kier.set(Math.cos(th), 0, Math.sin(th)).transformDirection(odwr[i]);
      let t0 = R - Math.abs(xMin) - 6 * k, t1 = r;
      const tnij = (a: number, b: number) => {   // a + b·t ≤ 0
        if (Math.abs(b) < 1e-12) { if (a > 0) t1 = -Infinity; return; }
        const t = -a / b; if (b > 0) t1 = Math.min(t1, t); else t0 = Math.max(t0, t);
      };
      tnij(o.z - 0.15, dr.z); tnij(-o.z - s - 0.15, -dr.z);
      for (const { a, n } of kraw) tnij((o.x - a[0]) * n[0] + (o.y - a[1]) * n[1] - 0.15, dr.x * n[0] + dr.y * n[1]);
      if (t0 <= t1) r = Math.min(r, t0 - 0.05);
      // kieszeń wiórowa: przed powierzchnią natarcia, do wewnętrznej krawędzi płytki, zamknięta nad płytką
      q.set(Math.cos(th) * r, y, Math.sin(th) * r).applyMatrix4(odwr[i]);
      if (q.z > 0 && q.z < kieszen && q.y < yTop + 3 * k) {
        const glebokosc = R + wewn(Math.max(0, q.y)) - 1 * k, wz = gladko(q.z / kieszen), wy = gladko((q.y - yTop) / (3 * k));
        r = Math.min(r, glebokosc + (r - glebokosc) * Math.max(wz, wy));
      }
    }
    return r;
  };
  // promień wewnętrzny: gniazdo łba śruby od spodu, otwór śruby (DAH), otwór trzpienia (DCON) od góry
  const rWew = (y: number) => (y < gLeb ? rLeb : y < H - gOtw ? rDah : rOtw);
  const yTopK = H - gRow;                                      // nad nim tylko dwa występy obok rowka zabieraka
  const ysBaz = [yb, ...zakres(yb + 0.25 * k, yTop + 4 * k, Math.ceil((yTop + 4 * k - yb) / (0.5 * k))), ...zakres(yTop + 5 * k, yZw, 6), yZw + 0.02, yPi, yPi + 0.02, gLeb - 0.01, gLeb, H - gOtw - 0.01, H - gOtw, yTopK];   // pary pierścieni = ostre krawędzie przy cieniowaniu
  const ys = [...new Set(ysBaz.filter((y) => y >= yb && y <= yTopK))].sort((a, b) => a - b);
  // kąty próbek: gęsto (0,25 mm) przy szczelinie płytki, średnio w kieszeni, rzadko na gładkim obwodzie
  const rWn = Math.max(R * 0.5, R + xMin / 2), th: number[] = [];
  const krok = (a: number) => {
    for (const k0 of katy) {
      let d = a - k0; d = ((d % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      if (d > -(s + 3 * k) / rWn && d < 3 * k / rWn) return 0.35 / R;
      if (d > 0 && d < (kieszen + 3) / rWn) return 1 / R;
    }
    return Math.min(1.5 / R, rad(1.5));
  };
  for (let a = 0; a < Math.PI * 2 - 1e-9; a += krok(a)) th.push(a);
  // część z płytkami na kątach nierównych, nad nią (fazka, piasta) zwykła bryła obrotowa — bez smug w cieniowaniu
  const yC = yTop + 4 * k, rO = (t: number, y: number) => Math.max(rWew(y) + 1, promien(t, y));
  const thR = Array.from({ length: 360 }, (_, i) => (i / 360) * Math.PI * 2);
  const korpusDol = rura({ ys: ys.filter((y) => y <= yC), th, Nin: 96, rOut: rO, rIn: rWew, wieko: false });
  const korpusGora = rura({ ys: ys.filter((y) => y >= yC), th: thR, Nin: 96, rOut: rO, rIn: rWew, dno: false, osiowa: true });
  const korpus = polacz(korpusDol, korpusGora);
  const wystepy = wystepyZabieraka(rh, rOtw, wRow, gRow, yTopK);
  const plytki: THREE.BufferGeometry[] = [], sruby: THREE.BufferGeometry[] = [];
  const rs = pl.otw * 0.6 * k;
  for (const m of Mi) {
    plytki.push(plytkaPryzma(obrys, s, pl.an).applyMatrix4(m));
    const sr = new THREE.CylinderGeometry(rs, rs * 0.9, 0.5, 24); sr.rotateX(Math.PI / 2); sr.translate(cx, cy, 0.05);
    sruby.push(sr.applyMatrix4(m));
  }
  const wierz = obrys.reduce((m, q) => (q[0] > m[0] + 0.3 || (Math.abs(q[0] - m[0]) <= 0.3 && q[1] > m[1]) ? q : m), obrys[0]);   // naroże zewnętrzne u góry krawędzi głównej
  const lok = (i: number, x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyMatrix4(Mi[i]);
  const naKorpusie = (v: THREE.Vector3, d = 0.4) => { const th = Math.atan2(v.z, v.x), r = promien(th, v.y) + d; return new THREE.Vector3(Math.cos(th) * r, v.y, Math.sin(th) * r); };
  return {
    czesci: [[korpus, "korpus"], ...wystepy.map((g) => [g, "korpus"] as [THREE.BufferGeometry, Mat]), ...plytki.map((g) => [g, "plytka"] as [THREE.BufferGeometry, Mat]), ...sruby.map((g) => [g, "ostrze"] as [THREE.BufferGeometry, Mat])],
    wysokosc: H,
    strefy: {
      1: (_, i) => i <= 2,
      2: (v, i) => {
        if (i !== 0 || v.y > yTop + 3 * k) return false;
        return odwr.some((m) => { const w = v.clone().applyMatrix4(m); return wPlytce(w, 1.2 * k) || (w.z > 0 && w.z < kieszen && w.x > xMin - 2 * k && w.x < 2 * k); });
      },
      3: (_, i) => i >= 3 && i < 3 + p.z,
      4: (_, i) => i >= 3 + p.z,
    },
    wymiary: [srednica(R, 0, -0.35 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, H, rh, 1.35 * R, "H"), srednica(rOtw, H, H + 0.3 * R, "DCON")],
    punkty: {
      1: katy.map((a) => { const b = a + Math.PI / p.z; return new THREE.Vector3(Math.cos(b) * rk(H * 0.4), H * 0.4, Math.sin(b) * rk(H * 0.4)); }),
      2: katy.map((_, i) => naKorpusie(lok(i, xMin * 0.5, yMax * 0.75, kieszen * 0.75))),
      3: katy.map((_, i) => lok(i, wierz[0] + 0.3, cy + (wierz[1] - cy) * 0.5, -s * 0.5)),   // na obwodowej powierzchni przyłożenia
      4: katy.map((_, i) => lok(i, cx, cy, 0.6)),
    },
  };
}

/* ───────────── frez trzpieniowy (S2) w tym samym formacie ───────────── */
type FrezP = { d: number; z: number; beta: number; czolo: Czolo; re?: number; lc?: number };
export const frez = (p: FrezP): Bryla => prawe(frezObrys(p));
function frezObrys(p: FrezP): Bryla {
  const f = frezPrzekroje({ d: p.d, z: p.z, beta: p.beta, czolo: p.czolo, re: p.re ?? Math.max(0.5, Math.round(p.d * 0.1 * 2) / 2), lc: p.lc ?? 2 * p.d, szyjka: 0.5 * p.d, chwyt: 2.5 * p.d });
  const k = f.punkty;
  const R = p.d / 2, lc = p.lc ?? 2 * p.d, yW = lc + 0.45 * p.d, yC = yW + 0.5 * p.d, tgb = Math.tan(rad(p.beta)), s = (Math.PI * 2) / p.z;
  const kulisty = p.czolo === "kuliste";
  return {
    czesci: [[f.geometria, "ostrze"]], wysokosc: f.wysokosc, dChwytu: p.d,
    strefy: {
      1: (q) => q.y > yC + 1e-6,
      2: (q) => q.y > yW + 1e-6 && q.y < yC - 1e-6,
      3: (q) => q.y <= yW + 1e-6,
      4: (q) => q.y < lc && q.y > (kulisty ? R : 0.4 * R) && rXZ(q) > 0.975 * R,
      5: (q) => (kulisty ? q.y < R * 0.98 : q.y < 0.4 * R) && rXZ(q) < 0.99 * R,
      6: (q) => q.y < lc && rXZ(q) < 0.8 * R && q.y > (kulisty ? 0.6 * R : 0.4 * R),
      7: (q) => { if (q.y > lc || rXZ(q) < 0.975 * R) return false; const th = Math.atan2(q.z, q.x) - (q.y * tgb) / R; return ((th % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) < s * 0.25; },
    },
    wymiary: [srednica(R, lc * 0.5, -0.8 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, lc, R, 2 * R, "lc"), wzdluz(0, R, f.wysokosc, R, 3 * R, "L")],
    punkty: { 1: k.chwyt, 2: k.szyjka, 3: k.robocza, 4: k.obwodowe, 5: k.czolowe, 6: k.rowek, 7: k.linia },
  };
}

/** pomocnicze dla brył w innych plikach (plytkowe.ts) */
export { chwyt, gladko, liczba, naObwodzie, plytkaPryzma, pole, rXZ, srednica, wzdluz, zakres, zaokraglij };
