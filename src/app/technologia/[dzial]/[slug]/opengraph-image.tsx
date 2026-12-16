import { artByKey, BAZA, dzialBySlug, TYP_LABEL } from "@/lib/technologia";
import { paramsArtykulow } from "@/components/technologia/strony";
import { OG_SIZE, ogKarta } from "@/app/og/karta";

/* Obraz karty udostępniania artykułu: obszar i dział, tytuł, zdanie opisu. Artykuł Pro — sam dział (bez treści). */
export const alt = "Artykuł z działu Technologia w GCat";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return paramsArtykulow("tech"); }

export default async function Image({ params }: { params: Promise<{ dzial: string; slug: string }> }) {
  const { dzial, slug } = await params;
  const a = artByKey(`${dzial}/${slug}`);
  const d = dzialBySlug(dzial);
  const obszar = BAZA["tech"].title;
  const kicker = `${obszar} · ${d?.title ?? ""}`;
  if (!a || a.plan === "pro") return ogKarta({ kicker, title: d?.title ?? obszar, opis: d?.short });
  return ogKarta({ kicker, title: a.title, opis: a.short, chips: [TYP_LABEL[a.typ], ...a.obrobka.slice(0, 2)] });
}
