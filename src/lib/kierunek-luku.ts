/*
  Kierunek łuku na tokarce (lekcja T3.3). Widok od strony osi Y+: Z w prawo, X w górę, głowica za osią obrotu.
  Przykład: stopień ⌀30 → ⌀50 na Z−30 z promieniem 4 mm w narożu wklęsłym i na krawędzi. Współrzędne [z, promień] w mm.
*/
export type Pkt = [number, number];
export type Naroze = "wklesle" | "wypukle";
export type Ruch = "do-uchwytu" | "od-uchwytu";
export type Kod = "G02" | "G03";
export const STOPIEN = { r1: 15, r2: 25, z: -30, R: 4 };

const { r1, r2, z, R } = STOPIEN;
/** początek i koniec łuku przy ruchu w stronę uchwytu, środek łuku z rysunku i róg, w którym leży drugi możliwy środek */
const LUK: Record<Naroze, { a: Pkt; b: Pkt; srodek: Pkt; rog: Pkt }> = {
  wklesle: { a: [z + R, r1], b: [z, r1 + R], srodek: [z + R, r1 + R], rog: [z, r1] },
  wypukle: { a: [z, r2 - R], b: [z - R, r2], srodek: [z - R, r2 - R], rog: [z, r2] },
};

/** kierunek obiegu z iloczynu wektorowego: ujemny = zgodnie z ruchem wskazówek zegara (Z w prawo, X w górę) */
const kierunek = (a: Pkt, b: Pkt, s: Pkt): Kod => ((a[0] - s[0]) * (b[1] - s[1]) - (a[1] - s[1]) * (b[0] - s[0]) < 0 ? "G02" : "G03");

export interface LukT { a: Pkt; b: Pkt; srodek: Pkt; kod: Kod; blok: string; dobrze: boolean; skutek: "zgodny" | "zostaje" | "wcina" }
export const poprawnyKod = (n: Naroze, ruch: Ruch): Kod => { const l = LUK[n]; return ruch === "do-uchwytu" ? kierunek(l.a, l.b, l.srodek) : kierunek(l.b, l.a, l.srodek); };

const adres = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));
/** Łuk, który powstanie po zapisaniu `kod`: ten sam początek, koniec i promień, a środek po stronie wynikającej z kierunku. */
export function luk(n: Naroze, ruch: Ruch, kod: Kod): LukT {
  const l = LUK[n], [a, b] = ruch === "do-uchwytu" ? [l.a, l.b] : [l.b, l.a], dobrze = kod === poprawnyKod(n, ruch);
  return { a, b, srodek: dobrze ? l.srodek : l.rog, kod, dobrze, blok: `${kod} X${adres(2 * b[1])} Z${adres(b[0])} R${adres(R)}`, skutek: dobrze ? "zgodny" : n === "wklesle" ? "zostaje" : "wcina" };
}

/** punkty łuku co kilka stopni, krótszą drogą (90°) */
export function punktyLuku(l: Pick<LukT, "a" | "b" | "srodek">, n = 24): Pkt[] {
  const k = (p: Pkt) => Math.atan2(p[1] - l.srodek[1], p[0] - l.srodek[0]), k0 = k(l.a);
  let d = k(l.b) - k0; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
  return Array.from({ length: n + 1 }, (_, i) => { const t = k0 + (d * i) / n; return [l.srodek[0] + R * Math.cos(t), l.srodek[1] + R * Math.sin(t)]; });
}

/** Zarys stopnia od czoła (prawa strona) do uchwytu, z łukami z rysunku. */
export const konturStopnia = (zp: number, zl: number): Pkt[] => {
  const w = LUK.wklesle, y = LUK.wypukle;
  return [[zp, r1], ...punktyLuku({ a: w.a, b: w.b, srodek: w.srodek }), ...punktyLuku({ a: y.a, b: y.b, srodek: y.srodek }), [zl, r2]];
};

/**
 * Promień, który zostaje na przedmiocie, gdy po łuku o promieniu R porusza się punkt P noża z narożem rε, a korekcja jest wyłączona.
 * Środek naroża jest przesunięty względem P o stały wektor, więc też zakreśla łuk o promieniu R. Powierzchnia leży o rε dalej.
 */
export const promienBezKorekcji = (n: Naroze, promien: number, re: number) => (n === "wklesle" ? promien + re : Math.max(0, promien - re));
