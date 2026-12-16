import type { Metadata } from "next";
import { metaDzialu, paramsDzialow, StronaDzialu } from "@/components/technologia/strony";

/* /pomiar/<dział> — wspólna strona działu (src/components/technologia/strony.tsx). */
export function generateStaticParams() { return paramsDzialow("pomiar"); }
export const dynamicParams = false;

type P = { params: Promise<{ dzial: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return metaDzialu("pomiar", (await params).dzial); }

export default async function DzialPage({ params }: P) {
  return <StronaDzialu obszar="pomiar" slug={(await params).dzial} />;
}
