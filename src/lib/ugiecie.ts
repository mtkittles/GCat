/*
  Ugięcie sprężyste wałka, ścianki i narzędzia (raport 01–09, 07.L03, paczka E1d). Jednostki: N, mm, N/mm², wynik w mm.
  Każdy przypadek ma własne warunki brzegowe: wzoru na wspornik nie stosuje się do wałka z kłem.
*/
export type Podparcie = "uchwyt" | "kiel" | "kly";
export type Przypadek = Podparcie | "scianka" | "wytaczak" | "frez";
/** Moment bezwładności przekroju kołowego i prostokątnego (t — grubość w kierunku siły). */
export const iKolo = (d: number) => (Math.PI * d ** 4) / 64;
export const iProst = (b: number, t: number) => (b * t ** 3) / 12;

/** Ugięcie belki w punkcie x od siły F w punkcie a. Uchwyt = utwierdzenie w x = 0, kieł = podpora przegubowa w x = L. */
export function belka(pod: Podparcie, x: number, a: number, L: number, F: number, EI: number): number {
  const wsp = (x0: number, a0: number, f: number) => (x0 <= a0 ? (f * x0 * x0 * (3 * a0 - x0)) / 6 : (f * a0 * a0 * (3 * x0 - a0)) / 6) / EI;
  if (pod === "uchwyt") return wsp(x, a, F);
  if (pod === "kiel") return wsp(x, a, F) - wsp(x, L, (F * a * a * (3 * L - a)) / (2 * L ** 3));      // reakcja kła z warunku zerowego ugięcia w x = L
  const b = L - a, u = x <= a ? x : L - x, c = x <= a ? b : a;
  return (F * c * u * (L * L - c * c - u * u)) / (6 * EI * L);
}
/** Ugięcie pod siłą: wzory zamknięte, te same co w `belka` (test). */
export function podSila(pod: Podparcie, a: number, L: number, F: number, EI: number): number {
  const b = L - a;
  if (pod === "uchwyt") return (F * a ** 3) / (3 * EI);
  if (pod === "kiel") return (F * a ** 3 * b * b * (3 * L + b)) / (12 * L ** 3 * EI);
  return (F * a * a * b * b) / (3 * EI * L);
}
/** Zmiana średnicy otworu, gdy ostrze wytaczaka odsunie się o `dp` od ścianki i o `dc` w kierunku siły głównej. */
export const zmianaOtworu = (D: number, dp: number, dc: number) => 2 * (Math.hypot(D / 2 - dp, dc) - D / 2);

/** Powiększenie ugięcia na rysunku: okrągła liczba (1, 2, 5 · 10ⁿ), przy której ugięcie ma najwyżej `cel` jednostek rysunku. */
export function powiekszenie(delta: number, skala: number, cel = 26): number {
  if (!(delta > 0)) return 1;
  const m = cel / (delta * skala), p = 10 ** Math.floor(Math.log10(m)), k = m / p;
  return Math.max(1, (k >= 5 ? 5 : k >= 2 ? 2 : 1) * p);
}
/**
 * Granice modelu belki: krótki element (pominięte ścinanie), za duże ugięcie. Udział ścinania w ugięciu pręta okrągłego
 * to ok. 0,54 · (d/L)² dla wspornika i ok. 2,2 · (d/L)² dla pręta na dwóch podporach, stąd dwa progi (ok. 6% i 3–8%).
 */
export function ostrzezenia(L: number, grubosc: number, delta: number, podparty = false): string[] {
  const w: string[] = [];
  if (L < (podparty ? 8 : 3) * grubosc) w.push("Element jest krótki względem grubości. Model pomija ścinanie, więc prawdziwe ugięcie będzie większe o kilka procent albo więcej.");
  if (delta > L / 10) w.push("Ugięcie przekracza 1/10 długości. Model małych ugięć tu nie działa.");
  return w;
}
const gora = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** Liczba z trzema cyframi znaczącymi; bardzo małe i bardzo duże w zapisie naukowym, żeby nie pokazać mylącego zera. */
export function liczba(v: number): string {
  if (!Number.isFinite(v)) return "–";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a < 0.001 || a >= 1e6) {
    const e = Math.floor(Math.log10(a)), m = (v / 10 ** e).toFixed(2);
    return `${m.replace(".", ",").replace("-", "−")} · 10${e < 0 ? "⁻" : ""}${String(Math.abs(e)).split("").map((c) => gora[Number(c)]).join("")}`;
  }
  const d = Math.max(0, Math.min(5, 2 - Math.floor(Math.log10(a))));
  return v.toFixed(d).replace(".", ",").replace("-", "−");
}
