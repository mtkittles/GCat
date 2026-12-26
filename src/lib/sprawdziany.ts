/*
  Sprawdziany graniczne (audyt, paczka 5b, 2026-12-26): wymiary stron przechodniej (GO) i nieprzechodniej (NO-GO) według ISO 1938-1:2015,
  wynik sprawdzenia i decyzja. Długości w mm, stałe sprawdzianu w µm. Rysuje: components/fig-czujniki.tsx.
*/
const r3 = (v: number) => Math.round(v * 1e4) / 1e4;

/** Stałe dla IT7 w przedziale 18–30 mm: z, y (tabl. 8), α = 0, H = IT3 dla tłoczka walcowego i sprawdzianu szczękowego (tabl. 6). */
export const STALE_IT7 = { T: 21, z: 3, y: 3, alfa: 0, H: 4 } as const;
export interface Granice { min: number; max: number }
/** Przykład w artykule: otwór ⌀26 H7 i wałek ⌀26 h7. */
export const OTWOR: Granice = { min: 26, max: 26.021 }, WALEK: Granice = { min: 25.979, max: 26 };

/** Pola sprawdzianu do otworu: środek i granice strony GO, granica zużycia GO, strona NO-GO. */
export function tloczkowy(g: Granice, s: { z: number; y: number; alfa: number; H: number } = STALE_IT7) {
  const u = 1e-3, go = g.min + s.z * u, no = g.max - s.alfa * u, h = (s.H * u) / 2;
  return { go: r3(go), goMin: r3(go - h), goMax: r3(go + h), zuzycie: r3(g.min + s.alfa * u - s.y * u), no: r3(no), noMin: r3(no - h), noMax: r3(no + h) };
}
/** To samo dla wałka: GO leży przy górnej granicy, NO-GO przy dolnej. */
export function szczekowy(g: Granice, s: { z: number; y: number; alfa: number; H: number } = STALE_IT7) {
  const u = 1e-3, go = g.max - s.z * u, no = g.min + s.alfa * u, h = (s.H * u) / 2;
  return { go: r3(go), goMin: r3(go - h), goMax: r3(go + h), zuzycie: r3(g.max - s.alfa * u + s.y * u), no: r3(no), noMin: r3(no - h), noMax: r3(no + h) };
}

export type Co = "otwor" | "walek" | "gwintW" | "gwintZ";
export type Decyzja = "dobra" | "poprawka" | "brak";
/** Co znaczy para wyników. NO-GO przechodzi: zebrano za dużo materiału. GO nie przechodzi: materiału jest za dużo. */
export const decyzja = (go: boolean, no: boolean): Decyzja => (no ? "brak" : go ? "dobra" : "poprawka");
/** Wynik obu stron dla wymiaru `d` przy sprawdzianie o wymiarach `go` i `no`. */
export const wynikStron = (co: "otwor" | "walek", d: number, s: { go: number; no: number }) => (co === "otwor" ? { go: d >= s.go - 1e-9, no: d > s.no + 1e-9 } : { go: d <= s.go + 1e-9, no: d < s.no - 1e-9 });

/** Gwint M10 × 1,5: granice średnicy podziałowej 6H i 6g oraz średnica wewnętrzna D1 (ISO 965-2). */
export const M10 = { P: 1.5, D: 10, D1: [8.376, 8.676], D2: [9.026, 9.206], d2: [8.862, 8.994] } as const;
/** Najwięcej obrotów, na jakie może wejść strona NO-GO sprawdzianu gwintu. */
export const OBROTY_NO = 2;

/** Losowe zadanie: rodzaj części i para wyników, inne niż poprzednie. */
export function losujZadanie(poprz: { co: Co; go: boolean; no: boolean } | null, los: () => number = Math.random) {
  const CO: Co[] = ["otwor", "walek", "gwintW", "gwintZ"], PARY: [boolean, boolean][] = [[true, false], [false, false], [true, true]];
  for (let i = 0; i < 30; i++) { const co = CO[Math.floor(los() * 3.999)], [go, no] = PARY[Math.floor(los() * 2.999)]; if (!poprz || poprz.co !== co || poprz.go !== go || poprz.no !== no) return { co, go, no }; }
  return { co: "otwor" as Co, go: true, no: false };
}

/* ── kształt do rysunków: długości i grubości przyjęte, oznaczenie czerwone i krótsza strona nieprzechodnia ze źródeł ── */
export const SPRAWDZIAN = {
  zrodla: ["iso-1938-1-saso", "is-3455-1971", "hoffmann-sprawdzian-h7", "hoffmann-486100"],
  go: 30, no: 14, szyjka: 5, uchwyt: 66, dUchwytu: 15,
  gwintGo: 15, gwintNo: 6, sciecie: 0.22,
  szczeka: 11, gardlo: 30,
  pierscien: 30, pierscienGo: 12, pierscienNo: 6,
} as const;

/** Zarys gwintu jako łamana [położenie wzdłuż osi, głębokość od średnicy zewnętrznej]: wierzchołek P/8, boki 60°, dno P/4 (ISO 68-1); `sc` ścina wierzchołek. */
export function lamanaGwintu(P: number, L: number, sc = 0): [number, number][] {
  const h = 0.541266 * P, t = Math.tan(Math.PI / 6), w = P / 16 + sc * t, b = P / 2 - P / 8, pkt: [number, number][] = [];
  for (let i = 0; i * P < L; i++) { const o = i * P + P / 2; pkt.push([o - w, sc], [o + w, sc], [o + b, h], [o + P - b, h]); }
  return pkt.filter(([a]) => a <= L + 1e-9);
}
/** Ścieżka gwintowanego tłoczka (oś pozioma, czoło w 0) albo jednej strony pierścienia w przekroju (oś pionowa, od dołu w górę). */
export function sciezkaGwintu({ d, P, L, sc, X, Y, pierscien }: { d: number; P: number; L: number; sc: number; X: (v: number) => number; Y: (v: number) => number; pierscien?: { R: number; zn: 1 | -1 } }): string {
  const z = lamanaGwintu(P, L, sc), p = (a: number, b: number, i: number) => `${i ? "L" : "M"}${X(a)} ${Y(b)}`;
  if (pierscien) { const { R } = pierscien, f = z.map(([a, g]) => [d / 2 - g, -a] as const); return [[R, 0] as const, [d / 2, 0] as const, ...f, [f[f.length - 1][0], -L] as const, [R, -L] as const].map(([a, b], i) => p(a, b, i)).join("") + "Z"; }
  const g: (readonly [number, number])[] = [[0, -d / 2 + 0.541266 * P], ...z.map(([a, q]) => [a, -d / 2 + q] as const), [L, -d / 2 + 0.541266 * P]];
  // dolny zarys przesunięty o pół skoku, jak na linii śrubowej
  const dol = lamanaGwintu(P, L + P / 2, sc).map(([a, q]) => [a - P / 2, d / 2 - q] as const).filter(([a]) => a >= 0 && a <= L);
  return [...g, [L, d / 2 - 0.541266 * P] as const, ...dol.reverse(), [0, d / 2 - 0.541266 * P] as const].map(([a, b], i) => p(a, b, i)).join("") + "Z";
}
