"use client";
import { diagrams } from "@/components/diagrams";
import Rys from "@/components/rys/Rys";
import { rysBySlug } from "@/components/rys/registry";

/**
 * Rysunek z rysownika po slugu (rejestr opublikowanych + podgląd edytora), a bez niego rysunek z kodu (`fallback`)
 * — ładowany leniwie przez `lazy.tsx`.
 */
export default function RysBySlug({ slug, fallback }: { slug: string; fallback?: string }) {
  const f = rysBySlug(slug);
  if (f) return <Rys fig={f} />;
  const D = fallback ? diagrams[fallback] : undefined;
  return D ? <>{D()}</> : null;
}
