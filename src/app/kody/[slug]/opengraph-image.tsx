import { bySlug, gcodes, levelName } from "@/lib/gcodes";
import { OG_SIZE, ogKarta } from "@/app/og/karta";

/* Obraz karty udostępniania i podglądu w wyszukiwarce: kod, nazwa, opis i pierwsza linia składni Fanuc. */
export const alt = "Karta kodu G-kodu w GCat";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return gcodes.map((g) => ({ slug: g.slug })); }

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = bySlug((await params).slug);
  if (!g) return ogKarta({ kicker: "Kody G i M", title: "Karty kodów" });
  const chips = [levelName(g.level), ...(g.milling ? ["frezowanie"] : []), ...(g.turning ? ["toczenie"] : [])];
  return ogKarta({ kicker: g.group, title: g.code, mono: true, subtitle: g.name, opis: g.short, kod: g.syntax.fanuc.split("\n")[0], chips });
}
