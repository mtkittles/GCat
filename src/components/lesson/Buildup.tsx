"use client";
import { useState } from "react";
import { SimClientLazy as SimClient } from "@/components/mdx-lazy";
import type { BuildLine } from "@/content/nauka/buildup";
import { rich } from "@/components/RichKlient";

/*
  Program detalu przewodniego. Widać linie z tej i wcześniejszych lekcji:
  nowe na pomarańczowo, starsze wyszarzone — tapnięcie pokazuje przypomnienie.
  „Dokąd zmierzamy” odsłania cały docelowy program (i opcjonalnie jego symulację).
*/

export interface ShownLine extends BuildLine { state: "old" | "new" | "future"; sinceTitle?: string }

export default function Buildup({ title, lines, lessonId, mode }: { title: string; lines: ShownLine[]; lessonId: string; mode: "mill" | "lathe" }) {
  const [open, setOpen] = useState<number | null>(null);
  const [future, setFuture] = useState(false);
  const [sim, setSim] = useState(false);
  const shown = future ? lines.filter((l) => !l.until) : lines.filter((l) => l.state !== "future");
  const fresh = lines.filter((l) => l.state === "new").length;
  const partial = lines.some((l) => l.state === "future");
  return (
    <div className="bu">
      <div className="bu-head">
        <strong>{title}</strong>
        {fresh > 0 && <span className="chip chip-accent">+{fresh} {fresh === 1 ? "linia" : fresh < 5 ? "linie" : "linii"} w {lessonId}</span>}
      </div>
      {partial && <p className="bu-stage">{future
        ? <>Cały program docelowy. Wyszarzone linie dojdą w kolejnych lekcjach. Wybierz linię, żeby zobaczyć w której.</>
        : <>Fragment programu na etapie lekcji {lessonId}. To nie jest gotowy program detalu, bo operacje z kolejnych lekcji dopiero do niego dojdą.</>}</p>}
      <ol className="bu-code">
        {shown.map((l, i) => (
          <li key={i} className={`bu-line is-${l.state}${open === i ? " is-open" : ""}`}>
            <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <code>{l.code}</code>
              {l.state !== "new" && <span className="bu-since">{l.since}</span>}
            </button>
            {open === i && <p className="bu-note">{rich(l.note)}{l.state === "future" && l.sinceTitle ? ` Pojawi się w lekcji ${l.since}: ${l.sinceTitle}.` : ""}</p>}
          </li>
        ))}
      </ol>
      <div className="bu-actions">
        <button type="button" className="btn ghost" aria-expanded={future} onClick={() => { setFuture(!future); setOpen(null); }}>
          {future ? "Pokaż tylko to, co już znasz" : "Pokaż, dokąd zmierzamy"}
        </button>
        {future && !sim && <button type="button" className="btn ghost" onClick={() => setSim(true)}>Uruchom gotowy program</button>}
      </div>
      {future && sim && <SimClient initial={lines.filter((l) => !l.until).map((l) => l.code).join("\n")} mode={mode} editable={false} />}
    </div>
  );
}
