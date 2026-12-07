import PageHead from "@/components/ui/PageHead";
import LabsList from "@/components/labs/LabsList";
import { wpisy } from "@/lib/labs";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tytul: "GCat Labs — laboratorium obróbki CNC",
  opis: "Studia przypadków, porównania strategii obróbki i dobór narzędzi z obliczeniami i źródłami, a do tego krótkie doświadczenia z torem narzędzia.",
  sciezka: "/labs",
});

/* GCat Labs (decyzja 2026-12-07): laboratorium = wpisy (content/labs/*.mdx) + doświadczenia interaktywne (src/lib/labs.ts). */
export default function Page() {
  return (
    <div className="grid gap-6 tech labs">
      <PageHead crumbs={[{ href: "/", label: "GCat" }, { label: "GCat Labs" }]} title="GCat Labs"
        lead="Laboratorium obróbki: studia przypadków, porównania strategii i dobór narzędzi — z obliczeniami, programem i źródłami. Obok krótkie doświadczenia z torem narzędzia." />
      <LabsList wpisy={wpisy} />
    </div>
  );
}
