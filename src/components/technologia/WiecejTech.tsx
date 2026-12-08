import Link from "next/link";
import type { TechLink } from "@/lib/technologia";

/* Sekcja „Więcej w Technologii” — lista artykułów powiązanych z kartą kodu albo lekcją (odnośniki zwrotne). */
export default function WiecejTech({ items, heading }: { items: TechLink[]; heading: (id: string, label: string) => React.ReactNode }) {
  if (!items.length) return null;
  return (
    <section className="grid gap-3" aria-labelledby="technologia">
      {heading("technologia", "Więcej w Technologii")}
      <div className="rel-list rel-tech">
        {items.map((a) => (
          <Link key={a.href} href={a.href} className="rel">
            <small>{a.dzial}</small><span>{a.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
