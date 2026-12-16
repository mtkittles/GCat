import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ResumeLesson } from "@/components/pulpit/types";
import HeroWindow from "@/components/pulpit/HeroWindow";
import HeroCta from "@/components/pulpit/HeroCta";
import SourcesMarquee from "@/components/pulpit/SourcesMarquee";
import BentoCards, { type BentoItem } from "@/components/ui/BentoCards";
import { CncPreview, PomiarPreview, TechPreview } from "@/components/obszary/previews";
import { IcoBook, IcoCaliper, IcoCalculator, IcoCnc, IcoCode, IcoMill, IcoPath, IcoSim } from "@/components/obszary/icons";
import { OBSZAR } from "@/lib/obszary";
import { artsObszaru, artykulow, dzialyObszaru, publicArts } from "@/lib/technologia";
import { wpisy } from "@/lib/labs";
import DrogaDetalu from "@/components/pulpit/DrogaDetalu";
import { torIso } from "@/components/pulpit/drogaData";
import Reveal from "@/components/pulpit/Reveal";
import { heroDetale } from "@/components/pulpit/heroData";
import { ShotCalc, ShotLesson, ShotSim } from "@/components/pulpit/Shots";
import { lessonHref, readyLessons } from "@/lib/course";
import { gcodes } from "@/lib/gcodes";
import { PROGRAMS } from "@/content/programy";
import { sources } from "@/content/nauka/sources";
import { pl, plural } from "@/lib/plural";
import { meta } from "@/lib/seo";
import { ROZWINIECIE, jsonLdMarka, jsonLdTekst } from "@/lib/jsonld";

export const metadata = meta({
  // SEO-01 (decyzja Łukasza 2026-12-08): temat strony w tytule; rozwinięcie marki zostaje w opisie, OG i JSON-LD
  tytul: "Nauka G-kodu i programowania CNC, symulator 2D/3D — GCat",
  opis: "GCat — G-Code Analysis & Technology. Lekcje G-kodu, symulator 2D/3D, dobór narzędzi i parametrów, mocowanie oraz pomiar gotowej części.",
  sciezka: "/",
});

/*
  Strona startowa (V3.1, „w duchu Framera”, czerń): krótki nagłówek z mottem, okno programu z trzema detalami,
  pas producentów i norm z bibliografii (przewijany, jedna linia), droga detalu od rysunku do pomiaru (2026-12-16), trzy obszary GCat i „Od pierwszego bloku…”
  jako żywe karty bento (BentoCards — wzór kart Technologii, 2026-12-08), zakończenie. Panel boczny i dok bez zmian.
  Wszystkie liczby i treści z danych serwisu.
*/
const LESSONS: ResumeLesson[] = (["frezowanie", "toczenie"] as const).flatMap((t) =>
  readyLessons(t).map((l) => ({ track: t, id: l.id, title: l.title, href: lessonHref(t, l.slug!) })));
const DETALE = heroDetale();

/** Wydawcy dokumentów z bibliografii kursu (firmy i normy, bez autorów podręczników), od najczęściej cytowanych. */
const AUTHORS = (() => {
  const n = new Map<string, number>();
  for (const s of Object.values(sources)) {
    // bez autorów podręczników i bez encyklopedii (decyzja Łukasza 2026-12-16: producenci, normy, uczelnie)
    if (/^[A-ZŁŚŻŹ]\. |Wikipedia/.test(s.author)) continue;
    const a = s.author.replace(/\s*\(.*\)$/, "").replace(/^Siemens$/, "Siemens Sinumerik");
    n.set(a, (n.get(a) ?? 0) + 1);
  }
  return [...n.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], "pl")).map(([a]) => a);
})();
const N_SOURCES = Object.keys(sources).length;

/** Trzy obszary GCat (OBSZAR w src/lib/obszary.ts) — rząd równych kart; na telefonie zwarte wiersze (pulpit.css). */
const TECH = dzialyObszaru("tech");
const ARTY = { tech: artsObszaru("tech"), pomiar: artsObszaru("pomiar") };
const OBSZARY_KARTY: BentoItem[] = [
  {
    key: "cnc", href: OBSZAR.cnc.href!, title: OBSZAR.cnc.title, short: OBSZAR.cnc.lead, icon: <IcoCnc />, pv: <CncPreview />,
    foot: `${pl(LESSONS.length, "lekcja", "lekcje", "lekcji")} · ${pl(gcodes.length, "kod", "kody", "kodów")}`,
  },
  {
    key: "tech", href: OBSZAR.tech.href!, title: OBSZAR.tech.title, short: OBSZAR.tech.lead, icon: <IcoMill />, pv: <TechPreview />,
    foot: `${pl(TECH.length, "dział", "działy", "działów")} · ${artykulow(ARTY.tech.length)}`,
  },
  {
    key: "pomiar", href: OBSZAR.pomiar.href!, title: OBSZAR.pomiar.title, short: OBSZAR.pomiar.lead, icon: <IcoCaliper />, pv: <PomiarPreview />,
    foot: `${artykulow(ARTY.pomiar.length)} · nowy dział`,
  },
];
/** „Od pierwszego bloku do gotowego detalu”: nauka (duża), symulator, kalkulatory, Labs, programy, kody. */
const KROKI: BentoItem[] = [
  {
    key: "nauka", big: true, href: "/nauka", title: "Ucz się składni", icon: <IcoBook />, pv: <ShotLesson />,
    short: "Lekcje frezowania i toczenia z testami po każdym temacie, od osi i układu współrzędnych do cykli i podprogramów.",
    chips: ["Frezowanie", "Toczenie", "Fanuc", "Sinumerik", "Plan na 7 dni"],
    foot: pl(LESSONS.length, "lekcja", "lekcje", "lekcji"),
  },
  {
    key: "sym", href: "/symulator", title: "Testuj w symulatorze", icon: <IcoSim />, pv: <ShotSim />,
    short: "Tor narzędzia 2D/3D, zebrany materiał i uwagi walidatora, zanim program trafi na maszynę.",
    foot: "Otwórz symulator",
  },
  {
    key: "kal", href: "/kalkulator", title: "Stosuj w praktyce", icon: <IcoCalculator />, pv: <ShotCalc />,
    short: "Obroty, posuw i czas maszynowy dla frezowania, toczenia, wiercenia i gwintowania — na telefonie przy maszynie.",
    foot: "4 rodzaje obróbki",
  },
  {
    key: "labs", href: "/labs", title: "GCat Labs", icon: <IcoPath />,
    short: "Studia przypadków i dobór narzędzi: problem, obliczenia, program, wniosek.",
    chips: wpisy.slice(0, 2).map((w) => w.title.split(":")[0]),
    foot: pl(wpisy.length, "wpis", "wpisy", "wpisów"),
  },
  {
    key: "prog", href: "/programy", title: "Gotowe programy", icon: <IcoMill />,
    short: "Programy detali z tabelą narzędzi — otwierasz w symulatorze i zmieniasz.",
    foot: pl(PROGRAMS.length, "program", "programy", "programów"),
  },
  {
    key: "kody", href: "/kody", title: "Kody G i M", icon: <IcoCode />,
    short: "Karty kodów z przykładami Fanuc i Sinumerik oraz typowymi błędami.",
    foot: pl(gcodes.length, "karta", "karty", "kart"),
  },
];

export default function Home() {
  return (
    <div className="pulpit pv3">
      {/* dane marki dla wyszukiwarek (WebSite + Organization) — src/lib/jsonld.ts */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(jsonLdMarka()) }} />
      <Reveal />
      {/* Pierwszy ekran (pakiet F, audyt 12.2026): od 1200 px tekst po lewej, pokaz programu po prawej; liczniki pod pokazem */}
      <div className="h3-row">
        <section className="h3" aria-labelledby="pw-title">
          {/* rozwinięcie nazwy marki (MARKA.rozwiniecie w src/lib/jsonld.ts) — nad hasłem, hasło zostaje H1 */}
          <p className="h3-eyebrow"><span lang="en">{ROZWINIECIE.en}</span><span className="brand-sep" aria-hidden> · </span><span className="h3-eyebrow-pl">{ROZWINIECIE.pl}</span></p>
          <h1 id="pw-title" className="h3-title">Nauka, symulacja i technologia obróbki CNC.</h1>
          <p className="h3-lead">
            Od rysunku do zmierzonej części: lekcje G‑kodu, symulator 2D/3D, dobór narzędzi i parametrów, mocowanie i pomiar.
          </p>
          <HeroCta lessons={LESSONS} />
        </section>

        <div className="h3-demo">
          <HeroWindow detale={DETALE} />
          <p className="h3-stats">
            <Link href="/nauka"><b>{LESSONS.length}</b> {plural(LESSONS.length, "lekcja", "lekcje", "lekcji")}</Link>
            <span aria-hidden>·</span>
            <Link href="/technologia"><b>{publicArts.length}</b> {plural(publicArts.length, "artykuł", "artykuły", "artykułów")}</Link>
            <span aria-hidden>·</span>
            <Link href="/kody"><b>{gcodes.length}</b> {plural(gcodes.length, "karta kodu", "karty kodów", "kart kodów")}</Link>
            <span aria-hidden>·</span>
            <Link href="/programy"><b>{PROGRAMS.length}</b> {plural(PROGRAMS.length, "gotowy program", "gotowe programy", "gotowych programów")}</Link>
          </p>
        </div>
      </div>

      <SourcesMarquee authors={AUTHORS} n={N_SOURCES} />

      <section className="pz" aria-labelledby="pz-droga" data-rv>
        <header className="pz-head">
          <h2 id="pz-droga" className="pz-title">Jeden detal, od rysunku do pomiaru</h2>
          <p className="pz-lead">Program to środek drogi. Wybierz etap i zobacz, co dzieje się z tą samą płytką przed obróbką i po niej.</p>
        </header>
        <DrogaDetalu tor={torIso(DETALE[0])} code={DETALE[0].code} simHref={DETALE[0].simHref} />
      </section>

      <section className="pz" aria-labelledby="pz-obszary" data-rv>
        <header className="pz-head">
          <h2 id="pz-obszary" className="pz-title">Trzy obszary GCat</h2>
          <p className="pz-lead">Każdy etap ma swój dział, a działy odsyłają do siebie nawzajem.</p>
        </header>
        <BentoCards items={OBSZARY_KARTY} className="hb-obszary" />
      </section>

      <section className="pz" aria-labelledby="pz-filary" data-rv>
        <header className="pz-head">
          <h2 id="pz-filary" className="pz-title">Od pierwszego bloku do gotowego detalu</h2>
          <p className="pz-lead">Zrozum zapis, sprawdź tor w symulatorze i policz parametry. Do tego studia przypadków, gotowe programy i karty kodów.</p>
        </header>
        <BentoCards items={KROKI} className="hb-kroki" />
      </section>

      <section className="end3" aria-labelledby="end3-t" data-rv>
        <h2 id="end3-t">Zacznij od jednego programu.</h2>
        <p>Plan na 7 dni prowadzi przez frezowanie: 30–40 minut dziennie, z testami, a na końcu program płytki. Wolisz tokarkę? Ścieżka toczenia zaczyna się od zera.</p>
        <div className="h3-actions">
          <Link href="/nauka/start" className="pill-btn is-primary">Plan na 7 dni</Link>
          <Link href="/nauka/toczenie" className="h3-link">Ścieżka toczenia <ArrowRight aria-hidden /></Link>
        </div>
      </section>
    </div>
  );
}
