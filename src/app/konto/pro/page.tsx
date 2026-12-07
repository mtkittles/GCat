import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FEATURES, type Feature } from "@/lib/entitlements";
import PageHead from "@/components/ui/PageHead";

import { meta } from "@/lib/seo";
import { KONTA_WLACZONE } from "@/lib/funkcje";
export const metadata: Metadata = meta({ tytul: "GCat Pro — GCat", opis: "Co daje plan Pro w GCat: certyfikaty, symulator 4 i 5 osi, eksporty, fiszki.", sciezka: "/konto/pro" });

export default function ProPage() {
  if (!KONTA_WLACZONE) return (
    <div className="grid gap-6 max-w-3xl">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { label: "Pro" }]} />
      <PageHead title="Wszystko bezpłatnie" lead="Na razie cały serwis — lekcje, karty, symulator z eksportem, zadania i fiszki — jest dostępny bez konta i bez opłat." />
      <div><Link href="/" className="btn ghost">← Strona główna</Link></div>
    </div>
  );
  const keys = (Object.keys(FEATURES) as Feature[]).filter((k) => !FEATURES[k].hidden);
  return (
    <div className="grid gap-6 max-w-3xl">
      <Breadcrumbs items={[{ href: "/", label: "GCat" }, { href: "/konto", label: "Konto" }, { label: "Pro" }]} />
      <PageHead title="Wszystko z Free i narzędzia dla zaawansowanych"
        lead="Lekcje, karty, symulator i zadania zostają bezpłatne. Pro dodaje funkcje, które powstają w kolejnych sprintach — poniżej stan na dziś." />
      <ul className="plan-list">
        {keys.map((k) => { const f = FEATURES[k]; return (
          <li key={k} className={`plan-item is-${f.plan}`}>
            <span className={`chip ${f.plan === "pro" ? "chip-accent" : "chip-success"}`}>{f.plan === "pro" ? "Pro" : "Free"}</span>
            <div><b>{f.label}</b><p>{f.desc}</p></div>
            {f.soon && <span className="plan-soon">wkrótce</span>}
          </li>
        ); })}
      </ul>
      <div className="note note-info">Płatności jeszcze nie działają. Plan Pro włączy się po uruchomieniu subskrypcji; do tego czasu wszystkie dostępne funkcje konta są bezpłatne.</div>
      <div><Link href="/konto" className="btn ghost">← Wróć do konta</Link></div>
    </div>
  );
}
