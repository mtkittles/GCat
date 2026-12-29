import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/*
  Strona główna: wybór działu zaraz pod hasłem. Trzy równe karty z rysunkiem tej samej płytki (podglady.tsx); cała karta
  prowadzi do działu. Skróty do podstron usunięte w paczce 7 (2026-12-27): te same miejsca są w „Od czego zacząć”.
*/
export interface ObszarKarta { key: string; href: string; title: string; short: string; icon: ReactNode; pv: ReactNode; foot: string }
export default function Obszary3({ items }: { items: ObszarKarta[] }) {
  return (
    <ul className="ob3">
      {items.map((o) => (
        <li key={o.key}><Link href={o.href} className="ob3-k live-card" aria-labelledby={`ob3-${o.key}`} aria-describedby={`ob3-${o.key}-o`}>
          <div className="ob3-top">
            <span className="ikey" aria-hidden>{o.icon}</span>
            <h2 id={`ob3-${o.key}`}>{o.title}</h2>
            <ArrowRight aria-hidden className="ob3-go" />
          </div>
          <div className="ob3-pv" aria-hidden>{o.pv}</div>
          <p id={`ob3-${o.key}-o`} className="ob3-op">{o.short}</p>
          <p className="ob3-ft">{o.foot}</p>
        </Link></li>
      ))}
    </ul>
  );
}
