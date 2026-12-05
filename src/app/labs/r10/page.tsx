import PageHead from "@/components/ui/PageHead";
import SourceList from "@/components/lesson/SourceList";
import R10Lab from "@/components/labs/R10Lab";

import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Labs R10: obrys detalu a tor środka freza — GCat",
  opis: "Naroże R10 i frez Ø6 albo Ø10: zobacz, czym różni się obrys detalu od toru środka narzędzia i jaki promień łuku wpisać bez korekcji G40.",
  sciezka: "/labs/r10",
});

export default function Page() {
  return (
    <div className="grid gap-6">
      <PageHead
        crumbs={[{ href: "/labs", label: "GCat Labs" }, { label: "R10" }]}
        title="R10: obrys detalu a tor środka"
        lead="Zmień średnicę freza i sprawdź, jak zmienia się tor środka wokół naroża R10. Na końcu ten sam kontur w dwóch zapisach: bez korekcji i z G41."
      />
      <R10Lab />
      <SourceList items={[
        { id: "fanuc", where: "korekcja promienia narzędzia G40/G41/G42, przykłady najazdu", loc: "rozdz. 3.1, tab. 3.1, s. 72; rozdz. 4, s. 84" },
      ]} />
    </div>
  );
}
