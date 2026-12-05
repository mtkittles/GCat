import type { Metadata } from "next";
import AdminGate from "@/components/edycja/AdminGate";
import PageHead from "@/components/ui/PageHead";
import UwagiPanel from "@/components/uwagi/UwagiPanel";

export const metadata: Metadata = { title: "Uwagi czytelników — GCat", robots: { index: false, follow: false } };

/* Zgłoszenia z formularza „Zgłoś uwagę” — przegląd i status, bez panelu Supabase. */
export default function UwagiPage() {
  return (
    <AdminGate what="Uwagi czytelników">
      <div className="ed-index">
        <PageHead title="Uwagi czytelników" lead="Zgłoszenia z formularza „Zgłoś uwagę”. Status zmieniasz przyciskami pod zgłoszeniem." />
        <UwagiPanel />
      </div>
    </AdminGate>
  );
}
