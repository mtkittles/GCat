/*
  Czujniki i średnicówka czujnikowa (audyt, paczka 5b, 2026-12-26): wskazania, obroty, błąd kąta i pomiar otworu względem wzorca.
  Długości w mm. Rysuje: components/fig-czujniki.tsx, tarcza: components/czujnik/Tarcza.tsx.
*/
const r3 = (v: number) => Math.round(v * 1000) / 1000 + 0;

/** Czujnik zegarowy 0,01 mm, zakres 10 mm, tarcza 0–50–0: wymiary z kart serii 2 (obudowa ⌀57, tuleja ⌀8 × 16, trzpień ⌀4,8, od osi tarczy do końcówki 65,2, cały 114). */
export const CZUJNIK = {
  zrodla: ["mitutoyo-2046", "mitutoyo-seria2-2025"],
  dz: 0.01, obrot: 1, zakres: 10, obudowa: 57, tarcza: 52, tuleja: 8, dlTulei: 16, trzpien: 4.8, koncowka: 5, os: 65.2,
  E: 0.013, powt: 0.003, nacisk: 1.4,
  kapturek: 6.5, gora: 20.3,
} as const;
/** Czujnik 0,001 mm do średnicówki: 0,2 mm na obrót, 200 działek, tarcza 0–100–0. */
export const CZUJNIK_UM = { zrodla: ["mitutoyo-2109"], dz: 0.001, obrot: 0.2, zakres: 1, E: 0.005 } as const;
/** Czujnik dźwigniowy 0,01 mm, zakres 0,8 mm: końcówka 20,9 mm z kulką ⌀2, tarcza ⌀40. Korpus przyjęty do rysunku. */
export const DZWIGNIOWY = { zrodla: ["mitutoyo-513"], dz: 0.01, zakres: 0.8, koncowka: 20.9, kulka: 2, tarcza: 40, E: 0.008, nacisk: 0.3, korpus: 50, wys: 12 } as const;
/** Średnicówka dwupunktowa 18–35 mm: głębokość 100, skok trzpienia 1,2, płytka centrująca 12,7; reszta przyjęta do rysunku. */
export const SREDNICOWKA = { zrodla: ["mitutoyo-511", "hoffmann-435202"], od: 18, do_: 35, glebokosc: 100, skok: 1.2, plytka: 12.7, E: 0.002, powt: 0.0005, nacisk: 4, rura: 9, glowica: 11.9, trzpien: 5, uchwyt: 16, dlUchwytu: 80, dol: 7 } as const;

/** Kąt wskazówki [°] od zera, zgodnie z ruchem wskazówek. */
export const katWskazowki = (v: number, obrot: number = CZUJNIK.obrot) => (v / obrot) * 360;
/** Położenie małej wskazówki (obroty) po zerowaniu przy napięciu wstępnym `n0` obrotów. */
export const malaWskazowka = (v: number, n0: number, obrot: number = CZUJNIK.obrot) => n0 + v / obrot;
/** Rozkład wskazania: znak, pełne obroty i działki od zera w stronę ruchu. */
export function rozklad(v: number, dz: number = CZUJNIK.dz, obrot: number = CZUJNIK.obrot) {
  const k = Math.round(Math.abs(v) / dz), n = Math.round(obrot / dz);
  return { znak: v < 0 ? -1 : 1, obroty: Math.floor(k / n), dzialki: k % n };
}

/** Przesunięcie powierzchni z wskazania przy kącie `th` [°]: czujnik zegarowy odchylony od kierunku pomiaru i dźwigniowy z końcówką pod kątem do powierzchni. */
export const zKata = (wskazanie: number, th: number) => wskazanie * Math.cos((th * Math.PI) / 180);

/* ── średnicówka: wskazanie rośnie, gdy trzpień się chowa, czyli gdy otwór jest mniejszy od nastawy ── */
/** Odległość ścianek wzdłuż średnicówki przechylonej o `fi` [°] w płaszczyźnie osi otworu. */
export const naPrzechyle = (D: number, fi: number) => D / Math.cos((fi * Math.PI) / 180);
export const wskSrednicowki = (D: number, nastawa: number, fi = 0) => r3(nastawa - naPrzechyle(D, fi));
export const srednicaZeWskazania = (nastawa: number, w: number) => r3(nastawa - w);

/** Długość cięciwy otworu w odległości `e` od osi: tyle pokaże średnicówka, której nikt nie wyśrodkował. */
export const cieciwa = (D: number, e: number) => 2 * Math.sqrt((D / 2) ** 2 - e * e);

/* ── ocena wpisanych wyników ── */
const liczba = (txt: string) => { const t = txt.trim().replace(/\s|mm/g, "").replace(",", ".").replace("−", "-"); return /^[+-]?\d+(\.\d+)?$/.test(t) ? Number(t) : null; };
export type PomylkaCz = "ok" | "puste" | "znak" | "obrot" | "lustro" | "sasiad" | "inne";
/** Odczyt czujnika ze znakiem. `lustro`: działki policzone od zera w złą stronę (0,37 zamiast 0,63). */
export function ocenWskazanie(txt: string, v: number, dz: number = CZUJNIK.dz, obrot: number = CZUJNIK.obrot): PomylkaCz {
  const x = liczba(txt); if (x === null) return "puste";
  const e = 0.0005, r = Math.abs(x - v);
  if (r < e) return "ok";
  if (Math.abs(x + v) < e) return "znak";
  if (Math.abs(r - dz) < e) return "sasiad";
  if (Math.abs(r / obrot - Math.round(r / obrot)) < e) return Math.sign(x) === Math.sign(v) ? "obrot" : "lustro";
  if (Math.abs(((Math.abs(x) + Math.abs(v)) / obrot) % 1) < e || 1 - (((Math.abs(x) + Math.abs(v)) / obrot) % 1) < e) return "lustro";
  return "inne";
}
export type PomylkaSr = "ok" | "puste" | "znak" | "odchylka" | "inne";
/** Średnica ze średnicówki: dobra z dokładnością do działki 0,001 mm. `znak`: wskazanie dodane zamiast odjętego. */
export function ocenSrednice(txt: string, D: number, nastawa: number): PomylkaSr {
  const x = liczba(txt); if (x === null) return "puste";
  if (Math.abs(x - D) < 0.0015) return "ok";
  if (Math.abs(x - (2 * nastawa - D)) < 0.0015) return "znak";
  if (Math.abs(x) < 1) return "odchylka";
  return "inne";
}
/** Losowe wskazanie ze znakiem na działce, bez wielokrotności pół obrotu (tam działka 50 nie ma strony). */
export function losujWskazanie(od: number, do_: number, poprz: number, los: () => number = Math.random): number {
  for (let i = 0; i < 40; i++) { const v = r3(Math.round((od + los() * (do_ - od)) / CZUJNIK.dz) * CZUJNIK.dz), k = Math.round(Math.abs(v) / CZUJNIK.dz) % 50; if (v !== poprz && k > 2 && k < 48) return v; }
  return 0.23;
}
/** Otwór do ćwiczenia: średnica i nastawa pierścienia (wymiar z jego świadectwa, nie nominał). */
export function losujOtwor(N: number, los: () => number = Math.random) {
  const nastawa = r3(N + [-0.002, 0.001, 0.003, 0][Math.floor(los() * 3.999)]);
  for (let i = 0; i < 20; i++) { const D = r3(N - 0.014 + los() * 0.05); if (Math.abs(D - nastawa) > 0.0035) return { D, nastawa }; }
  return { D: r3(N + 0.012), nastawa };
}
