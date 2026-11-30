/*
  Bryły narzędzi frezarki (S3a, decyzje Łukasza 2026-11-30) — wspólne dla symulatora (Sim3D) i modeli w artykułach.
  Oś narzędzia +y, wierzchołek w y = 0. Każda bryła to lista części z materiałem (ostrze, korpus, płytka) i punkty numerów.

  Generator `obrotowa()`: pierścienie przekroju na wysokościach ys, promień r(θ, y) i obrót φ(y) (linia śrubowa);
  czoło dolne płaskie albo zbiegające się do punktu, górne zamknięte. Profile przekroju (rowki, łysinki, gwint)
  i proporcje są poglądowe; kąty wierzchołkowe, nakrój 45°, stożek 60°, kąty przystawienia — z parametrów narzędzia.
*/
import * as THREE from "three";
import { frezGeometria, oprawkaER, type Czolo } from "./geometria-frez";

export type Mat = "ostrze" | "korpus" | "plytka";
export interface Bryla { czesci: [THREE.BufferGeometry, Mat][]; punkty: Record<number, THREE.Vector3[]>; wysokosc: number; /** średnica chwytu — do oprawki w symulatorze */ dChwytu?: number }

interface Obrotowa { ys: number[]; N: number; r: (th: number, y: number) => number; obrot?: (y: number) => number; dol: "plaskie" | "punkt" }
export function obrotowa({ ys, N, r, obrot = () => 0, dol }: Obrotowa): THREE.BufferGeometry {
  const pos: number[] = [];
  for (const y of ys) {
    const o = obrot(y);
    for (let i = 0; i < N; i++) { const th = (i / N) * Math.PI * 2, rr = Math.max(0, r(th, y)); pos.push(Math.cos(th + o) * rr, y, Math.sin(th + o) * rr); }
  }
  const R = ys.length, idx: number[] = [];
  for (let k = 0; k < R - 1; k++) for (let i = 0; i < N; i++) {
    const a = k * N + i, b = k * N + ((i + 1) % N), c = (k + 1) * N + i, d = (k + 1) * N + ((i + 1) % N);
    idx.push(a, c, b, b, c, d);
  }
  const srodek = (y: number) => { pos.push(0, y, 0); return pos.length / 3 - 1; };
  if (dol === "punkt") { const c = srodek(ys[0]); for (let i = 0; i < N; i++) idx.push(c, i, (i + 1) % N); }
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

/* ───────────── wiertło kręte ───────────── */
export interface WiertloP { d: number; kat: number; lc?: number; beta?: number }
/** Wiertło kręte: dwa rowki śrubowe, łysinki, rdzeń, ostrze stożkowe o kącie wierzchołkowym φ, ścin w osi. */
export function wiertlo(p: WiertloP): Bryla {
  const R = p.d / 2, lc = p.lc ?? 4 * p.d, tg = Math.tan(rad(p.beta ?? 30)), rw = 0.18;
  const hs = R / Math.tan(rad(p.kat / 2));          // wysokość stożka wierzchołka: (D/2) / tg(φ/2)
  // przekrój na pół obrotu (dwa ostrza): łysinka, grzbiet za łysinką, rowek do rdzenia, powierzchnia natarcia
  const profil = (th: number) => { const s = Math.PI, u = (((th % s) + s) % s) / s;
    if (u < 0.06) return 1;
    if (u < 0.42) return 0.94;
    if (u < 0.92) { const k = Math.sin(((u - 0.42) / 0.5) * Math.PI); return 0.94 - (0.94 - rw) * Math.pow(k, 0.7); }
    return rw + (1 - rw) * Math.pow((u - 0.92) / 0.08, 0.6); };
  const n = Math.min(360, Math.max(16, Math.ceil(lc / (p.d * 0.15))));
  const ys = [...zakres(0, hs, 16), ...zakres(hs, Math.max(lc, hs + 1), n).slice(1)];
  const L = ys[ys.length - 1], wybieg = 0.6 * p.d;
  for (let i = 1; i <= 10; i++) ys.push(L + (wybieg * i) / 10);
  const obr = (y: number) => (Math.min(y, L + wybieg) * tg) / R;
  const g = obrotowa({ ys, N: 96, dol: "punkt", obrot: obr, r: (th, y) => {
    if (y <= L) return Math.min(profil(th) * R, y < hs ? (y / hs) * R : R);
    return Math.max(profil(th), rw + (1 - rw) * gladko((y - L) / wybieg)) * R;
  } });
  const yC = L + wybieg, lch = 3 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(yC - 0.01, lch, R), "korpus"]], wysokosc: yC + lch, dChwytu: p.d,
    punkty: {
      1: naObwodzie(yC + lch * 0.5, R), 2: naOstrzach(2, L * 0.55, 0.3, () => 0.94 * R, obr(L * 0.55)),
      3: naOstrzach(2, L * 0.4, 0.67, () => 0.45 * R, obr(L * 0.4)), 4: naOstrzach(2, hs * 0.6, 0.97, () => 0.6 * R, obr(hs * 0.6)),
      5: [new THREE.Vector3(0, 0, 0)], 6: naOstrzach(2, L * 0.75, 0.03, () => R, obr(L * 0.75)), 7: naOstrzach(2, L * 0.25, 0.67, () => rw * R, obr(L * 0.25)),
    },
  };
}

/* ───────────── nawiertak ───────────── */
export interface NawiertakP { rodzaj: "nc" | "nakielek"; d: number; kat?: number }
/** NC: krótki, dwa ostrza, stożek o kącie φn. Do nakiełków (DIN 333 forma A): część prowadząca, stożek 60°, chwyt. */
export function nawiertak(p: NawiertakP): Bryla {
  const R = p.d / 2;
  if (p.rodzaj === "nc") {
    return wiertloKrotkie(p.d, p.kat ?? 90);
  }
  const rp = R * 0.4, lp = rp * 2.2, hc = (R - rp) / Math.tan(rad(30)), kp = rp / Math.tan(rad(59)); // pilot ze stożkiem 118°, stożek 60°
  const ys = [...zakres(0, kp, 6), ...zakres(kp, kp + lp, 8).slice(1), ...zakres(kp + lp, kp + lp + hc, 14).slice(1)];
  const L = kp + lp + hc;
  const g = obrotowa({ ys, N: 72, dol: "punkt", r: (th, y) => {
    const prof = rowki(th, 2, 0.35, 0.2, 0.99, 0.7);
    const lim = y < kp ? (y / kp) * rp : y < kp + lp ? rp : rp + (y - kp - lp) * Math.tan(rad(30));
    return Math.min(lim, y < kp + lp + hc * 0.6 ? prof * lim : lim);
  } });
  const lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(L - 0.01, lch, R), "korpus"]], wysokosc: L + lch, dChwytu: p.d,
    punkty: { 1: naObwodzie(kp + lp * 0.5, rp), 2: naObwodzie(kp + lp + hc * 0.5, (rp + R) / 2) },
  };
}
function wiertloKrotkie(d: number, kat: number): Bryla {
  const R = d / 2, hs = R / Math.tan(rad(kat / 2)), lc = hs + 0.8 * d;
  const ys = [...zakres(0, hs, 14), ...zakres(hs, lc, 10).slice(1), ...zakres(lc, lc + 0.5 * d, 8).slice(1)];
  const g = obrotowa({ ys, N: 72, dol: "punkt", obrot: (y) => Math.min(y, lc) * 0.08 / R, r: (th, y) => {
    const lim = y < hs ? (y / hs) * R : R, prof = rowki(th, 2, 0.3, 0.12, 0.97, 0.82);
    if (y <= lc) return Math.min(prof * R, lim);
    const t = gladko((y - lc) / (0.5 * d)); return Math.max(prof, 0.3 + 0.7 * t) * R;
  } });
  const y0 = lc + 0.5 * d, lch = 2.5 * d;
  return { czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, R), "korpus"]], wysokosc: y0 + lch, dChwytu: d, punkty: {} };
}

/* ───────────── rozwiertak ───────────── */
export interface RozwiertakP { d: number; z: number; lc?: number }
/** Rozwiertak maszynowy: z ostrzy prostych z łysinkami, nakrój 45° na czole, duży rdzeń. */
export function rozwiertak(p: RozwiertakP): Bryla {
  const R = p.d / 2, lc = p.lc ?? 3 * p.d, ch = Math.max(0.3, 0.06 * p.d);
  const ys = [...zakres(0, ch, 6), ...zakres(ch, lc, Math.min(200, Math.max(24, Math.ceil(lc / p.d * 6)))).slice(1), ...zakres(lc, lc + 0.5 * p.d, 6).slice(1)];
  const g = obrotowa({ ys, N: p.z * 24, dol: "plaskie", r: (th, y) => {
    const prof = rowki(th, p.z, 0.72, 0.1, 0.985, 0.85);
    const lim = y < ch ? R - ch + y : R;                  // nakrój 45°
    if (y <= lc) return Math.min(prof * R, lim);
    return Math.max(prof, 0.72 + 0.28 * gladko((y - lc) / (0.5 * p.d))) * R;
  } });
  const y0 = lc + 0.5 * p.d, lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, R * 0.95), "korpus"]], wysokosc: y0 + lch, dChwytu: p.d * 0.95,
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
export function gwint(p: GwintP): Bryla {
  const R = p.d / 2, P = p.skok, h = 0.54 * P, rm = R - h, z = p.z ?? (p.rodzaj === "frez" ? 3 : 3);
  const lc = p.lc ?? (p.rodzaj === "frez" ? 2 * p.d : 2.2 * p.d), nakroj = p.rodzaj === "gwintownik" ? 3 * P : 0;
  const tg = p.rowki === "srubowe" ? Math.tan(rad(40)) : p.rodzaj === "frez" ? Math.tan(rad(10)) : 0;
  const ys: number[] = [];
  const krok = Math.max(P / 10, lc / 900);          // limit pierścieni przy drobnym skoku i długiej części roboczej
  for (let y = 0; y <= lc + 1e-6; y += krok) ys.push(y);
  for (let i = 1; i <= 8; i++) ys.push(lc + (0.4 * p.d * i) / 8);
  const rdz = p.rodzaj === "frez" ? 0.55 : 0.6;
  const g = obrotowa({ ys, N: z * 56, dol: "plaskie", obrot: (y) => (Math.min(y, lc) * tg) / R, r: (th, y) => {
    if (y > lc) return Math.max(rm * 0.98, rm + (R * 0.85 - rm) * gladko((y - lc) / (0.4 * p.d)));
    const fi = th - (Math.min(y, lc) * tg) / R;          // kąt w układzie zwojów (zwoje nie skręcają z rowkiem)
    const zwoj = p.rodzaj === "gwintownik" ? trojkat(y / P - fi / (Math.PI * 2)) : trojkat(y / P);
    let rr = rm + h * Math.min(1, zwoj * 1.15);
    if (nakroj && y < nakroj) rr = Math.min(rr, rm - h * 0.15 + (y / nakroj) * h * 1.15);
    const rowek = rowki(th, z, rdz, 0.36, 1, 0.75);
    return Math.min(rr, rowek * R);
  } });
  const y0 = lc + 0.4 * p.d, lch = 2.5 * p.d;
  return {
    czesci: [[g, "ostrze"], [chwyt(y0 - 0.01, lch, Math.max(rm, R * 0.8)), "korpus"]], wysokosc: y0 + lch, dChwytu: 2 * Math.max(rm, R * 0.8),
    punkty: {},
  };
}

/* ───────────── frez fazowy ───────────── */
export interface FazowyP { d: number; kat: number; z: number; ostry?: boolean }
/** Frez fazowy: ostrza na stożku o kącie α (np. 90°), czubek ścięty albo ostry (frez grawerski V). */
export function fazowy(p: FazowyP): Bryla {
  const R = p.d / 2, rt = p.ostry ? 0 : 0.15 * R, hs = (R - rt) / Math.tan(rad(p.kat / 2)), lc = hs + 0.8 * p.d;
  const ys = [...zakres(0, hs, 18), ...zakres(hs, lc, 8).slice(1)];
  const g = obrotowa({ ys, N: Math.max(120, p.z * 40), dol: p.ostry ? "punkt" : "plaskie", r: (th, y) => {
    const lim = y < hs ? rt + y * Math.tan(rad(p.kat / 2)) : R;
    const prof = y < hs ? rowki(th, p.z, 0.4, 0.1, 0.98, 0.82) : Math.max(rowki(th, p.z, 0.4, 0.1, 0.98, 0.82), 0.4 + 0.6 * gladko((y - hs) / (0.8 * p.d)));
    return Math.min(prof * R, lim);
  } });
  const lch = 2 * p.d;
  return { czesci: [[g, "ostrze"], [chwyt(lc - 0.01, lch, R), "korpus"]], wysokosc: lc + lch, dChwytu: p.d, punkty: {} };
}

/* ───────────── frez tarczowy i teowy ───────────── */
export interface TarczowyP { rodzaj: "teowy" | "tarczowy"; d: number; b: number; z?: number }
/** Teowy: tarcza na szyjce i chwycie. Tarczowy: tarcza z otworem na trzpieniu frezarskim. Ostrza na obwodzie i po bokach. */
export function tarczowy(p: TarczowyP): Bryla {
  const R = p.d / 2, b = p.b, z = p.z ?? (p.rodzaj === "teowy" ? 8 : 16);
  const tarcza = obrotowa({ ys: zakres(0, b, 6), N: z * 24, dol: "plaskie", r: (th) => rowki(th, z, 0.84, 0.04, 0.985, 0.9) * R });
  // ostrza boczne: naprzemiennie ząbki wystające z obu stron tarczy (poglądowo — krótkie żebra)
  if (p.rodzaj === "teowy") {
    const rn = 0.42 * R, ln = 1.2 * b + 4, lch = Math.max(2.5 * 2 * rn, 20);
    const szyjka = obrotowa({ ys: [b - 0.01, b + 0.6, b + ln], N: 48, r: (_, y) => (y < b + 0.6 ? rn * 1.25 : rn), dol: "plaskie" });
    const rch = Math.max(rn * 1.4, R * 0.55), ch = chwyt(b + ln - 0.01, lch, rch);
    return {
      czesci: [[tarcza, "ostrze"], [szyjka, "korpus"], [ch, "korpus"]], wysokosc: b + ln + lch, dChwytu: 2 * rch,
      punkty: { 1: naObwodzie(b, R * 0.7), 2: naOstrzach(z, b / 2, 0.05, () => R), 3: naObwodzie(0, R * 0.8), 5: naObwodzie(b + ln * 0.5, rn) },
    };
  }
  const rt = Math.max(8, R * 0.22), lt = b + 2 * R * 0.5;
  const trzpien = obrotowa({ ys: [-lt / 2 + b / 2, lt / 2 + b / 2], N: 48, r: () => rt, dol: "plaskie" });
  const piasta = obrotowa({ ys: [-3, b + 3], N: 48, r: () => rt * 1.6, dol: "plaskie" });
  return {
    czesci: [[tarcza, "ostrze"], [piasta, "korpus"], [trzpien, "korpus"]], wysokosc: lt,
    punkty: { 1: naObwodzie(b, R * 0.6), 2: naOstrzach(z, b / 2, 0.05, () => R), 3: naObwodzie(0, R * 0.85), 4: naObwodzie(-lt / 2 + b / 2 + 4, rt) },
  };
}

/* ───────────── głowica frezowa ───────────── */
export interface GlowicaP { d: number; z: number; kr: 45 | 90 }
/** Głowica z płytkami: korpus, z gniazd na obwodzie, płytka kwadratowa (κr 45°) albo prostokątna (κr 90°), śruba mocująca. */
export function glowica(p: GlowicaP): Bryla {
  const R = p.d / 2, H = Math.max(30, 0.6 * p.d), s = p.kr === 45 ? 12.7 : 10, gr = 4.76, y0 = 1.5;
  const kieszen = 0.42, za = 0.24;                          // kieszeń wiórowa przed płytką i miejsce na płytkę za nią [rad]
  const korpus = obrotowa({
    ys: [y0, y0 + 0.8, ...zakres(y0 + 1, H * 0.55, 10), H * 0.55 + 0.01, H * 0.55 + 2.5, H], N: 360, dol: "plaskie",
    r: (th, y) => {
      const rk = y < y0 + 0.8 ? R - 4 : y <= H * 0.55 ? R - 2.5 : y < H * 0.55 + 2.5 ? R - 2.5 - ((y - H * 0.55) / 2.5) * (R * 0.38 - 2.5) : R * 0.62;
      const h = s * 1.6 + y0;                                 // wysokość kieszeni
      if (y > h || y > H * 0.55) return rk;
      const u = (((th / (Math.PI * 2)) * p.z) % 1 + 1) % 1, kat = (u < 0.5 ? u : u - 1) * ((Math.PI * 2) / p.z);
      if (kat <= -za || kat >= kieszen) return rk;
      // gniazdo płytki (kąt ≤ 0) płaskie, kieszeń przed płytką wznosi się łukiem do korpusu; ku górze płytsza
      const wk = kat <= 0 ? 1 : 1 - gladko(kat / kieszen);
      const wy = 1 - gladko((y - y0 - s * 0.9) / (h - y0 - s * 0.9));
      return rk - (rk - (R - s * 1.8)) * wk * wy;
    },
  });
  const plytki: THREE.BufferGeometry[] = [], sruby: THREE.BufferGeometry[] = [];
  for (let i = 0; i < p.z; i++) {
    const a = (i / p.z) * Math.PI * 2;
    // płytka w płaszczyźnie promieniowej (x, y), grubość wzdłuż kierunku obrotu (z); wierzch płytki to powierzchnia natarcia
    const pts: [number, number][] = p.kr === 45
      ? [[R, s * Math.SQRT1_2], [R - s * Math.SQRT1_2, s * Math.SQRT2], [R - s * Math.SQRT2, s * Math.SQRT1_2], [R - s * Math.SQRT1_2, 0]]
      : [[R, 0], [R, s * 1.5], [R - s * 0.75, s * 1.5], [R - s * 0.75, 0]];
    const pl = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: gr, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 1 });
    const o = p.kr === 45 ? 0.3 * Math.SQRT2 : 0.3;     // fazka 0,3 mm poszerza obrys: naroże skrawające zostaje na promieniu R
    pl.translate(-o, o, -gr - 0.3); pl.rotateY(-a);
    plytki.push(pl);
    const c = pts.reduce((m, q) => [m[0] + q[0] / pts.length, m[1] + q[1] / pts.length], [0, 0]);
    const sr = new THREE.CylinderGeometry(s * 0.17, s * 0.17, 1.2, 20); sr.rotateX(Math.PI / 2); sr.translate(c[0] - o, c[1] + o, 0.35); sr.rotateY(-a);
    sruby.push(sr);
  }
  return {
    czesci: [[korpus, "korpus"], ...plytki.map((g) => [g, "plytka"] as [THREE.BufferGeometry, Mat]), ...sruby.map((g) => [g, "ostrze"] as [THREE.BufferGeometry, Mat])],
    wysokosc: H, punkty: {},
  };
}

/* ───────────── frez trzpieniowy (S2) w tym samym formacie ───────────── */
export function frez(p: { d: number; z: number; beta: number; czolo: Czolo; re?: number; lc?: number }): Bryla {
  const f = frezGeometria({ d: p.d, z: p.z, beta: p.beta, czolo: p.czolo, re: p.re ?? Math.max(0.5, Math.round(p.d * 0.1 * 2) / 2), lc: p.lc ?? 2 * p.d, szyjka: 0.5 * p.d, chwyt: 2.5 * p.d });
  const k = f.punkty;
  return { czesci: [[f.geometria, "ostrze"]], wysokosc: f.wysokosc, dChwytu: p.d, punkty: { 1: k.chwyt, 2: k.szyjka, 3: k.robocza, 4: k.obwodowe, 5: k.czolowe, 6: k.rowek, 7: k.linia } };
}

export { oprawkaER };
