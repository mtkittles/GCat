import { programHref } from "@/lib/simLink";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import PageHead from "@/components/ui/PageHead";
import { artykulMdx } from "@/lib/mdx/technologia";
import { jsonLdArtykul, jsonLdTekst } from "@/lib/jsonld";
import { lastmod } from "@/lib/lastmod";
import { meta, tytul } from "@/lib/seo";
import { doListy, artByKey, artHref, artsOf, artykuly, artykulow, BAZA, dzialBySlug, dzialHref, dzialy, dzialyObszaru, obszarDzialu, type Obszar, type TechArt } from "@/lib/technologia";
import { DzialIcon } from "./icons";
import ProGate from "./ProGate";
import SledzArtykul from "./SledzArtykul";
import Sprawdzenie from "@/components/edycja/Sprawdzenie";
import { kotwiceGdzieIndziej } from "@/lib/dawne-kotwice";
import DawnaKotwica from "./DawnaKotwica";
import TechArticleView from "./TechArticleView";
import TechDzialList from "./TechDzialList";
import TechThumb from "./TechThumb";

/*
  Strona działu i strona artykułu — wspólne dla /technologia i /pomiar (2026-12-16). Trasy w src/app podają tylko obszar;
  adresy z artHref / dzialHref (src/lib/technologia.ts), treść z content/technologia/<dział>/<slug>.mdx.
*/
export const paramsDzialow = (o: Obszar) => dzialyObszaru(o).map((d) => ({ dzial: d.slug }));
export const paramsArtykulow = (o: Obszar) => artykuly.filter((a) => obszarDzialu(a.dzial) === o).map((a) => ({ dzial: a.dzial, slug: a.slug }));

export function metaDzialu(o: Obszar, slug: string): Metadata {
  const d = dzialBySlug(slug);
  return d ? meta({ tytul: tytul(d.naglowek || d.title, BAZA[o].title, "GCat"), opis: d.short, sciezka: dzialHref(d.slug) }) : { title: `${BAZA[o].title} — GCat` };
}

/** Lista artykułów działu z miniaturą rysunku i filtrami (obróbka, poziom). */
export function StronaDzialu({ obszar, slug }: { obszar: Obszar; slug: string }) {
  const d = dzialBySlug(slug);
  if (!d || d.obszar !== obszar) notFound();
  const arts = artsOf(d.slug);
  const pub = arts.filter((a) => a.plan === "free");
  const thumbs = Object.fromEntries(arts.map((a) => [a.key, <TechThumb key={a.key} a={a} icon={d.icon} />]));
  const inne = dzialyObszaru(obszar).filter((x) => x.slug !== d.slug);
  return (
    <div className="grid gap-5 tech">
      <PageHead crumbs={[{ href: "/", label: "GCat" }, { href: BAZA[obszar].href, label: BAZA[obszar].title }, { label: d.title }]}
        icon={<DzialIcon icon={d.icon} />} title={d.naglowek || d.title} count={pub.length ? artykulow(pub.length) : "w przygotowaniu"} lead={d.lead || d.short} />
      {d.wejscia.length > 0 && (
        <nav aria-label="Od czego zacząć">
          <ul className="tech-wej">
            {d.wejscia.map((w) => { const a = artByKey(w.artykul), p = artByKey(w.potem); return a && p && (
              <li key={w.artykul}>
                <Link href={artHref(a)}>{w.napis}</Link>
                <span>{w.opis} Potem: <Link href={artHref(p)}>{p.title}</Link>.</span>
              </li>
            ); })}
          </ul>
        </nav>
      )}
      {d.sciezki.length > 0 && (
        <nav aria-label="Od czego zacząć" className="tech-sc">
          {d.sciezki.map((s) => (
            <section key={s.napis} aria-labelledby={`sc-${s.kroki[0].artykul.split("/")[1]}-${s.kroki.length}`}>
              <h2 id={`sc-${s.kroki[0].artykul.split("/")[1]}-${s.kroki.length}`}>{s.napis}</h2>
              <p className="tech-sc-q">{s.pytanie}</p>
              <ol>
                {s.kroki.map((k) => { const a = artByKey(k.artykul); return a && <li key={k.artykul}>{k.lacznik && <span>{k.lacznik}</span>}<Link href={artHref(a)}>{a.title}</Link></li>; })}
              </ol>
              {s.programy.length > 0 && <p className="tech-sc-p">W symulatorze: {s.programy.map((p, i) => <Fragment key={p.slug}>{i > 0 && ", "}<Link href={programHref(p.slug)}>{p.napis}</Link></Fragment>)}.</p>}
            </section>
          ))}
        </nav>
      )}
      {d.skrot && (() => { const a = artByKey(d.skrot.artykul); return a && <p className="tech-dalej">{d.skrot.napis && `${d.skrot.napis} `}<Link href={artHref(a)}>{d.skrot.link}</Link></p>; })()}
      {pub.length === 0 && (
        <section className="tech-empty">
          <p className="tech-k">Zakres działu</p>
          <p>{d.zakres}</p>
          <p className="text-muted">Pierwsze artykuły są w przygotowaniu.</p>
        </section>
      )}
      <TechDzialList arts={arts.map(doListy)} thumbs={thumbs} grupy={d.grupy} filtr={d.filtr} />
      {d.dalej && (() => { const a = artByKey(d.dalej.artykul); return a && <p className="tech-dalej">{d.dalej.napis} <Link href={artHref(a)}>{a.title}</Link>.</p>; })()}
      {inne.length > 0 && (
        <nav className="tech-other" aria-label={`Inne działy: ${BAZA[obszar].title}`}>
          {inne.map((x) => <Link key={x.slug} href={dzialHref(x.slug)} className="pill-f"><DzialIcon icon={x.icon} width={15} height={15} />{x.title}</Link>)}
        </nav>
      )}
    </div>
  );
}

export function metaArtykulu(o: Obszar, dzial: string, slug: string): Metadata {
  const a = artByKey(`${dzial}/${slug}`);
  if (!a) return { title: `${BAZA[o].title} — GCat` };
  return meta({ tytul: tytul(a.seoTitle || a.title, dzialBySlug(a.dzial)?.title ?? BAZA[o].title, "GCat"), opis: a.short, sciezka: artHref(a), noindex: a.plan === "pro", wlasnyObraz: true });
}

/** Następny artykuł do sprawdzenia po `a`, w kolejności działów (przycisk w trybie edycji). */
function nastepnySzkic(a: TechArt) {
  const l = dzialy.flatMap((d) => artsOf(d.slug)), i = l.findIndex((x) => x.key === a.key), n = [...l.slice(i + 1), ...l.slice(0, i)].find((x) => x.stan === "szkic");
  return n ? { href: artHref(n), tytul: n.title } : null;
}

/** Artykuł; układ: TechArticleView (ten sam widok w edytorze treści). */
export async function StronaArtykulu({ obszar, dzial, slug }: { obszar: Obszar; dzial: string; slug: string }) {
  const a = artByKey(`${dzial}/${slug}`);
  const d = dzialBySlug(dzial);
  if (!a || !d || d.obszar !== obszar) notFound();
  const mdx = await artykulMdx(dzial, slug);
  if (!mdx) notFound();
  const body = await mdx.render();
  // ‹ › tylko po artykułach publicznych (Pro nie wskazuje gościa w ślepy zaułek)
  const list = artsOf(dzial).filter((x) => x.plan === "free" || x.key === a.key);
  const i = list.findIndex((x) => x.key === a.key);
  const ld = a.plan === "free" ? jsonLdArtykul({ href: artHref(a), title: a.title, short: a.short, dodano: a.dodano, zmieniono: lastmod(`content/technologia/${a.dzial}/${a.slug}.mdx`) }) : null;
  const przeniesione = kotwiceGdzieIndziej(a.key);
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(ld) }} />}
      {Object.keys(przeniesione).length > 0 && <DawnaKotwica mapa={przeniesione} />}
      {a.plan === "free" && <SledzArtykul href={artHref(a)} title={a.title} sekcje={a.headings.map(({ id, label }) => ({ id, label }))} />}
      <TechArticleView a={a} dzial={d} body={body} nav={{ prev: list[i - 1], next: list[i + 1] }} redakcja={<Sprawdzenie plik={`content/technologia/${a.key}.mdx`} tytul={a.title} s={{ stan: a.stan, dane: a.dane, sprawdzono: a.sprawdzono, zmienionyPo: a.zmienionyPo }} nast={nastepnySzkic(a)} />} gate={a.plan === "pro" ? (c) => <ProGate>{c}</ProGate> : undefined} />
    </>
  );
}
