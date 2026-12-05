import { Suspense } from "react";
import Results from "./Results";
import { meta } from "@/lib/seo";
export const metadata = meta({ tytul: "Wyniki wyszukiwania — GCat", sciezka: "/szukaj", noindex: true });
export default function Page() {
  return <Suspense fallback={<p className="text-muted">Szukam…</p>}><Results /></Suspense>;
}
