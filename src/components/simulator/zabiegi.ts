/*
  Oś czasu programu (paczka 3 symulatora, 2026-12-29): podział na zabiegi i skala czasu.
  Początek zabiegu: wymiana narzędzia albo komentarz w osobnej linii. Gdy program ma nagłówki `(--- 1. KIESZEN ---)`, liczą się
  tylko one. Nazwy podaje karta programu (`ops`), jeśli zgadza się z kolejnością narzędzi, inaczej komentarz, a bez niego narzędzie.
*/
import { stateOf, type ParsedLine, type Program, type Segment } from "@/lib/parser";

/** Wiersz karty programu. `od` — fragment linii programu, od której zaczyna się zabieg, gdy nie ma tam osobnego komentarza. */
export interface KartaZabieg { t: number; op: string; od?: string }

export interface Zabieg {
  nazwa: string;
  tool: number | null;
  /** pierwszy odcinek toru, linia programu */
  seg: number; line: number;
  /** droga [mm] i czas [s] od początku programu */
  od: number; do: number; t0: number; t1: number;
}

/** Komentarze opisujące detal, zero, materiał albo korektor: to nie nazwa zabiegu. */
const OPIS = /^(ZERO|SUROW|PRET|PRĘT|P[OÓ][LŁ]FABR|PREFORMA|P[LŁ]YT|KOSTKA|NADDATEK|KONTUR\s*:|UCHWYT|PROGRAM|POKAZ|UWAGA|OS NARZEDZIA|T\d+\s*:|[XYZP]-?\d)/i;
const KRESKI = /^-{2,}/;
const tylkoKomentarz = (l: ParsedLine) => !!l.comment?.trim() && !l.words.length;

/** `--- 3. KIESZEN 30X20 ---` → `KIESZEN 30X20`, `T02 FREZ 16 - KIESZEN` → `KIESZEN`. */
export function nazwaZKomentarza(k: string): string {
  const s = k.trim().replace(/^-{2,}\s*/, "").replace(/\s*-{2,}$/, "").replace(/^\d+[.)]\s*/, "").trim(), m = s.match(/^T0*\d+\s+(.+)$/i);
  if (!m) return s;
  const po = m[1].split(/\s[-—–]\s/); return (po.length > 1 ? po.slice(1).join(" - ") : m[1]).trim();
}

interface Czesc { seg: number; tool: number | null; label: string | null; line: number }
const skrawa = (sg: Segment) => sg.kind !== "rapid" && sg.kind !== "dwell";

/** Linie, od których zaczyna się nowy zabieg według komentarzy programu głównego. */
function naglowki(program: Program, koniec: number): { line: number; nazwa: string }[] {
  const L = program.lines, pierwszeT = L.findIndex((l) => l.words.some((w) => w.letter === "T"));
  const kom = L.filter((l) => l.index < koniec && tylkoKomentarz(l)), kreski = kom.filter((l) => KRESKI.test(l.comment!.trim()));
  if (kreski.length) return kreski.map((l) => ({ line: l.index, nazwa: nazwaZKomentarza(l.comment!) }));
  return kom.filter((l) => {
    const c = l.comment!.trim();
    if (OPIS.test(c)) return false;
    if (l.index > 0 && tylkoKomentarz(L[l.index - 1])) return false; // dalszy ciąg poprzedniego komentarza
    return l.index > pierwszeT || /^T0*\d+\s/i.test(c); // przed pierwszym narzędziem są opisy detalu
  }).map((l) => ({ line: l.index, nazwa: nazwaZKomentarza(l.comment!) }));
}

/**
 * Pozycja każdego odcinka w programie głównym (numer linii). Kontur cyklu G70 i podprogram wykonują się po liniach leżących
 * gdzie indziej, więc zostaje dla nich linia wywołania.
 */
function pozycjeGlowne(program: Program, segments: Segment[], koniec: number): number[] {
  const wywolania = program.lines.filter((l) => l.index < koniec && l.words.some((w) => w.letter === "M" && w.value === 98)).map((l) => l.index);
  let gl = -1, pop = false;
  return segments.map((sg) => {
    const pod = sg.line > koniec;
    if (pod) { if (!pop) gl = Math.max(gl, wywolania.find((w) => w > gl) ?? gl); }
    else if (sg.line > gl) gl = sg.line;
    pop = pod;
    return gl;
  });
}

/**
 * Zabiegi programu. `marks` — droga na granicach odcinków, `secs` — czas na granicach odcinków, `karta` — karta programu z galerii,
 * `nazwaNarzedzia` — podpis zabiegu bez komentarza.
 */
export function zabiegi(program: Program, segments: Segment[], marks: number[], secs: number[], karta?: KartaZabieg[], nazwaNarzedzia: (t: number | null) => string = (t) => (t === null ? "Program" : `T${t}`)): Zabieg[] {
  if (!segments.length) return [];
  const k = program.lines.find((l) => l.words.some((w) => w.letter === "M" && (w.value === 30 || w.value === 2)))?.index ?? program.lines.length;
  const poz = pozycjeGlowne(program, segments, k), nag = naglowki(program, k), narz = segments.map((sg) => stateOf(program, sg)?.tool ?? null);
  // surowy podział: wymiana narzędzia albo nagłówek
  let cz: Czesc[] = [], q = 0;
  for (let i = 0; i < segments.length; i++) {
    let label: string | null = null;
    while (q < nag.length && nag[q].line < poz[i]) label = nag[q++].nazwa;
    if (!i || label !== null || narz[i] !== narz[i - 1]) cz.push({ seg: i, tool: narz[i], label, line: segments[i].line });
  }
  // część bez skrawania to odjazd po poprzednim zabiegu albo dojazd do następnego; jej nazwa przechodzi na następny
  const wynik: Czesc[] = [];
  let nazwa: string | null = null;
  for (let c = 0; c < cz.length; c++) {
    const kon = cz[c + 1]?.seg ?? segments.length, praca = segments.slice(cz[c].seg, kon).some(skrawa), label: string | null = cz[c].label ?? nazwa;
    if (praca || cz.length === 1) { wynik.push({ ...cz[c], label, seg: wynik.length ? cz[c].seg : 0 }); nazwa = null; } else nazwa = label;
  }
  if (!wynik.length) wynik.push({ seg: 0, tool: narz.find((t) => t !== null) ?? null, label: null, line: segments[0].line });
  cz = karta?.length ? zKarty(program, wynik, karta, poz, segments) : wynik;
  return cz.map((c, i) => {
    const kon = cz[i + 1]?.seg ?? segments.length;
    return { nazwa: c.label ?? nazwaNarzedzia(c.tool), tool: c.tool, seg: c.seg, line: c.line, od: marks[c.seg], do: marks[kon], t0: secs[c.seg], t1: secs[kon] };
  });
}

/** Kolejne pozycje z tym samym narzędziem. */
function przebiegi<T>(a: T[], t: (x: T) => number | null): T[][] {
  const out: T[][] = [];
  for (const x of a) { const o = out[out.length - 1]; if (o && t(o[0]) === t(x)) o.push(x); else out.push([x]); }
  return out;
}

/** Nazwy (i brakujące podziały) z karty programu; gdy kolejność narzędzi jest inna niż w karcie, zostają komentarze. */
function zKarty(program: Program, cz: Czesc[], karta: KartaZabieg[], poz: number[], segments: Segment[]): Czesc[] {
  const P = przebiegi(cz, (c) => c.tool), K = przebiegi(karta, (c) => c.t);
  if (P.length !== K.length || P.some((p, i) => p[0].tool !== K[i][0].t)) return cz;
  return P.flatMap((p, i) => {
    const wiersze = K[i], koniec = P[i + 1]?.[0].seg ?? segments.length;
    if (wiersze.some((w) => w.od)) {
      const out: Czesc[] = [];
      for (const w of wiersze) {
        if (!w.od) { const c = p[out.length]; if (!c) return p; out.push({ ...c, label: w.op }); continue; }
        const od = poz[p[0].seg], linia = program.lines.find((l) => l.index >= od && l.raw.includes(w.od!))?.index;
        let s = -1; if (linia !== undefined) for (let j = p[0].seg; j < koniec; j++) if (poz[j] >= linia) { s = j; break; }
        if (s <= (out[out.length - 1]?.seg ?? -1)) return p;
        out.push({ seg: s, tool: p[0].tool, label: w.op, line: segments[s].line });
      }
      return out;
    }
    if (wiersze.length === p.length) return p.map((c, j) => ({ ...c, label: wiersze[j].op }));
    return wiersze.length === 1 ? [{ ...p[0], label: wiersze[0].op }] : p;
  });
}

/* ───────────── skala osi czasu ───────────── */

/** Położenia zabiegów na pasku (0–1): szerokość według czasu, ale nie mniejsza niż `min`, żeby krótki zabieg dało się wskazać. */
export function skalaOsi(z: Pick<Zabieg, "t0" | "t1">[], min = 0.03): number[] {
  const n = z.length, m = Math.min(min, 0.6 / Math.max(1, n)), t = z.map((x) => Math.max(1e-6, x.t1 - x.t0)), staly = new Array<boolean>(n).fill(false);
  for (;;) {
    const wolne = 1 - m * staly.filter(Boolean).length, suma = t.reduce((a, b, i) => a + (staly[i] ? 0 : b), 0), i = t.findIndex((x, j) => !staly[j] && (x / suma) * wolne < m - 1e-12);
    if (i < 0) { const g = [0]; t.forEach((x, j) => g.push(g[j] + (staly[j] ? m : (x / suma) * wolne))); g[n] = 1; return g; }
    staly[i] = true;
  }
}

/** Numer przedziału, w którym leży `v` (granice rosnące). */
function przedzial(g: number[], v: number): number {
  let lo = 0, hi = g.length - 2;
  while (lo < hi) { const s = (lo + hi) >> 1; if (g[s + 1] <= v) lo = s + 1; else hi = s; }
  return Math.max(0, lo);
}
const przelicz = (a: number[], b: number[], v: number) => { const i = przedzial(a, v), d = a[i + 1] - a[i]; return d > 0 ? b[i] + (b[i + 1] - b[i]) * Math.min(1, Math.max(0, (v - a[i]) / d)) : b[i + 1] ?? b[i] ?? 0; };

export interface OsCzasu { zab: Zabieg[]; /** granice zabiegów na pasku 0–1 */ gr: number[]; marks: number[]; secs: number[]; total: number; sekund: number }
export const osCzasu = (zab: Zabieg[], marks: number[], secs: number[], min?: number): OsCzasu => ({ zab, gr: skalaOsi(zab, min), marks, secs, total: marks[marks.length - 1] ?? 0, sekund: secs[secs.length - 1] ?? 0 });
/** Czas programu [s] po drodze `p` [mm] i odwrotnie. */
export const czasPo = (o: OsCzasu, p: number) => (p >= o.total ? o.sekund : przelicz(o.marks, o.secs, p));
export const drogaPo = (o: OsCzasu, s: number) => (s >= o.sekund ? o.total : przelicz(o.secs, o.marks, s));
/** Zabieg w miejscu programu. Na granicy: następny, a na końcu programu ostatni. */
export const ktoryZabieg = (o: OsCzasu, p: number) => { for (let i = o.zab.length - 1; i > 0; i--) if (p >= o.zab[i].od - 1e-6 && p < o.total) return i; return p >= o.total ? Math.max(0, o.zab.length - 1) : 0; };
/** Miejsce na pasku (0–1) po drodze `p`: w obrębie zabiegu proporcjonalnie do czasu. */
export function naPasku(o: OsCzasu, p: number): number {
  if (!o.zab.length || p >= o.total) return o.zab.length ? 1 : 0;
  const i = ktoryZabieg(o, p), z = o.zab[i], d = z.t1 - z.t0;
  return o.gr[i] + (o.gr[i + 1] - o.gr[i]) * (d > 0 ? Math.min(1, Math.max(0, (czasPo(o, p) - z.t0) / d)) : 0);
}
/** Droga [mm] dla miejsca na pasku; koniec paska to dokładny koniec programu. */
export function zPaska(o: OsCzasu, x: number): number {
  if (!o.zab.length || x <= 0) return 0;
  if (x >= 0.9995) return o.total;
  const i = Math.min(o.zab.length - 1, przedzial(o.gr, x)), z = o.zab[i];
  return Math.min(z.do, Math.max(z.od, drogaPo(o, z.t0 + (z.t1 - z.t0) * ((x - o.gr[i]) / (o.gr[i + 1] - o.gr[i])))));
}
