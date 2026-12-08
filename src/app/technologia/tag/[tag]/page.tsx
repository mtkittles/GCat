import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TechDzialList from "@/components/technologia/TechDzialList";
import TechThumb from "@/components/technologia/TechThumb";
import PageHead from "@/components/ui/PageHead";
import { glossary } from "@/lib/content";
import { meta, tytul } from "@/lib/seo";
import { artsByTag, artykulow, dzialBySlug, tagBySlug, tagHref, tagi, type Tag } from "@/lib/technologia";

/* /technologia/tag/<tag> — definicja (hasło słownika albo opis tagu) i artykuły z tym tagiem. Tagi: content/technologia/tagi.yaml. */
/** Nazwa strony tagu: termin hasła słownika („Vc — prędkość skrawania”), a bez hasła nazwa tagu wielką literą. Bez „#” w tytule i adresie. */
const hasloOf = (t: Tag) => (t.haslo ? glossary.find((g) => g.anchor === t.haslo) : undefined);
const nazwaStrony = (t: Tag) => hasloOf(t)?.term ?? t.nazwa.charAt(0).toUpperCase() + t.nazwa.slice(1);

export function generateStaticParams() { return tagi.map((t) => ({ tag: t.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const t = tagBySlug((await params).tag);
  // tag z jednym artykułem nie wnosi nic ponad sam artykuł — poza indeksem (raport SEO, pkt 5.1)
  return t ? meta({ tytul: tytul(nazwaStrony(t), "Technologia", "GCat"), opis: t.opis, sciezka: tagHref(t.slug), noindex: artsByTag(t.slug).length < 2 }) : { title: "Technologia — GCat" };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const t = tagBySlug((await params).tag);
  if (!t) notFound();
  const arts = artsByTag(t.slug);
  const haslo = hasloOf(t);
  const thumbs = Object.fromEntries(arts.map((a) => [a.key, <TechThumb key={a.key} a={a} icon={dzialBySlug(a.dzial)?.icon ?? "proces"} />]));
  return (
    <div className="grid gap-5 tech">
      <PageHead crumbs={[{ href: "/", label: "GCat" }, { href: "/technologia", label: "Technologia" }, { label: nazwaStrony(t) }]}
        title={nazwaStrony(t)} count={arts.length ? artykulow(arts.length) : "brak artykułów"} lead={haslo ? haslo.def : t.opis} />
      {haslo && <p className="text-muted"><Link href={`/slownik#${haslo.anchor}`}>{haslo.term}</Link> w słowniku: wzory i źródła.</p>}
      <TechDzialList arts={arts} thumbs={thumbs} />
      <nav className="tech-tags" aria-label="Inne tagi">
        {tagi.filter((x) => x.slug !== t.slug && artsByTag(x.slug).length > 0).map((x) => <Link key={x.slug} href={tagHref(x.slug)} className="tech-tag">{x.nazwa}</Link>)}
      </nav>
    </div>
  );
}
