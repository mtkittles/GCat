import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SourceList from "@/components/lesson/SourceList";
import { diagrams } from "@/components/diagrams";
import { EditLink } from "@/components/edycja/EditMode";
import Rys from "@/components/rys/Rys";
import { rysBySlug } from "@/components/rys/registry";
import PageHead from "@/components/ui/PageHead";
import { glossary } from "@/lib/content";
import { hasloHref, hasloSlug } from "@/lib/glossaryIndex";
import { hasloBySlug, powiazania } from "@/lib/hasla";
import { jsonLdHaslo, jsonLdTekst } from "@/lib/jsonld";
import { meta, tytul } from "@/lib/seo";
import { artHref, artykulow, dzialBySlug, tagHref } from "@/lib/technologia";
import { Title, Wzory, zamienne } from "../Haslo";

/* /slownik/<hasło> — definicja, wzory, rysunek i źródła hasła w HTML strony, dalej lekcje, karty kodów i artykuły na ten temat. */
type P = { params: Promise<{ haslo: string }> };
export function generateStaticParams() { return glossary.map((g) => ({ haslo: hasloSlug(g.anchor) })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const e = hasloBySlug((await params).haslo);
  return e ? meta({ tytul: tytul(e.term, "Słownik CNC", "GCat"), opis: e.def, sciezka: hasloHref(e.anchor) }) : { title: "Słownik — GCat" };
}

/** Ile artykułów pokazać od razu; reszta na stronie tagu. */
const ARTYKULY = 6;

function Sekcja({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section className="grid gap-3" aria-labelledby={id}><h2 id={id} className="hs-h">{title}</h2>{children}</section>;
}
const Poz = ({ href, mark, children }: { href: string; mark: ReactNode; children: ReactNode }) => <Link href={href} className="rel">{mark}<span>{children}</span></Link>;

export default async function HasloPage({ params }: P) {
  const e = hasloBySlug((await params).haslo);
  if (!e) notFound();
  const p = powiazania(e), also = zamienne(e);
  const rys = e.rysunek ? rysBySlug(e.rysunek) : undefined, D = e.diagram ? diagrams[e.diagram] : undefined;
  const fig = rys ? <Rys fig={rys} /> : D ? D() : null;
  return (
    <article className="hs tech">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(jsonLdHaslo({ href: hasloHref(e.anchor), term: e.term, def: e.def, aliases: also })) }} />
      <PageHead crumbs={[{ href: "/", label: "GCat" }, { href: "/slownik", label: "Słownik" }, { label: e.term }]}
        title={<Title term={e.term} />} lead={e.def}>
        {also.length > 0 && <p className="gl-alias">Także: {also.join(", ")}</p>}
        <EditLink kolekcja="slownik" slug={e.anchor} />
      </PageHead>
      {(fig || !!e.formulas?.length) && (
        <div className={`hs-main${fig && e.formulas?.length ? " is-2" : ""}`}>
          {!!e.formulas?.length && <Sekcja id="wzor" title={e.formulas.length > 1 ? "Wzory" : "Wzór"}><Wzory e={e} /></Sekcja>}
          {fig && <div className="gl-fig glossary-fig">{fig}</div>}
        </div>
      )}
      {p.arts.length > 0 && p.tag && (
        <Sekcja id="technologia" title="W Technologii i pomiarze">
          <div className="rel-list rel-tech">{p.arts.slice(0, ARTYKULY).map((a) => <Poz key={a.key} href={artHref(a)} mark={<small>{dzialBySlug(a.dzial)?.title}</small>}>{a.title}</Poz>)}</div>
          {p.arts.length > ARTYKULY && <p className="hs-wiecej"><Link href={tagHref(p.tag.slug)}>Wszystkie na ten temat: {artykulow(p.arts.length)}</Link></p>}
        </Sekcja>
      )}
      {p.lekcje.length > 0 && (
        <Sekcja id="lekcje" title="W lekcjach">
          <div className="rel-list">{p.lekcje.map((l) => <Poz key={l.href} href={l.href} mark={<code>{l.id}</code>}>{l.title}</Poz>)}</div>
        </Sekcja>
      )}
      {p.kody.length > 0 && (
        <Sekcja id="kody" title="Karty kodów">
          <div className="rel-list">{p.kody.map((k) => <Poz key={k.slug} href={`/kody/${k.slug}`} mark={<code>{k.code}</code>}>{k.name}</Poz>)}</div>
        </Sekcja>
      )}
      {p.inne.length > 0 && (
        <Sekcja id="hasla" title="Powiązane hasła">
          <ul className="hs-inne">{p.inne.map((x) => <li key={x.anchor}><Link href={hasloHref(x.anchor)} className="gl-chip">{x.term}</Link></li>)}</ul>
        </Sekcja>
      )}
      {!!e.sources?.length && <SourceList items={e.sources} />}
      <nav className="hs-nav" aria-label="Sąsiednie hasła słownika">
        {p.prev ? <Link href={hasloHref(p.prev.anchor)} rel="prev"><small>Poprzednie</small>{p.prev.term}</Link> : <span />}
        <Link href="/slownik">Wszystkie hasła</Link>
        {p.next ? <Link href={hasloHref(p.next.anchor)} rel="next"><small>Następne</small>{p.next.term}</Link> : <span />}
      </nav>
    </article>
  );
}
