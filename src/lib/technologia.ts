/* Technologia z content/technologia/ — przez content/.generated/technologia.json (npm run tresci). */
import data from "../../content/.generated/technologia.json";
import lekcjeData from "../../content/.generated/lekcje.json";
import type { Dzial, Tag } from "@/lib/mdx/schema";
import type { Sprawdzenie } from "@/lib/odcisk";
import { pl } from "@/lib/plural";
import { BAZA, OBROBKA_LABEL, TYP_LABEL, type ArtTyp, type Obrobka } from "./technologia-etykiety";

export type { Dzial, Tag };
export { BAZA, OBROBKA_LABEL, TYP_LABEL };
export type { ArtTyp, Obrobka };

/** `stan`, `sprawdzono`, `zmienionyPo` i `dane`: src/lib/odcisk.ts */
export interface TechArt extends Sprawdzenie {
  /** <dział>/<slug> */
  key: string;
  title: string; slug: string; dzial: string; typ: ArtTyp; order: number; short: string; seoTitle?: string;
  obrobka: Obrobka[]; poziom: 1 | 2 | 3; normy: string[];
  /** tagi z content/technologia/tagi.yaml */
  tagi: string[];
  plan: "free" | "pro"; dodano: string;
  sources: { id: string; where: string; loc?: string; url?: string }[];
  powiazane: { kody: string[]; lekcje: string[]; hasla: string[]; artykuly: string[]; kalkulator: boolean };
  headings: { id: string; label: string }[];
  /** miniatura: pierwszy rysunek artykułu */
  thumb: { kind: "diagram" | "rys"; id: string } | null;
  /** artykuł zawiera model 3D narzędzia */
  model3d: boolean;
  minutes: number;
}

export interface LekcjaRef { id: string; title: string; href: string; track: "frezowanie" | "toczenie" }

const d = data as unknown as { dzialy: Dzial[]; tagi: Tag[]; artykuly: TechArt[] };
export const dzialy = d.dzialy;
/** Obszar działu (pole `obszar` w dzialy.yaml): Technologia albo Pomiar i jakość. Pliki treści i edytor wspólne, adresy osobne. */
export type Obszar = Dzial["obszar"];
export const obszarDzialu = (slug: string): Obszar => dzialy.find((x) => x.slug === slug)?.obszar ?? "tech";
export const dzialyObszaru = (o: Obszar) => dzialy.filter((x) => x.obszar === o);
export const dzialHref = (slug: string) => `${BAZA[obszarDzialu(slug)].href}/${slug}`;
/** słownik tagów (kolejność z tagi.yaml) */
export const tagi = d.tagi;
export const tagBySlug = (s: string) => tagi.find((t) => t.slug === s);
/** artykuły z danym tagiem (bez Pro), w kolejności działów */
export const artsByTag = (s: string) => publicArts.filter((a) => a.tagi.includes(s))
  .sort((x, y) => (dzialy.findIndex((q) => q.slug === x.dzial) - dzialy.findIndex((q) => q.slug === y.dzial)) || x.order - y.order);
export const tagHref = (s: string) => `/technologia/tag/${s}`;
/** wszystkie artykuły (także Pro — filtruj przez `visible`) */
export const artykuly = d.artykuly;
export const lekcje = lekcjeData as LekcjaRef[];

export const dzialBySlug = (s: string) => dzialy.find((x) => x.slug === s);
export const artByKey = (k: string) => artykuly.find((a) => a.key === k);
export const artHref = (a: { dzial: string; slug: string }) => `${dzialHref(a.dzial)}/${a.slug}`;
/** Dane jednej pozycji listy działu i tagu: do przeglądarki nie idą źródła, nagłówki ani powiązania (SEO-08). */
export type ArtListy = Pick<TechArt, "key" | "slug" | "title" | "short" | "typ" | "order" | "obrobka" | "poziom" | "normy" | "stan" | "plan" | "model3d" | "minutes"> & { href: string };
export const doListy = (a: TechArt): ArtListy => { const { key, slug, title, short, typ, order, obrobka, poziom, normy, stan, plan, model3d, minutes } = a; return { key, slug, title, short, typ, order, obrobka, poziom, normy, stan, plan, model3d, minutes, href: artHref(a) }; };
export const lekcjaById = (id: string) => lekcje.find((l) => l.id === id);

/** Artykuły widoczne dla gościa (bez Pro). Lista dla redakcji/Pro: `artykuly`. */
export const publicArts = artykuly.filter((a) => a.plan === "free");
/** Artykuły publiczne jednego obszaru. */
export const artsObszaru = (o: Obszar) => publicArts.filter((a) => obszarDzialu(a.dzial) === o);
export const artsOf = (dzial: string, list: TechArt[] = artykuly) => list.filter((a) => a.dzial === dzial).sort((x, y) => x.order - y.order);
/** Najnowsze po dacie dodania (potem kolejność działów). */
export const recent = (list: TechArt[], n = 6) => [...list].sort((x, y) => y.dodano.localeCompare(x.dodano) || x.key.localeCompare(y.key)).slice(0, n);

/** Nowe artykuły na stronę główną: najnowsze z każdego obszaru, najwyżej `naDzial` z jednego działu. W tym samym dniu pierwszy dalszy w kolejności działu. */
export function noweArtykuly(n = 6, naDzial = 2, naObszar = 4): TechArt[] {
  const ile = new Map<string, number>(), o: TechArt[] = [], w = (k: string, max: number) => (ile.get(k) ?? 0) < max;
  for (const a of [...publicArts].sort((x, y) => y.dodano.localeCompare(x.dodano) || y.order - x.order || x.key.localeCompare(y.key))) {
    const ob = `ob:${obszarDzialu(a.dzial)}`; if (o.length === n) break;
    if (!w(a.dzial, naDzial) || !w(ob, naObszar)) continue;
    ile.set(a.dzial, (ile.get(a.dzial) ?? 0) + 1); ile.set(ob, (ile.get(ob) ?? 0) + 1); o.push(a);
  }
  return o;
}

/** „1 artykuł”, „3 artykuły”, „5 artykułów”. */
export const artykulow = (n: number) => pl(n, "artykuł", "artykuły", "artykułów");

/* Odnośniki zwrotne „Więcej w Technologii” na kartach kodów i w lekcjach: artykuły (bez Pro), które w
   `powiazane.kody` / `powiazane.lekcje` wskazują ten kod albo lekcję. Kolejność: działy, potem kolejność w dziale. */
export interface TechLink { href: string; title: string; dzial: string }
const dzialOrder = (s: string) => dzialy.find((d) => d.slug === s)?.order ?? 999;
const toLinks = (list: TechArt[]): TechLink[] => [...list]
  .sort((a, b) => dzialOrder(a.dzial) - dzialOrder(b.dzial) || a.order - b.order)
  .map((a) => ({ href: artHref(a), title: a.title, dzial: dzialBySlug(a.dzial)?.title ?? a.dzial }));
export const techForKod = (slug: string) => toLinks(publicArts.filter((a) => a.powiazane.kody.includes(slug)));
export const techForLekcja = (id: string) => toLinks(publicArts.filter((a) => a.powiazane.lekcje.includes(id)));
