import Link from "next/link";
import type { ReactNode } from "react";
import LeftToc from "@/components/LeftToc";
import ProgLinks from "@/components/ProgLinks";
import SourceList from "@/components/lesson/SourceList";
import TocDrawer from "@/components/TocDrawer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Chip from "@/components/ui/Chip";
import PageBanner from "@/components/ui/PageBanner";
import { relatedOf } from "@/components/technologia/TechArticleView";
import { levelName } from "@/lib/gcodes";
import { dataKrotka } from "@/lib/odcisk";
import { dataPl, KATEGORIA_LABEL, RODZAJ_LABEL, RODZAJ_OPIS, type WpisLabsDane } from "@/lib/labs";
import { OBROBKA_LABEL } from "@/lib/technologia";

/*
  Widok wpisu Labs (/labs/<slug>). Układ jak artykuł Technologii (TechArticleView): spis z lewej, treść,
  „Więcej w GCat” (powiązania z Technologią, kartami, lekcjami), Źródła, skrót z prawej.
  Pod nagłówkiem: data, autor i rodzaj wpisu (studium obliczeniowe albo z produkcji) z wyjaśnieniem.
*/

function H({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="card-h">{children}</h2>;
}

export default function LabsWpisView({ w, body, nav = {}, redakcja }: { /** przycisk „Oznacz jako sprawdzony” w trybie edycji */ redakcja?: ReactNode; w: WpisLabsDane; body: ReactNode; nav?: { prev?: WpisLabsDane; next?: WpisLabsDane } }) {
  const rel = relatedOf(w);
  const relItems = [...rel.artykuly, ...rel.kody, ...rel.lekcje, ...rel.hasla];
  const hasRel = relItems.length > 0 || rel.kalkulator;
  const toc = [
    ...w.headings.map((h) => ({ id: h.id, label: h.label })),
    ...(hasRel ? [{ id: "wiecej", label: "Więcej w GCat" }] : []),
    { id: "zrodla", label: "Źródła" },
  ];
  const data = dataPl(w.data);

  return (
    <div className="article-layout cc tech-art labs-art">
      <aside className="cc-left" aria-label="Spis treści"><LeftToc items={toc} title="W tym wpisie" /></aside>
      <ProgLinks />
      <article className="grid gap-6 min-w-0 code-card">
        <Breadcrumbs items={[{ href: "/", label: "GCat" }, { href: "/labs", label: "GCat Labs" }, { label: w.title }]} />
        <PageBanner plain kicker={`Labs · ${KATEGORIA_LABEL[w.kategoria]}`} title={w.title}
          subtitle={`${data} · ${w.autor}`}
          meta={<>
            {w.stan === "szkic" && <Chip tone="warning">szkic — do weryfikacji</Chip>}
            {w.sprawdzono && <Chip>sprawdzono {dataKrotka(w.sprawdzono)}</Chip>}
            <Chip tone="accent">{RODZAJ_LABEL[w.rodzaj]}</Chip>
            <Chip tone="neutral">{levelName(w.poziom)}</Chip>
            {w.obrobka.map((o) => <Chip key={o} tone="neutral">{OBROBKA_LABEL[o]}</Chip>)}
            <Chip>{w.minutes} min czytania</Chip>
          </>} />
        <p className="lead max-w-prose">{w.short}</p>
        <p className="labs-rodzaj"><b>{RODZAJ_LABEL[w.rodzaj]}.</b> {RODZAJ_OPIS[w.rodzaj]}</p>
        <div className="article grid gap-4">{body}</div>
        {hasRel && (
          <section className="grid gap-3">
            <H id="wiecej">Więcej w GCat</H>
            <div className="rel-list">
              {relItems.map((r) => <Link key={r.href} href={r.href} className="rel"><code>{r.tag}</code><span>{r.label}</span></Link>)}
              {rel.kalkulator && <Link href="/kalkulator" className="rel"><code>kalkulator</code><span>Parametry skrawania — obroty, posuw, wydajność</span></Link>}
            </div>
          </section>
        )}
        {w.sources.length ? <SourceList items={w.sources} /> : (
          <section className="ls-src" aria-labelledby="zrodla">
            <h2 id="zrodla">Źródła</h2>
            <p className="ls-src-note">Do uzupełnienia — wpis nie ma jeszcze wskazanych źródeł.</p>
          </section>
        )}
        {redakcja}
        <nav className="article-nav">
          <span>{nav.prev && <Link href={`/labs/${nav.prev.slug}`}>‹ {nav.prev.title}</Link>}</span>
          <Link href="/labs">GCat Labs</Link>
          <span>{nav.next && <Link href={`/labs/${nav.next.slug}`}>{nav.next.title} ›</Link>}</span>
        </nav>
      </article>
      <aside className="cc-right">
        <div className="cq">
          <div className="cq-card">
            <div className="cq-head"><span>GCat Labs</span></div>
            <div className="cq-tags">
              <span>{KATEGORIA_LABEL[w.kategoria]}</span><span>{RODZAJ_LABEL[w.rodzaj]}</span><span>{levelName(w.poziom)}</span>
              <span>{w.minutes} min</span>
            </div>
            <p className="tech-q-note"><time dateTime={w.data}>{data}</time> · {w.autor}</p>
          </div>
          <nav className="cq-card cq-toc" aria-label="W tym wpisie">
            <p className="cq-l">W tym wpisie</p>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
          </nav>
          {rel.artykuly.length > 0 && (
            <div className="cq-card">
              <p className="cq-l">W Technologii</p>
              <ul className="cq-links">{rel.artykuly.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>
          )}
          {rel.kody.length > 0 && (
            <div className="cq-card">
              <p className="cq-l">Kody</p>
              <div className="cq-rel">{rel.kody.map((r) => <Link key={r.href} href={r.href}>{r.tag}</Link>)}</div>
            </div>
          )}
        </div>
      </aside>
      <div className="toc-drawer-only"><TocDrawer title={w.title} items={toc} /></div>
    </div>
  );
}
