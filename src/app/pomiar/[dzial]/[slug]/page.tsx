import type { Metadata } from "next";
import { metaArtykulu, paramsArtykulow, StronaArtykulu } from "@/components/technologia/strony";

/* /pomiar/<dział>/<slug> — wspólna strona artykułu (src/components/technologia/strony.tsx). */
export function generateStaticParams() { return paramsArtykulow("pomiar"); }
export const dynamicParams = false;

type P = { params: Promise<{ dzial: string; slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { dzial, slug } = await params;
  return metaArtykulu("pomiar", dzial, slug);
}

export default async function ArtykulPage({ params }: P) {
  const { dzial, slug } = await params;
  return <StronaArtykulu obszar="pomiar" dzial={dzial} slug={slug} />;
}
