import type { GlossaryEntry } from "@/lib/content";
import type { GCode } from "@/lib/gcodes";
import type { TechArt } from "@/lib/technologia";
import type { WpisLabsDane } from "@/lib/labs";
import { stanSprawdzenia } from "@/lib/odcisk";
import type { Thumb } from "./tech-meta";
import type { Artykul, Haslo, Kod, WpisLabs } from "./schema";

/** Frontmatter karty → rekord GCode, którego używa strona (lista, dymki, wyszukiwarka, karta). */
export function kodToGcode(k: Kod, hasArticle: boolean): GCode {
  return {
    code: k.code, slug: k.slug, name: k.name, group: k.group, modal: k.modal,
    milling: k.machines.includes("frezowanie"), turning: k.machines.includes("toczenie"), level: k.level,
    short: k.short, desc: k.desc, syntax: k.syntax, params: k.params, example: k.example.src,
    sinumerik: k.sinumerik, pitfalls: k.pitfalls,
    ...(k.related.length ? { related: k.related } : {}),
    ...(k.variesBy ? { variesBy: k.variesBy } : {}),
    ...(k.seoTitle ? { seoTitle: k.seoTitle } : {}),
    ...(k.seoDescription ? { seoDescription: k.seoDescription } : {}),
    ...(k.example.simulate === false ? { simulate: false } : {}),
    ...(k.example.mode ? { exampleMode: k.example.mode } : {}),
    ...(k.example.stock.discriminant ? { exampleStock: k.example.stock.value } : {}),
    ...(k.example.dialect ? { exampleDialect: k.example.dialect } : {}),
    ...(k.sources.length ? { sources: k.sources.map((x) => ({ id: x.id, where: x.where, ...(x.loc ? { loc: x.loc } : {}), ...(x.url ? { url: x.url } : {}) })) } : {}),
    star: k.star, hasArticle,
  };
}

/** Hasło z pliku → wpis słownika strony (bez `order` — lista jest już posortowana). */
export function hasloToEntry(h: Haslo): GlossaryEntry {
  return { term: h.term, anchor: h.anchor, aliases: h.aliases, def: h.def, see: h.see, ...(h.diagram ? { diagram: h.diagram } : {}), ...(h.rysunek ? { rysunek: h.rysunek } : {}),
    ...(h.formulas.length ? { formulas: h.formulas.map((f) => ({ expr: f.expr, where: f.where, ...(f.example ? { example: f.example } : {}) })) } : {}),
    ...(h.sources.length ? { sources: h.sources.map((x) => ({ id: x.id, where: x.where, ...(x.loc ? { loc: x.loc } : {}), ...(x.url ? { url: x.url } : {}) })) } : {}),
  };
}

/** Artykuł Technologii (z loadera) → wpis strony: frontmatter + spis, miniatura, czas czytania. */
export function artykulToEntry(a: { data: Artykul; /** treść MDX z pliku */ src: string; meta: { headings: { id: string; label: string }[] }; thumb: Thumb | null; model3d: boolean; minutes: number }): TechArt {
  const d = a.data;
  return {
    key: `${d.dzial}/${d.slug}`, title: d.title, slug: d.slug, dzial: d.dzial, typ: d.typ, order: d.order, short: d.short, ...(d.seoTitle ? { seoTitle: d.seoTitle } : {}),
    obrobka: d.obrobka, poziom: d.poziom, normy: d.normy, tagi: d.tagi, ...stanSprawdzenia(d, a.src), plan: d.plan, dodano: d.dodano,
    sources: d.sources.map((x) => ({ id: x.id, where: x.where, ...(x.loc ? { loc: x.loc } : {}), ...(x.url ? { url: x.url } : {}) })),
    powiazane: d.powiazane, headings: a.meta.headings, thumb: d.miniatura ? { kind: "diagram", id: d.miniatura } : a.thumb, model3d: a.model3d, minutes: a.minutes,
  };
}

/** Wpis Labs → dane strony (content/.generated/labs.json). */
export function wpisToEntry(w: { data: WpisLabs; src: string; meta: { headings: { id: string; label: string }[] }; thumb: Thumb | null; minutes: number }): WpisLabsDane {
  const d = w.data;
  return {
    slug: d.slug, title: d.title, kategoria: d.kategoria, rodzaj: d.rodzaj, data: d.data, autor: d.autor, short: d.short, ...(d.seoTitle ? { seoTitle: d.seoTitle } : {}),
    obrobka: d.obrobka, poziom: d.poziom, ...stanSprawdzenia(d, w.src),
    sources: d.sources.map((x) => ({ id: x.id, where: x.where, ...(x.loc ? { loc: x.loc } : {}), ...(x.url ? { url: x.url } : {}) })),
    powiazane: d.powiazane, headings: w.meta.headings, thumb: w.thumb, minutes: w.minutes,
  };
}
