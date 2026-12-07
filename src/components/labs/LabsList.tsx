"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { levelName } from "@/lib/gcodes";
import { dataPl, DOSWIADCZENIA, KATEGORIA_LABEL, RODZAJ_LABEL, wpisHref, type LabsFiltr, type WpisLabsDane } from "@/lib/labs";
import { OBROBKA_LABEL } from "@/lib/technologia";

/*
  /labs — wpisy laboratorium (od najnowszego) i doświadczenia interaktywne pod jednym adresem, filtr kategorii.
  Bez JS widać wszystko (filtr „Wszystko”).
*/
const FILTRY: LabsFiltr[] = ["studium", "porownanie", "dobor", "doswiadczenie"];

export default function LabsList({ wpisy }: { wpisy: WpisLabsDane[] }) {
  const [f, setF] = useState<LabsFiltr | null>(null);
  const n = (k: LabsFiltr) => (k === "doswiadczenie" ? DOSWIADCZENIA.length : wpisy.filter((w) => w.kategoria === k).length);
  const shown = f === "doswiadczenie" ? [] : wpisy.filter((w) => !f || w.kategoria === f);
  const exp = !f || f === "doswiadczenie";
  return (
    <div className="grid gap-6">
      <div className="tech-pills" role="group" aria-label="Kategoria">
        <button type="button" className="pill-f" aria-pressed={!f} onClick={() => setF(null)}>Wszystko</button>
        {FILTRY.map((k) => <button key={k} type="button" className="pill-f" aria-pressed={f === k} disabled={!n(k) && f !== k} onClick={() => setF(f === k ? null : k)}>{KATEGORIA_LABEL[k]} <small>{n(k)}</small></button>)}
      </div>

      {shown.length > 0 && (
        <section className="grid gap-3" aria-labelledby="labs-wpisy">
          <h2 id="labs-wpisy" className="labs-h">Wpisy</h2>
          <ul className="tech-list">
            {shown.map((w) => (
              <li key={w.slug}>
                <Link href={wpisHref(w)} className="tech-row labs-row">
                  <span className="tech-row-txt">
                    <span className="tech-k">{KATEGORIA_LABEL[w.kategoria]} · {RODZAJ_LABEL[w.rodzaj].toLowerCase()}{w.stan === "szkic" ? " · szkic" : ""}</span>
                    <b>{w.title}</b>
                    <span className="tech-row-short">{w.short}</span>
                    <span className="tech-row-meta"><time dateTime={w.data}>{dataPl(w.data)}</time> · {w.autor} · {levelName(w.poziom)} · {w.obrobka.map((o) => OBROBKA_LABEL[o]).join(", ")} · {w.minutes} min</span>
                    <span className="tech-row-go">Czytaj<ArrowRight aria-hidden /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {exp && (
        <section className="grid gap-3" aria-labelledby="labs-dosw">
          <h2 id="labs-dosw" className="labs-h">Doświadczenia</h2>
          <p className="text-muted labs-h-lead">Zmieniasz jedną wartość i od razu widzisz skutek na torze narzędzia.</p>
          <ul className="labs-list">
            {DOSWIADCZENIA.map((l) => (
              <li key={l.title} className={`labs-card${l.href ? "" : " is-soon"}`}>
                {l.href
                  ? <Link href={l.href}><b>{l.title}</b><span>{l.lead}</span></Link>
                  : <div><b>{l.title}</b><span>{l.lead}</span><em>wkrótce</em></div>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
