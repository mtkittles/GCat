/*
  Narost na ostrzu (raport 01–09, 07.L05): poglądowy cykl i profil powierzchni, rozkład naprężeń na natarciu.
  Cykl jest schematem, a nie pomiarem: wielkość narostu 0–1, częstotliwość podaje użytkownik.
*/
export type Tryb = "brak" | "stabilny" | "niestabilny";
export const CYKLI = 5;
export const ETAPY: { od: number; n: string; opis: string }[] = [
  { od: 0, n: "bez narostu", opis: "Skrawa krawędź płytki. Powierzchnia leży na linii pierwotnego zarysu." },
  { od: 0.12, n: "pierwsze przywieranie", opis: "Cienka warstwa materiału przedmiotu zostaje na natarciu przy krawędzi." },
  { od: 0.3, n: "wzrost", opis: "Kolejne warstwy odkładają się na poprzednich. Narost zaczyna wystawać przed krawędź." },
  { od: 0.6, n: "skrawanie z narostem", opis: "Narost przejmuje część pracy krawędzi. Zmienia się kąt natarcia i głębokość skrawania." },
  { od: 0.88, n: "oderwanie", opis: "Narost odpada. Część odpływa z wiórem, część może zostać na powierzchni." },
];
const AMP = [1, 0.72, 1.12, 0.85, 0.95];
const gladko = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
/** Numer etapu 0–4 w chwili `c` (w cyklach). Stabilny narost rośnie raz i zostaje, więc nie ma etapu oderwania. */
export function etap(tryb: Tryb, c: number): number {
  if (tryb === "brak") return 0;
  const u = tryb === "stabilny" ? Math.min(c, 0.7) : c % 1; let i = 0;
  while (i < 4 && u >= ETAPY[i + 1].od) i++;
  return i;
}
/** Wielkość narostu: 0 — brak, 1 — typowa dla schematu. */
export function wielkosc(tryb: Tryb, c: number): number {
  if (tryb === "brak" || c <= 0) return 0;
  if (tryb === "stabilny") return c < 0.6 ? gladko((c - 0.12) / 0.48) : 1 + 0.05 * Math.sin((c - 0.6) * 9);
  const u = c % 1, A = AMP[Math.floor(c) % AMP.length];
  return u < 0.88 ? A * gladko((u - 0.12) / 0.48) : A * (1 - gladko((u - 0.88) / 0.05));
}
/** Cząstki pozostawione na powierzchni po oderwaniu: chwile (w cyklach) i wysokość. */
export const CZASTKI: [number, number][] = Array.from({ length: CYKLI }, (_, k) => [[k + 0.93, 0.5], [k + 0.97, 0.3]] as [number, number][]).flat();
/** Odchyłka powierzchni od linii teoretycznej: dodatnia w głąb materiału, ujemna nad linią; 1 = zagłębienie przy typowym naroście. */
export function profil(tryb: Tryb, c: number): number {
  let z = wielkosc(tryb, c);
  if (tryb === "niestabilny") for (const [k, h] of CZASTKI) z -= h * Math.max(0, 1 - Math.abs(c - k) / 0.018);
  return z;
}
/** Droga skrawania [mm] na jeden cykl: vc [m/min], f [1/s]. */
export const drogaCyklu = (vc: number, f: number) => (vc * 1000) / 60 / f;

/* ───────────── prędkość ───────────── */
/** Kształt zależności narostu od prędkości (oś bez liczb): rośnie, osiąga szczyt i zanika. `v` 0–1. */
export const narostOdPredkosci = (v: number) => (v <= 0 ? 0 : Math.exp(-(Math.log(v / 0.26) ** 2) / (2 * 0.42 ** 2)));

/* ───────────── model Zoreva ───────────── */
/** Naprężenie normalne w odległości x/L od krawędzi, w jednostkach wytrzymałości na ścinanie k. */
export const sigma = (x: number, s0: number, z = 2) => s0 * Math.pow(Math.max(0, 1 - x), z);
/** Naprężenie styczne: w strefie przylegania równe k (= 1), dalej μ · σ. */
export const tau = (x: number, s0: number, mi: number, z = 2) => Math.min(1, mi * sigma(x, s0, z));
/** Udział strefy przylegania w długości styku. */
export const przyleganie = (s0: number, mi: number, z = 2) => (mi * s0 <= 1 ? 0 : 1 - Math.pow(1 / (mi * s0), 1 / z));
/** Współczynnik tarcia uśredniony po całym styku: siła styczna przez normalną. */
export function miSrednie(s0: number, mi: number, z = 2): number {
  const x = przyleganie(s0, mi, z), N = s0 / (z + 1);
  return (x + (mi * s0 * Math.pow(1 - x, z + 1)) / (z + 1)) / N;
}
