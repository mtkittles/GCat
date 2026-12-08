/* Karty kodów z content/kody/*.mdx — przez content/.generated/kody.json (npm run tresci; postinstall/predev/pretest/prebuild). */
import data from "../../content/.generated/kody.json";

export interface GCode {
  code: string; slug: string; name: string; group: string; modal: boolean;
  milling: boolean; turning: boolean; level: 1 | 2 | 3;
  short: string; desc: string;
  syntax: { fanuc: string; sinumerik: string };
  params: { key: string; desc: string }[];
  example: string; sinumerik: string; pitfalls: string[];
  /** Slugi kart powiązanych (gdy brak — karty z tej samej grupy). */
  related?: string[];
  /** znaczenie zależy od wariantu sterowania, np. „system kodów” na tokarkach Fanuc */
  variesBy?: string;
  /** tytuł i opis w wynikach wyszukiwania, gdy inne niż „kod — nazwa” i `short` (SEO-01) */
  seoTitle?: string;
  seoDescription?: string;
  /** false: przykład pokazywany jako kod, bo symulator nie obsługuje tej funkcji. */
  simulate?: boolean;
  /** Tryb symulatora dla przykładu, gdy karta dotyczy obu maszyn, a przykład jest tokarski. */
  exampleMode?: "mill" | "lathe";
  /** Półfabrykat przykładu (frezarka: prostopadłościan z zerem) — gdy automatyczny nie pasuje, np. przy 4/5 osiach. */
  exampleStock?: { x: number; y: number; z: number; ox: number; oy: number; oz: number };
  /** Sterownik, w którego języku zapisano przykład (brak = Fanuc). */
  exampleDialect?: "fanuc" | "sinumerik";
  /** źródła jak w lekcjach (src/content/nauka/sources.ts) */
  sources?: { id: string; where: string; loc?: string; url?: string }[];
  /** ★ — karta opracowana w pełnym układzie (pole `star` w pliku karty) */
  star: boolean;
  /** karta ma artykuł (treść MDX pod frontmatterem) */
  hasArticle: boolean;
}

export const gcodes = data as GCode[];
export const bySlug = (slug: string) => gcodes.find((g) => g.slug === slug);
export const levelName = (l: number) => (l === 1 ? "podstawy" : l === 2 ? "średni" : "zaawansowany");

/** Baner pasujący do rodzaju obróbki opisywanego przez kod. */
export function bannerFor(g: { slug: string; turning: boolean; milling: boolean; group: string }): string {
  if (/g84|g33|g76/.test(g.slug)) return "/img/banner-thread.jpg";
  if (/g81-g83|g85-g86/.test(g.slug)) return "/img/banner-drill.jpg";
  if (g.turning && !g.milling) return "/img/banner-turn.jpg";
  return "/img/banner-mill.jpg";
}
