import LessonView from "@/components/lesson/LessonView";
import { lessonDoc, lessonHref, readyLessons } from "@/lib/course";
import { meta, tytul } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return readyLessons("frezowanie").map((l) => ({ slug: l.slug! })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug, l = lessonDoc("frezowanie", slug);
  return l ? meta({ tytul: tytul(`${l.id} ${l.title}`, "GCat"), opis: l.doc?.seoOpis ?? l.doc?.goal, sciezka: lessonHref("frezowanie", slug) }) : { title: "Lekcja — GCat" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <LessonView track="frezowanie" slug={(await params).slug} />;
}
