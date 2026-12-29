"use client";
import { useEffect, useState, type ReactElement } from "react";
import { daneHasel } from "@/app/slownik/dane";
import { Card } from "@/app/slownik/Glossary";
import CardView, { normProgram, type CardArticle } from "@/components/karta/CardView";
import TechArticleView from "@/components/technologia/TechArticleView";
import { provideRys } from "@/components/rys/registry";
import type { GlossaryEntry } from "@/lib/content";
import type { RysFigure } from "@/lib/rys/model";
import { czytajOpisy } from "@/lib/edytor/opisyPlik";
import { splitFile } from "@/lib/edytor/plik";
import type { OpisyPlik } from "@/lib/mdx/schema";
import { ustawRobocze } from "@/lib/opisy";
import { rejestr } from "@/lib/opisy-reguly";
import { grafiki } from "./grafiki";
import type { GCode } from "@/lib/gcodes";
import { compileContentMeta, renderContent } from "@/lib/mdx/compile";
import { mdxComponents } from "@/lib/mdx/components";
import { artykulToEntry, hasloToEntry, kodToGcode } from "@/lib/mdx/gcode";
import { liveSources } from "@/lib/mdx/live";
import { componentNames, diagramIds } from "@/lib/mdx/names";
import { artykulSchema, hasloSchema, kodSchema } from "@/lib/mdx/schema";
import { firstThumb, maModel3D, readingMinutes } from "@/lib/mdx/tech-meta";
import { dzialBySlug, type TechArt } from "@/lib/technologia";

/*
  Strona podglądu w ramce edytora (komputer / tablet / telefon): ta sama kompilacja MDX co przy buildzie
  i ten sam widok karty co /kody/[slug]. Treść przychodzi z edytora przez localStorage (zdarzenie storage).
*/

const KEY = "gcat:edytor:podglad";
type State = { opisy: OpisyPlik } | { g: GCode; article: CardArticle | null } | { haslo: GlossaryEntry } | { art: TechArt; body: ReactElement };

async function build(path: string, text: string): Promise<State | { error: string }> {
  if (path.startsWith("content/opisy/")) {
    const o = czytajOpisy(text);
    return o && o.id in rejestr ? { opisy: o } : { error: "Nie ma takiego rysunku." };
  }
  if (path.startsWith("content/slownik/")) {
    const r = hasloSchema.safeParse(splitFile(text, "yaml").data);
    return r.success ? { haslo: hasloToEntry(r.data) } : { error: `Pola hasła: ${r.error.issues.map((i) => `${i.path.join(".")} — ${i.message}`).join("; ")}` };
  }
  if (path.startsWith("content/technologia/")) {
    const f = splitFile(text);
    const r = artykulSchema.safeParse(f.data);
    if (!r.success) return { error: `Pola artykułu: ${r.error.issues.map((i) => `${i.path.join(".")} — ${i.message}`).join("; ")}` };
    try {
      const { code, meta } = await compileContentMeta(f.body, { file: path, sources: liveSources, components: componentNames, diagramIds, programLinks: true });
      const art = artykulToEntry({ data: r.data, src: f.body, meta, thumb: firstThumb(f.body), model3d: maModel3D(f.body), minutes: readingMinutes(meta.text) });
      return { art, body: await renderContent(code, mdxComponents) };
    } catch (e) {
      return { error: e instanceof Error ? e.message : String(e) };
    }
  }
  const f = splitFile(text);
  const r = kodSchema.safeParse(f.data);
  if (!r.success) return { error: `Pola karty: ${r.error.issues.map((i) => `${i.path.join(".")} — ${i.message}`).join("; ")}` };
  try {
    const { code, meta } = await compileContentMeta(f.body, { file: path, sources: liveSources, components: componentNames, diagramIds, programLinks: true });
    const hasArticle = meta.headings.length > 0 || meta.text.trim() !== "";
    const g = kodToGcode(r.data, hasArticle);
    if (!hasArticle) return { g, article: null };
    const node: ReactElement = await renderContent(code, mdxComponents);
    const programs = [...f.body.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((m) => normProgram(m[1]));
    return { g, article: { node, headings: meta.headings, hasDiagram: meta.diagrams > 0, hasAddrTable: /^\s*\|\s*Adres\s*\|/m.test(f.body), programs } };
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
}

function OpisyPodglad({ o }: { o: OpisyPlik }) {
  ustawRobocze(o.id, o.teksty, false);
  useEffect(() => { ustawRobocze(o.id, o.teksty, false); return () => ustawRobocze(null); }, [o]);
  return <article className="grid gap-6 min-w-0 code-card">{grafiki[rejestr[o.id].k]?.()}</article>;
}

export default function Podglad() {
  const [st, setSt] = useState<State | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let last = "";
    const load = async () => {
      let p: { path: string; text: string; rys?: RysFigure[] } | null = null;
      try { p = JSON.parse(localStorage.getItem(KEY) ?? "null"); } catch { p = null; }
      if (!p || p.text === last) return;
      last = p.text;
      provideRys(p.rys ?? []);
      const r = await build(p.path, p.text);
      if ("error" in r) setError(r.error); else { setSt(r); setError(""); }
    };
    load();
    const h = (e: StorageEvent) => { if (e.key === KEY) load(); };
    window.addEventListener("storage", h);
    return () => window.removeEventListener("storage", h);
  }, []);
  return (
    <>
      {error && <div className="ed-preview-err" role="alert"><b>Treść ma błędy — podgląd pokazuje ostatnią poprawną wersję.</b><pre>{error}</pre></div>}
      {st ? ("opisy" in st ? <OpisyPodglad key={JSON.stringify(st.opisy)} o={st.opisy} /> : "haslo" in st ? <div className="gl-page"><div className="gl-list"><Card e={st.haslo} lessons={[]} dane={daneHasel([st.haslo])} /></div></div>
        : "art" in st ? <TechArticleView a={st.art} dzial={dzialBySlug(st.art.dzial) ?? { obszar: "tech", slug: st.art.dzial, title: st.art.dzial, short: "", zakres: "", lead: "", naglowek: "", wejscia: [], sciezki: [], filtr: "metoda" as const, grupy: [], icon: "frez", order: 999, big: false, pas: false }} body={st.body} />
        : <CardView g={st.g} article={st.article} />) : !error && <p className="text-muted">Wczytuję podgląd…</p>}
    </>
  );
}
