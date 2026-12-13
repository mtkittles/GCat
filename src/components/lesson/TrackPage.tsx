import { tracks, readyLessons, lessonHref, type Track } from "@/lib/course";
import { jsonLdKurs, jsonLdTekst } from "@/lib/jsonld";
import TrackLessons from "./TrackLessons";
import { trackPlan } from "./trackPlan";
import PageHead from "@/components/ui/PageHead";

/* Plan ścieżki (/nauka/frezowanie, /nauka/toczenie): nagłówek bez zdjęcia i lista lekcji; przełącznik zmienia ścieżkę. */
export default function TrackPage({ track }: { track: Track }) {
  const T = tracks[track];
  const ld = jsonLdKurs({
    href: `/nauka/${track}`,
    title: `Programowanie CNC: ${T.title.toLowerCase()} (Fanuc i Sinumerik)`,
    opis: `${T.blurb} Program detalu: ${T.part.charAt(0).toLowerCase() + T.part.slice(1)}.`,
    umiejetnosci: T.modules.map((m) => m.skill),
    lekcje: readyLessons(track).map((l) => ({ id: l.id, title: l.title, href: lessonHref(track, l.slug!), modul: l.module.title })),
  });
  return (
    <div className="grid gap-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdTekst(ld) }} />
      <PageHead crumbs={[{ href: "/", label: "GCat" }, { href: "/nauka", label: "Nauka" }, { label: T.title }]}
        title={T.title} lead={<>{T.blurb} Program detalu: {T.part.charAt(0).toLowerCase() + T.part.slice(1)}.</>} />
      <TrackLessons tracks={trackPlan()} initial={track} nav />
    </div>
  );
}
