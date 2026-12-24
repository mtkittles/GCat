/*
  Lekcja 09.04 „Od rysunku do doboru ostrza” (raport 01–09, E5): dwa przykłady dydaktyczne.
  Wałek 42CrMo4: Ø42 → Ø40 na długości 45 mm, jedno przejście; świadectwo 220 HBW, rysunek 50 HRC po końcowej obróbce cieplnej.
  Kieszeń: 50 × 30 mm, głębokość 12 mm, naroża R6, naddatek na ścianach 0,3 mm, frezy Ø8, Ø12, Ø16.
  Liczby przyjęte do ćwiczenia. Bez prędkości i posuwów: te przychodzą z katalogu dla konkretnego narzędzia.
*/

export const WALEK = { d0: 42, d1: 40, l: 45, hbw: 220, hrcRysunek: 50 };
/** Głębokość skrawania przy toczeniu wzdłużnym: warstwa po promieniu. */
export const apToczenia = (d0: number, d1: number) => (d0 - d1) / 2;

export const KIESZEN = { a: 50, b: 30, h: 12, naddatek: 0.3, frezy: [8, 12, 16] as const, promienie: [6, 4] as const };
/** Promień toru środka freza w narożu o promieniu R przy dojściu stycznym do obu ścian: R − D/2. */
export const promienToru = (R: number, D: number) => R - D / 2;
export type Naroze = "brak" | "punkt" | "luk";
/** brak — frez nie wykończy naroża (zostaje materiał); punkt — środek zatrzymuje się w punkcie; łuk — płynny łuk środka. */
export function naroze(R: number, D: number): Naroze {
  const r = promienToru(R, D);
  return r > 1e-9 ? "luk" : Math.abs(r) <= 1e-9 ? "punkt" : "brak";
}
/** Zalecenie dla wykańczania naroży wewnętrznych przyjęte w raporcie: średnica freza do 1,5 × R części. */
export const dMaxZalecenie = (R: number) => 1.5 * R;
/** Granica geometryczna: średnica, przy której promień toru spada do zera. */
export const dGranica = (R: number) => 2 * R;
/** Zaangażowanie freza na prostej ścianie przy jednym przejściu na pełnej wysokości. */
export const zaangazowanie = (D: number, h = KIESZEN.h, ae = KIESZEN.naddatek) => ({ apD: h / D, aeD: ae / D, ae01D: 0.1 * D });

const pl = (x: number, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace(".", ",");
export const fmt = pl;
