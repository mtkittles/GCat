/*
  Wejście po spirali w kieszeni okrągłej ⌀20 z płytki (lekcja F6.3): kąt, wybrana średnica, naddatek, rdzeń i posuw na krawędzi. mm, stopnie, mm/min.
  Kąt = atan(P / 2πr) i posuw na obwodzie vfm = vf · (r + R) / r: źródła `tungaloy-helisa`, `sandvik-rampa`.
*/
export const KIESZEN_OKR = { d: 20, gl: 4 } as const;
/** r: promień toru środka freza, P: zejście na jeden zwój, D: średnica freza, F: posuw środka */
export interface Spirala { r: number; P: number; D: number; F: number }
export const SPIRALA_PLYTKI: Spirala = { r: 4, P: 1, D: 10, F: 200 };
export type StanSpirali = "ok" | "sciana" | "bez-naddatku" | "rdzen";

export function spirala({ r, P, D, F }: Spirala) {
  const obwod = 2 * Math.PI * r, zasieg = r + D / 2, naddatek = KIESZEN_OKR.d / 2 - zasieg, rdzen = Math.max(0, 2 * (r - D / 2));
  const stan: StanSpirali = naddatek < 0 ? "sciana" : rdzen > 0 ? "rdzen" : naddatek === 0 ? "bez-naddatku" : "ok";
  return { obwod, kat: (Math.atan(P / obwod) * 180) / Math.PI, zasieg, wybrana: 2 * zasieg, naddatek, rdzen, vfm: (F * zasieg) / r, zwoje: ileZwojow(P), stan };
}

/** Głębokość (dodatnia) środka freza po obrocie o fi radianów; po dojściu do dna zostaje na dnie. */
export const glebokoscSpirali = (fi: number, P: number) => Math.min(KIESZEN_OKR.gl, (P * fi) / (2 * Math.PI));
/** Liczba zwojów do dna; ostatni może być płytszy. */
const ileZwojow = (P: number) => Math.ceil(KIESZEN_OKR.gl / P - 1e-9);
/** Kąt, po którym spirala z pełnym okręgiem na dnie jest skończona. Frez wraca do punktu początkowego. */
export const koniecSpirali = (P: number) => 2 * Math.PI * (ileZwojow(P) + 1);

/**
 * Dno w przekroju przez środek kieszeni (płaszczyzna XZ): głębokość w punktach x po przejściu freza od 0 do fi.
 * Czoło freza jest płaskie, więc w każdym położeniu zdejmuje materiał na cięciwie koła o średnicy D.
 */
export function przekrojSpirali({ r, P, D }: Pick<Spirala, "r" | "P" | "D">, fi: number, xs: readonly number[], krok = Math.PI / 24): number[] {
  const R = D / 2, dno = xs.map(() => 0), n = Math.ceil(fi / krok);
  for (let i = 0; i <= n; i++) {
    const a = Math.min(fi, i * krok), y = r * Math.sin(a), h = glebokoscSpirali(a, P);
    if (Math.abs(y) > R) continue;
    const c = r * Math.cos(a), pol = Math.sqrt(R * R - y * y);
    xs.forEach((x, k) => { if (Math.abs(x - c) <= pol && h > dno[k]) dno[k] = h; });
  }
  return dno;
}
