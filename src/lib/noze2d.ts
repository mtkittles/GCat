/*
  Noże tokarskie w płaszczyźnie ZX, w milimetrach: jedna geometria dla rysunków lekcji i Technologii (paczka 4a audytu, 2026-12-26).
  Układ jak na tokarce z głowicą tylną: z w prawo (od uchwytu), x w górę (od osi), punkt programowany P w (0, 0),
  posuw wzdłużny w lewo. Powierzchnia natarcia do widza, tak samo jak w symulatorze.

  Wymiary: płytki z ISO 1832 (okrąg wpisany, kąt naroża), oprawki z kart katalogowych: szerokość funkcjonalna WF
  (od ostrza do tylnej ściany trzonka), trzonek B, długość głowicy LH. Kształt przejścia głowicy w trzonek
  między tymi wymiarami jest uproszczony. Na rysunku nie podajemy nazw handlowych, źródła wymienia `NOZE[…].zrodla`.
*/
import { obrysPlytki, okragWpisany, srodekPlytki, type KsztaltP } from "./plytka2d";

export type Pkt = [number, number];
/** zgrubny: CNMG 1204, κr 95°; wykanczajacy: VBMT 1604, κr 93°; rowek: szerokość 3; gwint: 60°, skok 1,5; wytaczak: DCMT 0702, trzonek ⌀16, κr 93° */
export type NozTyp = "zgrubny" | "wykanczajacy" | "rowek" | "gwint" | "wytaczak";

export interface NozDane {
  opis: string;
  /** szerokość funkcjonalna, trzonek i długość głowicy [mm]; wytaczak: WF od osi trzonka, B = średnica */
  WF: number; B: number; LH: number;
  zrodla: string[];
}
export const NOZE: Record<NozTyp, NozDane> = {
  zgrubny: { opis: "nóż zewnętrzny z płytką C (80°), κr 95°", WF: 32, B: 25, LH: 33, zrodla: ["mmc-pclnr-2525m12", "hoffmann-pclnr", "mmc-cnmg120408"] },
  wykanczajacy: { opis: "nóż zewnętrzny z płytką V (35°), κr 93°", WF: 32, B: 25, LH: 33, zrodla: ["hoffmann-svjbr", "mmc-vbmt160404"] },
  rowek: { opis: "nóż do rowków i przecinania, płytka 3 mm", WF: 23.8, B: 25, LH: 36.4, zrodla: ["hoffmann-rowki-3"] },
  gwint: { opis: "nóż do gwintów zewnętrznych, płytka leżąca 60°, skok 1,5 mm", WF: 32, B: 25, LH: 28, zrodla: ["mmc-mmte", "mmc-16er150"] },
  wytaczak: { opis: "nóż wewnętrzny ⌀16 z płytką D (55°), κr 93°", WF: 11, B: 16, LH: 0, zrodla: ["sandvik-a16r-sducr07", "mmc-c16rsducr07"] },
};

/** płytka noża z płytką ISO: kształt, okrąg wpisany, κr i zwrot (−1: wytaczak, ostrze ku górze) */
const ISO: Partial<Record<NozTyp, { k: KsztaltP; d: number; eps: number; kr: number; re: number; zwrot: 1 | -1 }>> = {
  zgrubny: { k: "C", d: okragWpisany("C"), eps: 80, kr: 95, re: 0.8, zwrot: 1 },
  wykanczajacy: { k: "V", d: okragWpisany("V"), eps: 35, kr: 93, re: 0.4, zwrot: 1 },
  wytaczak: { k: "D", d: 6.35, eps: 55, kr: 93, re: 0.4, zwrot: -1 },
};
/** szerokość ostrza noża do rowków [mm], listwy pod płytką i największa głębokość rowka (połowa średnicy przecinania 40 mm) */
export const ROWEK = { w: 3, WB: 2.4, CDX: 20 };
/** płytka do gwintów wielkości 16: okrąg wpisany, położenie wierzchołka od krawędzi bocznej (PDX) i od naroża (PDY), skok i głębokość zarysu */
export const GWINT = { d: 9.525, PDX: 1, PDY: 0.8, P: 1.5, h: 0.92 };

export interface Noz2D {
  plytka: Pkt[];
  /** obrys oprawki: linia od trzonka przez głowicę do trzonka; koniec trzonka urywa się na rysunku */
  oprawka: Pkt[];
  /** otwór mocujący płytki: środek i promień */
  otwor?: { c: Pkt; r: number };
  /** krawędzie: główna (toczenie wzdłużne) i druga (planowanie; wejście w rowek ma jedną, czołową) */
  krawedz: Pkt[]; krawedz2?: Pkt[];
}

const rad = (d: number) => (d * Math.PI) / 180;

/** Ucina linię otwartą, której oba końce wychodzą poza `dl` w osi `os` (0: z, 1: x) — tak rysunek urywa trzonek w dowolnym miejscu. */
function utnij(linia: Pkt[], os: 0 | 1, dl: number): Pkt[] {
  const od = (l: Pkt[]): Pkt[] => {
    const i = l.findIndex((p) => p[os] < dl);
    if (i <= 0) return l;
    const [a, b] = [l[i - 1], l[i]], t = (dl - b[os]) / (a[os] - b[os] || 1);
    return [[b[0] + (a[0] - b[0]) * t, b[1] + (a[1] - b[1]) * t], ...l.slice(i)];
  };
  return od([...od(linia)].reverse()).reverse();
}

/** Nóż w układzie ZX, trzonek narysowany do odległości `dl` od ostrza (x, a dla wytaczaka z). `re`: promień naroża płytki ISO. */
export function noz2d(typ: NozTyp, dl = 60, re?: number): Noz2D {
  const n = calyNoz(typ, re);
  return { ...n, oprawka: utnij(n.oprawka, typ === "wytaczak" ? 0 : 1, dl) };
}

function calyNoz(typ: NozTyp, re?: number): Noz2D {
  const dl = typ === "wytaczak" ? 200 : typ === "rowek" ? 140 : 150;   // długość LF z karty
  const { WF, B, LH } = NOZE[typ], iso = ISO[typ];
  if (iso) {
    const { k, d, eps, kr, zwrot } = iso, thM = 180 - kr, kier = zwrot * (thM - eps / 2), r = re ?? iso.re;
    // P to przecięcie stycznych do naroża w osiach X i Z, nie ostry wierzchołek płytki: dla płytki 35° leżą prawie 1 mm od siebie
    const sr = r / Math.sin(rad(eps / 2)), oz = sr * Math.cos(rad(kier)) - r, ox = sr * Math.sin(rad(kier)) - zwrot * r;
    const p0 = ([z, x]: Pkt): Pkt => [z - oz, x - ox];
    // obrysPlytki liczy w układzie rysunku (y w dół) — tu x rośnie w górę
    const plytka = obrysPlytki(k, { tip: [0, 0], kier, s: 1, d, re: r }).map(([z, y]): Pkt => p0([z, -y]));
    const [cz, cy] = srodekPlytki(k, [0, 0], kier, 1, d);
    // krawędź prosta od końca naroża do następnego naroża
    const L = d / Math.sin(rad(eps)), t = r / Math.tan(rad(eps / 2)), e = (a: number, l: number): Pkt => p0([l * Math.cos(rad(a)), zwrot * l * Math.sin(rad(a))]);
    const kraw = (a: number): Pkt[] => [e(a, t), e(a, L - r)];
    const otwor = { c: p0([cz, -cy]), r: d * 0.2 };
    const p = { plytka, otwor, krawedz: kraw(thM), krawedz2: kraw(thM - eps) };
    if (typ === "wytaczak") {
      const g = -WF + B / 2, dol = -WF - B / 2;
      return { ...p, oprawka: [[dl, g], [7.4, g], [1.5, g - 1], [1.3, -9.5], [5.5, dol], [dl, dol]] };
    }
    const z0 = WF - B;                                             // przednia ściana trzonka za ostrzem
    return typ === "zgrubny"
      ? { ...p, oprawka: [[z0, dl], [z0, LH], [3.6, 25], [1.6, 3.4], [3, 1.3], [15.6, 2.4], [20, 4.2], [WF, 13], [WF, dl]] }
      : { ...p, oprawka: [[z0, dl], [z0, LH], [2.4, 21], [1.2, 6], [2.4, 4.6], [10.9, 14.6], [14.6, 17.4], [WF, LH - 2], [WF, dl]] };
  }
  if (typ === "rowek") {
    const { w, WB, CDX } = ROWEK, a = (w - WB) / 2, b = a + WB, tyl = a + B;
    return {
      plytka: [[0, 0], [w, 0], [b, 8], [b, 15], [a, 15], [a, 8]],
      oprawka: [[a, dl], [a, 5], [b, 5], [b, CDX], [b + 1, CDX + 2.6], [b + 3.6, CDX + 3.8], [tyl - 6, LH - 8], [tyl, LH - 3], [tyl, dl]],
      krawedz: [[0, 0], [w, 0]],
    };
  }
  // gwint: trójkąt o okręgu wpisanym d, krawędź boczna równoległa do trzonka, w każdym narożu ząb 60° z odcinkiem grzbietowym
  const { d, PDX, PDY, h } = GWINT, L = d * Math.sqrt(3), t = Math.tan(rad(30)), n = 0.12;
  const K: Pkt = [-PDX, -PDY], srod: Pkt = [K[0] + d / 2, K[1] + L / 2];
  const zab: Pkt[] = [[-PDX, h], [-h * t, h], [-n * t, n], [n * t, n], [h * t, h], [K[0] + (h - K[1]) / t, h]];
  const obrot = ([z, x]: Pkt, a: number): Pkt => { const c = Math.cos(rad(a)), q = Math.sin(rad(a)), u = z - srod[0], v = x - srod[1]; return [srod[0] + u * c - v * q, srod[1] + u * q + v * c]; };
  const z0 = WF - B - PDX;
  return {
    plytka: [0, 120, 240].flatMap((a) => zab.map((p) => obrot(p, a))),
    oprawka: [[z0, dl], [z0, LH], [-0.3, 17], [-0.3, 5], [6, 4.4], [WF - PDX - 9, 4.4], [WF - PDX, 13], [WF - PDX, dl]],
    otwor: { c: srod, r: 1.9 },
    krawedz: [[-h * t, h], [0, 0], [h * t, h]],
  };
}

/** Otoczka wypukła punktów (przeciwnie do wskazówek zegara). */
function otoczka(p: Pkt[]): Pkt[] {
  const q = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]), x = (o: Pkt, a: Pkt, b: Pkt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const pol = (l: Pkt[]) => { const h: Pkt[] = []; for (const v of l) { while (h.length > 1 && x(h[h.length - 2], h[h.length - 1], v) <= 0) h.pop(); h.push(v); } return h.slice(0, -1); };
  return [...pol(q), ...pol(q.reverse())];
}

/**
  Oprawka noża zewnętrznego dla dowolnej płytki (symulator): trzonek 25 mm w miejscu z karty (WF 32, głowica 33 mm),
  a między płytką i trzonkiem głowica jako otoczka tylnej części płytki. Oprawka o κr 75° ma WF 22 (ISO 5610, PSBNR 2525M12),
  przy 45° trzonek stoi za środkiem płytki.
*/
export function oprawkaZewnetrzna(plytka: Pkt[], kr: number, dl = 60): { trzonek: [Pkt, Pkt, Pkt, Pkt]; glowica: Pkt[]; obrys: Pkt[] } {
  const { WF, B, LH } = NOZE.zgrubny, sr = plytka.reduce((a, [z]) => a + z / plytka.length, 0);
  const z0 = kr >= 90 ? WF - B : kr >= 60 ? 22 - B : sr - B / 2, z1 = z0 + B;
  const trzonek: [Pkt, Pkt, Pkt, Pkt] = [[z0, LH], [z1, LH], [z1, dl], [z0, dl]];
  const daleko = Math.max(...plytka.map(([z, x]) => Math.hypot(z, x)));
  const tyl = plytka.filter(([z, x]) => Math.hypot(z, x) > daleko * 0.45);
  const [zd, xd] = tyl.reduce((a, b) => (b[1] - b[0] * 0.5 < a[1] - a[0] * 0.5 ? b : a));     // dolny prawy róg płytki
  const bok = Math.min(LH - 2, Math.max(8, xd + (z1 - zd) * 0.65));                            // ścięcie głowicy do tylnej ściany
  const glowica = otoczka([...tyl, [z0, LH], [z1, LH], [z1, bok]]);
  // głowica i trzonek jedną linią: od lewej ściany trzonka przez głowicę do prawej
  const i = glowica.findIndex(([z, x]) => z === z0 && x === LH);
  return { trzonek, glowica, obrys: [[z0, dl], ...glowica.slice(i), ...glowica.slice(0, i), [z1, dl]] };
}
