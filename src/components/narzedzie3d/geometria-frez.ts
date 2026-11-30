/*
  Bryła freza trzpieniowego (S2, decyzje Łukasza 2026-11-30): wspólna dla symulatora (Sim3D) i modelu w artykule
  (<Narzedzie3D id="frez-trzpieniowy-walcowy" | "frez-kulisty">). Oś narzędzia +y, wierzchołek czoła w y = 0.

  Budowa: przekrój poprzeczny z z ostrzami (łysinka na obwodzie, grzbiet, dno rowka na rdzeniu, powierzchnia natarcia)
  skręcany wzdłuż osi o kąt linii śrubowej β: obrót przekroju φ(y) = y · tg β / R (rozwinięcie linii śrubowej).
  Czoło: przekrój przycinany do promienia czoła na danej wysokości — płaskie (R), kuliste √(R² − (R − y)²),
  z promieniem naroża (R − rε) + √(rε² − (rε − y)²). Za częścią roboczą wybieg rowków, szyjka i chwyt.
  Wymiary rdzenia, łysinki, szyjki i oprawki są poglądowe (model, nie rysunek wykonawczy).
*/
import * as THREE from "three";
import { czoloBiegunowe, czoloFreza } from "./czolo";

export type Czolo = "plaskie" | "kuliste" | "naroze";
export interface FrezParam {
  /** średnica [mm] */ d: number;
  /** liczba ostrzy */ z: number;
  /** kąt pochylenia linii śrubowej [°] */ beta: number;
  czolo: Czolo;
  /** promień naroża (czoło „naroze”) [mm] */ re?: number;
  /** długość robocza (część z ostrzami) [mm] */ lc: number;
  /** długość szyjki [mm]; 0 — bez szyjki */ szyjka?: number;
  /** długość chwytu widoczna w modelu [mm] */ chwyt: number;
}

/** Promień rdzenia (dno rowków) — poglądowo, rośnie z liczbą ostrzy. */
export const rdzen = (z: number) => (z <= 2 ? 0.5 : z === 3 ? 0.56 : 0.62);
const PKT_NA_OSTRZE = 32;

/** Promień przekroju w kącie θ (względny do R): łysinka, grzbiet opadający do rdzenia, powierzchnia natarcia. */
export function profil(theta: number, z: number) {
  const s = (Math.PI * 2) / z;
  const u = (((theta % s) + s) % s) / s; // 0…1 w obrębie jednego ostrza
  const rc = rdzen(z);
  if (u < 0.1) return 1 - 0.02 * (u / 0.1); // łysinka (lekki spadek — przyłożenie)
  if (u < 0.78) { const t = (u - 0.1) / 0.68; const k = Math.sin((t * Math.PI) / 2); return 0.98 - (0.98 - rc) * k * k; } // grzbiet → dno rowka
  const t = (u - 0.78) / 0.22; return rc + (1 - rc) * Math.pow(t, 0.55); // powierzchnia natarcia aż do krawędzi
}

/** Promień czoła na wysokości y od wierzchołka. */
export function promienCzola(p: FrezParam, y: number) {
  const R = p.d / 2;
  if (p.czolo === "kuliste") return y >= R ? R : Math.sqrt(Math.max(0, R * R - (R - y) * (R - y)));
  if (p.czolo === "naroze") {
    const re = Math.min(R * 0.95, Math.max(0.05, p.re ?? R * 0.2));
    return y >= re ? R : R - re + Math.sqrt(Math.max(0, re * re - (re - y) * (re - y)));
  }
  return R;
}

/** Skok linii śrubowej: wzrost wzdłuż osi przy pełnym obrocie krawędzi (π · D / tg β). */
export const skok = (d: number, beta: number) => (Math.PI * d) / Math.tan((beta * Math.PI) / 180);

/** Wysokości przekrojów: gęsto przy czole (łuk), rzadziej w części roboczej. */
function wysokosci(p: FrezParam) {
  const R = p.d / 2;
  const tip = p.czolo === "kuliste" ? R : p.czolo === "naroze" ? Math.min(R * 0.95, p.re ?? R * 0.2) : 0;
  const ys: number[] = [];
  if (tip > 0) for (let i = 0; i <= 14; i++) ys.push(tip * (1 - Math.cos((i / 14) * (Math.PI / 2))));
  else ys.push(0);
  const n = Math.max(12, Math.ceil((p.lc - tip) / Math.max(0.6, p.d * 0.12)));
  for (let i = 1; i <= n; i++) ys.push(tip + ((p.lc - tip) * i) / n);
  return ys;
}

/**
  Bryła freza: indeksowana siatka (gładkie powierzchnie rowków, ostre krawędzie widać w obrysie).
  Zwraca też punkty dla numerów części w modelu z artykułu.
*/
export function frezGeometria(p: FrezParam) {
  const R = p.d / 2, z = Math.max(1, Math.round(p.z));
  const N = z * PKT_NA_OSTRZE;
  const tgb = Math.tan((p.beta * Math.PI) / 180);
  const rc = rdzen(z) * R;
  const wybieg = 0.45 * p.d;
  const szyjka = Math.max(0, p.szyjka ?? 0);
  const rSzyjki = Math.max(rc * 1.05, R * 0.9);
  const pos: number[] = [];
  // czoło płaskie i z narożem: ostrza czołowe z przyłożeniem i wrębami (czolo.ts); pierwszy pierścień leży na czole
  const cz = p.czolo === "kuliste" ? null : czoloFreza(p.czolo === "naroze" ? R - Math.min(R * 0.95, p.re ?? R * 0.2) : R, z);
  const pierscien = (y: number, r: (th: number) => number, obrot: number, dy?: (th: number) => number) => {
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2;
      const rr = r(th);
      const a = th + obrot;
      pos.push(Math.cos(a) * rr, y + (dy ? dy(th) : 0), Math.sin(a) * rr);
    }
  };
  const ys = wysokosci(p);
  ys.forEach((y, k) => { const lim = promienCzola(p, y); pierscien(y, (th) => Math.min(profil(th, z) * R, lim), (y * tgb) / R, k === 0 && cz && p.czolo === "plaskie" ? (th) => cz.h(th, 1) : undefined); });
  // wybieg rowków: dno rowka wychodzi płynnie do pełnej średnicy
  for (let i = 1; i <= 12; i++) {
    const y = p.lc + (wybieg * i) / 12, t = i / 12, dno = rc + (R - rc) * (1 - Math.cos(t * Math.PI)) / 2;
    pierscien(y, (th) => Math.max(profil(th, z) * R, dno), (y * tgb) / R);
  }
  const yW = p.lc + wybieg;
  const okrag = (y: number, r: number) => pierscien(y, () => r, 0);
  if (szyjka > 0) { okrag(yW + 0.6, rSzyjki); okrag(yW + szyjka - 0.6, rSzyjki); }
  const yC = yW + szyjka;
  okrag(yC, R); okrag(yC + p.chwyt - 0.5, R); okrag(yC + p.chwyt, R - 0.5);
  const pierscienie = pos.length / 3 / N;

  const idx: number[] = [];
  for (let k = 0; k < pierscienie - 1; k++) for (let i = 0; i < N; i++) {
    const a = k * N + i, b = k * N + ((i + 1) % N), c = (k + 1) * N + i, d = (k + 1) * N + ((i + 1) % N);
    idx.push(a, c, b, b, c, d);
  }
  // czoło: kuliste — wachlarz do osi; płaskie i z narożem — siatka biegunowa z ostrzami czołowymi (osobne wierzchołki)
  const dodajSrodek = (y: number) => { pos.push(0, y, 0); return pos.length / 3 - 1; };
  if (!cz) {
    const c = dodajSrodek(0);
    for (let i = 0; i < N; i++) idx.push(c, i, (i + 1) % N);
  } else czoloBiegunowe(pos, idx, N, 0, cz);
  const top0 = (pierscienie - 1) * N, top = pos.length / 3;
  for (let i = 0; i < N; i++) pos.push(pos[(top0 + i) * 3], pos[(top0 + i) * 3 + 1], pos[(top0 + i) * 3 + 2]);
  const ct = dodajSrodek(yC + p.chwyt);
  for (let i = 0; i < N; i++) idx.push(ct, top + ((i + 1) % N), top + i);

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  // czoło płaskie ma być zwrócone w dół — trójkąty triangulacji mogą mieć dowolny obieg; poprawiamy normalne
  g.computeVertexNormals();
  // punkty numerów: na każdym ostrzu osobno (model wybiera ten zwrócony do kamery); u — położenie w obrębie ostrza
  const sz = (Math.PI * 2) / z;
  const naOstrzach = (y: number, u: number, rr?: number) => Array.from({ length: z }, (_, k) => {
    const th = (k + u) * sz, a = th + (y * tgb) / R, r = rr ?? Math.min(profil(th, z) * R, promienCzola(p, y));
    return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
  });
  const naObwodzie = (y: number, r: number) => Array.from({ length: 8 }, (_, k) => new THREE.Vector3(Math.cos((k * Math.PI) / 4) * r, y, Math.sin((k * Math.PI) / 4) * r));
  const yCzola = p.czolo === "kuliste" ? R * 0.35 : p.czolo === "naroze" ? Math.min(R * 0.95, p.re ?? R * 0.2) * 0.4 : 0;
  const punkty: Record<"chwyt" | "szyjka" | "robocza" | "obwodowe" | "czolowe" | "rowek" | "linia", THREE.Vector3[]> = {
    chwyt: naObwodzie(yC + p.chwyt * 0.55, R),
    szyjka: naObwodzie(yW + Math.max(szyjka, 0.6) * 0.5, szyjka > 0 ? rSzyjki : R),
    robocza: naOstrzach(p.lc * 0.55, 0.05),
    obwodowe: naOstrzach(p.lc * 0.28, 0),
    czolowe: p.czolo === "plaskie" ? naOstrzach(0, 0.05, R * 0.62) : naOstrzach(yCzola, 0.02),
    rowek: naOstrzach(p.lc * 0.72, 0.55),
    linia: naOstrzach(p.lc * 0.9, 0),
  };
  return { geometria: g, wysokosc: yC + p.chwyt, punkty };
}

/** Oprawka z tulejką ER (poglądowo): nakrętka, korpus z kołnierzem, stożek. Wielkość tulejki z średnicy chwytu. */
export function oprawkaER(dChwytu: number) {
  const er = dChwytu <= 10 ? 16 : dChwytu <= 16 ? 25 : dChwytu <= 20 ? 32 : 40;
  const nakretka = { 16: 32, 25: 42, 32: 50, 40: 63 }[er]!;
  const parts: THREE.BufferGeometry[] = [];
  const walec = (r0: number, r1: number, h: number, y: number, seg = 48) => { const c = new THREE.CylinderGeometry(r1, r0, h, seg); c.translate(0, y + h / 2, 0); parts.push(c); };
  const Rn = nakretka / 2;
  walec(Math.max(dChwytu / 2 + 1, Rn * 0.62), Rn * 0.9, 4, 0);     // stożkowy przód tulejki/nakrętki
  walec(Rn * 0.9, Rn * 0.9, 0.8, 4);
  walec(Rn, Rn, 18, 4.8, 8);                                       // nakrętka (8 ścian pod klucz — poglądowo)
  walec(Rn * 0.86, Rn * 0.86, 26, 22.8);                           // korpus
  walec(32, 32, 16, 48.8);                                         // kołnierz z rowkiem pod chwytak
  walec(22, 15, 40, 64.8);                                         // stożek
  const g = mergeAll(parts);
  return { geometria: g, wysokosc: 104.8, er };
}

function mergeAll(gs: THREE.BufferGeometry[]) {
  const ng = gs.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0; for (const g of ng) n += g.getAttribute("position").count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  let o = 0;
  for (const g of ng) {
    if (!g.getAttribute("normal")) g.computeVertexNormals();
    pos.set(g.getAttribute("position").array as Float32Array, o * 3);
    nor.set(g.getAttribute("normal").array as Float32Array, o * 3);
    o += g.getAttribute("position").count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  return out;
}
