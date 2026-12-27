/*
  Tolerancje i pasowania ISO 286 (audyt, paczka 6b, 2026-12-27): odchyłki graniczne z tolerancji normalnych i odchyłek podstawowych,
  wymiary graniczne, luz i wcisk. Tablice według PN-EN ISO 286-1:2011 (tabl. 1–5) dla wymiarów od 1 do 500 mm; zakres klas z ISO 286-2.
  Odchyłki w µm, wymiary w mm. Nazwy z normy: przedział tolerancji (dawniej pole), oznaczenie tolerancji (H7, dawniej klasa).
  Używają: artykuł proces-technologiczny/tolerancje-iso-286 i /kalkulator/pasowania. Test: tests/pasowania.test.ts.
*/
/** Górne granice podprzedziałów; wymiar graniczny należy do niższego (30 to „powyżej 24 do 30”). */
export const PODPRZEDZIALY = [3, 6, 10, 14, 18, 24, 30, 40, 50, 65, 80, 100, 120, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500] as const;
/** Przedziały główne: dla nich podane są tolerancje normalne i większość odchyłek. */
export const PRZEDZIALY = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500] as const;

/** Tolerancje normalne IT4…IT14, µm; kolumny jak PRZEDZIALY. */
export const IT: Record<number, readonly number[]> = {
  4: [3, 4, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20],
  5: [4, 5, 6, 8, 9, 11, 13, 15, 18, 20, 23, 25, 27],
  6: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
  7: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
  8: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
  9: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155],
  10: [40, 48, 58, 70, 84, 100, 120, 140, 160, 185, 210, 230, 250],
  11: [60, 75, 90, 110, 130, 160, 190, 220, 250, 290, 320, 360, 400],
  12: [100, 120, 150, 180, 210, 250, 300, 350, 400, 460, 520, 570, 630],
  13: [140, 180, 220, 270, 330, 390, 460, 540, 630, 720, 810, 890, 970],
  14: [250, 300, 360, 430, 520, 620, 740, 870, 1000, 1150, 1300, 1400, 1550],
};

/*
  Odchyłka podstawowa wałka, wartość bezwzględna w µm. Litery a–g leżą poniżej wymiaru nominalnego (es = −wartość),
  k–x powyżej (ei = +wartość). Wiersz ma 13 wartości (PRZEDZIALY) albo 25 (PODPRZEDZIALY); 0 w wierszu t: litery nie ma do 24 mm.
*/
const PONIZEJ: Record<string, readonly number[]> = {
  a: [270, 270, 280, 290, 290, 300, 300, 310, 320, 340, 360, 380, 410, 460, 520, 580, 660, 740, 820, 920, 1050, 1200, 1350, 1500, 1650],
  b: [140, 140, 150, 150, 150, 160, 160, 170, 180, 190, 200, 220, 240, 260, 280, 310, 340, 380, 420, 480, 540, 600, 680, 760, 840],
  c: [60, 70, 80, 95, 95, 110, 110, 120, 130, 140, 150, 170, 180, 200, 210, 230, 240, 260, 280, 300, 330, 360, 400, 440, 480],
  d: [20, 30, 40, 50, 65, 80, 100, 120, 145, 170, 190, 210, 230],
  e: [14, 20, 25, 32, 40, 50, 60, 72, 85, 100, 110, 125, 135],
  f: [6, 10, 13, 16, 20, 25, 30, 36, 43, 50, 56, 62, 68],
  g: [2, 4, 5, 6, 7, 9, 10, 12, 14, 15, 17, 18, 20],
  h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};
const POWYZEJ: Record<string, readonly number[]> = {
  k: [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5],
  m: [2, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23],
  n: [4, 8, 10, 12, 15, 17, 20, 23, 27, 31, 34, 37, 40],
  p: [6, 12, 15, 18, 22, 26, 32, 37, 43, 50, 56, 62, 68],
  r: [10, 15, 19, 23, 23, 28, 28, 34, 34, 41, 43, 51, 54, 63, 65, 68, 77, 80, 84, 94, 98, 108, 114, 126, 132],
  s: [14, 19, 23, 28, 28, 35, 35, 43, 43, 53, 59, 71, 79, 92, 100, 108, 122, 130, 140, 158, 170, 190, 208, 232, 252],
  t: [0, 0, 0, 0, 0, 0, 41, 48, 54, 66, 75, 91, 104, 122, 134, 146, 166, 180, 196, 218, 240, 268, 294, 330, 360],
  u: [18, 23, 28, 33, 33, 41, 48, 60, 70, 87, 102, 124, 144, 170, 190, 210, 236, 258, 284, 315, 350, 390, 435, 490, 540],
  x: [20, 28, 34, 40, 45, 54, 64, 80, 97, 122, 146, 178, 210, 248, 280, 310, 350, 385, 425, 475, 525, 590, 660, 740, 820],
};
/** Litery j i J nie mają jednej odchyłki podstawowej: norma podaje dolną (wałek) i górną (otwór) osobno dla klas. */
const J_WALEK: Record<number, readonly number[]> = {
  5: [2, 2, 2, 3, 4, 5, 7, 9, 11, 13, 16, 18, 20], 6: [2, 2, 2, 3, 4, 5, 7, 9, 11, 13, 16, 18, 20], 7: [4, 4, 5, 6, 8, 10, 12, 15, 18, 21, 26, 28, 32],
};
const J_OTWOR: Record<number, readonly number[]> = {
  6: [2, 5, 5, 6, 8, 10, 13, 16, 18, 22, 25, 29, 33], 7: [4, 6, 8, 10, 12, 14, 18, 22, 26, 30, 36, 39, 43], 8: [6, 10, 12, 15, 20, 24, 28, 34, 41, 47, 55, 60, 66],
};

const zakres = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** Klasy dostępne dla litery: tylko takie, które ISO 286-2 podaje w tablicach. */
export const KLASY: Record<"otwor" | "walek", Record<string, number[]>> = {
  otwor: { A: zakres(9, 13), B: zakres(8, 13), C: zakres(8, 13), D: zakres(6, 13), E: zakres(5, 10), F: zakres(5, 10), G: zakres(5, 10), H: zakres(5, 14), JS: zakres(5, 14), J: [6, 7, 8], K: zakres(5, 8), M: zakres(5, 8), N: zakres(5, 9), P: zakres(5, 9), R: zakres(5, 9), S: zakres(5, 9), T: zakres(5, 8), U: zakres(5, 9), X: zakres(5, 9) },
  walek: { a: zakres(9, 13), b: zakres(8, 13), c: zakres(8, 12), d: zakres(5, 13), e: zakres(5, 10), f: zakres(5, 10), g: zakres(5, 10), h: zakres(5, 14), js: zakres(5, 14), j: [5, 6, 7], k: zakres(5, 7), m: zakres(5, 8), n: zakres(5, 8), p: zakres(5, 8), r: zakres(5, 8), s: zakres(5, 8), t: zakres(5, 8), u: zakres(5, 8), x: zakres(5, 8) },
};
export type Rodzaj = "otwor" | "walek";
export interface Symbol286 { co: Rodzaj; lit: string; kl: number }

/** „H7”, „js6” → litera i klasa; null, gdy zapis nie istnieje w tablicach. */
export function rozbij(t: string): Symbol286 | null {
  const m = /^\s*([A-Za-z]{1,2})\s*(\d{1,2})\s*$/.exec(t);
  if (!m) return null;
  const kl = Number(m[2]), js = m[1].toLowerCase() === "js", lit = js ? (m[1][0] === "J" ? "JS" : "js") : m[1];
  const co: Rodzaj = lit === lit.toUpperCase() ? "otwor" : "walek";
  return KLASY[co][lit]?.includes(kl) ? { co, lit, kl } : null;
}
export const zapis = (s: Symbol286) => `${s.lit}${s.kl}`;

const nr = (D: number, t: readonly number[]) => t.findIndex((g) => D <= g);
/** Przedział główny wymiaru: [powyżej, do]. */
export function przedzial(D: number): [number, number] { const i = nr(D, PRZEDZIALY); return [i ? PRZEDZIALY[i - 1] : 0, PRZEDZIALY[i]]; }
export function podprzedzial(D: number): [number, number] { const i = nr(D, PODPRZEDZIALY); return [i ? PODPRZEDZIALY[i - 1] : 0, PODPRZEDZIALY[i]]; }
const zWiersza = (w: readonly number[], D: number) => w[nr(D, w.length === 25 ? PODPRZEDZIALY : PRZEDZIALY)];
/** Tolerancja normalna, µm. */
export const it = (D: number, kl: number) => zWiersza(IT[kl], D);

/** Dlaczego symbolu nie ma dla tego wymiaru; null = jest. */
export function brakSymbolu(D: number, s: Symbol286): string | null {
  if (!(D >= 1 && D <= 500)) return "Tablice obejmują wymiary od 1 do 500 mm.";
  const l = s.lit.toLowerCase();
  if (D <= 1 && (l === "a" || l === "b" || (s.lit === "N" && s.kl > 8))) return `Litery ${s.lit} norma nie przewiduje dla wymiarów do 1 mm.`;
  if (l === "t" && D <= 24) return `Litera ${s.lit} zaczyna się powyżej 24 mm. Do 24 mm norma podaje ${s.lit === "T" ? "U" : "u"}.`;
  return null;
}
export interface Odchylki {
  /** górna (ES, es) i dolna (EI, ei), µm */ g: number; d: number;
  /** tolerancja, µm */ T: number;
  /** która z nich pochodzi z litery; przy js obie leżą po połowie tolerancji */ podst: "g" | "d" | "js";
  /** poprawka Δ dodana do odchyłki otworu, µm */ delta?: number;
}
const N = (v: number) => v + 0 || 0; // bez −0

/** Odchyłki graniczne dla wymiaru i symbolu. Wynik ma sens, gdy brakSymbolu() zwraca null. */
export function odchylki(D: number, s: Symbol286): Odchylki {
  const T = it(D, s.kl), l = s.lit.toLowerCase();
  if (l === "js") return { g: T / 2, d: -T / 2, T, podst: "js" };
  if (s.co === "walek") {
    if (s.lit === "j") { const ei = -zWiersza(J_WALEK[s.kl], D); return { g: ei + T, d: ei, T, podst: "d" }; }
    if (l in PONIZEJ) { const es = N(-zWiersza(PONIZEJ[l], D)); return { g: es, d: es - T, T, podst: "g" }; }
    const ei = zWiersza(POWYZEJ[l], D);
    return { g: ei + T, d: ei, T, podst: "d" };
  }
  if (s.lit === "J") { const ES = zWiersza(J_OTWOR[s.kl], D); return { g: ES, d: ES - T, T, podst: "g" }; }
  if (l in PONIZEJ) { const EI = zWiersza(PONIZEJ[l], D); return { g: EI + T, d: EI, T, podst: "d" }; }
  // otwory K–X: odchyłka wałka ze znakiem minus i poprawka Δ = ITn − IT(n−1), powyżej 3 mm: K, M, N do IT8, P–X do IT7
  const z = -zWiersza(POWYZEJ[l], D), maDelte = D > 3 && s.kl <= ("kmn".includes(l) ? 8 : 7);
  if (l === "n" && s.kl > 8 && D > 3) return { g: 0, d: -T, T, podst: "g" };
  const delta = maDelte ? T - it(D, s.kl - 1) : 0;
  let ES = z + delta;
  if (s.lit === "M" && s.kl === 6 && D > 250 && D <= 315) ES = -9; // wyjątek zapisany w normie pod tablicą 2
  return { g: N(ES), d: ES - T, T, podst: "g", ...(delta ? { delta } : {}) };
}

const mm = (v: number) => Math.round(v * 1e6) / 1e6;
/** Wymiary graniczne, mm. */
export const granice = (D: number, o: Pick<Odchylki, "g" | "d">) => ({ max: mm(D + o.g / 1000), min: mm(D + o.d / 1000) });

export type RodzajPasowania = "luźne" | "mieszane" | "ciasne";
export interface Pasowanie { otw: Odchylki; wal: Odchylki; /** luz graniczny, µm; ujemny oznacza wcisk */ Lmax: number; Lmin: number; rodzaj: RodzajPasowania; /** tolerancja pasowania, µm */ Tp: number }
export function rodzajPasowania(Lmax: number, Lmin: number): RodzajPasowania { return Lmin >= 0 ? "luźne" : Lmax > 0 ? "mieszane" : "ciasne"; }
export function pasowanie(D: number, otw: Symbol286, wal: Symbol286): Pasowanie {
  const o = odchylki(D, otw), w = odchylki(D, wal), Lmax = o.g - w.d, Lmin = o.d - w.g;
  return { otw: o, wal: w, Lmax, Lmin, rodzaj: rodzajPasowania(Lmax, Lmin), Tp: o.T + w.T };
}
/** Układ, w którym zapisano pasowanie. */
export const uklad = (otw: Symbol286, wal: Symbol286) => (otw.lit === "H" ? "stały otwór" : wal.lit === "h" ? "stały wałek" : "poza układami");

/** Pasowania z otworem H, od których zaczyna się wybór (ISO 286-1:2010, p. 5.4), od najluźniejszego. Opis: rodzaj wychodzi z rachunku. */
export const TYPOWE = ["H11/c11", "H9/e8", "H8/f7", "H7/g6", "H8/h7", "H7/h6", "H7/js6", "H7/k6", "H7/n6", "H7/p6", "H7/r6", "H7/s6"] as const;
export function paraZ(t: string): [Symbol286, Symbol286] | null { const [a, b] = t.split("/"), o = rozbij(a ?? ""), w = rozbij(b ?? ""); return o?.co === "otwor" && w?.co === "walek" ? [o, w] : null; }

/* ── wałek wygięty: pomiar dwupunktowy a powłoka (znak Ⓔ) ── */
/** Średnica najmniejszego walca, w którym mieści się wałek o średnicy `d` w każdym przekroju i odchyłce prostoliniowości osi `f` [mm]. */
export const powloka = (d: number, f: number) => mm(d + f);
export interface OcenaPowloki { dwaPunkty: boolean; powloka: boolean; /** zgodny z zapisem bez Ⓔ i z Ⓔ */ bezE: boolean; zE: boolean }
export function ocenWalek(d: number, f: number, g: { min: number; max: number }): OcenaPowloki {
  const dwa = d >= g.min - 1e-9 && d <= g.max + 1e-9, pow = powloka(d, f) <= g.max + 1e-9;
  return { dwaPunkty: dwa, powloka: pow, bezE: dwa, zE: dwa && pow };
}

/* ── ćwiczenie: odczyt z tablicy i wymiary graniczne ── */
export interface Zadanie286 { D: number; s: Symbol286 }
const DO_CW = { otwor: ["H7", "H8", "G7", "F8"], walek: ["f7", "g6", "h6", "h7", "k6", "n6", "p6"] } as const, WYMIARY = [8, 12, 16, 20, 25, 32, 40, 50, 60, 75];
export function losujZadanie286(poprz: Zadanie286 | null, los: () => number = Math.random): Zadanie286 {
  const wez = <X,>(t: readonly X[]) => t[Math.min(t.length - 1, Math.floor(los() * t.length))];
  for (let i = 0; i < 40; i++) {
    const s = rozbij(wez(DO_CW[los() < 0.4 ? "otwor" : "walek"]))!, D = wez(WYMIARY);
    if (!poprz || (poprz.D !== D && zapis(poprz.s) !== zapis(s))) return { D, s };
  }
  return { D: 40, s: rozbij("g6")! };
}
export type Pomylka286 = "puste" | "zamiana" | "strona" | "znak" | "przecinek" | "przedzial" | "gorny" | "dolny" | "inne";
export const liczbaZ = (t: string) => { const x = t.trim().replace(/−/g, "-").replace(",", "."); return /^[+-]?\d+(\.\d+)?$/.test(x) ? Number(x) : null; };
/** Ocena dwóch wpisanych wymiarów granicznych; podpowiedź mówi, skąd wzięła się pomyłka. */
export function ocenGranice(tg: string, td: string, { D, s }: Zadanie286): Pomylka286 | "ok" {
  const g = liczbaZ(tg), d = liczbaZ(td), o = odchylki(D, s), w = granice(D, o), r = (a: number, b: number) => Math.abs(a - b) < 5e-7;
  if (g === null || d === null) return "puste";
  const para = (a: number, b: number) => r(g, mm(D + a / 1000)) && r(d, mm(D + b / 1000));
  if (r(g, w.max) && r(d, w.min)) return "ok";
  if (r(g, w.min) && r(d, w.max)) return "zamiana";
  if (r(g, mm(D + o.g / 100)) || r(d, mm(D + o.d / 100))) if ((o.g === 0 || r(g, mm(D + o.g / 100))) && (o.d === 0 || r(d, mm(D + o.d / 100)))) return "przecinek";
  if (o.podst === "g" ? para(o.g + o.T, o.g) : para(o.d, o.d - o.T)) return "strona";
  if (para(-o.d, -o.g)) return "znak";
  for (const x of WYMIARY.concat([5, 100])) { const q = odchylki(x, s); if (para(q.g, q.d) && (q.g !== o.g || q.d !== o.d)) return "przedzial"; }
  if (r(d, w.min)) return "gorny";
  if (r(g, w.max)) return "dolny";
  return "inne";
}
