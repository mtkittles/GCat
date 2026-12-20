/*
  Trwałość ostrza (raport 01–09, 07.L08): równanie Taylora z dwóch prób, pełne części na krawędź, koszt i czas na część.
  Jednostki: v w m/min, T i czasy w min, koszty w zł. Model zakłada stały posuw i głębokość, czas skrawania odwrotnie proporcjonalny do prędkości
  i jednakową wymianę krawędzi. Poza zakresem prób wynik jest ekstrapolacją.
*/
export type Proba = { v: number; T: number };
export type Stale = { m: number; C: number };
export type Blad = "niedodatnie" | "czasy" | "predkosci" | "wykladnik";
/** Stałe z dwóch prób albo powód, dla którego ich nie ma. Dla modelu ekonomicznego potrzebne 0 < m < 1. */
export function staleZProb(a: Proba, b: Proba): ({ ok: true } & Stale) | { ok: false; powod: Blad } {
  if (![a.v, a.T, b.v, b.T].every((x) => Number.isFinite(x) && x > 0)) return { ok: false, powod: "niedodatnie" };
  if (Math.abs(a.T - b.T) < 1e-9) return { ok: false, powod: "czasy" };
  if (Math.abs(a.v - b.v) < 1e-9) return { ok: false, powod: "predkosci" };
  const m = Math.log(a.v / b.v) / Math.log(b.T / a.T);
  return m > 0 && m < 1 ? { ok: true, m, C: a.v * a.T ** m } : { ok: false, powod: "wykladnik" };
}
export const trwalosc = (s: Stale, v: number) => (s.C / v) ** (1 / s.m);
export const predkosc = (s: Stale, T: number) => s.C / T ** s.m;

export type Koszty = { ts0: number; v0: number; tz: number; Kn: number; stawka: number };   // ts0: czas skrawania części przy prędkości v0; stawka w zł/h
/** Prędkość i trwałość dla najniższego kosztu (e) i największej wydajności (w). */
export function optimum(s: Stale, k: Pick<Koszty, "tz" | "Kn" | "stawka">) {
  const w = 1 / s.m - 1, Te = w * (k.tz + k.Kn / (k.stawka / 60)), Tw = w * k.tz;
  return { wsp: w, Te, ve: predkosc(s, Te), Tw, vw: predkosc(s, Tw) };
}
/** Czas skrawania, średni udział wymiany i koszt jednej części przy prędkości v. Bez czasów pomocniczych, bo nie zależą od v. */
export function naCzesc(s: Stale, k: Koszty, v: number) {
  const ts = (k.ts0 * k.v0) / v, T = trwalosc(s, v), kraw = ts / T, wym = kraw * k.tz, min = k.stawka / 60;
  return { ts, T, kraw, wym, czas: ts + wym, kMasz: min * (ts + wym), kOst: kraw * k.Kn, koszt: min * (ts + wym) + kraw * k.Kn };
}
/** Pełne części, które zmieszczą się w trwałości jednej krawędzi. */
export const pelne = (T: number, ts: number) => Math.floor(T / ts + 1e-9);
export const wZakresie = (v: number, a: Proba, b: Proba) => v >= Math.min(a.v, b.v) - 1e-9 && v <= Math.max(a.v, b.v) + 1e-9;

/* ───────────── dane przykładu ───────────── */
export const PROBY: [Proba, Proba] = [{ v: 200, T: 20 }, { v: 250, T: 8 }];
export const KOSZTY: Koszty = { ts0: 1.5, v0: 200, tz: 2, Kn: 12, stawka: 180 };
export const STALE: Stale = (() => { const s = staleZProb(...PROBY); if (!s.ok) throw new Error(s.powod); return { m: s.m, C: s.C }; })();
/** Osiem kolejnych krawędzi tej samej partii: czas do kryterium [min], dane przykładowe. */
export const KRAWEDZIE = [19.6, 17.2, 21.4, 15.8, 18.9, 20.3, 16.9, 19.1];
/** Ile krawędzi przekroczy kryterium przed wymianą po `limit` częściach i ile czasu trwałości zostaje w pozostałych. */
export function limitCzesci(limit: number, ts: number, kr: number[] = KRAWEDZIE) {
  const t = limit * ts, po = kr.filter((T) => T < t - 1e-9).length, zapas = kr.filter((T) => T >= t - 1e-9).reduce((a, T) => a + T - t, 0);
  return { t, po, niewykorzystane: zapas / kr.reduce((a, T) => a + T, 0) };
}
/** Umowny kształt krzywej zużycia: 1 przy kryterium, u = czas / trwałość. */
export const ksztalt = (u: number) => 0.3 * (1 - Math.exp(-12 * u)) / (1 - Math.exp(-12)) + 0.5 * u + 0.2 * u ** 6;
