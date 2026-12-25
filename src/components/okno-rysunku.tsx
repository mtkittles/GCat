"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type RefObject } from "react";

/*
  Powiększenie rysunku na cały ekran (audyt, paczka 2): powiększa się ten sam element strony, nie jego kopia,
  więc suwaki, przyciski i model 3D działają dalej, a stan zostaje po zamknięciu.
  Element trafia do warstwy nad stroną (popover), dlatego nie obcina go żaden rodzic. W jego miejscu stoi
  pusty blok tej samej wysokości, żeby strona nie skoczyła. Esc i „Zamknij” wracają do artykułu.
*/
export const SKALE = [1, 1.5, 2, 3];
export interface Okno { pelny: boolean; otworz: (el: HTMLElement) => void; zamknij: () => void; k: number; skala: (k: number) => void }
export const OknoCtx = createContext<Okno | null>(null);

const FOKUS = 'a[href], button:not(:disabled), input:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])';

/** Stan powiększenia jednego rysunku. Trzyma go rysunek albo osłona `zPrzykladem`, gdy treść rysunku wraca do przykładu. */
export function useOkno(): Okno {
  const el = useRef<HTMLElement | null>(null), sprzataj = useRef<(() => void) | null>(null);
  const [pelny, setPelny] = useState(false), [k, setK] = useState(0);

  const zamknij = useCallback(() => { sprzataj.current?.(); sprzataj.current = null; el.current = null; setPelny(false); setK(0); }, []);
  const otworz = useCallback((e: HTMLElement) => {
    if (sprzataj.current) return;
    const html = document.documentElement, y = window.scrollY, wrocDo = document.activeElement as HTMLElement | null;
    const rys = e.matches("figure") ? e : e.querySelector<HTMLElement>("figure") ?? e;
    const miejsce = document.createElement("div"), st = getComputedStyle(rys);
    miejsce.setAttribute("aria-hidden", "true");
    miejsce.style.cssText = `height:${rys.offsetHeight}px;margin:${st.marginTop} 0 ${st.marginBottom}`;
    e.before(miejsce);
    const rola = e.getAttribute("role");
    e.setAttribute("popover", "manual"); e.setAttribute("data-pelny", ""); e.setAttribute("role", "dialog"); e.setAttribute("aria-modal", "true"); e.setAttribute("data-lenis-prevent", "");
    try { e.showPopover?.(); } catch { /* starsza przeglądarka: wystarcza position: fixed */ }
    html.setAttribute("data-rys-pelny", "");
    e.scrollTop = 0;
    const klawisz = (ev: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return; // formularz uwagi ma własne Esc i fokus
      if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); zamknij(); return; }
      if (ev.key !== "Tab") return;
      const f = [...e.querySelectorAll<HTMLElement>(FOKUS)].filter((x) => x.offsetParent !== null || x.getClientRects().length > 0);
      if (!f.length) return;
      const a = document.activeElement, w = a && e.contains(a);
      if (ev.shiftKey ? !w || a === f[0] : !w || a === f[f.length - 1]) { ev.preventDefault(); f[ev.shiftKey ? f.length - 1 : 0].focus(); }
    };
    document.addEventListener("keydown", klawisz, true);
    el.current = e;
    sprzataj.current = () => {
      document.removeEventListener("keydown", klawisz, true);
      try { e.hidePopover?.(); } catch { /* element już poza dokumentem */ }
      for (const a of ["popover", "data-pelny", "aria-modal", "data-lenis-prevent"]) e.removeAttribute(a);
      if (rola) e.setAttribute("role", rola); else e.removeAttribute("role");
      e.style.removeProperty("--z");
      html.removeAttribute("data-rys-pelny");
      miejsce.remove();
      window.scrollTo({ top: y, behavior: "instant" });
      // po „Przywróć przykład” przycisk jest nowy, więc szukamy go w rysunku
      (wrocDo?.isConnected ? wrocDo : e.querySelector<HTMLElement>(".fig-narz [data-pow]"))?.focus({ preventScroll: true });
    };
    setPelny(true);
  }, [zamknij]);
  const skala = useCallback((n: number) => { const x = Math.min(SKALE.length - 1, Math.max(0, n)); setK(x); el.current?.style.setProperty("--z", String(SKALE[x])); }, []);
  useEffect(() => () => { sprzataj.current?.(); sprzataj.current = null; }, []);
  return { pelny, otworz, zamknij, k, skala };
}

/** Okno rysunku, w którym stoi przycisk: osłona `[data-okno]` albo najbliższa figura. */
export function useOknoRysunku(ref: RefObject<HTMLElement | null>) {
  const wlasne = useOkno(), z = useContext(OknoCtx), o = z ?? wlasne;
  const przelacz = () => { if (o.pelny) { o.zamknij(); return; } const e = ref.current?.closest<HTMLElement>("[data-okno]") ?? ref.current?.closest<HTMLElement>("figure"); if (e) o.otworz(e); };
  return { ...o, przelacz };
}
