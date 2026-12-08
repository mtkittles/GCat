"use client";
import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { useLive } from "@/components/obszary/live";
import { bento } from "@/lib/obszary";

/*
  Wspólne „żywe karty” bento (wzór z kart działów Technologii, TechCards, 2026-12-08): plakietka z ikoną dwubarwną,
  tytuł, opis, okno z podglądem, w karcie dużej kilka „chipów”, stopka z licznikiem i strzałką. Układ z bento()
  (src/lib/obszary.ts): karta `big` — 4 × 2 z dwiema obok, dalej rzędy po trzy. Klasy tc-* z obszary.css.
  Podglądy (pv) przychodzą gotowe (mogą być komponentami serwerowymi); ruch tylko w widoku i bez „ogranicz ruch”
  (useLive → [data-live]). Karta `soon` nie jest odnośnikiem.
  Użycie: strona główna (obszary, „Od pierwszego bloku…”), Nauka (ścieżki), Labs (wpisy, doświadczenia),
  kalkulator („Narzędzia technologa”).
*/
export interface BentoItem {
  key: string;
  href?: string;
  title: string;
  short: string;
  icon: ReactNode;
  /** podgląd: gotowy element albo (tylko w komponentach klienckich) funkcja od `live` — ruch tylko w widoku */
  pv?: ReactNode | ((live: boolean) => ReactNode);
  chips?: string[];
  foot: string;
  big?: boolean;
  soon?: boolean;
}

function light(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function BentoCards({ items, className = "" }: { items: BentoItem[]; className?: string }) {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className={`tc-grid ${className}`.trim()} data-live={live ? "" : undefined}>
      {bento(items).map(({ item: d, span }) => {
        const hero = span === "hero";
        const inner = (
          <>
            <span className="tc-ttl">
              <span className="ikey">{d.icon}</span>
              <span className="tc-tt">
                <b>{d.title}</b>
                {hero && <span className="tc-short">{d.short}</span>}
              </span>
            </span>
            {!hero && <span className="tc-short">{d.short}</span>}
            <span className="tc-pv">{typeof d.pv === "function" ? d.pv(live) : d.pv}</span>
            {d.chips && d.chips.length > 0 && (
              <span className="tc-in" aria-hidden>{d.chips.map((t) => <span key={t} className="tc-art">{t}</span>)}</span>
            )}
            <span className="tc-ft">
              <span className="tc-k">{d.foot}</span>
              {d.href && <ChevronRight aria-hidden className="tc-go" />}
            </span>
          </>
        );
        const cls = `tc spot live-card is-${span}${d.soon ? " is-soon" : ""}`;
        return d.href && !d.soon
          ? <Link key={d.key} href={d.href} className={cls} onPointerMove={light} aria-label={`${d.title} — ${d.foot}`}>{inner}</Link>
          : <div key={d.key} className={cls} aria-label={`${d.title} — ${d.foot}`} role="group">{inner}</div>;
      })}
    </div>
  );
}
