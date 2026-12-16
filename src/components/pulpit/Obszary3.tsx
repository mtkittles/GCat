"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { useLive } from "@/components/obszary/live";

/*
  Strona główna (2026-12-16): wybór działu zaraz pod hasłem. Trzy równe karty; tytuł prowadzi do działu, skróty niżej prosto
  do jego części. Podgląd porusza się tylko w widoku (useLive → [data-live]).
*/
export interface ObszarKarta { key: string; href: string; title: string; short: string; icon: ReactNode; pv: ReactNode; foot: string; skroty: { href: string; t: string }[] }
export default function Obszary3({ items }: { items: ObszarKarta[] }) {
  const [ref, live] = useLive<HTMLUListElement>();
  return (
    <ul ref={ref} className="ob3" data-live={live ? "" : undefined}>
      {items.map((o) => (
        <li key={o.key} className="ob3-k live-card">
          <Link href={o.href} className="ob3-top">
            <span className="ikey" aria-hidden>{o.icon}</span>
            <h2>{o.title}</h2>
            <ArrowRight aria-hidden className="ob3-go" />
          </Link>
          <p className="ob3-op">{o.short}</p>
          <div className="ob3-pv" aria-hidden>{o.pv}</div>
          <ul className="ob3-sk">{o.skroty.map((s) => <li key={s.href}><Link href={s.href}>{s.t}</Link></li>)}</ul>
          <p className="ob3-ft">{o.foot}</p>
        </li>
      ))}
    </ul>
  );
}
