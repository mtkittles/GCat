/*
  Czas obróbki z listy zabiegów (SEO-09). Posuw roboczy: droga / posuw minutowy; ruch szybki: droga / prędkość szybka,
  bez rozpędzania i hamowania osi. Rachunki wspólne z lekcją „Czas przejścia i czas cyklu” (naped.ts) i cyklami (cykl-g83.ts).
  Długości w mm, czasy w sekundach, prędkość skrawania w m/min. Porównanie z parserem: tests/czas-cyklu.test.ts.
*/
import { drogaZ, dnaWejsc, ruchyCyklu } from "./cykl-g83";
import { czasPlanowaniaG96, normaCzasu } from "./naped";
import { stozek } from "./otwory";

export type Rodzaj = "tocz" | "czolo" | "wierc" | "gwint" | "plan" | "tor" | "kieszen" | "inny";
export interface Zabieg { id: string; r: Rodzaj; /** nazwa własna, pusta = nazwa rodzaju */ n: string; /** przed zabiegiem jest wymiana narzędzia */ wym: boolean; p: Record<string, number> }
export interface Maszyna { /** ruch szybki [m/min] */ vr: number; /** wymiana narzędzia, od wióra do wióra [s] */ tw: number; /** najwyższe obroty [obr/min] */ nMax: number }
export interface Sztuka { /** mocowanie i zdjęcie [s] */ tm: number; /** czas uzupełniający [% czasu wykonania] */ ku: number; /** ustawienie na partię [min] */ tpz: number; /** sztuk w partii */ N: number }
export interface Plan { zabiegi: Zabieg[]; maszyna: Maszyna; sztuka: Sztuka }

/** Pole zabiegu: nazwa, jednostka, największa wartość; `calk` — liczba całkowita, `zero` — dozwolone 0. */
export interface Pole { k: string; n: string; j: string; max: number; calk?: true; zero?: true }
export interface Opis { n: string; krotko: string; grupa: "tokarka" | "frezarka" | "otwory" | "inne"; pola: readonly Pole[]; start: Record<string, number> }
const VC: Pole = { k: "vc", n: "Prędkość skrawania Vc", j: "m/min", max: 5000 };
export const ZABIEGI: Record<Rodzaj, Opis> = {
  tocz: { n: "Toczenie wzdłużne", krotko: "przejścia od średnicy do średnicy", grupa: "tokarka",
    pola: [{ k: "D", n: "Średnica przed", j: "mm", max: 2000 }, { k: "d", n: "Średnica po", j: "mm", max: 2000 }, { k: "l", n: "Długość toczenia", j: "mm", max: 5000 }, { k: "ap", n: "Głębokość ap", j: "mm", max: 50 }, { k: "f", n: "Posuw f", j: "mm/obr", max: 5 }, VC, { k: "dob", n: "Dobieg i wybieg", j: "mm", max: 100, zero: true }],
    start: { D: 50, d: 40, l: 60, ap: 2.5, f: 0.25, vc: 200, dob: 2 } },
  czolo: { n: "Planowanie czoła", krotko: "tokarka, G96 z limitem obrotów", grupa: "tokarka",
    pola: [{ k: "D", n: "Średnica zewnętrzna", j: "mm", max: 2000 }, { k: "d", n: "Średnica otworu", j: "mm", max: 2000, zero: true }, { k: "nad", n: "Naddatek na czole", j: "mm", max: 100 }, { k: "ap", n: "Głębokość ap", j: "mm", max: 50 }, { k: "f", n: "Posuw f", j: "mm/obr", max: 5 }, VC, { k: "dob", n: "Dobieg", j: "mm", max: 100, zero: true }],
    start: { D: 50, d: 0, nad: 1, ap: 1, f: 0.2, vc: 200, dob: 2 } },
  wierc: { n: "Wiercenie", krotko: "G81 albo G83, kilka otworów", grupa: "otwory",
    pola: [{ k: "D", n: "Średnica wiertła", j: "mm", max: 200 }, { k: "h", n: "Głębokość pełnej średnicy", j: "mm", max: 2000 }, { k: "phi", n: "Kąt wierzchołkowy", j: "°", max: 180 }, VC, { k: "f", n: "Posuw f", j: "mm/obr", max: 5 }, { k: "R", n: "Odległość R nad otworem", j: "mm", max: 100 }, { k: "Q", n: "Krok Q, 0 bez wycofań", j: "mm", max: 500, zero: true }, { k: "i", n: "Liczba otworów", j: "szt.", max: 1000, calk: true }, { k: "odl", n: "Odległość otworów", j: "mm", max: 2000, zero: true }],
    start: { D: 8.5, h: 22, phi: 140, vc: 80, f: 0.15, R: 2, Q: 0, i: 4, odl: 40 } },
  gwint: { n: "Gwintowanie", krotko: "gwintownik, tam i z powrotem", grupa: "otwory",
    pola: [{ k: "P", n: "Skok gwintu", j: "mm", max: 10 }, { k: "n", n: "Obroty", j: "obr/min", max: 20000 }, { k: "h", n: "Koniec gwintownika pod Z0", j: "mm", max: 500 }, { k: "R", n: "Odległość R nad otworem", j: "mm", max: 100 }, { k: "i", n: "Liczba otworów", j: "szt.", max: 1000, calk: true }, { k: "odl", n: "Odległość otworów", j: "mm", max: 2000, zero: true }],
    start: { P: 1.5, n: 400, h: 27.5, R: 5, i: 4, odl: 40 } },
  plan: { n: "Planowanie płaszczyzny", krotko: "frezarka, rzędy obok siebie", grupa: "frezarka",
    pola: [{ k: "l", n: "Długość płaszczyzny", j: "mm", max: 5000 }, { k: "b", n: "Szerokość płaszczyzny", j: "mm", max: 5000 }, { k: "nad", n: "Naddatek", j: "mm", max: 200 }, { k: "ap", n: "Głębokość ap", j: "mm", max: 100 }, { k: "ae", n: "Szerokość skrawania ae", j: "mm", max: 1000 }, { k: "D", n: "Średnica głowicy", j: "mm", max: 1000 }, { k: "z", n: "Liczba ostrzy", j: "szt.", max: 100, calk: true }, { k: "fz", n: "Posuw na ostrze fz", j: "mm", max: 5 }, VC, { k: "dob", n: "Luz przed i za detalem", j: "mm", max: 200, zero: true }],
    start: { l: 120, b: 80, nad: 2, ap: 2, ae: 40, D: 50, z: 5, fz: 0.15, vc: 200, dob: 5 } },
  tor: { n: "Frezowanie po torze", krotko: "rowek, kontur, warstwami", grupa: "frezarka",
    pola: [{ k: "l", n: "Długość toru freza", j: "mm", max: 100000 }, { k: "h", n: "Głębokość", j: "mm", max: 500 }, { k: "ap", n: "Głębokość ap", j: "mm", max: 200 }, { k: "D", n: "Średnica freza", j: "mm", max: 500 }, { k: "z", n: "Liczba ostrzy", j: "szt.", max: 100, calk: true }, { k: "fz", n: "Posuw na ostrze fz", j: "mm", max: 5 }, VC, { k: "dob", n: "Dobieg i wybieg", j: "mm", max: 200, zero: true }],
    start: { l: 400, h: 10, ap: 10, D: 12, z: 4, fz: 0.05, vc: 120, dob: 10 } },
  kieszen: { n: "Kieszeń z objętości", krotko: "szacunek: objętość przez wydajność", grupa: "frezarka",
    pola: [{ k: "V", n: "Objętość materiału", j: "cm³", max: 100000 }, { k: "ap", n: "Głębokość ap", j: "mm", max: 200 }, { k: "ae", n: "Szerokość skrawania ae", j: "mm", max: 500 }, { k: "D", n: "Średnica freza", j: "mm", max: 500 }, { k: "z", n: "Liczba ostrzy", j: "szt.", max: 100, calk: true }, { k: "fz", n: "Posuw na ostrze fz", j: "mm", max: 5 }, VC],
    start: { V: 20, ap: 5, ae: 6, D: 12, z: 4, fz: 0.05, vc: 120 } },
  inny: { n: "Inna czynność", krotko: "postój, pomiar, obrót detalu", grupa: "inne",
    pola: [{ k: "t", n: "Czas", j: "s", max: 100000 }], start: { t: 10 } },
};

/** Obroty z Vc i średnicy, nie większe niż maszyna. */
export const obroty = (vc: number, D: number, nMax: number) => { const n = (1000 * vc) / (Math.PI * D); return n > nMax ? { n: nMax, limit: true } : { n, limit: false }; };
const ile = (a: number, b: number) => Math.max(1, Math.ceil(a / b - 1e-9));

export interface Wynik {
  /** czas z posuwem, ruch szybki i inne czynności [s] */
  tg: number; ts: number; ti: number;
  /** droga z posuwem i ruchem szybkim [mm] */
  Lg: number; Ls: number;
  /** przejścia, warstwy albo wejścia; posuw minutowy (najmniejszy i największy), obroty */
  k: number; vf: [number, number] | null; n: [number, number] | null;
  /** obroty ograniczone limitem maszyny */
  limit: boolean;
  /** średnice kolejnych przejść toczenia */
  sr?: number[]; rzedy?: number; warstwy?: number; L1?: number; Q?: number;
}
const minmax = (x: number[]): [number, number] => [Math.min(...x), Math.max(...x)];

export type Blad = "srednice" | "kat" | "ae" | null;
/** Dane, z których nie da się policzyć czasu. */
export function blad({ r, p }: Pick<Zabieg, "r" | "p">): Blad {
  if (r === "tocz" && p.d >= p.D) return "srednice";
  if (r === "czolo" && p.d >= p.D) return "srednice";
  if (r === "wierc" && p.phi < 60) return "kat";
  if ((r === "plan" || r === "kieszen") && p.ae > p.D) return "ae";
  return null;
}
export const BLAD: Record<Exclude<Blad, null>, string> = {
  srednice: "Druga średnica musi być mniejsza od pierwszej.", kat: "Kąt wierzchołkowy wiertła musi mieć co najmniej 60°.", ae: "Szerokość skrawania ae nie może być większa od średnicy freza.",
};

export function policz({ r, p }: Pick<Zabieg, "r" | "p">, m: Maszyna): Wynik {
  const vr = (m.vr * 1000) / 60; // mm/s
  const w = (x: Partial<Wynik>): Wynik => ({ tg: 0, ts: (x.Ls ?? 0) / vr, ti: 0, Lg: 0, Ls: 0, k: 1, vf: null, n: null, limit: false, ...x });
  if (r === "inny") return w({ ti: p.t });
  if (r === "tocz") {
    const k = ile((p.D - p.d) / 2, p.ap), sr = Array.from({ length: k }, (_, i) => (i === k - 1 ? p.d : p.D - 2 * p.ap * (i + 1))), L = p.l + p.dob, o = sr.map((d) => obroty(p.vc, d, m.nMax));
    return w({ tg: o.reduce((a, x) => a + (60 * L) / (p.f * x.n), 0), Lg: k * L, Ls: k * L, k, sr, L1: L, n: minmax(o.map((x) => x.n)), vf: minmax(o.map((x) => x.n * p.f)), limit: o.some((x) => x.limit) });
  }
  if (r === "czolo") {
    const k = ile(p.nad, p.ap), r1 = p.D / 2 + p.dob, r2 = p.d / 2, c = czasPlanowaniaG96({ r1, r2, vc: p.vc, fn: p.f, nMax: m.nMax }), a = obroty(p.vc, 2 * r1, m.nMax), b = r2 > 0 ? obroty(p.vc, 2 * r2, m.nMax) : { n: m.nMax, limit: true };
    return w({ tg: k * c.t * 60, Lg: k * (r1 - r2), Ls: k * (r1 - r2), k, L1: r1 - r2, n: [a.n, b.n], vf: [a.n * p.f, b.n * p.f], limit: b.limit });
  }
  if (r === "wierc") {
    const o = obroty(p.vc, p.D, m.nMax), vf = o.n * p.f, Z = -(p.h + stozek(p.D, p.phi)), ruchy = ruchyCyklu({ kod: p.Q > 0 ? 83 : 81, start: p.R, R: p.R, Z, Q: p.Q, d: Math.min(1, p.Q / 2) });
    const L1 = drogaZ(ruchy, "cut");
    return w({ tg: (p.i * L1 * 60) / vf, Lg: p.i * L1, Ls: p.i * drogaZ(ruchy, "rap") + (p.i - 1) * p.odl, k: dnaWejsc(ruchy).length, L1, n: [o.n, o.n], vf: [vf, vf], limit: o.limit });
  }
  if (r === "gwint") {
    const n = Math.min(p.n, m.nMax), vf = n * p.P, L1 = p.R + p.h;
    return w({ tg: (p.i * 2 * L1 * 60) / vf, Lg: p.i * 2 * L1, Ls: (p.i - 1) * p.odl, L1, n: [n, n], vf: [vf, vf], limit: p.n > m.nMax });
  }
  const o = obroty(p.vc, p.D, m.nMax), vf = o.n * p.z * p.fz, wsp = { n: [o.n, o.n] as [number, number], vf: [vf, vf] as [number, number], limit: o.limit };
  if (r === "plan") {
    const rzedy = ile(p.b, p.ae), warstwy = ile(p.nad, p.ap), k = rzedy * warstwy, L1 = p.l + p.D + 2 * p.dob;
    return w({ tg: (k * L1 * 60) / vf, Lg: k * L1, Ls: k * L1, k, rzedy, warstwy, L1, ...wsp });
  }
  if (r === "tor") {
    const k = ile(p.h, p.ap), L1 = p.l + p.dob;
    return w({ tg: (k * L1 * 60) / vf, Lg: k * L1, k, warstwy: k, L1, ...wsp });
  }
  const Q = (p.ap * p.ae * vf) / 1000; // cm³/min
  return w({ tg: (p.V / Q) * 60, Q, ...wsp });
}

export interface Suma { zab: { z: Zabieg; w: Wynik; tw: number; t: number }[]; tg: number; ts: number; ti: number; tw: number; wymian: number; cykl: number; norma: ReturnType<typeof normaCzasu>; /** cała partia [min] */ partia: number }
/** Cykl i czas na sztukę. Czas główny to ruch z posuwem; wymiany, ruchy szybkie, inne czynności i mocowanie to czas pomocniczy. */
export function zsumuj({ zabiegi, maszyna, sztuka }: Plan): Suma {
  const zab = zabiegi.map((z) => { const w = policz(z, maszyna), tw = z.wym ? maszyna.tw : 0; return { z, w, tw, t: w.tg + w.ts + w.ti + tw }; });
  const s = (f: (x: (typeof zab)[number]) => number) => zab.reduce((a, x) => a + f(x), 0), tg = s((x) => x.w.tg), ts = s((x) => x.w.ts), ti = s((x) => x.w.ti), tw = s((x) => x.tw), cykl = tg + ts + ti + tw;
  const norma = normaCzasu({ tg: tg / 60, tp: (cykl - tg + sztuka.tm) / 60, ku: sztuka.ku / 100, tpz: sztuka.tpz, N: sztuka.N });
  return { zab, tg, ts, ti, tw, wymian: zabiegi.filter((z) => z.wym).length, cykl, norma, partia: sztuka.tpz + sztuka.N * norma.tj };
}

/** O ile skróci się czas sztuki [s] po jednej zmianie. */
export function zyski(pl: Plan) {
  const s = zsumuj(pl), k = 1 + pl.sztuka.ku / 100, N = pl.sztuka.N;
  return { posuw: (s.tg - s.tg / 1.1) * k, wymiana: Math.min(1, pl.maszyna.tw) * s.wymian * k, mocowanie: Math.min(10, pl.sztuka.tm) * k, partia: ((pl.sztuka.tpz / N) * 60) / 2 };
}

/* ── przykłady (wartości przyjęte do rachunku) ── */
const z = (id: string, r: Rodzaj, wym: boolean, n: string, p: Record<string, number> = {}): Zabieg => ({ id, r, n, wym, p: { ...ZABIEGI[r].start, ...p } });
export const FREZARKA: Plan = {
  zabiegi: [z("f1", "plan", true, "Głowica ⌀50"), z("f2", "tor", true, "Kontur, frez ⌀12"), z("f3", "wierc", true, "Wiertło ⌀8,5", { Q: 0 }), z("f4", "gwint", true, "Gwintownik M10")],
  maszyna: { vr: 20, tw: 5, nMax: 8000 }, sztuka: { tm: 60, ku: 12, tpz: 45, N: 50 },
};
export const TOKARKA: Plan = {
  zabiegi: [z("t1", "czolo", true, "Czoło"), z("t2", "tocz", false, "Zgrubnie ⌀50 → ⌀41", { D: 50, d: 41, l: 60, ap: 2.25 }), z("t3", "tocz", true, "Na gotowo ⌀40", { D: 41, d: 40, l: 60, ap: 0.5, f: 0.1, vc: 240 }), z("t4", "wierc", true, "Wiertło ⌀20", { D: 20, h: 40, phi: 140, vc: 100, f: 0.2, Q: 0, i: 1, odl: 0 })],
  maszyna: { vr: 20, tw: 2, nMax: 3000 }, sztuka: { tm: 30, ku: 12, tpz: 40, N: 50 },
};
export const PUSTY: Plan = { zabiegi: [], maszyna: FREZARKA.maszyna, sztuka: FREZARKA.sztuka };

/* ── zapis w przeglądarce: tylko pola, które znamy ── */
const RODZAJE = Object.keys(ZABIEGI) as Rodzaj[];
const licz = (v: unknown, dom: number, max: number, zero = false) => (typeof v === "number" && Number.isFinite(v) && (zero ? v >= 0 : v > 0) && v <= max ? v : dom);
export const LIMIT = 40;
export function czyscPlan(x: unknown): Plan | null {
  if (!x || typeof x !== "object" || !Array.isArray((x as Plan).zabiegi)) return null;
  const a = x as Plan, m = a.maszyna ?? {}, s = a.sztuka ?? {}, widziane = new Set<string>();
  const zabiegi = a.zabiegi.slice(0, LIMIT).flatMap((q, i): Zabieg[] => {
    if (!q || !RODZAJE.includes(q.r)) return [];
    let id = typeof q.id === "string" && q.id ? q.id.slice(0, 40) : `z${i}`; if (widziane.has(id)) id = `${id}-${i}`; widziane.add(id);
    return [{ id, r: q.r, n: typeof q.n === "string" ? q.n.slice(0, 60) : "", wym: q.wym === true, p: Object.fromEntries(ZABIEGI[q.r].pola.map((f) => { const v = licz(q.p?.[f.k], ZABIEGI[q.r].start[f.k], f.max, f.zero); return [f.k, f.calk ? Math.max(1, Math.round(v)) : v]; })) }];
  });
  return { zabiegi, maszyna: { vr: licz(m.vr, 20, 200), tw: licz(m.tw, 5, 600, true), nMax: licz(m.nMax, 8000, 100000) }, sztuka: { tm: licz(s.tm, 60, 86400, true), ku: licz(s.ku, 12, 200, true), tpz: licz(s.tpz, 45, 10000, true), N: Math.max(1, Math.round(licz(s.N, 50, 1000000))) } };
}

/** „1 min 24 s”, „12,4 s”, „2 h 5 min”. */
export function czas(s: number): string {
  if (!Number.isFinite(s)) return "–";
  if (s < 60) { const t = Math.round(s * 10) / 10; if (t < 60) return `${String(t).replace(".", ",")} s`; }
  const c = Math.round(s); if (c < 3600) return `${Math.floor(c / 60)} min ${c % 60} s`;
  const min = Math.round(s / 60); return `${Math.floor(min / 60)} h ${min % 60} min`;
}
