import Link from "next/link";
import type { ReactNode } from "react";
import LeftToc from "@/components/LeftToc";
import ProgLinks from "@/components/ProgLinks";
import { dataKrotka } from "@/lib/odcisk";
import SourceList from "@/components/lesson/SourceList";
import TocDrawer from "@/components/TocDrawer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageBanner from "@/components/ui/PageBanner";
import type { EditSlot } from "@/components/karta/CardView";
import { hasloHref } from "@/lib/glossaryIndex";
import { glossary } from "@/lib/content";
import { bySlug, levelName } from "@/lib/gcodes";
import { artByKey, artHref, BAZA, dzialHref, lekcjaById, OBROBKA_LABEL, tagBySlug, tagHref, TYP_LABEL, type Dzial, type Tag, type TechArt } from "@/lib/technologia";
import { DzialIcon } from "./icons";

/*
  Widok artykułu Technologii — wspólny dla strony /technologia/<dział>/<slug> (render przy buildzie)
  i edytora treści (/edytor/technologia/…): edytor podaje treść jako żywy edytor, a `edit` owija pola frontmattera.
  Układ jak karta kodu (CardView): spis z lewej, treść, Źródła, ‹ › w dziale, skrót z prawej.
  Nagłówek: okruszki + tytuł + jedna linia (stan, poziom, obróbka, czas); dział i typ są w okruszkach (2026-12-14).
  Tagi, normy i kody G/M — rząd chipów na końcu, przed Źródłami (zamiast listy „Powiązane”, audyt 2026-12-08).
*/

export interface TechNav { prev?: TechArt; next?: TechArt }

/** Powiązania z rozwiązanymi tytułami (nieznane klucze pomija — build i tak je zgłasza). Artykuł Technologii pokazuje tylko kody, lekcje i kalkulator — hasła i artykuły zastąpiły tagi; Labs korzysta ze wszystkich. */
export function relatedOf(a: Pick<TechArt, "powiazane">) {
  const p = a.powiazane;
  return {
    kody: p.kody.map(bySlug).filter((g): g is NonNullable<typeof g> => !!g).map((g) => ({ href: `/kody/${g.slug}`, tag: g.code, label: g.name })),
    lekcje: p.lekcje.map(lekcjaById).filter((l): l is NonNullable<typeof l> => !!l).map((l) => ({ href: l.href, tag: l.id, label: l.title })),
    hasla: p.hasla.map((h) => glossary.find((g) => g.anchor === h)).filter((g): g is NonNullable<typeof g> => !!g).map((g) => ({ href: hasloHref(g.anchor), tag: "hasło", label: g.term })),
    artykuly: p.artykuly.map(artByKey).filter((x): x is TechArt => !!x).map((x) => ({ href: artHref(x), tag: TYP_LABEL[x.typ], label: x.title })),
    kalkulator: p.kalkulator,
  };
}

export default function TechArticleView({ a, dzial, body, nav = {}, edit = (_k, v) => v, redakcja, gate }: {
  a: TechArt; dzial: Dzial; body: ReactNode; nav?: TechNav;
  /** tryb edycji: owija pola artykułu (kliknij i edytuj) */
  edit?: EditSlot;
  /** na końcu artykułu, tylko strona: przycisk „Oznacz jako sprawdzony” w trybie edycji */
  redakcja?: ReactNode;
  /** artykuł Pro: bramka zamiast treści dla gościa (strona); w edytorze brak */
  gate?: (content: ReactNode) => ReactNode;
}) {
  const rel = relatedOf(a);
  const tags = a.tagi.map(tagBySlug).filter((t): t is Tag => !!t);
  const toc = [
    ...a.headings.map((h) => ({ id: h.id, label: h.label })),
    { id: "zrodla", label: "Źródła" },
  ];

  const head = (
    <>
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { href: BAZA[dzial.obszar].href, label: BAZA[dzial.obszar].title }, { href: dzialHref(dzial.slug), label: dzial.title }, { label: a.title }]} />
      {edit("head", (
        <PageBanner plain title={a.title}
          meta={<p className="tech-meta">
            {a.stan === "szkic" && <span className="tech-meta-szkic"><Link href={`${dzialHref(dzial.slug)}#szkic`}>szkic</Link></span>}
            {a.sprawdzono && <span>sprawdzono <time dateTime={a.sprawdzono}>{dataKrotka(a.sprawdzono)}</time></span>}
            {a.plan === "pro" && <span className="tech-meta-pro">Pro</span>}
            <span>{levelName(a.poziom)}</span>
            {a.obrobka.length > 0 && <span>{a.obrobka.map((o) => OBROBKA_LABEL[o]).join(", ")}</span>}
            <span>{a.minutes} min</span>
          </p>} />
      ))}
      {edit("short", <p className="lead max-w-prose">{a.short}</p>)}
    </>
  );

  // tagi, normy i kody na końcu artykułu (decyzja Łukasza 2026-12-14: u góry zajmowały za dużo miejsca)
  const tagsSec = (tags.length > 0 || rel.kody.length > 0 || rel.kalkulator || a.normy.length > 0) && edit("powiazane", (
    <nav className="tech-tags-sec" aria-label="Tematy i kody">
      <p className="tech-tags-l">Tematy i kody</p>
      <div className="tech-tags">
        {tags.map((t) => <Link key={t.slug} href={tagHref(t.slug)} className="tech-tag">{t.nazwa}</Link>)}
        {a.normy.map((n) => <span key={n} className="tech-tag tech-tag-kod">{n}</span>)}
        {rel.kody.map((r) => <Link key={r.href} href={r.href} className="tech-tag tech-tag-kod" title={r.label}>{r.tag}</Link>)}
        {rel.kalkulator && <Link href="/kalkulator" className="tech-tag tech-tag-kod">kalkulator</Link>}
      </div>
    </nav>
  ));

  const sourcesSec = edit("sources", a.sources.length ? <SourceList items={a.sources} /> : (
    <section className="ls-src" aria-labelledby="zrodla">
      <h2 id="zrodla">Źródła</h2>
      <p className="ls-src-note">Do uzupełnienia — artykuł nie ma jeszcze wskazanych źródeł. Wartości liczbowe traktuj jako orientacyjne; obowiązuje katalog producenta narzędzia.</p>
    </section>
  ));

  const footerNav = (
    <nav className="article-nav">
      <span>{nav.prev && <Link href={artHref(nav.prev)}>‹ {nav.prev.title}</Link>}</span>
      <Link href={dzialHref(dzial.slug)}>{dzial.title}</Link>
      <span>{nav.next && <Link href={artHref(nav.next)}>{nav.next.title} ›</Link>}</span>
    </nav>
  );

  const content = <div className="article grid gap-4">{body}</div>;

  return (
    <div className="article-layout cc tech-art">
      <aside className="cc-left" aria-label="Spis treści"><LeftToc items={toc} title="W tym artykule" /></aside>
      <ProgLinks />
      <article className="grid gap-6 min-w-0 code-card">
        {head}
        {gate ? gate(content) : content}
        {tagsSec}
        {sourcesSec}
        {redakcja}
        {footerNav}
      </article>
      <aside className="cc-right">
        <div className="cq">
          <div className="cq-card">
            <div className="cq-head tech-q-head"><DzialIcon icon={dzial.icon} className="tech-q-ico" /><span>{dzial.title}</span></div>
            <div className="cq-tags">
              <span>{TYP_LABEL[a.typ]}</span><span>{levelName(a.poziom)}</span>
              {a.obrobka.map((o) => <span key={o}>{OBROBKA_LABEL[o]}</span>)}
              <span>{a.minutes} min</span>
            </div>
            {a.stan === "szkic" && <p className="tech-q-note"><Link href={`${dzialHref(dzial.slug)}#szkic`}>Co znaczy „szkic”?</Link></p>}
          </div>
          <nav className="cq-card cq-toc" aria-label="W tym artykule">
            <p className="cq-l">W tym artykule</p>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
          </nav>
          {rel.kody.length > 0 && (
            <div className="cq-card">
              <p className="cq-l">Kody</p>
              <div className="cq-rel">{rel.kody.map((r) => <Link key={r.href} href={r.href}>{r.tag}</Link>)}</div>
            </div>
          )}
          {rel.lekcje.length > 0 && (
            <div className="cq-card">
              <p className="cq-l">W lekcjach</p>
              <ul className="cq-links">{rel.lekcje.map((l) => <li key={l.href}><Link href={l.href}><code>{l.tag}</code>{l.label}</Link></li>)}</ul>
            </div>
          )}
        </div>
      </aside>
      <div className="toc-drawer-only"><TocDrawer title={a.title} items={toc} /></div>
    </div>
  );
}
