/*
  Przeciąganie palcem elementu wewnątrz rysunku SVG (audyt, paczka 6b, 2026-12-27).
  Chrome na telefonie nie stosuje `touch-action` do elementów w środku <svg>, tylko do całego <svg>: po ok. 15 px przewija stronę
  i przerywa ciągnięcie (`pointercancel`). Blokada na całym rysunku zatrzymałaby przewijanie strony nad każdą grafiką, więc przewijanie
  wstrzymuje sam chwytany element. Użycie: `ref={chwyt}` na elemencie z `onPointerDown`. Pilnuje tests/chwyt.test.ts.
*/
type Kier = "kazdy" | "poziom" | "pion";
const zrob = (kier: Kier) => (el: Element | null) => {
  if (!el) return;
  let s: { x: number; y: number; nasz: boolean | null } | null = null;
  const start = (ev: Event) => {
    const e = ev as TouchEvent, t = e.touches[0];
    if (kier === "kazdy") { if (e.cancelable) e.preventDefault(); return; }
    s = t ? { x: t.clientX, y: t.clientY, nasz: null } : null;
  };
  const ruch = (ev: Event) => {
    const e = ev as TouchEvent, t = e.touches[0];
    if (!s || !t) return;
    const dx = Math.abs(t.clientX - s.x), dy = Math.abs(t.clientY - s.y);
    if (s.nasz === null && Math.max(dx, dy) > 3) s.nasz = kier === "poziom" ? dx >= dy : dy >= dx;
    if (s.nasz !== false && e.cancelable) e.preventDefault();
  };
  const op = { passive: false } as const;
  el.addEventListener("touchstart", start, op); el.addEventListener("touchmove", ruch, op);
  return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchmove", ruch); };
};
/** Ciągnięcie w dowolną stronę: strona nad tym elementem się nie przewija. */
export const chwyt = zrob("kazdy");
/** Duże pole ciągnięte w poziomie: ruch w pionie dalej przewija stronę. */
export const chwytPoziomy = zrob("poziom");
/** Duże pole ciągnięte w pionie: ruch w poziomie zostaje przeglądarce. */
export const chwytPionowy = zrob("pion");
