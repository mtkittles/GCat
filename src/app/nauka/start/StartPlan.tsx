"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlowaKarty, OsKrokow, ZnakKroku, type StanKroku } from "@/components/Kroki";
import { isFinished, progressKey, useProgress } from "@/lib/progress";
import { pl } from "@/lib/plural";

type Day = { day: number; title: string; goal: string; lessons: { id: string; title: string; href: string; minutes: number }[] };

/* Plan na 7 dni na kartach kroków (2026-12-29): każdy dzień to karta z osią, lekcje odhaczają się same po ukończeniu. */
export default function StartPlan({ days }: { days: Day[] }) {
  const prog = useProgress();
  const zrobiona = (id: string) => isFinished(prog[progressKey("frezowanie", id)]);
  const next = days.flatMap((d) => d.lessons).find((l) => !zrobiona(l.id));
  return (
    <div className="grid gap-4">
      {next && <Link href={next.href} className="kk-b is-glowny w-fit">Kontynuuj: {next.id} {next.title}<ArrowRight aria-hidden /></Link>}
      <ol className="s7">
        {days.map((d) => {
          const n = d.lessons.length, done = d.lessons.filter((l) => zrobiona(l.id)).length, ton = done === n ? "gotowe" : d.lessons.some((l) => l.id === next?.id) ? "praca" : "czeka";
          return (
            <li key={d.day} className="kk">
              <GlowaKarty ton={ton} tytul={<>{d.day === 0 ? "Wstęp" : `Dzień ${d.day}`}: {d.title}</>} opis={<>{d.goal} <span className="s7-m">{done ? `Zrobione ${done} z ${n}` : pl(n, "lekcja", "lekcje", "lekcji")}, {d.lessons.reduce((a, l) => a + l.minutes, 0)} min.</span></>} />
              {n > 1 && <OsKrokow mala n={n} p={done / n} ton={ton} />}
              <ul className="kk-lk">
                {d.lessons.map((l) => { const stan: StanKroku = zrobiona(l.id) ? "zrobiony" : l.id === next?.id ? "teraz" : "dalej"; return (
                  <li key={l.id}><Link href={l.href} data-stan={stan} aria-current={stan === "teraz" ? "step" : undefined}><ZnakKroku stan={stan} /><code>{l.id}</code><span>{l.title}{stan === "zrobiony" && <span className="sr-only"> (zrobiona)</span>}</span><small>{l.minutes} min</small></Link></li>
                ); })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
