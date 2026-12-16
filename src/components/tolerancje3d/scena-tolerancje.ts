/*
  Scena three.js pola tolerancji kształtu (Tolerancja3D.tsx), ładowana dynamicznie. Element z błędem kształtu, przezroczyste
  pole, miejsca poza polem na czerwono, kulka pomiarowa idąca po elemencie. Wspólne narzędzia: scena-wspolna.ts.
  Osie: wałek wzdłuż X, płyta w XZ, Y do góry. Geometria liczona od nowa przy zmianie stanu (kilka tysięcy punktów).
*/
import { droga, ksztalt, type Element, type Rodzaj } from "./logika";
import { podstawa, SK, T2, type Pow, type V } from "./scena-wspolna";

export interface StanT { ksz: string; e: number; t: number; el: Element; przekroj: number; pochyl: number; s: number | null }
export interface ScenaT { ustaw(s: StanT): void; reset(): void; motyw(): void; etykieta(): { x: number; y: number }; zwolnij(): void }
/** Rozmiar modelu: promień i połowa długości wałka, połowy boków płyty. */
const R = 30, HL = 62, PX = 62, PZ = 40;

export function utworz(el: HTMLElement, r: Rodzaj, po: () => void): ScenaT | null {
  const S = podstawa(el); if (!S) return null;
  const { grupa, K, mCz, mBok, mPole, mKr, mProf, mCien, pow, linie, kol, wstega } = S, kula = S.kulka();
  const okrag = (x: number, q: number, n = 72): V[] => Array.from({ length: n }, (_, i) => [i, i + 1].map((k): V => [x, q * Math.sin((k / n) * T2), q * Math.cos((k / n) * T2)])).flat();
  let label: V = [0, 0, 0];

  let licz: (s: StanT) => void;
  if (r === "plaskosc") {
    const gora = pow(96, 64, mCz), boki = [0, 1, 2, 3].map(() => pow(40, 1, mBok)), pole = [0, 1].map(() => pow(1, 1, mPole, 3)), kr = linie(mKr), slad = pow(420, 6, mProf, 6);
    licz = (s) => {
      const f = ksztalt(r, s.ksz).f, h = (a: number, b: number) => f(a, b) * s.e * SK, q = (s.t * SK) / 2, P = 4;
      gora.licz((u, v) => { const a = 2 * u - 1, b = 2 * v - 1; return { p: [a * PX, h(a, b), -b * PZ], c: kol(f(a, b) * s.e, s.t) }; });
      boki.forEach((b, i) => b.licz((u, v) => { const w = 2 * u - 1, [a, c] = i === 0 ? [w, -1] : i === 1 ? [w, 1] : i === 2 ? [-1, w] : [1, w]; return { p: [a * PX, v ? h(a, c) : -26, -c * PZ] }; }));
      pole.forEach((p, i) => p.licz((u, v) => ({ p: [(2 * u - 1) * (PX + P), i ? q : -q, (1 - 2 * v) * (PZ + P)] })));
      const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): [number, number] => [a * (PX + P), b * (PZ + P)]), L: V[] = [];
      for (let i = 0; i < 4; i++) { const [a, b] = [c[i], c[(i + 1) % 4]]; for (const y of [-q, q]) L.push([a[0], y, a[1]], [b[0], y, b[1]]); L.push([a[0], -q, a[1]], [a[0], q, a[1]]); }
      kr(L);
      // droga końcówki na powierzchni: ta sama, którą pokazuje wykres
      const ile = s.s ?? 1; wstega(slad, (u) => { const [a, b] = droga(r, u * ile); return { p: [a * PX, h(a, b) + 0.55, -b * PZ], d: f(a, b) * s.e, n1: [0, 1, 0], n2: Math.abs(b - droga(r, Math.max(0, u * ile - 0.002))[1]) > 1e-6 ? [1, 0, 0] : [0, 0, 1] }; }, s.t, 0.42);
      grupa.rotation.z = (s.pochyl * Math.PI) / 180; label = [PX + P, q, PZ + P];
      const [a, b] = droga(r, s.s ?? 0); kula.ustaw([a * PX, h(a, b), -b * PZ], [0, 1, 0]);
    };
  } else {
    const bok = pow(120, 72, mCz), czola = [0, 1].map(() => pow(96, 1, mBok)), prof = pow(192, 8, mProf, 6), pole = [0, 1, 2, 3].map(() => pow(96, 1, mPole, 3)), kr = linie(mKr), cien = linie(mCien, 2);
    const zuz = (p: Pow) => p.licz(() => ({ p: [0, 0, 0] }));
    licz = (s) => {
      const f = ksztalt(r, s.ksz).f, q = (s.t * SK) / 2, os = r === "prostoliniowosc" && s.el === "os", tw = r === "prostoliniowosc" && !os, okr = r === "okraglosc";
      // okrągłość: średnica celowo zmienia się wzdłuż wałka, a pole idzie za nią
      const r0 = (b: number) => (okr ? R + 5 * b : R), d = (a: number, b: number) => f(a, b) * s.e, c0 = (b: number) => (os ? f(0, b) * s.e * SK : 0);
      const pkt = (a: number, b: number, x = b * HL): V => { const ra = r0(b) + (os ? 0 : d(a, b) * SK); return [x, c0(b) + ra * Math.sin(a * T2), ra * Math.cos(a * T2)]; };
      const bk = okr ? s.przekroj : 1;
      bok.licz((u, v) => { const b = -1 + (bk + 1) * v; return { p: pkt(u, b), c: r === "walcowosc" ? kol(d(u, b), s.t) : K.czesc }; });
      czola.forEach((p, i) => { const b = i ? bk : -1; p.licz((u, v) => ({ p: v ? pkt(u, b) : [b * HL, c0(b), 0] })); });
      mBok.opacity = os ? 0.2 : 1; mCz.transparent = os; mCz.opacity = os ? 0.2 : 1; mCz.depthWrite = !os;
      mPole.depthTest = !tw; mKr.depthTest = !tw; mProf.depthTest = !tw;
      pole.forEach(zuz); cien([]);
      if (tw) {
        const y = R, X = HL + 5;
        pole[0].licz((u, v) => ({ p: [(2 * u - 1) * X, y + (v ? q : -q), 0] }));
        kr([[-X, y - q, 0], [X, y - q, 0], [-X, y + q, 0], [X, y + q, 0]]);
        wstega(prof, (u) => { const b = 2 * u - 1; return { p: pkt(0.25, b), d: d(0.25, b), n1: [0, 1, 0], n2: [0, 0, 1] }; }, s.t);
        label = [X, y + q, 0];
      } else if (os) {
        const X = HL + 5;
        pole[0].licz((u, v) => ({ p: [(2 * v - 1) * X, q * Math.sin(u * T2), q * Math.cos(u * T2)] }));
        kr([...okrag(-X, q), ...okrag(X, q)]);
        wstega(prof, (u) => { const b = 2 * u - 1; return { p: [b * HL, c0(b), 0], d: d(0, b), n1: [0, 1, 0], n2: [0, 0, 1] }; }, s.t, 1);
        label = [X, q, 0];
      } else if (okr) {
        const x = s.przekroj * HL + 0.4, R0 = r0(s.przekroj);
        pole[0].licz((u, v) => { const w = R0 + (v ? q : -q); return { p: [x, w * Math.sin(u * T2), w * Math.cos(u * T2)] }; });
        kr([...okrag(x, R0 - q), ...okrag(x, R0 + q)]);
        wstega(prof, (u) => { const p = pkt(u, s.przekroj, x + 0.5), A = u * T2; return { p, d: d(u, s.przekroj), n1: [0, Math.sin(A), Math.cos(A)], n2: [1, 0, 0] }; }, s.t);
        cien([...okrag(HL, r0(1)), ...[0.25, 0.5, 0.75, 1].flatMap((a): V[] => [s.przekroj, 1].map((b): V => [b * HL, r0(b) * Math.sin(a * T2), r0(b) * Math.cos(a * T2)]))]);
        label = [x, (R0 + q) * 0.82, (R0 + q) * 0.57];
      } else {
        // walcowość: pole rozcięte, żeby było widać element (otwarte od strony kamery)
        const X = HL + 5, A0 = 0.36 * T2, A1 = 1.05 * T2, kat = (u: number) => A0 + (A1 - A0) * u;
        [q, -q].forEach((z, i) => pole[i].licz((u, v) => ({ p: [(2 * v - 1) * X, (R + z) * Math.sin(kat(u)), (R + z) * Math.cos(kat(u))] })));
        [-X, X].forEach((x, i) => pole[2 + i].licz((u, v) => { const w = R + (v ? q : -q); return { p: [x, w * Math.sin(u * T2), w * Math.cos(u * T2)] }; }));
        const w = (x: number, z: number, A: number): V => [x, (R + z) * Math.sin(A), (R + z) * Math.cos(A)];
        kr([...[-X, X].flatMap((x) => [...okrag(x, R - q), ...okrag(x, R + q)]), ...[A0, A1].flatMap((A) => [w(-X, q, A), w(X, q, A)])]);
        zuz(prof); label = [X, (R + q) * 0.82, (R + q) * 0.57];
      }
      const [a, b] = droga(r, s.s ?? 0, s.przekroj), p = pkt(tw || os ? 0.25 : a, b);
      kula.ustaw(p, [0, p[1] - c0(b), p[2]]);
    };
  }

  let st: StanT | null = null;
  const poz: V = r === "okraglosc" ? [250, 90, 190] : r === "plaskosc" ? [170, 130, 260] : [150, 120, 270];
  S.start(() => { if (!st) return false; kula.o.visible = st.s !== null; licz(st); return true; }, { poz, cel: [0, r === "plaskosc" ? -6 : 0, 0], k: r === "plaskosc" ? 1.02 : 1.06 }, po);
  return { ustaw(s) { st = s; S.render(); }, reset: S.reset, motyw: S.motyw, etykieta: () => S.naEkran(label), zwolnij: S.zwolnij };
}
