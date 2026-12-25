import { existsSync, readFileSync } from "node:fs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdminGate from "@/components/edycja/AdminGate";
import OpisyEditor from "@/components/edytor/OpisyEditor";
import { gdzieGrafiki } from "@/lib/edytor/gdzie";
import { opisyPath } from "@/lib/edytor/opisyPlik";
import { rejestr } from "@/lib/opisy-reguly";

/* Edytor opisów jednego rysunku (content/opisy/<id>.yaml). Plik powstaje przy pierwszej zmianie. */

export function generateStaticParams() { return Object.keys(rejestr).map((id) => ({ id })); }
export const dynamicParams = false;
export const metadata: Metadata = { title: "Opisy rysunku — GCat", robots: { index: false, follow: false } };

export default async function EdytorOpisow({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, r = rejestr[id];
  if (!r) notFound();
  const plik = opisyPath(id), jest = existsSync(plik);
  return <AdminGate what="Edytor treści"><OpisyEditor id={id} k={r.k} tytul={r.t} initial={jest ? readFileSync(plik, "utf8") : ""} fresh={!jest} miejsca={gdzieGrafiki()[r.k] ?? []} /></AdminGate>;
}
