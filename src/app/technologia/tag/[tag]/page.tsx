import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TechDzialList from "@/components/technologia/TechDzialList";
import TechThumb from "@/components/technologia/TechThumb";
import PageHead from "@/components/ui/PageHead";
import { glossary } from "@/lib/content";
import { hasloHref } from "@/lib/glossaryIndex";
import { meta, OPIS_MAX, tytul } from "@/lib/seo";
import { doListy, artsByTag, artykulow, dzialBySlug, tagBySlug, tagHref, tagi, type Tag } from "@/lib/technologia";

/* /technologia/tag/<tag> — definicja (hasło słownika albo opis tagu) i artykuły z tym tagiem. Tagi: content/technologia/tagi.yaml. */
/** Nazwa strony tagu: termin hasła słownika („Vc — prędkość skrawania”), a bez hasła nazwa tagu wielką literą. Bez „#” w tytule i adresie. */
const hasloOf = (t: Tag) => (t.haslo ? glossary.find((g) => g.anchor === t.haslo) : undefined);
const nazwaStrony = (t: Tag) => hasloOf(t)?.term ?? t.nazwa.charAt(0).toUpperCase() + t.nazwa.slice(1);

/** „Bicie narzędzia: 4 artykuły w GCat. Przeczytasz: …” — tyle pełnych tytułów, ile mieści się w limicie. */
function opisTagu(nazwa: string, tytuly: string[]): string {
  const p = `${nazwa}: ${artykulow(tytuly.length)} w GCat. Przeczytasz: `;
  let i = tytuly.length;
  const lista = () => tytuly.slice(0, i).map((x) => x.replace(/[?.]$/, "")).join("; ");
  while (i > 1 && p.length + lista().length + 1 > OPIS_MAX) i--;
  return `${p}${lista()}.`;
}

export function generateStaticParams() { return tagi.map((t) => ({ tag: t.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const t = tagBySlug((await params).tag);
  if (!t) return { title: "Technologia — GCat" };
  const arts = artsByTag(t.slug);
  // tytuł z dopiskiem „artykuły”, żeby nie powtarzał tytułu działu (tag „mocowanie” a dział Mocowanie);
  // opis: liczba i tytuły artykułów (definicję ma strona hasła w słowniku)
  return meta({
    tytul: tytul(`${nazwaStrony(t)}: artykuły`, "Technologia", "GCat"),
    opis: opisTagu(nazwaStrony(t), arts.map((a) => a.title)),
    sciezka: tagHref(t.slug),
    // tag z jednym artykułem nie wnosi nic ponad sam artykuł — poza indeksem (raport SEO, pkt 5.1)
    noindex: arts.length < 2,
  });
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
      {haslo && <p className="text-muted"><Link href={hasloHref(haslo.anchor)}>{haslo.term}</Link> w słowniku: wzory i źródła.</p>}
      <TechDzialList arts={arts.map(doListy)} thumbs={thumbs} />
      <nav className="tech-tags" aria-label="Inne tagi">
        {tagi.filter((x) => x.slug !== t.slug && artsByTag(x.slug).length > 0).map((x) => <Link key={x.slug} href={tagHref(x.slug)} className="tech-tag">{x.nazwa}</Link>)}
      </nav>
    </div>
  );
}
