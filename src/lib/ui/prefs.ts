"use client";
import { useSyncExternalStore } from "react";
import { isObszar, type ObszarKey } from "@/lib/obszary";

/*
  Ustawienia interfejsu trzymane na <html> (data-*) i w localStorage:
  - data-sb: "e" panel boczny rozwinięty / "c" zwinięty (skrót Ctrl+B),
  - data-sound: "1" dźwięk pulpitu włączony (domyślnie wyłączony),
  - data-haptic: "0" wibracje przycisków wyłączone (domyślnie włączone; działają tylko na ekranie dotykowym),
  - data-ruch: "0" ruch interfejsu wyłączony (domyślnie włączony; „ogranicz ruch” w systemie działa niezależnie),
  - data-obszar: wybrany obszar nauki "cnc" / "tech" / "pomiar" (src/lib/obszary.ts) — drzewo w panelu i rozwinięty kafel na pulpicie.
  Atrybuty ustawia skrypt przed malowaniem (layout.tsx), więc szerokość panelu
  nie skacze przy wczytaniu. React czyta je przez MutationObserver — bez stanu w komponentach.
  Wybrane wartości trzyma też window.__gcatPrefs, a skrypt pilnuje ich na <html>: gdy React
  odbuduje <html> (po błędzie hydratacji usuwa wszystkie atrybuty i wstawia data-theme="dark"
  z layoutu), ustawienia wracają od razu, bez czekania na zapis w localStorage.
*/

type PrefKey = "theme" | "sb" | "sound" | "haptic" | "ruch" | "obszar";
declare global { interface Window { __gcatPrefs?: Partial<Record<PrefKey, string>> } }

/** Ustawia atrybut na <html> i zapamiętuje wybór dla strażnika ze skryptu PREFS_SCRIPT. */
function put(key: PrefKey, v: string) {
  (window.__gcatPrefs ??= {})[key] = v;
  document.documentElement.dataset[key] = v;
}

const observe = (attr: string) => (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: [attr] });
  return () => o.disconnect();
};

const subSb = observe("data-sb");
const subSound = observe("data-sound");
const subTheme = observe("data-theme");
const subHaptic = observe("data-haptic");
const subRuch = observe("data-ruch");
const subObszar = observe("data-obszar");

function save(key: string, v: string) { try { localStorage.setItem(key, v); } catch { /* tryb prywatny */ } }

export function useSidebarCollapsed(): boolean {
  return useSyncExternalStore(subSb, () => document.documentElement.dataset.sb === "c", () => false);
}
export function setSidebarCollapsed(c: boolean) {
  put("sb", c ? "c" : "e");
  save("gcat:sb", c ? "c" : "e");
}
export function toggleSidebar() { setSidebarCollapsed(document.documentElement.dataset.sb !== "c"); }

export function useSoundOn(): boolean {
  return useSyncExternalStore(subSound, () => document.documentElement.dataset.sound === "1", () => false);
}
export function setSoundOn(on: boolean) {
  put("sound", on ? "1" : "0");
  save("gcat:sound", on ? "1" : "0");
}

export function useHapticOn(): boolean {
  return useSyncExternalStore(subHaptic, () => document.documentElement.dataset.haptic !== "0", () => true);
}
export function setHapticOn(on: boolean) {
  put("haptic", on ? "1" : "0");
  save("gcat:haptic", on ? "1" : "0");
}

/** Przełącznik „Ruch” w ustawieniach pulpitu. Na serwerze i przy hydratacji włączony. */
export function useRuchOn(): boolean {
  return useSyncExternalStore(subRuch, () => document.documentElement.dataset.ruch !== "0", () => true);
}
export function setRuchOn(on: boolean) {
  put("ruch", on ? "1" : "0");
  save("gcat:ruch", on ? "1" : "0");
}
/** Czy coś może ruszać samo: przełącznik „Ruch” włączony i system nie prosi o ograniczenie ruchu. */
export function useRuch(): boolean {
  const on = useRuchOn(), reduce = useMedia("(prefers-reduced-motion: reduce)");
  return on && !reduce;
}

/** Wybrany obszar nauki (zapamiętany). Na serwerze i przy hydratacji — "cnc"; widok bez mignięcia daje CSS z html[data-obszar]. */
export function useObszar(): ObszarKey {
  return useSyncExternalStore(subObszar, () => { const v = document.documentElement.dataset.obszar; return isObszar(v) ? v : "cnc"; }, () => "cnc");
}
export function setObszar(k: ObszarKey) {
  put("obszar", k);
  save("gcat:obszar", k);
}

export type Theme = "dark" | "light";
export function useTheme(): Theme {
  return useSyncExternalStore(subTheme, () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"), () => "dark");
}
export function setTheme(t: Theme) {
  put("theme", t);
  save("theme", t);
}

/** Kolor paska przeglądarki / ekranu startowego (meta theme-color) — jak tło motywu. */
export const THEME_COLOR = { dark: "#000000", light: "#FAFAF9" } as const;

/**
 * Skrypt na początku <body>: motyw, panel boczny (domyślnie zwinięty poniżej 1440 px), dźwięk, wibracje i obszar nauki —
 * przed pierwszym malowaniem. Zostaje jako strażnik: MutationObserver przywraca wybrane wartości, gdy ktoś
 * inny zmieni lub usunie atrybut, i ustawia meta theme-color według motywu strony (nie systemu).
 */
export const PREFS_SCRIPT = [
  'try{var d=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}},',
  't=g("theme"),b=g("gcat:sb"),o,',
  'p=window.__gcatPrefs={theme:t==="light"?"light":"dark",sb:b==="c"||b==="e"?b:(innerWidth<1440?"c":"e"),',
  'sound:g("gcat:sound")==="1"?"1":"0",haptic:g("gcat:haptic")==="0"?"0":"1",ruch:g("gcat:ruch")==="0"?"0":"1",',
  'obszar:(o=g("gcat:obszar"))==="tech"||o==="pomiar"?o:"cnc"},',
  'tc=function(q){var m=document.querySelector(\'meta[name="theme-color"]\');',
  'if(!m){m=document.createElement("meta");m.setAttribute("name","theme-color");document.head.appendChild(m)}',
  `var c=q.theme==="light"?"${THEME_COLOR.light}":"${THEME_COLOR.dark}";if(m.getAttribute("content")!==c)m.setAttribute("content",c)},`,
  'ap=function(){var q=window.__gcatPrefs||p;for(var k in q)if(q[k]&&d.dataset[k]!==q[k])d.dataset[k]=q[k];tc(q)};',
  // telefon: bez View Transitions (React bierze wtedy zwykłą podmianę), przejście robi components/shell/Ruch.tsx
  'if(matchMedia("(max-width: 767px)").matches)document.startViewTransition=void 0;',
  'ap();new MutationObserver(ap).observe(d,{attributes:true,attributeFilter:["data-theme","data-sb","data-sound","data-haptic","data-ruch","data-obszar"]})}catch(e){}',
].join("");

/** Zapytanie media (np. "(min-width: 768px)"); na serwerze i przy hydratacji — `fallback`. */
export function useMedia(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}
