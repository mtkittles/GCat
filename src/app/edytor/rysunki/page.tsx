import type { Metadata } from "next";
import AdminGate from "@/components/edycja/AdminGate";
import ListaRysunkow from "@/components/edytor/ListaRysunkow";
import PageHead from "@/components/ui/PageHead";
import { gdzieGrafiki } from "@/lib/edytor/gdzie";
import { rejestr } from "@/lib/opisy-reguly";
import opisy from "../../../../content/.generated/opisy.json";

export const metadata: Metadata = { title: "Opisy rysunków — GCat", robots: { index: false, follow: false } };

/* Lista rysunków z kodu strony, których opisy zmienia się w edytorze. */
export default function EdytorRysunki() {
  const g = gdzieGrafiki(), zm = opisy as Record<string, unknown[]>;
  const lista = Object.entries(rejestr).map(([id, r]) => ({ id, t: r.t, gdzie: g[r.k]?.[0]?.t ?? "", n: zm[id]?.length ?? 0 })).sort((a, b) => a.gdzie.localeCompare(b.gdzie, "pl", { numeric: true }) || a.t.localeCompare(b.t, "pl"));
  return (
    <AdminGate what="Edytor treści">
      <div className="ed-index">
        <PageHead title="Opisy rysunków" lead="Zmieniasz tytuły, podpisy, legendy i napisy. Kształty i liczby zostają w kodzie strony." />
        <ListaRysunkow lista={lista} />
      </div>
    </AdminGate>
  );
}
