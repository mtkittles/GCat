import type { Metadata } from "next";
import Link from "next/link";
import TechSearch from "@/components/technologia/TechSearch";
import TechThumb from "@/components/technologia/TechThumb";
import TechCards from "@/components/technologia/TechCards";
import { levelName } from "@/lib/gcodes";
import { artHref, artsObszaru, artsOf, artykulow, dzialyObszaru, recent, TYP_LABEL } from "@/lib/technologia";
import PageHead from "@/components/ui/PageHead";
import { ArrowRight, Footprints, Search } from "lucide-react";
import { SCIEZKA } from "@/lib/sciezka";
import { meta } from "@/lib/seo";

export const metadata: Metadata = meta({
  tytul: "Technologia obróbki skrawaniem — GCat",
  opis: "Narzędzia, płytki ISO, obliczenia parametrów skrawania, proces, mocowanie, materiały i strategie obróbki — po polsku, ze źródłami.",
  sciezka: "/technologia",
});

const dzialy = dzialyObszaru("tech");
const publicArts = artsObszaru("tech");

/* /technologia — szukajka, „żywe karty” działów (V3.0b, TechCards), ostatnio dodane. Dział darmowy (decyzja 2026-11-21). */
export default function TechnologiaPage() {
  const cards = dzialy.map((d) => ({ slug: d.slug, title: d.title, short: d.short, icon: d.icon, big: d.big, pas: d.pas, arts: artsOf(d.slug, publicArts).map((a) => a.title) }));
  const latest = recent(publicArts, 4);
  return (
    <div className="grid gap-6 tech">
      <PageHead title="Technologia" count={artykulow(publicArts.length)}
        lead="Poznaj podstawy skrawania i zaplanuj obróbkę części. Wybierz narzędzie, sprawdź sposób mocowania i oblicz parametry skrawania." />
      <nav aria-label="Dwie drogi" className="tech-drogi">
        <a href="#od-podstaw" className="tech-droga spot">
          <Footprints aria-hidden /><b>Uczę się od podstaw</b><span>Osiem kroków po kolei, od wióra do procesu całej części.</span>
        </a>
        <a href="#szukaj" className="tech-droga spot">
          <Search aria-hidden /><b>Szukam konkretnego tematu</b><span>Wyszukiwarka i działy prowadzą od razu do zagadnienia.</span>
        </a>
      </nav>
      <div id="szukaj" className="tech-szukaj">
        <TechSearch arts={publicArts.map(({ key, title, slug, dzial, typ, short, normy, headings }) => ({ key, title, slug, dzial, typ, short, normy, headings }))} dzialy={dzialy.map(({ slug, title, obszar }) => ({ slug, title, obszar }))} />
        <a href="#od-podstaw" className="tech-szukaj-pods">Uczę się od podstaw<ArrowRight aria-hidden /></a>
      </div>
      <section aria-labelledby="tech-dzialy" className="grid gap-3">
        <h2 id="tech-dzialy" className="sr-only">Działy</h2>
        <TechCards dzialy={cards} />
      </section>
      <section id="od-podstaw" aria-labelledby="tech-sciezka" className="grid gap-3">
        <h2 id="tech-sciezka" className="sec-h">Uczę się od podstaw</h2>
        <p className="tech-sc-lead">Obie drogi prowadzą do tych samych artykułów. Tu masz kolejność, w której warto je czytać.</p>
        <ol className="tech-sc">
          {SCIEZKA.map((k, i) => (
            <li key={k.t}>
              <span className="tech-sc-nr" aria-hidden>{i + 1}</span>
              <span className="tech-sc-txt">
                <b>{k.t}</b>
                <span>{k.opis}</span>
                <span className="tech-sc-art">{k.art.map((key) => {
                  const a = publicArts.find((x) => x.key === key);
                  return a ? <Link key={key} href={artHref(a)}>{a.title}</Link> : null;
                })}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      {latest.length > 0 && (
        <section aria-labelledby="tech-nowe" className="grid gap-3">
          <h2 id="tech-nowe" className="sec-h">Ostatnio dodane</h2>
          <ul className="tech-list">
            {latest.map((a) => {
              const d = dzialy.find((x) => x.slug === a.dzial)!;
              return (
                <li key={a.key}>
                  <Link href={artHref(a)} className="tech-row">
                    <TechThumb a={a} icon={d.icon} />
                    <span className="tech-row-txt">
                      <span className="tech-k">{d.title} · {TYP_LABEL[a.typ]}</span>
                      <b>{a.title}</b>
                      <span className="tech-row-short">{a.short}</span>
                      <span className="tech-row-meta">{levelName(a.poziom)} · {a.obrobka.join(", ")} · {a.minutes} min{a.stan === "szkic" ? " · szkic" : ""}</span>
                      <span className="tech-row-go">Czytaj<ArrowRight aria-hidden /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
