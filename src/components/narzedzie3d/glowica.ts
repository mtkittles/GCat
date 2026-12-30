/*
  Głowica frezowa z płytkami wymiennymi (przebudowa 2026-12-30, uwaga Łukasza: dawny model wyglądał jak „noga słonia”).
  Wymiary korpusu dla każdej średnicy osobno z kart katalogowych (lib/glowice.ts), płytka zawsze w swojej prawdziwej wielkości.
  Oś +y, najniższy punkt ostrza w y = 0, obroty M03 w stronę rosnącego kąta atan2(z, x).

  Układ płytki: natarcie w z = 0 (wiór po stronie +z), x od osi na zewnątrz, y w górę, zero w punkcie, od którego liczy się DC.
  Płytka leży w gnieździe: spodem na podkładce albo na dnie gniazda, dwoma bokami przy ściankach, z przodu ma kieszeń wiórową.
  Z katalogu: wymiary mocowania i piasty, płytka, kąty. Poglądowo: kształt kieszeni wiórowej, grubość podkładki, łeb wkręta, fazy.
*/
import * as THREE from "three";
import { skalaPlytki, wymiaryGlowicy, type Kr } from "@/lib/glowice";
import { liczba, odsun, pole, rad, rXZ, srednica, wzdluz, zaokraglij, type Bryla, type Mat, type P2 } from "./bryly";
import { czescWspolna, dot, podzialObwodu, poza, siatkaScian, unit, wytnij, scianyProfilu, zszyj, type Plaszczyzna, type Profil, type Sciana, type V3 } from "./wycinanie";

export interface GlowicaP { d: number; z: number; kr: Kr }
/**
  45°: ASX445 i SEMT13T3AGSN (`mmc-asx445`, `mmc-semt13t3`): kwadrat 13,4 mm, s 3,97, α 20°, ścinek wygładzający 1,9 mm z przyłożeniem 30°
  (litery AG w oznaczeniu), rε 1,5. Kąty A.R. i R.R. z karty są tu kątami gniazda; mniejsze średnice mają R.R. −13°, większe −10°.
  90°: APX3000 i AOMT1236 (`mmc-apx3000`, `mmc-aomt1236`): równoległobok 85°, 12 × 6,6 mm, s 3,6, α 11°, rε 0,8. Karta podaje A.R. +22°
  i R.R. +27° razem z ukształtowaną powierzchnią natarcia płytki; samo gniazdo stoi łagodniej, bo inaczej płytka tarłaby spodem
  o powierzchnię (`gniazdo`, przyjęte tak, żeby za każdą krawędzią został luz).
*/
export const GLOWICA_PLYTKI = {
  45: { nazwa: "SEMT13T3", s: 3.97, an: 20, an2: 30, re: 1.5, otw: 4.3, ar: 20, rr: -10, rrMala: -13 },
  90: { nazwa: "AOMT1236", s: 3.6, an: 11, an2: 20, re: 0.8, otw: 2.95, ar: 22, rr: 27, gniazdo: { ar: 10, rr: -6 } },
} as const;
/** Promieniowy kąt natarcia z karty dla średnicy. */
export const katPromieniowy = (d: number, kr: Kr) => (kr === 90 ? GLOWICA_PLYTKI[90].rr : d < 60 ? GLOWICA_PLYTKI[45].rrMala : GLOWICA_PLYTKI[45].rr);

/* ───────── płytka ───────── */

/** Obrys płytki: wierzchołki przeciwnie do ruchu wskazówek zegara, przyłożenie przy krawędzi i → i + 1 [°]. */
interface Obrys { w: P2[]; an: number[]; srodek: P2 }
const TG225 = Math.tan(Math.PI / 8);
/** Kwadrat na rogu ze ściętymi narożami. Przedłużenie krawędzi głównej przecina y = 0 w zerze: tak producent mierzy DC. */
function kwadrat(k: number): Obrys {
  const p = GLOWICA_PLYTKI[45], a = (13.4 * k) / Math.SQRT2, c = ((1.9 + 2 * p.re * TG225) * k) / 2, h = a - c, x = -c, y = h;
  return { w: [[x - c, 0], [x + c, 0], [x + h, y - c], [x + h, y + c], [x + c, y + h], [x - c, y + h], [x - h, y + c], [x - h, y - c]], an: [p.an2, p.an, p.an2, p.an, p.an2, p.an, p.an2, p.an], srodek: [x, y] };
}
/** Równoległobok 85°. Krawędź główna leży na walcu o promieniu R mimo pochylenia gniazda, dlatego jest lekko wygięta. */
function rownoleglobok(k: number, R: number, M0: THREE.Matrix4): Obrys {
  const p = GLOWICA_PLYTKI[90], L = 12 * k, W = 6.6 * k, dy = W / Math.tan(rad(85)), v = new THREE.Vector3();
  const naWalcu = (y: number) => { let a = -3 * k, b = 3 * k; for (let i = 0; i < 40; i++) { const x = (a + b) / 2; v.set(x, y, 0).applyMatrix4(M0); if (Math.hypot(v.x + R, v.z) > R) b = x; else a = x; } return (a + b) / 2; };
  const gl: P2[] = [0, 1, 2, 3, 4].map((i) => [naWalcu((L * i) / 4), (L * i) / 4]), srodek: P2 = [(gl[4][0] - W) / 2, (L + dy) / 2];
  const w: P2[] = [...gl, ...gl.map(([x, y]): P2 => [2 * srodek[0] - x, 2 * srodek[1] - y])];
  return { w, an: w.map((_, i) => (i === 4 || i === 9 ? p.an2 : p.an)), srodek };
}
/** Każda krawędź odsunięta do środka o własną odległość. */
function odsunKrawedzie(w: P2[], d: number[]): P2[] {
  const n = w.length, l = w.map((a, i) => { const b = w[(i + 1) % n], h = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / h, (b[1] - a[1]) / h]; return { a: [a[0] - t[1] * d[i], a[1] + t[0] * d[i]] as P2, t }; });
  return l.map((b, i) => { const a = l[(i + n - 1) % n], q = a.t[0] * b.t[1] - a.t[1] * b.t[0]; if (Math.abs(q) < 1e-6) return b.a; const s = ((b.a[0] - a.a[0]) * b.t[1] - (b.a[1] - a.a[1]) * b.t[0]) / q; return [a.a[0] + a.t[0] * s, a.a[1] + a.t[1] * s]; });
}
class Siatka {
  pos: number[] = [];
  tri(a: V3, b: V3, c: V3) { this.pos.push(...a, ...b, ...c); }
  /** pas między dwoma obrysami o tej samej liczbie punktów; ściany patrzą na zewnątrz, gdy `a` leży wyżej niż `b` */
  pas(a: P2[], za: number, b: P2[], zb: number) { a.forEach((p, i) => { const j = (i + 1) % a.length; this.tri([...p, za], [...b[i], zb], [...a[j], za]); this.tri([...a[j], za], [...b[i], zb], [...b[j], zb]); }); }
  /** pole z otworami w płaszczyźnie z; `gora`: ściana patrzy w +z */
  pole(w: P2[], z: number, gora: boolean, otwory: P2[][] = []) {
    const v = (q: P2[]) => q.map(([x, y]) => new THREE.Vector2(x, y)), wsz = [w, ...otwory].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v(w), otwory.map(v))) { const t = [wsz[a], wsz[b], wsz[c]], ok = pole(t) > 0 === gora; this.tri([...t[0], z], [...t[ok ? 1 : 2], z], [...t[ok ? 2 : 1], z]); }
  }
  geo(m: THREE.Matrix4) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.applyMatrix4(m); g.computeVertexNormals(); return g; }
}
const okrag = (c: P2, r: number, n = 28, f: (a: number) => number = () => 1): P2[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * f(a); return [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q]; });

/** Płytka: krawędź, wgłębiona powierzchnia natarcia (łamacz), otwór z pogłębieniem stożkowym, boki z przyłożeniem. */
function plytka(o: Obrys, k: number, kr: Kr): Siatka {
  const p = GLOWICA_PLYTKI[kr], s = p.s * k, re = p.re * k, [szer, gl] = kr === 45 ? [1.5 * k, 0.35 * k] : [1.3 * k, 0.5 * k], g = new Siatka();
  const gora = zaokraglij(o.w, re), dol = zaokraglij(odsunKrawedzie(o.w, o.an.map((a) => s * Math.tan(rad(a)))), re), srodek = zaokraglij(odsunKrawedzie(o.w, o.an.map(() => szer)), re * 0.6);
  const r1 = p.otw * 0.68 * k, r0 = p.otw * 0.5 * k, zr = -gl - (r1 - r0) * 1.2, O = (r: number) => okrag(o.srodek, r);
  g.pas(gora, 0, dol, -s); g.pas(srodek, -gl, gora, 0);
  g.pole(srodek, -gl, true, [O(r1)]); g.pole(dol, -s, false, [O(r0)]);
  g.pas(O(r0), zr, O(r1), -gl); g.pas(O(r0), -s, O(r0), zr);
  return g;
}
/** Wkręt płytki: łeb stożkowy w pogłębieniu, gniazdo Torx. */
function wkret(o: Obrys, k: number, kr: Kr): Siatka {
  const p = GLOWICA_PLYTKI[kr], gl = (kr === 45 ? 0.35 : 0.5) * k, r = p.otw * 0.64 * k, z = -gl - 0.12 * k, zd = z - 1.1 * k, g = new Siatka(), n = 48;
  const lob = (q: number) => okrag(o.srodek, r * q, n, (a) => 1 + 0.17 * Math.cos(6 * a)), brzeg = okrag(o.srodek, r * 0.93, n), bok = okrag(o.srodek, r, n), dol = okrag(o.srodek, p.otw * 0.46 * k, n);
  g.pole(brzeg, z, true, [lob(0.52)]); g.pas(brzeg, z, bok, z - 0.12 * k); g.pas(bok, z - 0.12 * k, dol, z - 1.4 * k);
  g.pas(lob(0.52), zd, lob(0.52), z); g.pole(lob(0.52), zd, true);
  return g;
}

/* ───────── korpus ───────── */

/** Rowek zabieraka przez czoło piasty (wzdłuż x, szerokość 2h, od y0 w górę): ściany piasty bez rowka, dno i boki rowka. */
function rowekZabieraka(piasta: Sciana[], dno: Sciana[], h: number, y0: number): Sciana[] {
  const pl: Plaszczyzna[] = [{ n: [0, -1, 0], d: -y0 }, { n: [0, 0, 1], d: h }, { n: [0, 0, -1], d: h }], out: Sciana[] = [];
  for (const s of piasta) for (const p of poza(s.p, pl)) out.push({ ...s, p });
  for (const s of dno) { const p = czescWspolna(s.p, pl.slice(1)); if (p) out.push({ ...s, p }); }
  // boki rowka mają te same wierzchołki, które zostały na przeciętych ścianach; wielokąt jest wypukły, więc wystarczy kolejność kątów
  const n = out.length;
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
    const w = new Map<string, V3>();
    for (const s of out.slice(0, n)) for (const p of s.p) if (Math.abs(p[2] - sz * h) < 1e-7 && p[0] * sx > 0 && p[1] > y0 - 1e-7) w.set(`${p[0].toFixed(5)},${p[1].toFixed(5)}`, p);
    const p = [...w.values()], sr = [0, 1].map((i) => p.reduce((t, q) => t + q[i], 0) / p.length), kat = (q: V3) => Math.atan2(q[1] - sr[1], q[0] - sr[0]);
    out.push({ p: p.sort((q, r) => kat(q) - kat(r)), nf: () => [0, 0, -sz], wycieta: false });
  }
  return out;
}
/** Wymiary kieszeni wiórowej w układzie płytki (przekrój w płaszczyźnie x–z). */
interface Kieszen {
  /** ściana, na której leży gniazdo */ zk: number;
  /** najgłębsze miejsce kieszeni i promień przejścia w ścianę */ xf: number; rf: number;
  /** punkt [x, z], w którym kieszeń wychodzi na obwód */ wyj: [number, number];
  /** wybieg u góry: wysokość początku i promień */ yt: number; ro: number;
}
const nKiesz = (a: number): V3 => [-Math.cos(a), 0, Math.sin(a)];
/** Dno kieszeni: łuk przy ścianie, dalej łagodniejszy łuk aż do obwodu, u góry walcowy wybieg na zewnątrz. */
function plaszczyznyKieszeni(q: Kieszen): Plaszczyzna[] {
  const c1: V3 = [q.xf + q.rf, 0, q.zk + q.rf], dx = q.wyj[0] - c1[0], dz = q.wyj[1] - c1[2];
  // prosta styczna do pierwszego łuku przez punkt wyjścia; drugi łuk zaczyna się 16° wcześniej i kończy w tym samym punkcie
  let a = rad(-15), b = rad(80); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (-Math.cos(m) * dx + Math.sin(m) * dz < q.rf) a = m; else b = m; }
  const f1 = (a + b) / 2 - rad(16), n1 = nKiesz(f1), p1: V3 = [c1[0] + n1[0] * q.rf, 0, c1[2] + n1[2] * q.rf], u: V3 = [q.wyj[0] - p1[0], 0, q.wyj[1] - p1[2]], r2 = -dot(u, u) / (2 * dot(u, n1));
  const c2: V3 = [p1[0] - n1[0] * r2, 0, p1[2] - n1[2] * r2], f2 = Math.atan2(q.wyj[1] - c2[2], c2[0] - q.wyj[0]), out: Plaszczyzna[] = [{ n: [0, 0, -1], d: -q.zk }];
  const luk = (c: V3, r: number, od: number, ile: number, N: number) => { const nf = (p: V3): V3 => unit([c[0] - p[0], 0, c[2] - p[2]]); for (let i = 0; i < N; i++) { const n = nKiesz(od + ((i + 0.5) / N) * ile); out.push({ n, d: dot(n, c) + r, nf }); } };
  luk(c1, q.rf, -Math.PI / 2, f1 + Math.PI / 2, 7);
  // drugi łuk razem z wybiegiem u góry to jedna powierzchnia obrotowa (torus), więc przejście jest gładkie
  const rs = r2 - q.ro, N = 5, T = 8, KON = rad(84), torus = (p: V3): V3 => { const n = unit([p[0] - c2[0], 0, p[2] - c2[2]]); return p[1] <= q.yt ? [-n[0], 0, -n[2]] : unit([c2[0] + n[0] * rs - p[0], q.yt - p[1], c2[2] + n[2] * rs - p[2]]); };
  for (let i = 0; i < N; i++) for (let j = 0; j < T; j++) {
    const h = nKiesz(f1 + ((i + 0.5) / N) * (f2 - f1 + rad(6))), t = (j / (T - 1)) * KON, n: V3 = [h[0] * Math.cos(t), Math.sin(t), h[2] * Math.cos(t)], s: V3 = [c2[0] + h[0] * rs, q.yt, c2[2] + h[2] * rs];
    out.push({ n, d: dot(n, s) + q.ro, nf: torus });
  }
  return out;
}

export function glowica(p: GlowicaP): Bryla {
  const { d, z, kr } = p, R = d / 2, w = wymiaryGlowicy(d, kr), pl = GLOWICA_PLYTKI[kr], k = skalaPlytki(d, z, kr), H = w.lf, s = pl.s * k;
  const ar = kr === 45 ? pl.ar : GLOWICA_PLYTKI[90].gniazdo.ar, rr = kr === 45 ? katPromieniowy(d, 45) : GLOWICA_PLYTKI[90].gniazdo.rr;
  const M0 = new THREE.Matrix4().makeRotationY(-rad(rr)).multiply(new THREE.Matrix4().makeRotationX(-rad(ar)));
  const o = kr === 45 ? kwadrat(k) : rownoleglobok(k, R, M0);
  const przes = new THREE.Matrix4().makeTranslation(R, 0, 0).multiply(M0);
  if (kr === 90) { // naroże jest zaokrąglone, a krawędź pomocnicza się wznosi: najniższy punkt płytki ma stać na y = 0
    const g = plytka(o, k, kr).geo(przes); g.computeBoundingBox(); przes.premultiply(new THREE.Matrix4().makeTranslation(0, -g.boundingBox!.min.y, 0)); g.dispose();
  }
  const Mi = Array.from({ length: z }, (_, i) => new THREE.Matrix4().makeRotationY((-i * Math.PI * 2) / z).multiply(przes));
  const xs = o.w.map((q) => q[0]), ys = o.w.map((q) => q[1]), xMin = Math.min(...xs), yMax = Math.max(...ys), v = new THREE.Vector3();
  const Rx = Math.max(...zaokraglij(o.w, pl.re * k).map(([x, y]) => rXZ(v.set(x, y, 0).applyMatrix4(przes))));   // największy promień ostrzy (DCX / 2)
  const yGora = Math.max(...o.w.map(([x, y]) => v.set(x, y, 0).applyMatrix4(przes).y));

  // zarys korpusu: spód cofnięty za ostrza, stożek wzdłuż krawędzi głównej, kołnierz z gniazdami, przejście do piasty, piasta
  const rh = w.dcsfms / 2, rOtw = w.dcon / 2, rDah = w.dah / 2, rLeb = w.dccb / 2, yTop = H - w.l8, yb = (kr === 45 ? 1.7 : 1) * k, rM = Rx - (kr === 45 ? 1.1 : 0.9) * k;
  const cof = kr === 45 ? 1.3 * k : 0, rb = kr === 45 ? R + yb - cof : rM - 0.8 * k, y1 = kr === 45 ? rM - R + cof : yb + 0.8 * k, y2 = kr === 45 ? y1 + 4 * k : yGora + 2.5 * k;
  const faz = 0.6 * k, yPodz = yTop - 1.5, rp = Math.min(rh, rM), y3 = Math.min(yTop - 4, y2 + Math.max(kr === 45 ? 5 * k : 1, (rM - rp) * 1.15));
  const bok: Profil = [[rb, yb], [rM, y1], [rM, y2], ...(rM - rp > 0.05 ? [[rp, y3] as [number, number]] : []), [rp, yPodz]];
  const otwor: Profil = [[rOtw, yPodz], [rOtw, H - w.cbdp], [rDah, H - w.cbdp], [rDah, w.lccb], [rLeb, w.lccb], [rLeb, yb + 0.6 * k], [rLeb + 0.6 * k, yb]];
  const profil: Profil = [otwor[otwor.length - 1], ...bok];

  // kieszeń: długość po obwodzie z podziałki, tak żeby za następną płytką zostało oparcie
  const podkl = kr === 45 ? 2.4 * k : 0, dno = -s - podkl, oparcie = (kr === 45 ? 8 : 5) * k, luk = Math.min((Math.PI * d) / z + dno - oparcie, (kr === 45 ? 21 : 14) * k);
  const zk = -0.38 * s, rf = (kr === 45 ? 4.5 : 2.6) * k, odwr = przes.clone().invert(), wyj = v.set(Math.cos(luk / R) * rM, yGora * 0.5, Math.sin(luk / R) * rM).applyMatrix4(odwr).clone();
  const obroc = (n: V3, m: THREE.Matrix4): V3 => { const q = new THREE.Vector3(...n).transformDirection(m); return [q.x, q.y, q.z]; };
  const wSwiecie = (pp: Plaszczyzna[], m: THREE.Matrix4): Plaszczyzna[] => {
    const inv = m.clone().invert(), t = new THREE.Vector3().setFromMatrixPosition(m), q = new THREE.Vector3();
    return pp.map(({ n, d: dd, nf }) => { const nw = obroc(n, m); return { n: nw, d: dd + nw[0] * t.x + nw[1] * t.y + nw[2] * t.z, nf: nf && ((a: V3) => { q.set(...a).applyMatrix4(inv); return obroc(nf([q.x, q.y, q.z]), m); }) }; });
  };
  // kieszeń nie może przebić się do otworu: między nią a otworem zostaje ścianka
  const rWew = (y: number) => (y < w.lccb ? rLeb : y < H - w.cbdp ? rDah : rOtw), SC = Math.min(1.1, 0.015 * d);
  // łuk przy ścianie kończy się przed płytką: przy jej narożu od strony osi dno kieszeni może się wznieść najwyżej o `wzn`
  const wzn = 0.9 * k, kiesz = (xf: number): Kieszen => ({ zk, xf, rf: Math.min(rf, Math.max(0, xMin - xf) + wzn + Math.sqrt(2 * wzn * Math.max(0, xMin - xf))), wyj: [wyj.x, wyj.z], ro: (kr === 45 ? 9 : 6) * k, yt: yMax - (kr === 45 ? 2 : 0.5) * k });
  let xf = xMin - (kr === 45 ? 1.6 : 1) * k;
  for (let i = 0; i < 40; i++) {
    const wol = wSwiecie(plaszczyznyKieszeni(kiesz(xf)), przes).filter((q) => q.n[1] > -0.99);
    if (Array.from({ length: 30 }, (_, j) => yb + (j / 29) * (yTop - yb)).every((y) => wol.some((q) => q.n[1] * y - q.d >= (rWew(y) + SC) * Math.hypot(q.n[0], q.n[2])))) break;
    xf += 0.25 * k;
  }
  const kieszen = plaszczyznyKieszeni(kiesz(xf));
  // gniazdo: ścianki przy dwóch bokach płytki (te same przyłożenia), luz przy narożach i od spodu, dno pod podkładką
  const sciana = (i: number, luz: number, an: number): Plaszczyzna => { const a = o.w[i], b = o.w[(i + 1) % o.w.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = unit([(b[1] - a[1]) / l, -(b[0] - a[0]) / l, -Math.tan(rad(an))]); return { n, d: n[0] * a[0] + n[1] * a[1] + luz * Math.hypot(n[0], n[1]) }; };
  const L = 0.06 * k, gniazdo: Plaszczyzna[] = [{ n: [0, 0, -1], d: -dno }, { n: [0, 0, 1], d: zk + k },
    ...(kr === 45 ? [sciana(3, L, pl.an), sciana(5, L, pl.an), sciana(4, 0.4 * k, pl.an), sciana(6, 0.4 * k, pl.an), sciana(7, 0.8 * k, 0)] : [sciana(4, L, pl.an2), sciana(7, L, pl.an)])];
  const wyciecia = [kieszen, gniazdo], obr = (i: number) => new THREE.Matrix4().makeRotationY((-i * Math.PI * 2) / z).multiply(przes);
  const sc = wytnij({ profil, bok, z, wyciecia: (i) => wyciecia.map((q) => wSwiecie(q, obr(i))) });
  // piasta nad gniazdami i otwór: te same kąty wierzchołków co w `wytnij`, więc siatka jest zamknięta
  const { n: nZ, da, a0 } = podzialObwodu(z), nP0 = nZ * z, dokola = (pr: Profil) => scianyProfilu(pr, nP0, a0, da);
  const gora = dokola([[rp, yPodz], [rp, H - faz], [rp - faz, H], [rOtw, H], [rOtw, yPodz]]), piasta = rowekZabieraka(gora, dokola([[rp, yTop], [rOtw, yTop]]), w.kww / 2, yTop);
  const reszta = zszyj([...piasta, ...dokola(otwor)], sc.filter((q) => q.p.some((v3) => v3[1] > yPodz - 1e-6 || v3[1] < yb + 1e-6)));
  const korpus = siatkaScian([...sc.filter((q) => !q.wycieta), ...reszta]), gniazda = siatkaScian(sc.filter((q) => q.wycieta));

  // podkładka pod płytką: obrys spodu płytki, trochę mniejszy
  const spod = zaokraglij(odsun(odsunKrawedzie(o.w, o.an.map((a) => s * Math.tan(rad(a)))), 0.8 * k), pl.re * 0.8 * k), pod = new Siatka();
  if (podkl > 0) { pod.pas(spod, -s, spod, dno); pod.pole(spod, -s, true); pod.pole(spod, dno, false); }
  const plyt = plytka(o, k, kr), wkr = wkret(o, k, kr), cz = (m: Mat, f: (x: THREE.Matrix4) => THREE.BufferGeometry): [THREE.BufferGeometry, Mat][] => Mi.map((x) => [f(x), m]);
  const podkladki = podkl > 0 ? cz("korpus", (m) => pod.geo(m)) : [], nP = 2 + podkladki.length;
  const lok = (m: THREE.Matrix4, x: number, y: number, zz: number) => new THREE.Vector3(x, y, zz).applyMatrix4(m), yHub = (y3 + yTop) / 2;
  // punkt numeru 2: na dnie kieszeni przed płytką (najgłębsza ze ścian kieszeni na tej wysokości), tuż nad powierzchnią
  const naDnie = (() => { const zz = zk + rf + 2 * k, y = o.srodek[1]; let x = -Infinity; for (const q of kieszen) if (q.n[0] < -0.2) x = Math.max(x, (q.n[1] * y + q.n[2] * zz - q.d) / -q.n[0]); return [x + 0.3 * k, y, zz] as const; })();
  const kraw = o.w[kr === 45 ? 2 : 3];
  return {
    czesci: [[korpus, "korpus"], [gniazda, "korpus"], ...podkladki, ...cz("plytka", (m) => plyt.geo(m)), ...cz("ostrze", (m) => wkr.geo(m))],
    wysokosc: H, izo: [0.55, 0.5, -0.75], // od strony ostrzy: widać powierzchnie natarcia, gniazda i kieszenie
    strefy: { 1: (_, i) => i === 0, 2: (_, i) => i > 0 && i < nP, 3: (_, i) => i >= nP && i < nP + z, 4: (_, i) => i >= nP + z },
    wymiary: [
      srednica(R, 0, -0.32 * Rx, kr === 45 ? `DC ⌀${liczba(d)}` : `⌀${liczba(d)}`), // DCX jest w tabliczce modelu: dwa napisy obok siebie nie mieszczą się na telefonie
      wzdluz(0, R, H, rh, 1.25 * Rx, `LF ${liczba(H)}`), srednica(rOtw, H, H + 0.25 * R, `DCON ⌀${liczba(w.dcon)}`),
    ],
    punkty: {
      1: Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return new THREE.Vector3(Math.cos(a) * rp, yHub, Math.sin(a) * rp); }),
      2: Mi.map((m) => lok(m, ...naDnie)),
      3: Mi.map((m) => lok(m, kraw[0] * 0.55, kraw[1] * 0.55, -s * 0.45)),
      4: Mi.map((m) => lok(m, o.srodek[0], o.srodek[1], -1.1 * k)), // w gnieździe wkręta: numer wybiera płytkę zwróconą do patrzącego
    },
  };
}
