"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isFinished, progressKey, useProgress } from "@/lib/progress";
import type { ResumeLesson } from "./types";

/*
  Akcje pierwszego ekranu (pakiet F, audyt 12.2026). Gość: jedno główne działanie — „Uruchom pierwsze ćwiczenie”
  (/zadania/pierwszy-ruch: gotowy program z jednym złym wymiarem, sprawdzarka pokazuje odchyłkę), obok symulator,
  pod spodem wybór ścieżki. Ktoś z postępem: „Kontynuuj” z numerem i tytułem pierwszej nieukończonej lekcji.
  Postęp z przeglądarki albo konta (src/lib/progress.ts); przed hydratacją — wariant gościa.
*/
export const FIRST_EXERCISE = "/zadania/pierwszy-ruch";

export default function HeroCta({ lessons }: { lessons: ResumeLesson[] }) {
  const prog = useProgress();
  const started = lessons.some((l) => prog[progressKey(l.track, l.id)]);
  const next = lessons.find((l) => !isFinished(prog[progressKey(l.track, l.id)]));
  const resume = started && next;
  return (
    <div className="h3-cta">
      <div className="h3-actions">
        {resume
          ? <Link href={next.href} className="pill-btn is-primary">Kontynuuj <code>{next.id}</code><span className="h3-cta-t">{next.title}</span></Link>
          : <Link href={FIRST_EXERCISE} className="pill-btn is-primary">Uruchom pierwsze ćwiczenie</Link>}
        <Link href="/symulator" className="h3-link">Otwórz symulator <ArrowRight aria-hidden /></Link>
      </div>
      <p className="h3-paths">
        {resume ? <Link href={FIRST_EXERCISE}>Ćwiczenie na start</Link> : <span>Albo wybierz ścieżkę:</span>}
        <Link href="/nauka/frezowanie">Frezowanie</Link>
        <Link href="/nauka/toczenie">Toczenie</Link>
      </p>
    </div>
  );
}
