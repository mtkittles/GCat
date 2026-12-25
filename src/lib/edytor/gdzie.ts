import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { glossary } from "@/lib/content";
import { flat, lessonHref, type Track } from "@/lib/course";
import { gcodes } from "@/lib/gcodes";
import { hasloHref } from "@/lib/glossaryIndex";
import { GRUPY, GRUPY_OPIS } from "@/lib/materialy";
import { artByKey, artHref } from "@/lib/technologia";

/* Gdzie na stronie stoi grafika o danym kluczu (components/edytor/grafiki.tsx). Tylko przy budowaniu: czyta pliki treści. */
export interface Miejsce { href: string; t: string }

let cache: Record<string, Miejsce[]> | null = null;
export function gdzieGrafiki(): Record<string, Miejsce[]> {
  if (cache) return cache;
  const out: Record<string, Miejsce[]> = {};
  const dodaj = (k: string, m: Miejsce) => { const l = (out[k] ??= []); if (!l.some((x) => x.href === m.href)) l.push(m); };
  const zMdx = (src: string, m: Miejsce) => {
    for (const x of src.matchAll(/<Diagram\s+id="([^"]+)"/g)) dodaj(x[1], m);
    for (const x of src.matchAll(/<Narzedzie3D(?:\s+id="([^"]+)")?/g)) dodaj(`model-${x[1] ?? "noz-tokarski-zewnetrzny"}`, m);
  };
  const T = "content/technologia";
  for (const d of readdirSync(T, { withFileTypes: true })) if (d.isDirectory()) for (const f of readdirSync(path.join(T, d.name))) {
    const a = f.endsWith(".mdx") ? artByKey(`${d.name}/${f.slice(0, -4)}`) : undefined;
    if (!a) continue;
    const src = readFileSync(path.join(T, d.name, f), "utf8"), m = { href: artHref(a), t: a.title };
    zMdx(src, m);
    // karty grup materiałowych pokazują rysunek z lib/materialy.ts: cały wybór bez `grupa` albo fragment z zakładką „opis”
    for (const x of src.matchAll(/<Widget\b([^>]*id="materialy"[^>]*)>/g)) for (const g of GRUPY) {
      const jedna = /grupa="(.)"/i.exec(x[1])?.[1];
      if (!jedna || (jedna.toUpperCase() === g && /"opis"/.test(x[1]))) dodaj(GRUPY_OPIS[g].fig, m);
    }
  }
  for (const g of gcodes) { const m = { href: `/kody/${g.slug}`, t: `Karta ${g.code}` }, s = readFileSync(`content/kody/${g.slug}.mdx`, "utf8"); zMdx(s, m); if (!s.includes("<Diagram")) dodaj(g.slug, m); }
  for (const t of ["frezowanie", "toczenie"] as Track[]) for (const l of flat(t)) if (l.doc && l.slug) {
    const m = { href: lessonHref(t, l.slug), t: `Lekcja ${l.id} ${l.title}` }, s = JSON.stringify(l.doc);
    for (const x of s.matchAll(/"(?:id|fig)":"([a-z0-9-]+)"/g)) dodaj(x[1], m);
    if (l.id === "T2.2") dodaj("lekcja-css", m);
  }
  for (const h of glossary) if (h.diagram) dodaj(h.diagram, { href: hasloHref(h.anchor), t: `Hasło ${h.term}` });
  return (cache = out);
}
