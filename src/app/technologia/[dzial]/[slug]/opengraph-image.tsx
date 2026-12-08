import { artykuly, dzialBySlug, TYP_LABEL } from "@/lib/technologia";
import { OG_SIZE, ogKarta } from "@/app/og/karta";

/* Obraz karty udostępniania artykułu Technologii: dział, tytuł, zdanie opisu. Artykuł Pro — sam dział (bez treści). */
export const alt = "Artykuł z działu Technologia w GCat";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return artykuly.map((a) => ({ dzial: a.dzial, slug: a.slug })); }

export default async function Image({ params }: { params: Promise<{ dzial: string; slug: string }> }) {
  const { dzial, slug } = await params;
  const a = artykuly.find((x) => x.dzial === dzial && x.slug === slug);
  const d = dzialBySlug(dzial);
  const kicker = `Technologia · ${d?.title ?? ""}`;
  if (!a || a.plan === "pro") return ogKarta({ kicker, title: d?.title ?? "Technologia", opis: d?.short });
  return ogKarta({ kicker, title: a.title, opis: a.short, chips: [TYP_LABEL[a.typ], ...a.obrobka.slice(0, 2)] });
}
