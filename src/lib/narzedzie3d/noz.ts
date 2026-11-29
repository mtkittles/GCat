/*
  Nóż tokarski zewnętrzny do modelu 3D (V3.5c, <Narzedzie3D id="noz-tokarski-zewnetrzny" />).
  Czysta geometria bez three.js — kontur płytki, gniazdo oprawki, punkty numerów części — żeby dało się ją testować.

  Dane i ich źródła (te same co w artykułach działu Płytki ISO):
  • kąt naroża płytki — ISO 1832 (src/lib/iso1832.ts, KSZTALTY);
  • długość krawędzi z okręgu wpisanego: romb l = d / sin εr, kwadrat l = d, trójkąt l = d · √3 (artykuł
    „Oznaczenie płytek tokarskich”, przykład z okręgami 12,7 i 9,525 mm);
  • grubość 04 = 4,76 mm, naroże 04/08/12 = 0,4/0,8/1,2 mm — ISO 1832;
  • odmiana oprawki i kąt przystawienia — ISO 5608 (artykuł „Oznaczenie oprawek”, tab. odmian);
  • trzonek 2525, długość M = 150 mm — Mitsubishi Materials (PCLNR 2525M12);
  • pochylenie płytki negatywowej: kąt natarcia bocznego −6° i kąt pochylenia −6° — Kyocera, oprawka PCLN (katalog D, s. D9).
  Reszta wymiarów (podkładka, dźwignia, łeb oprawki) jest poglądowa — model nie jest rysunkiem wykonawczym.

  Układ modelu (three.js): x = oś Z tokarki (posuw do uchwytu = −x), z = oś X tokarki (od osi przedmiotu = +z),
  y = pion; teoretyczny wierzchołek ostrza w (0, 0, 0), powierzchnia natarcia przed pochyleniem w y = 0.
*/
import { GRUBOSCI, KSZTALTY } from "@/lib/iso1832";

export type Ksztalt = "C" | "D" | "S" | "T" | "V";
export type Pt = [number, number];

export interface PlytkaOpcja {
  k: Ksztalt;
  /** średnica okręgu wpisanego [mm] */
  ic: number;
  /** odmiana oprawki wg ISO 5608 (pozycja 3) i jej kąt przystawienia */
  odmiana: string;
  kr: number;
}

/** Zestawy płytka + oprawka (litery i kąty z tabeli odmian ISO 5608; okręgi 12,7 i 9,525 mm jak w przykładach ISO 1832). */
export const PLYTKI: PlytkaOpcja[] = [
  { k: "C", ic: 12.7, odmiana: "L", kr: 95 },
  { k: "D", ic: 12.7, odmiana: "J", kr: 93 },
  { k: "T", ic: 9.525, odmiana: "G", kr: 90 },
  { k: "S", ic: 12.7, odmiana: "B", kr: 75 },
  { k: "V", ic: 9.525, odmiana: "J", kr: 93 },
];
export const NAROZA = [0.4, 0.8, 1.2] as const;
export const GRUBOSC = GRUBOSCI["04"];
/** pochylenie płytki negatywowej w oprawce: kąt natarcia bocznego i kąt pochylenia (Kyocera, PCLN) */
export const POCHYLENIE = { gamma: -6, lambda: -6 };
export const TRZONEK = { h: 25, b: 25, dlugosc: 150 };

export const katNaroza = (k: Ksztalt) => KSZTALTY[k][1];
/** Długość krawędzi skrawającej z okręgu wpisanego. */
export function dlugoscKrawedzi(k: Ksztalt, ic: number) {
  if (k === "T") return ic * Math.sqrt(3);
  if (k === "S") return ic;
  return ic / Math.sin((katNaroza(k) * Math.PI) / 180);
}
const dwa = (n: number) => String(n).padStart(2, "0");
/** Oznaczenie płytki ISO 1832, np. CNMG 120408 (negatywowa N, tolerancja M, otwór i łamacz z obu stron G). */
export function kodPlytki(o: PlytkaOpcja, r: number) {
  return `${o.k}NMG ${dwa(Math.floor(dlugoscKrawedzi(o.k, o.ic)))}04${dwa(Math.round(r * 10))}`;
}
/** Oznaczenie oprawki ISO 5608, np. PCLNR 2525M12 (dźwignia przez otwór, prawa, trzonek 25 × 25, długość M). */
export function kodOprawki(o: PlytkaOpcja) {
  return `P${o.k}${o.odmiana}NR ${TRZONEK.h}${TRZONEK.b}M${dwa(Math.floor(dlugoscKrawedzi(o.k, o.ic)))}`;
}
/** Kąt przystawienia krawędzi pomocniczej: κr + εr + κr′ = 180° (ISO 3002-1, artykuł „Geometria ostrza”). */
export const katPomocniczy = (o: PlytkaOpcja) => 180 - o.kr - katNaroza(o.k);

const deg = (a: number) => (a * Math.PI) / 180;
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Pt, s: number): Pt => [a[0] * s, a[1] * s];
const len = (a: Pt) => Math.hypot(a[0], a[1]);
const unit = (a: Pt): Pt => mul(a, 1 / len(a));
const dir = (a: number): Pt => [Math.cos(deg(a)), Math.sin(deg(a))];

/**
  Wierzchołki płytki w rzucie z góry (x, z), bez zaokrągleń; [0] to wierzchołek ostrza w (0, 0).
  Krawędź główna wychodzi z wierzchołka pod kątem 180° − κr od osi +x (posuw = −x), pomocnicza — o εr dalej.
*/
export function wierzcholki(o: PlytkaOpcja): Pt[] {
  const l = dlugoscKrawedzi(o.k, o.ic);
  const e1 = mul(dir(180 - o.kr), l);
  const e2 = mul(dir(180 - o.kr - katNaroza(o.k)), l);
  if (o.k === "T") return [[0, 0], e1, e2];
  return [[0, 0], e1, add(e1, e2), e2];
}

/** Środek okręgu wpisanego (środek płytki i otworu). */
export function srodek(o: PlytkaOpcja): Pt {
  const v = wierzcholki(o);
  // dwusieczna kąta naroża, odległość do środka okręgu wpisanego: (ic/2) / sin(εr/2)
  const b = unit(add(unit(v[1]), unit(v[v.length - 1])));
  return mul(b, o.ic / 2 / Math.sin(deg(katNaroza(o.k)) / 2));
}

/** Kontur z zaokrąglonymi narożami (łuk promienia r w każdym narożu, `n` odcinków na łuk), przeciwnie do ruchu wskazówek. */
export function kontur(pts: Pt[], r: number, n = 8): Pt[] {
  const ccw = pole(pts) > 0 ? pts : [...pts].reverse();
  const out: Pt[] = [];
  for (let i = 0; i < ccw.length; i++) {
    const p = ccw[i], a = ccw[(i + ccw.length - 1) % ccw.length], c = ccw[(i + 1) % ccw.length];
    const u = unit(sub(a, p)), w = unit(sub(c, p));
    const ang = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1])));
    const t = r / Math.tan(ang / 2);
    const s = add(p, mul(u, t)), e = add(p, mul(w, t));
    const ctr = add(p, mul(unit(add(u, w)), r / Math.sin(ang / 2)));
    const a0 = Math.atan2(s[1] - ctr[1], s[0] - ctr[0]);
    let a1 = Math.atan2(e[1] - ctr[1], e[0] - ctr[0]);
    while (a1 < a0) a1 += Math.PI * 2;
    if (a1 - a0 > Math.PI) a1 -= Math.PI * 2;
    for (let j = 0; j <= n; j++) { const q = a0 + ((a1 - a0) * j) / n; out.push([ctr[0] + r * Math.cos(q), ctr[1] + r * Math.sin(q)]); }
  }
  return out;
}

/** Pole ze znakiem (dodatnie: przeciwnie do ruchu wskazówek). */
export function pole(pts: Pt[]) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
  return s / 2;
}

/** Wielokąt przesunięty równolegle o `d` (d > 0 na zewnątrz) — dla wielokąta wypukłego. */
export function odsun(pts: Pt[], d: number): Pt[] {
  const c = pole(pts) > 0 ? pts : [...pts].reverse();
  const n = c.length;
  const lines = c.map((p, i) => { const q = c[(i + 1) % n], t = unit(sub(q, p)); const nor: Pt = [t[1], -t[0]]; return { p: add(p, mul(nor, d)), t }; });
  return lines.map((l, i) => {
    const m = lines[(i + n - 1) % n];
    // przecięcie prostych m.p + s·m.t i l.p + u·l.t
    const den = m.t[0] * l.t[1] - m.t[1] * l.t[0];
    if (Math.abs(den) < 1e-9) return l.p;
    const s = ((l.p[0] - m.p[0]) * l.t[1] - (l.p[1] - m.p[1]) * l.t[0]) / den;
    return add(m.p, mul(m.t, s));
  });
}

/** Otoczka wypukła (Andrew), przeciwnie do ruchu wskazówek. */
export function otoczka(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}

export interface Uklad {
  opcja: PlytkaOpcja;
  r: number;
  /** wierzchołki płytki bez zaokrągleń ([0] — wierzchołek ostrza) */
  wierz: Pt[];
  /** kontur płytki z narożami */
  plytka: Pt[];
  srodek: Pt;
  otwor: number;
  /** linia łamacza wióra (poglądowo: kontur odsunięty do środka) */
  lamacz: Pt[];
  podkladka: Pt[];
  /** łeb oprawki pod gniazdem i ścianki gniazda za płytką */
  leb: Pt[];
  scianka: Pt[];
  /** trzonek: x od–do, z od–do */
  trzonek: { x0: number; x1: number; z0: number; z1: number };
  /** krawędź główna: od końca łuku naroża do następnego naroża */
  krawedz: [Pt, Pt];
  grubosc: number;
  podkladkaGrubosc: number;
}

/** Cały układ noża w rzucie z góry. Długość trzonka w modelu skrócona do `pokazTrzonka` mm. */
export function uklad(o: PlytkaOpcja, r: number, pokazTrzonka = 45): Uklad {
  const v = wierzcholki(o);
  const ctr = srodek(o);
  const plytka = kontur(v, r, 10);
  const otwor = o.ic * 0.2;
  const podkladka = kontur(odsun(v, -0.6), Math.max(0.3, r), 4);
  // trzonek odsunięty od wierzchołka ostrza (oprawka odsadzona); poglądowo 32 mm od wierzchołka do tylnej ściany
  const zMax = Math.max(...v.map((p) => p[1]));
  const trzonek = { x0: 32 - TRZONEK.b, x1: 32, z0: zMax + 6, z1: zMax + 6 + pokazTrzonka };
  const naroznikiTrzonka: Pt[] = [[trzonek.x0, trzonek.z0], [trzonek.x1, trzonek.z0]];
  const leb = otoczka([...odsun(v, -1.0), ...naroznikiTrzonka]);
  // ścianki gniazda: krawędzie płytki, które nie dotykają wierzchołka ostrza, odsunięte na zewnątrz
  const tyl: Pt[] = [];
  for (let i = 1; i < v.length - 1; i++) {
    const a = v[i], b = v[i + 1];
    for (const f of [0.25, 0.5, 0.75]) tyl.push(add(a, mul(sub(b, a), f)));
    if (i + 1 < v.length - 1) tyl.push(b);
  }
  const zewn = tyl.map((p) => add(p, mul(unit(sub(p, ctr)), 2.5)));
  const scianka = otoczka([...zewn, ...naroznikiTrzonka]);
  // krawędź główna: punkt styku łuku naroża na krawędzi v0→v1 i v1 cofnięte o długość styku
  const ang = deg(katNaroza(o.k));
  const t = r / Math.tan(ang / 2);
  const u = unit(v[1]);
  const krawedz: [Pt, Pt] = [mul(u, t), sub(v[1], mul(u, t))];
  return { opcja: o, r, wierz: v, plytka, srodek: ctr, otwor, lamacz: kontur(odsun(v, -1.4), r + 0.6, 6), podkladka, leb, scianka, trzonek, krawedz, grubosc: GRUBOSC, podkladkaGrubosc: 3.2 };
}

/** Numery części jak w liście oznaczeń artykułu (1 trzonek, 2 płytka, 3 docisk, 4 podkładka, 5 naroże). */
export const CZESCI = [
  { nr: 1, nazwa: "Trzonek oprawki" },
  { nr: 2, nazwa: "Płytka wymienna" },
  { nr: 3, nazwa: "Docisk płytki (dźwignia w otworze)" },
  { nr: 4, nazwa: "Podkładka" },
  { nr: 5, nazwa: "Naroże z promieniem rε" },
] as const;
