import { glossary, type GlossaryEntry } from "@/lib/content";
import { bySlug } from "@/lib/gcodes";
import { hasloSlug } from "@/lib/glossaryIndex";
import { lessonsForGlossary, type LessonRef } from "@/lib/lessonRefs";
import { artsByTag, tagi, type Tag, type TechArt } from "@/lib/technologia";

/*
  Strona hasła słownika (/slownik/<hasło>): wszystko, co serwis ma na ten temat. Powiązania wynikają z danych:
  karty kodów z pola `see`, lekcje z odnośników [[hasło]], artykuły z tagu, który wskazuje to hasło (content/technologia/tagi.yaml).
*/
export const hasloBySlug = (s: string) => glossary.find((g) => hasloSlug(g.anchor) === s);

const PO_NAZWIE = [...glossary].sort((a, b) => a.term.localeCompare(b.term, "pl"));
let lekcje: Record<string, LessonRef[]> | null = null;
const lekcjeHasel = () => (lekcje ??= lessonsForGlossary(glossary, 12));

export interface Powiazania { kody: { slug: string; code: string; name: string }[]; lekcje: LessonRef[]; tag?: Tag; arts: TechArt[]; inne: GlossaryEntry[]; prev?: GlossaryEntry; next?: GlossaryEntry }

export function powiazania(e: GlossaryEntry): Powiazania {
  const L = lekcjeHasel(), moje = new Set((L[e.anchor] ?? []).map((l) => l.href));
  const tag = tagi.find((t) => t.haslo === e.anchor), arts = tag ? artsByTag(tag.slug) : [];
  const klucze = new Set(arts.map((a) => a.key));
  // hasło pokrewne: wspólna karta kodu, artykuł albo co najmniej dwie wspólne lekcje
  const waga = (x: GlossaryEntry) => {
    const t = tagi.find((q) => q.haslo === x.anchor), wsp = (L[x.anchor] ?? []).filter((l) => moje.has(l.href)).length;
    return 2 * x.see.filter((s) => e.see.includes(s)).length + (t ? Math.min(3, artsByTag(t.slug).filter((a) => klucze.has(a.key)).length) : 0) + (wsp > 1 ? Math.min(3, wsp) : 0);
  };
  const inne = glossary.filter((x) => x !== e).map((x) => ({ x, w: waga(x) })).filter((o) => o.w > 0)
    .sort((a, b) => b.w - a.w || a.x.term.localeCompare(b.x.term, "pl")).slice(0, 6).map((o) => o.x);
  const i = PO_NAZWIE.indexOf(e);
  return {
    kody: e.see.map((s) => bySlug(s)).filter((g): g is NonNullable<typeof g> => !!g).map((g) => ({ slug: g.slug, code: g.code, name: g.name })),
    lekcje: L[e.anchor] ?? [], tag, arts, inne, prev: PO_NAZWIE[i - 1], next: PO_NAZWIE[i + 1],
  };
}
