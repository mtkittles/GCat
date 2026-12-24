import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ResumeLesson } from "@/components/pulpit/types";
import HeroCta from "@/components/pulpit/HeroCta";
import HeroWindow from "@/components/pulpit/HeroWindow";
import ModeleZywe from "@/components/pulpit/ModeleZywe";
import Obszary3, { type ObszarKarta } from "@/components/pulpit/Obszary3";
import Policz from "@/components/pulpit/Policz";
import SourcesMarquee from "@/components/pulpit/SourcesMarquee";
import { CncPreview, PomiarPreview, TechPreview } from "@/components/obszary/previews";
import { IcoCaliper, IcoCnc, IcoMill } from "@/components/obszary/icons";
import { OBSZAR } from "@/lib/obszary";
import { artHref, artsObszaru, artykulow, BAZA, dzialBySlug, noweArtykuly, obszarDzialu, publicArts } from "@/lib/technologia";
import { wpisy } from "@/lib/labs";
import DrogaDetalu from "@/components/pulpit/DrogaDetalu";
import { torIso } from "@/components/pulpit/drogaData";
import Start from "@/components/pulpit/Start";
import Reveal from "@/components/pulpit/Reveal";
import { heroDetale } from "@/components/pulpit/heroData";
import { pasWydawcow } from "@/components/pulpit/wydawcy";
import { lessonHref, readyLessons } from "@/lib/course";
import { exercises, glossary } from "@/lib/content";
import { gcodes } from "@/lib/gcodes";
import { PROGRAMS } from "@/content/programy";
import { sources } from "@/content/nauka/sources";
import { pl } from "@/lib/plural";
import { meta } from "@/lib/seo";
import { ROZWINIECIE, jsonLdMarka, jsonLdTekst } from "@/lib/jsonld";

export const metadata = meta({
  // SEO-01 (decyzja Łukasza 2026-12-08): temat strony w tytule; rozwinięcie marki zostaje w opisie, OG i JSON-LD
  tytul: "Nauka G-kodu i programowania CNC, symulator 2D/3D — GCat",
  opis: "GCat — G-Code Analysis & Technology. Lekcje G-kodu, symulator 2D/3D, dobór narzędzi i parametrów, mocowanie oraz pomiar gotowej części.",
  sciezka: "/",
});

/*
  Strona startowa (przebudowa 2026-12-16, decyzja Łukasza: GCat to G-kod, technologia i jakość po równo). Kolejno: hasło
  i wybór działu, pas źródeł, droga detalu, modele do poruszania, widżety „Policz i sprawdź” (po jednym na dział), okno
  programu z symulatora, nowe artykuły, cztery drogi na start i zwarta lista reszty. Liczby i listy z danych serwisu.
*/
const LESSONS: ResumeLesson[] = (["frezowanie", "toczenie"] as const).flatMap((t) =>
  readyLessons(t).map((l) => ({ track: t, id: l.id, title: l.title, href: lessonHref(t, l.slug!) })));
const DETALE = heroDetale();
const DPI = lessonHref("frezowanie", readyLessons("frezowanie").find((l) => l.id === "F1.1")!.slug!);
const AUTHORS = pasWydawcow(Object.values(sources).map((s) => s.author));
const KODY = gcodes.map(({ code, name, short, slug }) => ({ code, name, short, slug }));

const ARTY = { tech: artsObszaru("tech"), pomiar: artsObszaru("pomiar") };
const dzial = (slug: string, t?: string) => ({ href: `${BAZA[obszarDzialu(slug)].href}/${slug}`, t: t ?? dzialBySlug(slug)!.title });
const OBSZARY: ObszarKarta[] = [
  {
    key: "cnc", href: OBSZAR.cnc.href!, title: OBSZAR.cnc.title, short: OBSZAR.cnc.lead, icon: <IcoCnc />, pv: <CncPreview />,
    skroty: [{ href: "/nauka/start", t: "Plan na 7 dni" }, { href: "/nauka/frezowanie", t: "Frezowanie" }, { href: "/nauka/toczenie", t: "Toczenie" }, { href: "/kody", t: "Kody G i M" }, { href: "/symulator", t: "Symulator" }],
    foot: `${pl(LESSONS.length, "lekcja", "lekcje", "lekcji")}, ${pl(gcodes.length, "karta kodu", "karty kodów", "kart kodów")}`,
  },
  {
    key: "tech", href: OBSZAR.tech.href!, title: OBSZAR.tech.title, short: OBSZAR.tech.lead, icon: <IcoMill />, pv: <TechPreview />,
    skroty: [dzial("narzedzia"), dzial("plytki-iso"), dzial("obliczenia", "Parametry i wzory"), { href: "/kalkulator", t: "Kalkulatory" }, dzial("mocowanie")],
    foot: artykulow(ARTY.tech.length),
  },
  {
    key: "pomiar", href: OBSZAR.pomiar.href!, title: OBSZAR.pomiar.title, short: OBSZAR.pomiar.lead, icon: <IcoCaliper />, pv: <PomiarPreview />,
    skroty: [dzial("czytanie-rysunku"), dzial("tolerancje-geometryczne"), dzial("chropowatosc", "Chropowatość")],
    foot: artykulow(ARTY.pomiar.length),
  },
];

const DATA = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", timeZone: "UTC" });
const NOWE = noweArtykuly(6).map((a) => ({ key: a.key, href: artHref(a), title: a.title, short: a.short, dzial: dzialBySlug(a.dzial)?.title ?? a.dzial, data: a.dodano }));

const START = [
  { h: "Uczę się od zera", tab: "Od zera", p: "Nie musisz znać G-kodu ani maszyny.", k: [{ href: "/nauka/start", t: "Plan na 7 dni" }, { href: "/zadania/pierwszy-ruch", t: "Pierwsze ćwiczenie" }, { href: "/nauka/toczenie", t: "Ścieżka toczenia" }] },
  { h: "Dobieram narzędzia i parametry", tab: "Dobór", p: "Wiesz, co robisz, potrzebujesz liczb i zasad.", k: [{ href: "/technologia/narzedzia", t: "Katalog narzędzi" }, { href: "/technologia/obliczenia/predkosc-skrawania", t: "Prędkość skrawania i obroty" }, { href: "/technologia/plytki-iso/oznaczenie-plytek-tokarskich", t: "Oznaczenie płytek" }] },
  { h: "Mam problem przy obróbce", tab: "Problem", p: "Zacznij od objawu, potem sprawdź przyczynę.", k: [{ href: "/technologia/proces/diagnostyka", t: "Rozpoznaj problem" }, { href: "/technologia/proces/zuzycie-ostrza", t: "Zużycie ostrza" }, { href: "/technologia/proces/drgania", t: "Drgania" }] },
  { h: "Mierzę i sprawdzam części", tab: "Pomiar", p: "Od zapisu na rysunku do wyniku w raporcie.", k: [{ href: "/pomiar/tolerancje-geometryczne/ramka-tolerancji-i-bazy", t: "Ramka tolerancji i bazy" }, { href: "/pomiar/tolerancje-geometryczne/tolerancje-polozenia", t: "Tolerancje położenia" }, { href: "/pomiar/chropowatosc/parametry-chropowatosci", t: "Parametry chropowatości" }] },
];
const RESZTA = [
  { href: "/zadania", t: "Zadania", n: pl(exercises.length, "zadanie", "zadania", "zadań") },
  { href: "/programy", t: "Gotowe programy", n: pl(PROGRAMS.length, "program", "programy", "programów") },
  { href: "/kalkulator", t: "Kalkulatory", n: "skrawanie, ugięcie, temperatura" },
  { href: "/slownik", t: "Słownik CNC", n: pl(glossary.length, "hasło", "hasła", "haseł") },
  { href: "/fiszki", t: "Fiszki", n: "powtórki" },
  { href: "/labs", t: "GCat Labs", n: pl(wpisy.length, "wpis", "wpisy", "wpisów") },
];

export default function Home() {
  return (
    <div className="pulpit pv3">
      {/* dane marki dla wyszukiwarek (WebSite + Organization) — src/lib/jsonld.ts */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(jsonLdMarka()) }} />
      <Reveal />
      <div className="st">
        <section className="h3 st-h" aria-labelledby="pw-title">
          {/* rozwinięcie nazwy marki (MARKA.rozwiniecie w src/lib/jsonld.ts) — nad hasłem, hasło zostaje H1 */}
          <p className="h3-eyebrow"><span lang="en">{ROZWINIECIE.en}</span><span className="brand-sep" aria-hidden> · </span><span className="h3-eyebrow-pl">{ROZWINIECIE.pl}</span></p>
          <h1 id="pw-title" className="h3-title">Nauka, symulacja i technologia obróbki CNC.</h1>
          <div className="st-p">
            <p className="h3-lead">Naucz się programować obrabiarki CNC, dobierać narzędzia i parametry skrawania oraz sprawdzać dokładność wykonania części. Korzystaj z interaktywnych modeli, kalkulatorów i symulatora G-kodu.</p>
            <HeroCta lessons={LESSONS} />
          </div>
        </section>
        <Obszary3 items={OBSZARY} />
      </div>

      <SourcesMarquee authors={AUTHORS} n={Object.keys(sources).length} />

      <section className="pz" aria-labelledby="pz-droga" data-rv>
        <header className="pz-head">
          <h2 id="pz-droga" className="pz-title">Jeden detal, od rysunku do pomiaru</h2>
          <p className="pz-lead">Ta sama płytka przechodzi przez wszystkie trzy działy. Wybierz etap i zobacz, co się z nią dzieje.</p>
        </header>
        <DrogaDetalu tor={torIso(DETALE[0])} code={DETALE[0].code} simHref={DETALE[0].simHref} />
      </section>

      <section className="pz" aria-labelledby="pz-modele" data-rv>
        <header className="pz-head">
          <h2 id="pz-modele" className="pz-title">Zobacz, zanim przeczytasz</h2>
          <p className="pz-lead">Artykuły mają modele, które obracasz i zmieniasz sam. Dwa z nich masz tutaj.</p>
        </header>
        <ModeleZywe />
      </section>

      <section className="pz" aria-labelledby="pz-policz" data-rv>
        <header className="pz-head">
          <h2 id="pz-policz" className="pz-title">Policz i sprawdź od razu</h2>
          <p className="pz-lead">Po jednym narzędziu z każdego działu. Działają na telefonie przy maszynie.</p>
        </header>
        <Policz kody={KODY} />
      </section>

      <section className="pz" aria-labelledby="pz-sym" data-rv>
        <header className="pz-head">
          <h2 id="pz-sym" className="pz-title">Program, zanim trafi na maszynę</h2>
          <p className="pz-lead">Symulator pokazuje tor narzędzia, zebrany materiał i błędy w kodzie. Wybierz płytkę, wałek albo korpus.</p>
        </header>
        <HeroWindow detale={DETALE} />
        <p className="pl-uw">Na Fanucu wymiary mają tu kropkę. Bez niej liczba może oznaczać tysięczne części milimetra, zależnie od parametru 3401#0. Wyjaśnia to <Link href={DPI}>lekcja o budowie programu</Link>.</p>
      </section>

      <section className="pz" aria-labelledby="pz-nowe" data-rv>
        <header className="pz-head">
          <h2 id="pz-nowe" className="pz-title">Nowe artykuły</h2>
          <p className="pz-lead">Razem jest ich {publicArts.length}. Wszystkie znajdziesz w działach <Link href="/technologia">Technologia</Link> oraz <Link href="/pomiar">Pomiar i jakość</Link>.</p>
        </header>
        <ul className="nw">
          {NOWE.map((a) => (
            <li key={a.key}><Link href={a.href} className="nw-k">
              <span className="nw-m"><b>{a.dzial}</b><time dateTime={a.data}>{DATA.format(new Date(a.data))}</time></span>
              <h3>{a.title}</h3><p>{a.short}</p>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="pz" aria-labelledby="pz-start" data-rv>
        <header className="pz-head"><h2 id="pz-start" className="pz-title">Od czego zacząć</h2></header>
        <Start drogi={START} />
        <ul className="rs" aria-label="Pozostałe części serwisu">
          {RESZTA.map((r) => <li key={r.href}><Link href={r.href}><b>{r.t}</b><span>{r.n}</span><ArrowUpRight aria-hidden /></Link></li>)}
        </ul>
      </section>
    </div>
  );
}
