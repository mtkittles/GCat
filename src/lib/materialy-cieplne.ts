/*
  Właściwości cieplne sześciu materiałów (raport 01–09, 07.L04): wspólna baza Technologii.
  Każdy wpis ma stan, temperaturę danych i źródło; braków nie uzupełnia się wartością dla całej grupy ISO.
*/
export interface MatCieplny {
  id: string; nazwa: string; grupa: string; stan: string;
  /** λ [W/(m·K)], cp [J/(kg·K)], ρ [kg/m³], α liniowy [10⁻⁶/K] */
  lam: number; cp: number; ro: number; alfa: number; alfaZakres?: string;
  warunki: string; uwaga?: string; src: string;
}
export const MAT_CIEPLNE: MatCieplny[] = [
  { id: "c45", nazwa: "C45", grupa: "P", stan: "ciągniony na zimno i normalizowany", lam: 41.7, cp: 461, ro: 7800, alfa: 11.9, alfaZakres: "11,1–12,5", warunki: "20 °C; α zależy od źródła i zakresu", src: "mfg-c45" },
  { id: "1.4301", nazwa: "1.4301", grupa: "M", stan: "stal austenityczna, karta producenta", lam: 15, cp: 500, ro: 7900, alfa: 16, warunki: "λ i cp w 20 °C; α 20–100 °C", src: "swiss-steel-14301" },
  { id: "gjl250", nazwa: "EN-GJL-250", grupa: "K", stan: "po odlaniu", lam: 50, cp: 460, ro: 7200, alfa: 10.5, warunki: "λ w 20 °C; α dla 100 °C; cp dla 200 °C", uwaga: "cp podano dla 200 °C, więc dyfuzyjność jest przybliżona", src: "mfg-gjl250" },
  { id: "6082", nazwa: "EN AW-6082 T6", grupa: "N", stan: "T6", lam: 172, cp: 897, ro: 2710, alfa: 23.1, warunki: "karta Hydro, temperatura pokojowa", src: "hydro-6082" },
  { id: "718", nazwa: "Inconel 718", grupa: "S", stan: "utwardzony wydzieleniowo", lam: 11.4, cp: 435, ro: 8190, alfa: 13, warunki: "λ i cp w temp. pokojowej; α 20–100 °C", src: "special-metals-718" },
  { id: "100cr6", nazwa: "100Cr6", grupa: "H", stan: "karta nie podaje stanu", lam: 46.6, cp: 475, ro: 7810, alfa: 11.4, warunki: "α 20–100 °C", uwaga: "brak danych dla stanu zahartowanego: nie traktuj tych wartości jako danych stali 62 HRC", src: "lucefin-100cr6" },
];
/** Dyfuzyjność cieplna a = λ / (ρ · cp) w mm²/s. */
export const dyfuzyjnosc = (m: Pick<MatCieplny, "lam" | "cp" | "ro">) => (m.lam / (m.ro * m.cp)) * 1e6;
export const matCieplny = (id: string) => MAT_CIEPLNE.find((m) => m.id === id)!;
