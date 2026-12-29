/*
  C2 (decyzja Łukasza 2026-12-08): modele 3D narzędzi z płytkami w istniejących artykułach — wiertło z płytkami
  i wytaczadło (głowica zgrubna i dokładna). Format jak w bryly.ts: oś +y, najniższy punkt ostrza w y = 0,
  części z materiałem, numery jak na liście oznaczeń artykułu (opisy.ts), strefy podświetlenia i wymiary PMI.

  Proporcje korpusu, rowków, suportów i płytek są poglądowe (bez katalogu producenta). Z artykułów:
  płytka środkowa i obwodowa z zakładką zakresów, długość robocza jako wielokrotność D (2, 3, 4 × D — ISCAR, artykuł
  „Wiertło z płytkami”); głowica zgrubna z dwiema płytkami po obu stronach osi, dokładna z jedną płytką i podziałką nastawy
  (Sandvik Coromant, artykuł „Wytaczadło”). Płytka wytaczadła — romb 80° (C) opisany na okręgu wpisanym 6,35 albo 9,525 mm.
*/
import * as THREE from "three";
import { chwyt, gladko, liczba, naObwodzie, obrotowa, plytkaPryzma, pole, rXZ, srednica, wzdluz, zakres, zaokraglij, type Bryla, type Mat } from "./bryly";

type P2 = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
/** płytka z obrysu (płaszczyzna x–y, natarcie w z = 0, korpus płytki z < 0), CCW dla plytkaPryzma */
const pryzma = (w: P2[], s: number, an: number) => plytkaPryzma(pole(w) < 0 ? [...w].reverse() : w, s, an);
const obrotY = (g: THREE.BufferGeometry, a: number) => g.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
const wOknie = (a: number, od: number, szer: number) => { let d = a - od; d = ((d % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); return d < szer; };

/* ───────────── wiertło z płytkami ───────────── */
export interface WiertloPlytkoweP { d: number; ld: number }
/**
  Dwie płytki kwadratowe na jednej wysokości: obwodowa (naroże na promieniu D/2) i środkowa (po drugiej stronie osi, sięga za oś).
  Zakresy promienia zachodzą na siebie. Korpus z dwoma rowkami wiórowymi przed powierzchniami natarcia, wyloty chłodziwa w czole,
  kołnierz i chwyt.
*/
export function wiertloPlytkowe(p: WiertloPlytkoweP): Bryla {
  const R = p.d / 2, a = 0.6 * R, c = 0.08 * a, s = 0.32 * a, re = Math.max(0.2, 0.06 * a);
  const lc = p.ld * p.d, yb = 0.7 * a, rb = 0.95 * R, rc = 0.3 * R, okno = rad(80), tgB = Math.tan(rad(8));
  const obr = (y: number) => (-Math.max(0, y - yb) * tgB) / R;   // linia śrubowa prawa: wyżej rowek jest opóźniony względem M03
  // przekrój korpusu: rowek wiórowy przed natarciem każdej płytki (od 0 i od π), ściana rowka = płaszczyzna natarcia
  const prof = (th: number) => {
    for (const od of [0, Math.PI]) if (wOknie(th, od, okno)) {
      let u = th - od; u = ((u % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); u /= okno;
      return rb - (rb - rc) * Math.pow(Math.sin(Math.PI * Math.min(1, u)), 0.45);
    }
    return rb;
  };
  const ysK = [yb, ...zakres(yb + 0.02, lc, Math.min(160, Math.max(24, Math.ceil((lc - yb) / (0.08 * p.d))))), ...zakres(lc, lc + 0.35 * p.d, 12).slice(1)];
  const korpus = obrotowa({ ys: ysK, N: 240, dol: "plaskie", obrot: obr, r: (th, y) => (y <= lc ? prof(th) : Math.max(prof(th), rc + (rb - rc) * gladko((y - lc) / (0.35 * p.d)))) });
  // kołnierz i chwyt
  const yK = lc + 0.35 * p.d, hK = 0.3 * p.d, rK = 0.85 * p.d, rCh = 0.625 * p.d, lCh = 1.6 * p.d;
  const kolnierz = obrotowa({ ys: [yK - 0.01, yK + 0.15, yK + hK - 0.15, yK + hK], N: 96, dol: "plaskie", r: (_, y) => (y < yK + 0.15 || y > yK + hK - 0.15 ? rK - 0.15 : rK) });
  const ch = chwyt(yK + hK - 0.01, lCh, rCh);
  // płytki: kwadrat a × a w płaszczyźnie natarcia, krawędź skrawająca na y = 0
  const kw = (x0: number): P2[] => zaokraglij([[x0, 0], [x0 + a, 0], [x0 + a, a], [x0, a]], re);
  const obw = pryzma(kw(R - a), s, 7);
  const srod = obrotY(pryzma(kw(-c), s, 7), Math.PI);           // druga strona osi: obrót o 180°
  // wkręty płytek (na środku natarcia)
  const wkret = (x: number) => { const g = new THREE.CylinderGeometry(0.16 * a, 0.16 * a, 0.12, 24); g.rotateX(Math.PI / 2); g.translate(x, a / 2, 0.04); return g; };
  const wk1 = wkret(R - a / 2), wk2 = obrotY(wkret(a / 2 - c), Math.PI);
  // wyloty chłodziwa w czole korpusu (dwa)
  const wylot = (th: number) => { const g = new THREE.CylinderGeometry(0.07 * p.d, 0.07 * p.d, 0.08, 24); g.translate(Math.cos(th) * 0.55 * R, yb - 0.03, Math.sin(th) * 0.55 * R); return g; };
  const thW = [rad(130), rad(310)];                               // na łysinkach między rowkami
  const czesci: [THREE.BufferGeometry, Mat][] = [[korpus, "korpus"], [kolnierz, "korpus"], [ch, "korpus"], [obw, "plytka"], [srod, "plytka"], [wk1, "ostrze"], [wk2, "ostrze"], [wylot(thW[0]), "ostrze"], [wylot(thW[1]), "ostrze"]];
  const naRowku = (y: number, od: number) => { const th = od + okno * 0.5 + obr(y); const r = prof(od + okno * 0.5) + 0.05; return new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r); };
  return {
    czesci, wysokosc: yK + hK + lCh, dChwytu: 2 * rCh, izo: [0.35, -0.5, -0.8],   // z tej strony widać rowek i obie płytki
    strefy: {
      1: (_, i) => i === 4,
      2: (_, i) => i === 3,
      3: (q, i) => i === 0 && q.y > yb + 0.01 && q.y < lc && rXZ(q) < rb - 0.05,
      4: (_, i) => i === 7 || i === 8,
    },
    wymiary: [srednica(R, 0, -0.55 * R, `⌀${liczba(p.d)}`), wzdluz(0, R, lc, rb, 1.9 * R, `${liczba(p.ld)} × D`)],
    punkty: {
      1: [new THREE.Vector3(-(a / 2 - c), a * 0.3, -0.05)],
      2: [new THREE.Vector3(R - a * 0.3, a * 0.3, 0.05)],
      3: [naRowku(lc * 0.55, 0), naRowku(lc * 0.55, Math.PI)],
      4: thW.map((th) => new THREE.Vector3(Math.cos(th) * 0.55 * R, yb - 0.08, Math.sin(th) * 0.55 * R)),
    },
  };
}
/** zakres promienia płytek (do opisu pod modelem): środkowa od −c do a − c, obwodowa od R − a do R */
export const zakresyWiertla = (d: number) => { const R = d / 2, a = 0.6 * R, c = 0.08 * a; return { srodkowa: a - c, obwodowa: R - a, zakladka: a - c - (R - a) }; };

/* ───────────── wytaczadło ───────────── */
export interface WytaczadloP { rodzaj: "zgrubna" | "dokladna"; d: number }
/** płytka C (romb 80°) wytaczadła: naroże na promieniu R w y = 0, krawędź wzdłuż ścianki otworu do góry (κr ok. 95°) */
function plytkaWyt(R: number, ic: number): P2[] {
  // romb opisany na okręgu ic: bok ic / sin 80°; krawędź pomocnicza pod 95° (wzdłuż ścianki), główna pod 175° (do osi)
  const l = ic / Math.sin(rad(80)), a1 = rad(95), a2 = rad(175);
  const A: P2 = [R + l * Math.cos(a1), l * Math.sin(a1)], B: P2 = [R + l * Math.cos(a2), l * Math.sin(a2)];
  return zaokraglij([[R, 0], A, [A[0] + B[0] - R, A[1] + B[1]], B], 0.4);
}
export function wytaczadlo(p: WytaczadloP): Bryla {
  const R = p.d / 2, ic = p.d >= 63 ? 9.525 : 6.35, s = ic * 0.38;
  const rb = 0.3 * p.d, y0 = 0.9 * ic, H = 0.9 * p.d;           // korpus głowicy
  const yF = H, hF = 0.14 * p.d, rF = 0.42 * p.d, rCh = 0.16 * p.d, lCh = 0.9 * p.d;
  const korpus = obrotowa({ ys: [y0, y0 + 0.4, ...zakres(y0 + 0.4, H, 10).slice(1)], N: 96, dol: "plaskie", r: (_, y) => (y < y0 + 0.4 ? rb - 0.4 : rb) });
  const kolnierz = obrotowa({ ys: [yF - 0.01, yF + 0.3, yF + hF - 0.3, yF + hF], N: 96, dol: "plaskie", r: (_, y) => (y < yF + 0.3 || y > yF + hF - 0.3 ? rF - 0.3 : rF) });
  const ch = chwyt(yF + hF - 0.01, lCh, rCh);
  // suport: prostopadłościan za płytką (z < 0), od korpusu do wewnętrznej krawędzi płytki
  const w = plytkaWyt(R, ic), xIn = Math.min(...w.map((q) => q[0])), yTopP = Math.max(...w.map((q) => q[1]));
  const suport = () => {
    const x1 = xIn + 0.35 * ic, x0 = rb * 0.5, yb = 0.35 * ic, h = H * 0.55;
    const g = new THREE.BoxGeometry(x1 - x0, h, s + 0.5 * ic);
    g.translate((x0 + x1) / 2, yb + h / 2, -(s + 0.5 * ic) / 2 - 0.05);
    return g;
  };
  const plytkaG = () => pryzma(w, s, 7);
  const wkret = () => { const cx = w.reduce((m, q) => m + q[0], 0) / w.length, cy = w.reduce((m, q) => m + q[1], 0) / w.length; const g = new THREE.CylinderGeometry(0.17 * ic, 0.17 * ic, 0.12, 24); g.rotateX(Math.PI / 2); g.translate(cx, cy, 0.04); return g; };
  const czesci: [THREE.BufferGeometry, Mat][] = [[korpus, "korpus"], [kolnierz, "korpus"], [ch, "korpus"]];
  const katy = p.rodzaj === "zgrubna" ? [0, Math.PI] : [0];
  const iPl: number[] = [], iSup: number[] = [];
  for (const k of katy) {
    iSup.push(czesci.length); czesci.push([obrotY(suport(), k), "korpus"]);
    iPl.push(czesci.length); czesci.push([obrotY(plytkaG(), k), "plytka"]);
    czesci.push([obrotY(wkret(), k), "ostrze"]);
  }
  // dokładna: podziałka nastawy — pierścień z kreskami na korpusie nad suportem
  const iPodz: number[] = [];
  const yP = H * 0.72, hP = 0.12 * p.d, rP = rb * 1.06;
  if (p.rodzaj === "dokladna") {
    iPodz.push(czesci.length); czesci.push([obrotowa({ ys: [yP, yP + hP], N: 96, dol: "plaskie", r: () => rP }), "korpus"]);
    const kreski = new THREE.BufferGeometry(), kr: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 40; i++) {
      const th = (i / 40) * Math.PI * 2, dl = i % 5 === 0 ? 0.55 : 0.3;
      const g = new THREE.BoxGeometry(0.18, hP * dl, 0.5); g.translate(rP + 0.05, yP + hP * (1 - dl / 2) - 0.05, 0); g.rotateY(-th); kr.push(g);
    }
    // jedna siatka kresek (łączenie bez indeksów)
    const pos: number[] = []; for (const g of kr) { const ng = g.toNonIndexed(); pos.push(...(ng.getAttribute("position").array as Float32Array)); }
    kreski.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); kreski.computeVertexNormals();
    iPodz.push(czesci.length); czesci.push([kreski, "ostrze"]);
  }
  const naPlytce = (k: number) => { const cx = xIn * 0.35 + R * 0.65, cy = yTopP * 0.3; return new THREE.Vector3(Math.cos(k) * cx, cy, -Math.sin(k) * cx).add(new THREE.Vector3(Math.sin(k) * 0.05, 0, Math.cos(k) * 0.05)); };
  const strefy: Bryla["strefy"] = { 1: (_, i) => i <= 2 };
  const punkty: Bryla["punkty"] = { 1: naObwodzie(H * 0.4, rb, 2).map((v) => v.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)) };
  if (p.rodzaj === "zgrubna") { strefy[2] = (_, i) => iPl.includes(i) || iSup.includes(i); punkty[2] = katy.map(naPlytce); }
  else {
    strefy[3] = (_, i) => iPl.includes(i) || iSup.includes(i); punkty[3] = [naPlytce(0)];
    strefy[4] = (_, i) => iPodz.includes(i); punkty[4] = naObwodzie(yP + hP / 2, rP + 0.4, 4);
  }
  return {
    czesci, wysokosc: yF + hF + lCh, dChwytu: 2 * rCh, strefy, punkty,
    wymiary: [srednica(R, 0, -0.3 * p.d, `⌀${liczba(p.d)}`), wzdluz(0, R, yF, rb, R + 0.25 * p.d, "H")],
  };
}
