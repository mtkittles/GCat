import type { Found } from "@/components/ui/Term";

/*
  Dane do `rich()` w komponentach klienta (quiz, budowa programu, zadanie) — SEO-08 cz. 2.
  Wzory \(…\) i hasła [[…]] są liczone na serwerze (`rich-serwer.ts`: KaTeX i wyszukanie hasła) i przekazane
  przez `RichDane` — do przeglądarki nie trafia KaTeX (ok. 260 KB) ani słownik i karty kodów.
*/
export interface RichDane { tex: Record<string, string>; terms: Record<string, Found | null> }
let cur: RichDane = { tex: {}, terms: {} };
/** dopisuje dane (kilka dostawców na stronie się sumuje) */
export function ustawRich(d: RichDane) { cur = { tex: { ...cur.tex, ...d.tex }, terms: { ...cur.terms, ...d.terms } }; }
export const richDane = () => cur;

/** wszystkie wzory i klucze haseł w tekstach obiektu (rekurencyjnie po napisach) */
export const RICH_RE = /\*\*([^*]+)\*\*|`([^`]+)`|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\\\((.+?)\\\)/g;
export function zbierzRich(obj: unknown, out = { tex: new Set<string>(), terms: new Set<string>() }) {
  if (typeof obj === "string") {
    for (const m of obj.matchAll(RICH_RE)) { if (m[5]) out.tex.add(m[5]); else if (m[3]) out.terms.add(m[3]); }
  } else if (Array.isArray(obj)) obj.forEach((x) => zbierzRich(x, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach((x) => zbierzRich(x, out));
  return out;
}
