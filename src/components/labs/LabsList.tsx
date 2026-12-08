"use client";
import { useState, type ReactNode } from "react";
import BentoCards from "@/components/ui/BentoCards";
import { IcoChip, IcoInsert, IcoPath, IcoSim } from "@/components/obszary/icons";
import { levelName } from "@/lib/gcodes";
import { dataPl, DOSWIADCZENIA, KATEGORIA_LABEL, RODZAJ_LABEL, wpisHref, type LabsFiltr, type LabsKategoria, type WpisLabsDane } from "@/lib/labs";
import { OBROBKA_LABEL } from "@/lib/technologia";

/*
  /labs — wpisy laboratorium (od najnowszego) i doświadczenia interaktywne pod jednym adresem, filtr kategorii.
  Bez JS widać wszystko (filtr „Wszystko”).
*/
const FILTRY: LabsFiltr[] = ["studium", "porownanie", "dobor", "doswiadczenie"];
const KAT_ICO: Record<LabsKategoria, ReactNode> = { studium: <IcoChip />, porownanie: <IcoPath />, dobor: <IcoInsert /> };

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
          {/* żywe karty (BentoCards, 2026-12-08): najnowszy wpis duży, kolejne obok i w rzędach po trzy */}
          <BentoCards key={f ?? "all"} className="hb-labs" items={shown.map((w, i) => ({
            key: w.slug, href: wpisHref(w), title: w.title, short: w.short, big: i === 0 && shown.length > 2,
            icon: KAT_ICO[w.kategoria],
            chips: [KATEGORIA_LABEL[w.kategoria], RODZAJ_LABEL[w.rodzaj], levelName(w.poziom), ...w.obrobka.map((o) => OBROBKA_LABEL[o]), ...(w.stan === "szkic" ? ["szkic"] : [])],
            foot: `${dataPl(w.data)} · ${w.minutes} min`,
          }))} />
        </section>
      )}

      {exp && (
        <section className="grid gap-3" aria-labelledby="labs-dosw">
          <h2 id="labs-dosw" className="labs-h">Doświadczenia</h2>
          <p className="text-muted labs-h-lead">Zmieniasz jedną wartość i od razu widzisz skutek na torze narzędzia.</p>
          <BentoCards className="hb-labs" items={DOSWIADCZENIA.map((l) => ({
            key: l.title, href: l.href, soon: !l.href, title: l.title, short: l.lead, icon: <IcoSim />,
            foot: l.href ? "otwórz doświadczenie" : "wkrótce",
          }))} />
        </section>
      )}
    </div>
  );
}
