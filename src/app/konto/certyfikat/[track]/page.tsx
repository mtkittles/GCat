import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tracks, type Track } from "@/lib/course";
import Certificate from "./Certificate";

import { meta } from "@/lib/seo";
export function generateStaticParams() { return [{ track: "frezowanie" }, { track: "toczenie" }]; }
export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const t = (await params).track as Track;
  return meta({ tytul: `Certyfikat ścieżki ${tracks[t]?.title.toLowerCase() ?? ""} — GCat`.replace("  ", " "), sciezka: `/konto/certyfikat/${t}`, noindex: true });
}

export default async function CertPage({ params }: { params: Promise<{ track: string }> }) {
  const t = (await params).track as Track;
  if (!tracks[t]) notFound();
  return <Certificate track={t} />;
}
