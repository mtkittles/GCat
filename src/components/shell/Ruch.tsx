"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useRuch } from "@/lib/ui/prefs";
import { celPrzejscia, CZEKAJ, weszlo, wychodzi } from "@/lib/ui/wyjscie";

/*
  Płynność całego serwisu (2026-12-29), jeden komponent w układzie strony:
  1. Bloki treści wtapiają się, gdy wjeżdżają na ekran od dołu: przezroczystość i kilkanaście pikseli drogi, jeden po drugim.
     Podział na bloki robi się sam z budowy strony (`bloki`), więc nowa podstrona nie wymaga żadnych klas.
     Ruch prowadzi Web Animations: React nie widzi klas ani stylów, a bez skryptu cała treść jest widoczna.
     Blok chowa się dopiero tuż pod dolną krawędzią ekranu; to, co widać po wejściu na stronę, nigdy nie znika.
  2. `data-gora` na <html>: strona na samej górze (górny pasek bez cienia), --postep: ułamek przewinięcia dla cienkiej linii.
  3. Przejście między stronami: po dotknięciu odnośnika stara treść od razu przygasa, nowa wchodzi krótkim wtopieniem.
     Rusza się tylko treść, paski stoją. Na telefonie zastępuje to View Transitions (wyłączone w lib/ui/prefs.ts): tam przeglądarka
     robiła obraz całej długiej strony, stąd zacięcie po wyjściu ze strony głównej, a obraz zasłaniał dolny pasek.
     Na komputerze View Transitions zostają dla zmiany działu, a w obrębie działu działa to samo wtopienie.
  Przełącznik „Ruch” i „ogranicz ruch” w systemie wyłączają punkty 1 i 3. Style w ruch.css.
*/
const POMIN = ".workbench, .sim-page, .rys-shell, .ed-shell, .ks-panel, [data-bez-ruchu]";
const CALOSC = "svg, canvas, table, pre, figure, form, details, .fig, .n3d, [data-calosc]";
const KRZYWA = "cubic-bezier(.2, .8, .2, 1)";

/** Bloki do wtopienia: schodzi w głąb wysokich pojemników i rzędów kart, zatrzymuje się na akapitach, rysunkach i kartach. */
export function bloki(korzen: HTMLElement, vh = window.innerHeight): HTMLElement[] {
  const out: HTMLElement[] = [];
  const zejdz = (el: HTMLElement, gl: number) => {
    for (const c of el.children) {
      if (!(c instanceof HTMLElement) || c.matches(POMIN)) continue;
      const h = c.offsetHeight;
      if (!h) continue;
      const cs = getComputedStyle(c);
      if (cs.position === "sticky" || cs.position === "fixed" || cs.position === "absolute") continue;
      const n = c.childElementCount, rzad = (cs.display === "grid" || cs.display === "flex") && n > 1 && n <= 40 && h > 150 && (c.firstElementChild as HTMLElement).offsetHeight > 90;
      if (gl < 7 && n > 0 && !c.matches(CALOSC) && (h > vh * 0.6 || rzad)) zejdz(c, gl + 1);
      else out.push(c);
    }
  };
  zejdz(korzen, 0);
  return out;
}

function wtapianie(korzen: HTMLElement) {
  const droga = window.innerWidth < 768 ? 16 : 22, czekaja = new Map<Element, Animation>();
  const pusc = (el: Element, i: number) => {
    const a = czekaja.get(el);
    if (!a) return;
    czekaja.delete(el);
    a.effect?.updateTiming({ delay: Math.min(i, 5) * 65 });
    a.play();
    a.finished.then(() => a.cancel(), () => {});
  };
  // blok zbliża się od dołu: czeka przezroczysty
  const blisko = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      blisko.unobserve(e.target);
      if (e.boundingClientRect.top < window.innerHeight) continue;
      const a = e.target.animate([{ opacity: 0, translate: `0 ${droga}px` }, { opacity: 1, translate: "0 0" }], { duration: 640, easing: KRZYWA, fill: "backwards" });
      a.pause();
      czekaja.set(e.target, a);
      widac.observe(e.target);
    }
  }, { rootMargin: "0px 0px 45% 0px" });
  const widac = new IntersectionObserver((es) => {
    let i = 0;
    for (const e of es) if (e.isIntersecting) { widac.unobserve(e.target); pusc(e.target, i++); }
  }, { rootMargin: "0px 0px -5% 0px" });
  for (const el of bloki(korzen)) blisko.observe(el);
  // bezpieczniki: wydruk i focus z klawiatury pokazują wszystko od razu
  const wszystko = () => { for (const a of czekaja.values()) a.cancel(); czekaja.clear(); };
  const focus = (e: FocusEvent) => { for (const el of czekaja.keys()) if (el.contains(e.target as Node)) pusc(el, 0); };
  window.addEventListener("beforeprint", wszystko);
  korzen.addEventListener("focusin", focus);
  return () => { blisko.disconnect(); widac.disconnect(); wszystko(); window.removeEventListener("beforeprint", wszystko); korzen.removeEventListener("focusin", focus); };
}

const tresc = () => document.querySelector<HTMLElement>("main .page-vt");
const dzialAdresu = (p: string) => p.split("/")[1] ?? "";
/** Czy zmianę strony pokaże przeglądarka (View Transitions): tylko przy zmianie działu i tylko tam, gdzie są włączone. */
const pokazePrzegladarka = (z: string, na: string) => typeof (document as { startViewTransition?: unknown }).startViewTransition === "function" && dzialAdresu(z) !== dzialAdresu(na);

export default function Ruch() {
  const path = usePathname(), ruch = useRuch(), poprz = useRef(path), gasnie = useRef<Animation | null>(null);

  // dotknięcie odnośnika: ruch na starej stronie staje, treść przygasa, zanim nowa będzie gotowa
  useEffect(() => {
    let czas = 0;
    const wroc = () => { clearTimeout(czas); weszlo(); gasnie.current?.cancel(); gasnie.current = null; };
    const klik = (e: MouseEvent) => {
      const cel = celPrzejscia(e, window.location);
      if (!cel || document.querySelector(".ed-shell, .rys-shell")) return;
      wroc(); wychodzi(); czas = window.setTimeout(wroc, CZEKAJ);
      const el = tresc();
      if (ruch && el?.animate && !pokazePrzegladarka(window.location.pathname, cel)) gasnie.current = el.animate([{ opacity: 1 }, { opacity: 0.18 }], { duration: 170, easing: "ease-out", fill: "forwards" });
    };
    // „wstecz”: strona ma od razu stanąć w dawnym miejscu, a nie dojeżdżać tam płynnym przewijaniem z html { scroll-behavior }
    let przew = 0;
    const cofniecie = () => { const h = document.documentElement; h.style.scrollBehavior = "auto"; clearTimeout(przew); przew = window.setTimeout(() => { h.style.scrollBehavior = ""; }, 700); };
    window.addEventListener("popstate", cofniecie, true);
    document.addEventListener("click", klik, true);
    window.addEventListener("pageshow", wroc);
    return () => { document.removeEventListener("click", klik, true); window.removeEventListener("pageshow", wroc); window.removeEventListener("popstate", cofniecie, true); clearTimeout(czas); clearTimeout(przew); document.documentElement.style.scrollBehavior = ""; };
  }, [ruch]);

  // nowa treść jest już w dokumencie, a jeszcze jej nie widać
  useLayoutEffect(() => {
    const z = poprz.current;
    if (z === path) return;
    poprz.current = path; weszlo(); gasnie.current?.cancel(); gasnie.current = null;
    const el = tresc();
    if (!ruch || !el?.animate || pokazePrzegladarka(z, path)) return;
    // symulator w układzie aplikacji ma w treści przyklejone paski: tam samo wtopienie, bez przesunięcia
    const stoiMiejscu = !!el.querySelector(".workbench, .rys-shell, .ed-shell");
    el.animate(stoiMiejscu ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, translate: "0 10px" }, { opacity: 1, translate: "0 0" }], { duration: 340, easing: KRZYWA });
  }, [path, ruch]);

  // pasek u góry: cień dopiero po przewinięciu, cienka linia postępu na długich stronach
  useEffect(() => {
    const d = document.documentElement;
    let raf = 0;
    const maluj = () => {
      raf = 0;
      const y = window.scrollY, max = d.scrollHeight - window.innerHeight;
      d.toggleAttribute("data-gora", y < 8);
      const linia = document.getElementById("postep-strony");
      if (linia) linia.style.transform = `scaleX(${max > window.innerHeight * 0.8 ? Math.min(1, Math.max(0, y / max)).toFixed(4) : 0})`;
    };
    const plan = () => { if (!raf) raf = requestAnimationFrame(maluj); };
    maluj();
    window.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan, { passive: true });
    return () => { window.removeEventListener("scroll", plan); window.removeEventListener("resize", plan); if (raf) cancelAnimationFrame(raf); };
  }, [path]);

  useEffect(() => {
    if (!ruch || typeof IntersectionObserver === "undefined" || !Element.prototype.animate) return;
    let koniec: (() => void) | undefined;
    // po przejściu między stronami, gdy przeglądarka ma chwilę: podział na bloki nie opóźnia pierwszego obrazu
    const start = () => { const k = document.querySelector<HTMLElement>("main .page-vt") ?? document.querySelector("main"); if (k && !document.querySelector(".workbench.is-app")) koniec = wtapianie(k as HTMLElement); };
    // dopiero po wejściu nowej treści (340 ms): liczenie układu w trakcie zacinałoby przejście
    const w = window as Window & { requestIdleCallback?: (f: () => void, o: { timeout: number }) => number; cancelIdleCallback?: (n: number) => void };
    let id = 0;
    const t = window.setTimeout(() => { if (w.requestIdleCallback) id = w.requestIdleCallback(start, { timeout: 250 }); else start(); }, 380);
    return () => { clearTimeout(t); if (id) w.cancelIdleCallback?.(id); koniec?.(); };
  }, [path, ruch]);
  return null;
}
