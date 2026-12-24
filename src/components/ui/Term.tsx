import type { ReactNode } from "react";
import { glossary } from "@/lib/content";
import { gcodes } from "@/lib/gcodes";
import { hasloHref } from "@/lib/glossaryIndex";
import TermPop from "./TermPop";

/*
  Pojęcie z podpowiedzią: wyszukanie hasła (karta kodu albo słownik) tutaj, dymek w `TermPop` (klient).
  Bez dyrektywy "use client" — w komponencie serwerowym słownik i karty zostają na serwerze, a do
  przeglądarki idzie tylko znalezione hasło (SEO-08). Użyte w komponencie klienta (np. quiz) działa jak dawniej.
  Pojęcie nieznalezione = zwykły tekst.
*/

/** Dwie pierwsze linie składni — w dymku wystarczy wzór bloku, pełny zapis jest w karcie. */
const first = (s: string) => s.split("\n").slice(0, 2).join("\n");

export interface Found { title: string; text: string; href: string; kind: "pojęcie" | "kod"; syntax?: { fanuc: string; sinumerik: string } }

export function lookup(key: string): Found | null {
  const k = key.trim().toLowerCase();

  const code = gcodes.find((g) =>
    g.code.toLowerCase() === k ||
    g.code.toLowerCase().split(/[\s/]+/).includes(k) ||
    g.slug === k.replace(/\s+/g, "-"));
  if (code) return { title: `${code.code} — ${code.name}`, text: code.short, href: `/kody/${code.slug}`, kind: "kod", syntax: { fanuc: first(code.syntax.fanuc), sinumerik: first(code.syntax.sinumerik) } };

  const term = glossary.find((g) =>
    g.term.toLowerCase() === k ||
    g.term.toLowerCase().startsWith(k + " ") ||
    g.aliases.some((a) => a.toLowerCase() === k));
  if (term) return { title: term.term, text: term.def, href: hasloHref(term.anchor), kind: "pojęcie" };
  return null;
}



export default function Term({ k, children }: { k: string; children: ReactNode }) {
  const found = lookup(k);
  return found ? <TermPop found={found}>{children}</TermPop> : <>{children}</>;
}
