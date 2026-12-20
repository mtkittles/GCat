/*
  Zużycie ostrza (raport 01–09, 07.L07): próba z pięcioma pomiarami, pasmo na przyłożeniu pod „mikroskopem”, wpływ cofnięcia krawędzi na średnicę.
  Dane są przykładowe, przyjęte do rachunku. Czas do progu wynika tylko z interpolacji między sąsiednimi pomiarami tej samej krawędzi.
*/
export type Pomiar = { t: number; vb: number; krawedz?: number };
export const PROG = 0.3;
export const PROBA: Pomiar[] = [{ t: 2, vb: 0.08 }, { t: 7, vb: 0.13 }, { t: 12, vb: 0.18 }, { t: 17, vb: 0.24 }, { t: 22, vb: 0.32 }];

export type Wynik = { typ: "miedzy"; t: number; a: Pomiar; b: Pomiar } | { typ: "dokladnie"; t: number } | { typ: "wczesniej"; t: number } | { typ: "brak" } | { typ: "krawedzie" };
/** Kiedy pasmo osiągnęło próg. Bez ekstrapolacji: poza zakresem pomiarów nie ma czasu. */
export function czasDoProgu(p: Pomiar[], prog: number): Wynik {
  if (new Set(p.map((x) => x.krawedz ?? 1)).size > 1) return { typ: "krawedzie" };
  const s = [...p].sort((a, b) => a.t - b.t), i = s.findIndex((x) => x.vb >= prog - 1e-9);
  if (i < 0) return { typ: "brak" };
  if (Math.abs(s[i].vb - prog) < 1e-9) return { typ: "dokladnie", t: s[i].t };
  if (i === 0) return { typ: "wczesniej", t: s[0].t };
  const a = s[i - 1], b = s[i];
  return { typ: "miedzy", a, b, t: a.t + ((prog - a.vb) / (b.vb - a.vb)) * (b.t - a.t) };
}
/** Średnie tempo między dwoma pomiarami [mm/min]. */
export const tempo = (a: Pomiar, b: Pomiar) => (b.vb - a.vb) / (b.t - a.t);
/** Minuty i sekundy, np. 20,75 → „20 min 45 s”. */
export const minSek = (t: number) => { const s = Math.round(t * 60); return `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ""}`; };

/* ───────────── pasmo pod mikroskopem ───────────── */
/** Strefy wzdłuż krawędzi [mm]: C naroże, B środek, N koniec głębokości skrawania. */
export const STREFY = { C: [0, 0.8], B: [0.8, 2.4], N: [2.4, 3.2] } as const;
export type Pasmo = "rowne" | "nierowne" | "karb";
export const PASMA: Record<Pasmo, { n: string; regularne: boolean }> = { rowne: { n: "równe", regularne: true }, nierowne: { n: "nierówne", regularne: false }, karb: { n: "z karbem", regularne: true } };
const dzwon = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2));
/** Szerokość pasma [mm] w odległości x od naroża. */
export function szerokosc(k: Pasmo, x: number): number {
  const drobne = 0.008 * Math.sin(x * 23) + 0.005 * Math.sin(x * 61 + 1), naroze = 0.07 * dzwon(x, 0.25, 0.3);
  if (k === "rowne") return 0.24 + drobne + naroze;
  if (k === "karb") return 0.18 + drobne + naroze + 0.37 * dzwon(x, 2.86, 0.16);
  return 0.2 + drobne * 1.6 + naroze + 0.43 * dzwon(x, 1.72, 0.1) + 0.12 * dzwon(x, 1.2, 0.09);
}
const probki = ([a, b]: readonly [number, number], n = 800) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
export const srednia = (k: Pasmo, s: readonly [number, number] = STREFY.B) => { const x = probki(s); return x.reduce((q, v) => q + szerokosc(k, v), 0) / x.length; };
export const maksimum = (k: Pasmo, s: readonly [number, number] = STREFY.B) => Math.max(...probki(s).map((v) => szerokosc(k, v)));

/* ───────────── wymiar ───────────── */
/** Cofnięcie krawędzi na promieniu [mm]: model VB · tg α, kąt przyłożenia w stopniach. */
export const cofniecie = (vb: number, alfa: number) => vb * Math.tan((alfa * Math.PI) / 180);
/** Średnica po cofnięciu krawędzi: wałek rośnie, otwór maleje. */
export const srednica = (d: number, vb: number, alfa: number, co: "walek" | "otwor") => d + (co === "walek" ? 2 : -2) * cofniecie(vb, alfa);

/** Seria wałków Ø40 ±0,025: odczyty przykładowe [mm]. Od ósmej sztuki trend jest szybszy. */
export const SERIA = [39.998, 40.0, 39.999, 40.002, 40.003, 40.005, 40.006, 40.01, 40.015, 40.021, 40.028, 40.036];
export const GRANICE = { dolna: 39.975, gorna: 40.025 };
/** Średni przyrost z ostatnich `n` odstępów serii [mm na sztukę]. */
export const przyrost = (s: number[], n = 3) => (s.length <= n ? (s.length > 1 ? (s[s.length - 1] - s[0]) / (s.length - 1) : 0) : (s[s.length - 1] - s[s.length - 1 - n]) / n);
