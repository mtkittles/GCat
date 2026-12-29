import PageHead from "@/components/ui/PageHead";
import { bibliografia } from "@/lib/bibliografia";
import { pl } from "@/lib/plural";
import { meta } from "@/lib/seo";
import Bibliografia from "./Bibliografia";
import "./bibliografia.css";

export const metadata = meta({
  tytul: "Bibliografia: źródła lekcji i kalkulatorów CNC — GCat",
  opis: "Normy, podręczniki, instrukcje sterowań i katalogi, z których korzysta GCat. Przy każdym źródle lista lekcji i artykułów, które je cytują.",
  sciezka: "/bibliografia",
});

export default function BibliografiaPage() {
  const { dane } = bibliografia();
  return (
    <div className="bib">
      <PageHead title="Bibliografia" count={pl(dane.zrodla.length, "źródło", "źródła", "źródeł")}
        lead="Z tych dokumentów korzystają lekcje, karty kodów, artykuły i kalkulatory. Rozwiń pozycję, żeby zobaczyć, gdzie ją cytujemy i co potwierdza." />
      <Bibliografia dane={dane} />
    </div>
  );
}
