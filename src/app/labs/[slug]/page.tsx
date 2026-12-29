import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Sprawdzenie from "@/components/edycja/Sprawdzenie";
import LabsWpisView from "@/components/labs/LabsWpisView";
import { jsonLdTekst, jsonLdWpis } from "@/lib/jsonld";
import { wpisBySlug, wpisHref, wpisy } from "@/lib/labs";
import { wpisMdx } from "@/lib/mdx/labs";
import { meta, tytul } from "@/lib/seo";

export function generateStaticParams() { return wpisy.map((w) => ({ slug: w.slug })); }
export const dynamicParams = false;

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const w = wpisBySlug((await params).slug);
  if (!w) return { title: "GCat Labs" };
  return meta({ tytul: tytul(w.seoTitle || w.title, "Labs", "GCat"), opis: w.short, sciezka: wpisHref(w) });
}

/* Wpis laboratorium: content/labs/<slug>.mdx, widok src/components/labs/LabsWpisView.tsx, dane strukturalne Article. */
export default async function WpisPage({ params }: P) {
  const { slug } = await params;
  const w = wpisBySlug(slug);
  if (!w) notFound();
  const mdx = await wpisMdx(slug);
  if (!mdx) notFound();
  const body = await mdx.render();
  const i = wpisy.findIndex((x) => x.slug === slug);
  // wpisy od najnowszego: „‹” = nowszy, „›” = starszy
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(jsonLdWpis(w)) }} />
      <LabsWpisView w={w} body={body} nav={{ prev: wpisy[i - 1], next: wpisy[i + 1] }}
        redakcja={<Sprawdzenie plik={`content/labs/${w.slug}.mdx`} tytul={w.title} s={{ stan: w.stan, dane: w.dane, sprawdzono: w.sprawdzono, zmienionyPo: w.zmienionyPo }} />} />
    </>
  );
}
