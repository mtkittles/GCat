/*
  Przejście na inną stronę (2026-12-29). Od dotknięcia odnośnika do zmiany strony ruch na starej stronie staje, bo klatki animacji
  zabierałyby czas, w którym React składa nową. Pętle klatek pytają `stoi()`; dotknięcie i koniec przejścia zgłasza shell/Ruch.tsx.
*/
let doKiedy = 0;
/** Najdłużej tyle [ms] czekamy na nową stronę; potem ruch wraca, na przykład po przerwanym przejściu. */
export const CZEKAJ = 3000;
export const wychodzi = () => { doKiedy = performance.now() + CZEKAJ; };
export const weszlo = () => { doKiedy = 0; };
/** Czy pętla animacji ma stać: karta w tle albo trwa przejście na inną stronę. */
export const stoi = () => document.hidden || performance.now() < doKiedy;

/** Adres, na który prowadzi kliknięcie, jeśli zmieni ono stronę wewnątrz serwisu; inaczej null. */
export function celPrzejscia(e: Pick<MouseEvent, "button" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey" | "target">, tu: { origin: string; pathname: string }): string | null {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.origin !== tu.origin || a.pathname === tu.pathname) return null;
  return a.pathname;
}
