import { sources } from "@/content/nauka/sources";
import { lookup, type Found } from "@/components/ui/Term";
import type { GlossaryEntry } from "@/lib/content";
import { bySlug } from "@/lib/gcodes";

/*
  Dane karty hasła liczone poza przeglądarką (SEO-08 cz. 2): karty kodów do „Code Peek” i opisy źródeł.
  Strona /slownik liczy je na serwerze dla wszystkich haseł — do JS nie trafiają rejestr źródeł (ok. 120 KB)
  ani dane wszystkich kart kodów. Edytor treści woła to samo w przeglądarce dla jednego hasła.
*/
export type KodHasla = { slug: string; code: string; found: Found };
export type ZrodloHasla = { short?: string; url?: string };
export interface DaneHasel { kody: Record<string, KodHasla[]>; zrodla: Record<string, ZrodloHasla> }

export function daneHasel(entries: GlossaryEntry[]): DaneHasel {
  const kody: DaneHasel["kody"] = {}, zrodla: DaneHasel["zrodla"] = {};
  for (const e of entries) {
    const k = e.see.map((s) => bySlug(s)).filter((g): g is NonNullable<typeof g> => !!g)
      .map((g) => ({ slug: g.slug, code: g.code, found: lookup(g.slug) })).filter((x): x is KodHasla => !!x.found);
    if (k.length) kody[e.anchor] = k;
    for (const r of e.sources ?? []) { const s = sources[r.id]; if (s) zrodla[r.id] = { short: s.short, url: s.url }; }
  }
  return { kody, zrodla };
}
