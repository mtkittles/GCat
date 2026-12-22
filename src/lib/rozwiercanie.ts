/* Rozwiertak i wytaczadło (raport 01–09, E7c: karty 04.13–04.14). Granice H7, naddatek i warstwa przy przesuniętej osi,
   czas cykli G85/G86, etapy G76, nastawa głowicy. Wartości przykładowe opisują karty; dane narzędzia — katalog producenta. */

/** IT7 [µm] w przedziałach ISO 286 (powyżej dolnej granicy do górnej włącznie), do 50 mm */
export const IT7: readonly [number, number, number][] = [[0, 3, 10], [3, 6, 12], [6, 10, 15], [10, 18, 18], [18, 30, 21], [30, 50, 25]];

/** Granice otworu H7: dolna odchyłka 0, górna = IT7. Przedział wybiera wymiar nominalny (10 należy do „powyżej 6 do 10”). */
export function granicaH7(D: number) {
  const w = IT7.find(([lo, hi]) => D > lo && D <= hi);
  if (!w) throw new Error(`Brak przedziału IT7 dla ${D} mm`);
  return { min: D, max: Math.round((D + w[2] / 1000) * 1e6) / 1e6, it: w[2] };
}

/** Odczyt względem granic liczbowych [µm poza granicą]; bez niepewności i reguły decyzyjnej to nie jest ocena zgodności. */
export function wzgledemGranic(odczyt: number, g: { min: number; max: number }) {
  const um = (x: number) => Math.round(x * 1e6) / 1e3;
  if (odczyt > g.max) return { stan: "ponad" as const, um: um(odczyt - g.max) };
  if (odczyt < g.min) return { stan: "pod" as const, um: um(g.min - odczyt) };
  return { stan: "w" as const, um: 0 };
}

/** Sprawdzian tłoczkowy graniczny (idealny): przechodni o średnicy dolnej granicy, nieprzechodni — górnej. Tolerancje sprawdzianu pomija. */
export function sprawdzian(d: number, g: { min: number; max: number }) {
  const przechodni = d >= g.min, nieprzechodni = d > g.max;
  return { przechodni, nieprzechodni, wynik: przechodni && !nieprzechodni ? "dobry" as const : !przechodni ? "za mały" as const : "za duży" as const };
}

/** Naddatek na średnicy a i na stronę a/2 przy wspólnej osi */
export const naddatek = (D: number, d: number) => ({ a: Math.round((D - d) * 1e6) / 1e6, a2: Math.round(((D - d) / 2) * 1e6) / 1e6 });

/** Warstwa promieniowa pod kątem th (rad, 0 — w stronę przesunięcia osi otworu wstępnego o e): R − odległość do okręgu d */
export function warstwa(D: number, d: number, e: number, th: number) {
  const r = d / 2;
  return D / 2 - (e * Math.cos(th) + Math.sqrt(r * r - e * e * Math.sin(th) ** 2));
}
/** Najcieńsza i najgrubsza warstwa przy przesunięciu e; ujemna — po tej stronie brakuje materiału */
const r6 = (x: number) => Math.round(x * 1e6) / 1e6 + 0;
export const warstwaZakres = (D: number, d: number, e: number) => ({ min: r6((D - d) / 2 - e), max: r6((D - d) / 2 + e) });

/** Wiersz „all materials” katalogu Hartner (Reamers 2025): naddatek na średnicy [mm] dla D do granicy włącznie */
export const HARTNER: readonly { do: number; od: number; dla: number }[] = [
  { do: 6, od: 0.1, dla: 0.2 }, { do: 10, od: 0.2, dla: 0.2 }, { do: 16, od: 0.2, dla: 0.3 }, { do: 25, od: 0.3, dla: 0.3 }, { do: 40, od: 0.3, dla: 0.4 },
];
export const naddatekHartner = (D: number) => HARTNER.find((w) => D <= w.do) ?? null;

/** Prędkość skrawania [m/min] dla średnicy D [mm] i obrotów n [obr/min] */
export const vc = (D: number, n: number) => (Math.PI * D * n) / 1000;
export const obroty = (vcm: number, D: number) => (1000 * vcm) / (Math.PI * D);

export interface Ruch { z0: number; z1: number; typ: "posuw" | "szybko" | "stop"; }
/** Ruchy w osi Z cyklu G85/G86 od poziomu początkowego do powrotu (G98 — poziom początkowy, G99 — R) */
export function ruchyWytaczania(kod: 85 | 86, start: number, R: number, Z: number, g98: boolean): Ruch[] {
  const koniec = g98 ? start : R, out: Ruch[] = [{ z0: start, z1: R, typ: "szybko" }, { z0: R, z1: Z, typ: "posuw" }];
  if (kod === 85) { out.push({ z0: Z, z1: R, typ: "posuw" }); if (g98 && start !== R) out.push({ z0: R, z1: start, typ: "szybko" }); }
  else { out.push({ z0: Z, z1: Z, typ: "stop" }, { z0: Z, z1: koniec, typ: "szybko" }); }
  return out;
}
/** Czas ruchów na posuwie [s] przy F [mm/min], bez przyspieszeń */
export const czasPosuwu = (ruchy: Ruch[], F: number) => (ruchy.filter((m) => m.typ === "posuw").reduce((a, m) => a + Math.abs(m.z1 - m.z0), 0) / F) * 60;

export interface EtapG76 { n: number; opis: string; x0: number; z0: number; x1: number; z1: number; typ: "szybko" | "posuw" | "orientacja" | "odsuniecie"; }
/** Etapy G76 na frezarce (FANUC 0i-D, rozdz. 5.1): x — przesunięcie osi narzędzia od osi otworu w kierunku odsunięcia [mm] */
export function etapyG76(start: number, R: number, Z: number, Q: number, g98: boolean): EtapG76[] {
  const wr = g98 ? start : R;
  return [
    { n: 1, opis: "ruch szybki do R", x0: 0, z0: start, x1: 0, z1: R, typ: "szybko" },
    { n: 2, opis: "wytaczanie na posuwie do Z", x0: 0, z0: R, x1: 0, z1: Z, typ: "posuw" },
    { n: 3, opis: "orientacja wrzeciona", x0: 0, z0: Z, x1: 0, z1: Z, typ: "orientacja" },
    { n: 4, opis: `odsunięcie o Q = ${String(Q).replace(".", ",")} mm`, x0: 0, z0: Z, x1: Q, z1: Z, typ: "odsuniecie" },
    { n: 5, opis: g98 ? "wyjazd szybki do poziomu początkowego (G98)" : "wyjazd szybki do R (G99)", x0: Q, z0: Z, x1: Q, z1: wr, typ: "szybko" },
    { n: 6, opis: "powrót na oś i start wrzeciona", x0: Q, z0: wr, x1: 0, z1: wr, typ: "odsuniecie" },
  ];
}
/** Luz między wierzchołkiem płytki a ścianką po odsunięciu; ujemny — płytka wchodzi w ściankę (zły kierunek) */
export const luzPoOdsunieciu = (Q: number, odScianki: boolean) => (odScianki ? Q : -Q);

/** Nastawa głowicy CoroBore 825: obrót skali = 0,25 mm promieniowo, 50 działek; noniusz dzieli działkę na 5 */
export function nastawa(dzialki: number, skokObrotu = 0.25, dzialek = 50) {
  const dr = (skokObrotu * dzialki) / dzialek;
  return { dr: Math.round(dr * 1e6) / 1e6, dD: Math.round(2 * dr * 1e6) / 1e6 };
}
