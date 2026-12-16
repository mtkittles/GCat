import type { Metadata } from "next";
import { metaArtykulu, paramsArtykulow, StronaArtykulu } from "@/components/technologia/strony";

/* /technologia/<dział>/<slug> — wspólna strona artykułu (src/components/technologia/strony.tsx). */
export function generateStaticParams() { return paramsArtykulow("tech"); }
export const dynamicParams = false;

type P = { params: Promise<{ dzial: string; slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { dzial, slug } = await params;
  return metaArtykulu("tech", dzial, slug);
}

export default async function ArtykulPage({ params }: P) {
  const { dzial, slug } = await params;
  return <StronaArtykulu obszar="tech" dzial={dzial} slug={slug} />;
}
