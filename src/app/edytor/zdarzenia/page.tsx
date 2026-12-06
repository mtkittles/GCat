import type { Metadata } from "next";
import AdminGate from "@/components/edycja/AdminGate";
import PageHead from "@/components/ui/PageHead";
import ZdarzeniaPanel from "@/components/zdarzenia/ZdarzeniaPanel";

export const metadata: Metadata = { title: "Dziennik zadań — GCat", robots: { index: false, follow: false } };

/* Anonimowy dziennik kroków w zadaniach i bramka 2 pilotażu — bez panelu Supabase. */
export default function ZdarzeniaPage() {
  return (
    <AdminGate what="Dziennik zadań">
      <div className="ed-index">
        <PageHead title="Dziennik zadań" lead="Anonimowe kroki w zadaniach: otwarcie, próby sprawdzenia, podpowiedzi i rozwiązanie. Uczestnika pilotażu rozpoznasz po kodzie z linku, np. /zadania/pierwszy-ruch?pilot=A1." />
        <ZdarzeniaPanel />
      </div>
    </AdminGate>
  );
}
