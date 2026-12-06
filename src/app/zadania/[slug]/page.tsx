import Link from "next/link";
import { notFound } from "next/navigation";
import Runner from "./Runner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Chip from "@/components/ui/Chip";
import { exerciseBySlug, exercises, type Exercise } from "@/lib/content";
import { flat, lessonHref, type Track } from "@/lib/course";
import { EXERCISE_FIGS } from "@/components/zadania/figs";
import Shared, { vtName } from "@/components/ui/Shared";
import { motionClass } from "@/lib/motionClass";
import { meta, tytul } from "@/lib/seo";

export function generateStaticParams() { return exercises.map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = exerciseBySlug((await params).slug);
  return e ? meta({ tytul: tytul(e.title, "zadanie", "GCat"), opis: e.brief, sciezka: `/zadania/${e.slug}` }) : { title: "Zadanie — GCat" };
}

const LEVEL = { 1: "podstawy", 2: "średni", 3: "zaawansowany" } as const;

/* Profil zapisu — ten sam co w ścieżkach Nauki (src/lib/course.ts), bez odwołania do panelu lekcji. */
const PROFILE = {
  mill: "Fanuc (ISO), frezarka pionowa, 3 osie, milimetry, posuw na minutę (G94).",
  lathe: "Fanuc, system A, tokarka dwuosiowa, X w średnicy, milimetry, posuw na obrót (G99).",
} as const;

function lessonLinks(ids: string[] = []) {
  return ids.flatMap((id) => {
    const track: Track = id.startsWith("T") ? "toczenie" : "frezowanie";
    const l = flat(track).find((x) => x.id === id);
    return l?.slug ? [{ id, title: l.title, href: lessonHref(track, l.slug) }] : [];
  });
}

const num = (n: number) => String(n).replace(".", ",");
/** Półfabrykat z pola `stock` — to samo, co dostaje symulator. */
function stockText(e: Exercise): string | null {
  const s = e.stock;
  if (s?.d != null && s.len != null) return `pręt ⌀${num(s.d)} × ${num(s.len)} mm`;
  if (s?.x != null && s.y != null && s.z != null) return `${num(s.x)} × ${num(s.y)} × ${num(s.z)} mm`;
  return null;
}
/** Narzędzia z pola `tools`; numer jak w programie: frezarka T01, tokarka T0101 (klucz 101 = numer narzędzia i korekcji). */
function toolRows(e: Exercise): [string, string][] {
  return Object.entries(e.tools ?? {}).map(([no, t]) => [`T${no.padStart(e.mode === "lathe" ? 4 : 2, "0")}`, t.name]);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const e = exerciseBySlug((await params).slug); if (!e) notFound();
  const i = exercises.indexOf(e); const next = exercises[i + 1]; const prev = exercises[i - 1];
  const links = lessonLinks(e.lessons);
  const Drawing = EXERCISE_FIGS[e.slug];
  return (
    <article className="task">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { href: "/zadania", label: "Zadania" }, { label: `Zadanie ${i + 1}` }]} />
      <Runner ex={e}>
        <header className="task-head">
          <span className="task-kicker">Zadanie {i + 1} z {exercises.length}</span>
          <h1><Shared name={vtName("zad", e.slug)}><span className="vt-inline">{e.title}</span></Shared></h1>
          <div className="task-chips">
            <Chip>{LEVEL[e.level]}</Chip>
            <Chip>{e.mode === "mill" ? "frezowanie" : "toczenie"}</Chip>
            {e.requireCodes?.map((c) => <code key={c} className={`task-code${motionClass(c)}`}>{c}</code>)}
          </div>
        </header>
        {e.steps?.length ? (
          <>
            {e.goal && <p className="task-goal">{e.goal}</p>}
            {Drawing && <div className="task-fig"><Drawing /></div>}
            <section aria-labelledby="task-steps-h">
              <h2 id="task-steps-h" className="task-h">Co zrobić</h2>
              <ol className="task-steps">{e.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
            </section>
          </>
        ) : <p className="task-goal">{e.brief}</p>}
        <section aria-labelledby="task-data-h">
          <h2 id="task-data-h" className="task-h">Dane</h2>
          <dl className="task-data">
            {stockText(e) && <div><dt>Półfabrykat</dt><dd>{stockText(e)}</dd></div>}
            <div><dt>Zapis</dt><dd>{PROFILE[e.mode]}</dd></div>
          </dl>
          {toolRows(e).length > 0 && (
            <table className="task-tools">
              <caption className="sr-only">Narzędzia zadania</caption>
              <thead><tr><th scope="col">T</th><th scope="col">Narzędzie</th></tr></thead>
              <tbody>{toolRows(e).map(([t, n]) => <tr key={t}><th scope="row"><code>{t}</code></th><td>{n}</td></tr>)}</tbody>
            </table>
          )}
        </section>
        {links.length > 0 && (
          <section aria-labelledby="task-rev-h">
            <h2 id="task-rev-h" className="task-h">Przed zadaniem powtórz</h2>
            <ul className="task-rev">{links.map((l) => <li key={l.id}><Link href={l.href}><b>{l.id}</b> {l.title}</Link></li>)}</ul>
          </section>
        )}
      </Runner>
      <p className="task-note">Sprawdzanie porównuje tor narzędzia w symulatorze GCat. Nie zastępuje sprawdzenia programu na konkretnej maszynie.</p>
      <nav className="task-nav">
        {prev ? <Link href={`/zadania/${prev.slug}`}>‹ {prev.title}</Link> : <span />}
        <Link href="/zadania">Wszystkie zadania</Link>
        {next ? <Link href={`/zadania/${next.slug}`}>{next.title} ›</Link> : <span />}
      </nav>
    </article>
  );
}
