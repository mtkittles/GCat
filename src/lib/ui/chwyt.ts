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
    // przed rozstrzygnięciem nic nie wstrzymujemy: Safari po pierwszym wstrzymanym ruchu nie przewinęłoby strony już do końca gestu
    if (s.nasz && e.cancelable) e.preventDefault();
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

/** Od tylu pikseli wiadomo, w którą stronę idzie palec. Mniej niż 10, bo od 10 Safari zaczyna przewijać stronę. */
const PROG = 6;
/** Czyj jest gest po ruchu o (dx, dy): obrót modelu, gdy palec idzie w bok albo na ukos; przewijanie, gdy prawie prosto w pionie; null, gdy jeszcze nie wiadomo. */
export function czyjGest(dx: number, dy: number): "obrot" | "strona" | null {
  const x = Math.abs(dx), y = Math.abs(dy);
  return Math.max(x, y) < PROG ? null : y > x * 1.7 ? "strona" : "obrot";
}
/**
  Model obracany palcem (uwaga Łukasza z 2026-12-29: model się obracał, a strona jednocześnie przewijała). Jeden gest robi jedną rzecz:
  po kilku pikselach zapada decyzja i trzyma do oderwania palca. Przy obrocie strona stoi, przy przewijaniu model nie dostaje ruchów.
  `el` to element z modelem albo jego osłona, z `touch-action: pan-y`; mysz działa bez zmian. Zwraca funkcję sprzątającą.
*/
export function chwytModelu(el: HTMLElement): () => void {
  let s: { x: number; y: number } | null = null, czyj: "obrot" | "strona" | null = null;
  const rozstrzygnij = (x: number, y: number) => { if (s && !czyj) czyj = czyjGest(x - s.x, y - s.y); };
  const start = (e: TouchEvent) => { const t = e.touches[0]; if (e.touches.length > 1) { czyj = "obrot"; return; } s = { x: t.clientX, y: t.clientY }; czyj = null; };
  const ruch = (e: TouchEvent) => { const t = e.touches[0]; rozstrzygnij(t.clientX, t.clientY); if (czyj === "obrot" && e.cancelable) e.preventDefault(); };
  const koniec = (e: TouchEvent) => { if (!e.touches.length) { s = null; czyj = null; } };
  // ruch wskaźnika przychodzi przed ruchem dotyku, więc tu też zapada decyzja; model dostaje go dopiero, gdy gest jest jego
  const wsk = (e: PointerEvent) => { if (e.pointerType !== "touch" || !s) return; rozstrzygnij(e.clientX, e.clientY); if (czyj !== "obrot") e.stopPropagation(); };
  el.addEventListener("touchstart", start, { passive: true }); el.addEventListener("touchmove", ruch, { passive: false });
  el.addEventListener("touchend", koniec); el.addEventListener("touchcancel", koniec); el.addEventListener("pointermove", wsk, true);
  return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchmove", ruch); el.removeEventListener("touchend", koniec); el.removeEventListener("touchcancel", koniec); el.removeEventListener("pointermove", wsk, true); };
}
