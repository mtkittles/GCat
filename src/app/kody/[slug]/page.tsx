import { notFound } from "next/navigation";
import CardView from "@/components/karta/CardView";
import { bySlug, gcodes } from "@/lib/gcodes";
import { kartaMdx } from "@/lib/mdx/kody";
import { techForKod } from "@/lib/technologia";

import { meta, tytul } from "@/lib/seo";
export function generateStaticParams() { return gcodes.map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = bySlug((await params).slug);
  return g ? meta({ tytul: tytul(g.seoTitle || `${g.code} — ${g.name}`, "GCat"), opis: g.seoDescription || g.short, sciezka: `/kody/${g.slug}`, wlasnyObraz: true }) : { title: "Kod — GCat" };
}

/* Układ karty: src/components/karta/CardView.tsx (ten sam widok w edytorze treści). */
export default async function CodePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = bySlug((await params).slug);
  if (!g) notFound();
  // artykuł karty z content/kody/<slug>.mdx (dane karty: frontmatter tego samego pliku)
  const mdx = g.hasArticle ? await kartaMdx(g.slug) : null;
  const article = mdx && { node: await mdx.render(), headings: mdx.headings, hasDiagram: mdx.hasDiagram, hasAddrTable: mdx.hasAddrTable, programs: mdx.programs };
  return <CardView g={g} article={article} tech={techForKod(g.slug)} />;
}
