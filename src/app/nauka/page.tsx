import Link from "next/link";
import TrackLessons from "@/components/lesson/TrackLessons";
import { trackPlan } from "@/components/lesson/trackPlan";
import { lessonHref, readyLessons } from "@/lib/course";
import BentoCards, { type BentoItem } from "@/components/ui/BentoCards";
import { CncPreview, FiszkiPreview, KodyPreview, PlanPreview, TurnPreview, ZadaniaPreview } from "@/components/obszary/previews";
import { IcoBook, IcoCode, IcoMill, IcoPath, IcoSim, IcoTurn } from "@/components/obszary/icons";
import { exercises } from "@/lib/content";
import LearnMap from "@/components/pulpit/LearnMap";
import type { ResumeLesson } from "@/components/pulpit/types";
import { gcodes } from "@/lib/gcodes";
import { pl } from "@/lib/plural";
import PageHead from "@/components/ui/PageHead";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tytul: "Nauka G-kodu krok po kroku — GCat",
  opis: "Lekcje G-kodu krok po kroku: ścieżki frezowania i toczenia, ćwiczenia w symulatorze i plan 7 dni do pierwszego programu.",
  sciezka: "/nauka",
});

const N = readyLessons("frezowanie").length + readyLessons("toczenie").length;
/* Centrum nauki (V3.1): ścieżki jako żywe karty (BentoCards), mapa nauki i lista lekcji. Obszary GCat — na stronie głównej. */
const LESSONS: ResumeLesson[] = (["frezowanie", "toczenie"] as const).flatMap((t) =>
  readyLessons(t).map((l) => ({ track: t, id: l.id, title: l.title, href: lessonHref(t, l.slug!) })));
const NF = readyLessons("frezowanie").length, NT = readyLessons("toczenie").length;
/** Ścieżki i narzędzia nauki jako żywe karty (BentoCards, 2026-12-08): frezowanie duże, obok toczenie i plan 7 dni, niżej kody, zadania, fiszki. */
const SCIEZKI: BentoItem[] = [
  {
    key: "frez", big: true, href: "/nauka/frezowanie", title: "Frezowanie", icon: <IcoMill />, pv: <CncPreview />,
    short: "Od osi i układu współrzędnych przez interpolację, korekcję promienia i cykle wiercenia do podprogramów. Fanuc i Sinumerik.",
    chips: LESSONS.filter((l) => l.track === "frezowanie").slice(0, 4).map((l) => `${l.id} ${l.title}`),
    foot: pl(NF, "lekcja", "lekcje", "lekcji"),
  },
  {
    key: "tok", href: "/nauka/toczenie", title: "Toczenie", icon: <IcoTurn />, pv: <TurnPreview />,
    short: "Tokarka w osiach X i Z: średnica, stała prędkość skrawania, cykle toczenia i gwintowania.",
    foot: pl(NT, "lekcja", "lekcje", "lekcji"),
  },
  {
    key: "start", href: "/nauka/start", title: "7 dni do pierwszego programu", icon: <IcoPath />, pv: <PlanPreview />,
    short: "30–40 minut dziennie z lekcji frezowania, z testami. Na końcu piszesz program płytki.",
    foot: "plan na 7 dni",
  },
  {
    key: "kody", href: "/kody", title: "Kody G i M", icon: <IcoCode />, pv: <KodyPreview />,
    short: "Karty kodów z przykładami Fanuc i Sinumerik oraz typowymi błędami.",
    foot: pl(gcodes.length, "karta", "karty", "kart"),
  },
  {
    key: "zad", href: "/zadania", title: "Zadania", icon: <IcoSim />, pv: <ZadaniaPreview />,
    short: "Piszesz program do rysunku, a symulator sprawdza tor narzędzia.",
    foot: pl(exercises.length, "zadanie", "zadania", "zadań"),
  },
  {
    key: "fiszki", href: "/fiszki", title: "Fiszki", icon: <IcoBook />, pv: <FiszkiPreview />,
    short: "Hasła słownika, wzory i kody G/M z powtórkami metodą Leitnera.",
    foot: "powtórki",
  },
];

export default function Nauka() {
  return (
    <div className="grid gap-6">
      <PageHead title="Nauka" count={pl(N, "lekcja", "lekcje", "lekcji")}
        lead={<>Wybierz obróbkę. Każda lekcja ma ten sam układ: teoria z rysunkami, przykład, ćwiczenia, typowe błędy, test i program detalu, który rośnie z lekcji na lekcję. Nie musisz znać <span className="whitespace-nowrap">G-kodu</span>.</>} />
      <section className="pz" aria-labelledby="nk-sciezki">
        <header className="pz-head"><h2 id="nk-sciezki" className="pz-title">Czego się uczysz?</h2></header>
        <BentoCards items={SCIEZKI} className="hb-nauka" />
      </section>
      <section className="pz" aria-labelledby="nk-mapa">
        <header className="pz-head"><h2 id="nk-mapa" className="pz-title">Mapa nauki</h2></header>
        <LearnMap lessons={LESSONS.map(({ track, id, title }) => ({ track, id, title }))} first={LESSONS[0]?.href ?? "/nauka"} />
      </section>
      <TrackLessons tracks={trackPlan()} initial="frezowanie" aside={
        <Link href="/nauka/start" className="s7-cta">
          <span className="s7-cta-k">Zaczynam od podstaw</span>
          <b>7 dni do pierwszego programu</b>
          <span>Plan na 7 dni z lekcji frezowania: 30–40 minut dziennie, z testami. Na końcu piszesz program płytki.</span>
        </Link>
      } />
    </div>
  );
}
