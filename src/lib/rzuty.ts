/*
  Rzutowanie prostokątne (dział Czytanie rysunku): bryła z prostopadłościanów → sześć rzutów z krawędziami widocznymi
  i niewidocznymi, układ rzutów w metodzie pierwszego i trzeciego kąta. Czysta geometria, test: tests/rzuty.test.ts.
  Osie bryły: X w prawo, Y w górę, Z do patrzącego na rzut główny (przód = największe Z). Milimetry.
*/
export type Strona = "przod" | "tyl" | "lewo" | "prawo" | "gora" | "dol";
export type Metoda = "pierwszy" | "trzeci";
export const STRONY: Strona[] = ["przod", "gora", "dol", "lewo", "prawo", "tyl"];
export const RZUT_NAZWA: Record<Strona, string> = {
  przod: "rzut główny", gora: "rzut z góry", dol: "rzut z dołu", lewo: "rzut od lewej", prawo: "rzut od prawej", tyl: "rzut z tyłu",
};
type P3 = [number, number, number];
export interface Pudlo { a: P3; b: P3 }
/** Bryła: suma `plus` minus suma `minus`. */
export interface Bryla { plus: Pudlo[]; minus: Pudlo[]; w: P3 }
export interface Odc { x1: number; y1: number; x2: number; y2: number }
/** Rzut: szerokość i wysokość, prostokąty materiału (`pelne`) oraz odcinki; (0, 0) = lewy dolny róg, oś v w górę. */
export interface Rzut { w: number; h: number; pelne: [number, number, number, number][]; widoczne: Odc[]; niewidoczne: Odc[] }

const uniq = (v: number[]) => [...new Set(v)].sort((a, b) => a - b);
/** Siatka komórek wyznaczona płaszczyznami wszystkich pudeł: zajete[i][j][k]. */
export function siatka(b: Bryla) {
  const os = (i: 0 | 1 | 2) => uniq([0, b.w[i], ...b.plus.concat(b.minus).flatMap((p) => [p.a[i], p.b[i]])]);
  const X = os(0), Y = os(1), Z = os(2);
  const w = (p: Pudlo, c: P3) => c.every((v, i) => v > p.a[i] && v < p.b[i]);
  const zajete = X.slice(1).map((x, i) => Y.slice(1).map((y, j) => Z.slice(1).map((z, k) => {
    const c: P3 = [(x + X[i]) / 2, (y + Y[j]) / 2, (z + Z[k]) / 2];
    return b.plus.some((p) => w(p, c)) && !b.minus.some((p) => w(p, c));
  })));
  return { X, Y, Z, zajete };
}

/** Dla rzutu: oś pozioma (u), pionowa (v), oś patrzenia (d) ze znakami; znak d = strona, z której patrzymy. */
const OSIE: Record<Strona, { u: [0 | 1 | 2, 1 | -1]; v: [0 | 1 | 2, 1 | -1]; d: [0 | 1 | 2, 1 | -1] }> = {
  przod: { u: [0, 1], v: [1, 1], d: [2, 1] }, tyl: { u: [0, -1], v: [1, 1], d: [2, -1] },
  prawo: { u: [2, -1], v: [1, 1], d: [0, 1] }, lewo: { u: [2, 1], v: [1, 1], d: [0, -1] },
  gora: { u: [0, 1], v: [2, -1], d: [1, 1] }, dol: { u: [0, 1], v: [2, 1], d: [1, -1] },
};

/** Łączy odcinki leżące na jednej prostej i stykające się końcami. */
function scal(o: Odc[]): Odc[] {
  const g = new Map<string, [number, number][]>();
  for (const s of o) { const pion = s.x1 === s.x2, k = pion ? `x${s.x1}` : `y${s.y1}`; g.set(k, [...(g.get(k) ?? []), pion ? [s.y1, s.y2] : [s.x1, s.x2]]); }
  return [...g].flatMap(([k, v]) => {
    const c = Number(k.slice(1)), out: [number, number][] = [];
    for (const [a, b] of v.sort((p, q) => p[0] - q[0])) { const l = out.at(-1); if (l && l[1] === a) l[1] = b; else out.push([a, b]); }
    return out.map(([a, b]) => (k[0] === "x" ? { x1: c, y1: a, x2: c, y2: b } : { x1: a, y1: c, x2: b, y2: c }));
  });
}

export function rzut(b: Bryla, strona: Strona): Rzut {
  const S = siatka(b), os = [S.X, S.Y, S.Z] as const, o = OSIE[strona];
  // współrzędne cięć wzdłuż osi rzutu, po uwzględnieniu zwrotu od 0
  const ciecia = ([i, z]: [0 | 1 | 2, 1 | -1]) => (z === 1 ? os[i] : os[i].map((v) => b.w[i] - v).reverse());
  const U = ciecia(o.u), V = ciecia(o.v);
  const idx = ([i, z]: [0 | 1 | 2, 1 | -1], n: number) => (z === 1 ? n : os[i].length - 2 - n);
  // ściany widziane wzdłuż promienia komórki (u, v): głębokości wejść i wyjść od strony patrzącego
  const promien = (iu: number, iv: number): number[] => {
    if (iu < 0 || iv < 0 || iu >= U.length - 1 || iv >= V.length - 1) return [];
    const c = [0, 0, 0]; c[o.u[0]] = idx(o.u, iu); c[o.v[0]] = idx(o.v, iv);
    const D = os[o.d[0]], n = D.length - 1, out: number[] = []; let w = false;
    for (let k = 0; k < n; k++) {
      c[o.d[0]] = o.d[1] === 1 ? n - 1 - k : k;
      const z = S.zajete[c[0]][c[1]][c[2]];
      if (z !== w) { out.push(o.d[1] === 1 ? b.w[o.d[0]] - D[n - k] : D[k]); w = z; }
    }
    if (w) out.push(b.w[o.d[0]]);
    return out;
  };
  const wid: Odc[] = [], nie: Odc[] = [];
  const badaj = (p: number[], q: number[], s: Odc) => {
    if (p[0] !== q[0]) wid.push(s); // zmienia się pierwsza widziana ściana
    else if (p.length !== q.length || p.some((v, i) => v !== q[i])) nie.push(s); // różnica dopiero głębiej
  };
  for (let i = 0; i < U.length; i++) for (let j = 0; j < V.length - 1; j++) badaj(promien(i - 1, j), promien(i, j), { x1: U[i], y1: V[j], x2: U[i], y2: V[j + 1] });
  for (let j = 0; j < V.length; j++) for (let i = 0; i < U.length - 1; i++) badaj(promien(i, j - 1), promien(i, j), { x1: U[i], y1: V[j], x2: U[i + 1], y2: V[j] });
  const pelne = V.slice(1).flatMap((v, j) => U.slice(1).flatMap((u, i): [number, number, number, number][] => (promien(i, j).length ? [[U[i], V[j], u, v]] : [])));
  return { w: U.at(-1)!, h: V.at(-1)!, pelne, widoczne: scal(wid), niewidoczne: scal(nie) };
}

/** Miejsce rzutu na arkuszu: kolumna (−1 lewo … 2 daleko w prawo) i wiersz (1 = nad rzutem głównym). */
export function miejsce(m: Metoda, s: Strona): [number, number] {
  const T: Record<Strona, [number, number]> = { przod: [0, 0], gora: [0, 1], dol: [0, -1], lewo: [-1, 0], prawo: [1, 0], tyl: [2, 0] };
  const [x, y] = T[s];
  return m === "trzeci" || s === "tyl" || s === "przod" ? [x, y] : [x === 0 ? 0 : -x, y === 0 ? 0 : -y];
}

/** Kierunek przesunięcia klocka na ekranie → rzut, który wtedy widać z góry. */
export type Kier = "lewo" | "prawo" | "gora" | "dol";
export const widziane = (m: Metoda, k: Kier): Strona => (m === "trzeci" ? k : ({ lewo: "prawo", prawo: "lewo", gora: "dol", dol: "gora" } as const)[k]);

const p = (a: P3, b: P3): Pudlo => ({ a, b });
/** Klocek z modelu 3D: podstawa z wybraniem z prawej, słupek ze stopniem z przodu. */
export const KLOCEK: Bryla = {
  w: [60, 40, 30],
  plus: [p([0, 0, 0], [60, 14, 30]), p([0, 14, 0], [22, 40, 30])],
  minus: [p([42, 0, 10], [60, 14, 20]), p([0, 28, 18], [22, 40, 30])],
};
/** Części do zagadki. */
export const ZAGADKI: { n: string; b: Bryla }[] = [
  { n: "klocek ze słupkiem", b: KLOCEK },
  { n: "schodek z rowkiem", b: { w: [60, 40, 30], plus: [p([0, 0, 0], [60, 14, 30]), p([0, 14, 0], [40, 27, 30]), p([0, 27, 0], [20, 40, 30])], minus: [p([0, 27, 0], [20, 40, 10])] } },
  { n: "ceownik z żebrem", b: { w: [60, 40, 30], plus: [p([0, 0, 0], [60, 12, 30]), p([0, 12, 0], [12, 40, 30]), p([48, 12, 0], [60, 26, 30]), p([12, 12, 0], [48, 20, 8])], minus: [] } },
];

/* ───────────── obraz izometryczny (patrzymy od przodu, z prawej i z góry) ───────────── */
export interface Sciana { pts: [number, number][]; ton: 0 | 1 | 2; kr: [number, number, number, number][] }
const C30 = Math.sqrt(3) / 2;
/** Punkt bryły → ekran (px = mm, oś y w dół). */
export const izo = ([x, y, z]: P3): [number, number] => [(x - z) * C30, (x + z) * 0.5 - y];
/** Ściany zwrócone do patrzącego w kolejności malowania (od najdalszych); `kr` — krawędzie do narysowania. */
export function izoSciany(b: Bryla): Sciana[] {
  const { X, Y, Z, zajete } = siatka(b), out: Sciana[] = [];
  const z = (i: number, j: number, k: number) => !!zajete[i]?.[j]?.[k];
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) for (let k = 0; k < Z.length - 1; k++) {
    if (!z(i, j, k)) continue;
    const [x0, x1, y0, y1, z0, z1] = [X[i], X[i + 1], Y[j], Y[j + 1], Z[k], Z[k + 1]];
    const dodaj = (n: P3, ton: 0 | 1 | 2, r: P3[], sas: P3[]) => {
      if (z(i + n[0], j + n[1], k + n[2])) return;
      const pts = r.map(izo);
      // krawędź znika, gdy za nią ta sama płaszczyzna biegnie dalej
      const kr = sas.flatMap((s, e) => (z(i + s[0], j + s[1], k + s[2]) && !z(i + s[0] + n[0], j + s[1] + n[1], k + s[2] + n[2]) ? [] : [[...pts[e], ...pts[(e + 1) % 4]] as [number, number, number, number]]));
      out.push({ pts, ton, kr });
    };
    dodaj([0, 1, 0], 0, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]]);
    dodaj([0, 0, 1], 1, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]);
    dodaj([1, 0, 0], 2, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [[0, -1, 0], [0, 0, 1], [0, 1, 0], [0, 0, -1]]);
  }
  return out;
}
