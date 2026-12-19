import Rozszerzalnosc from "./Rozszerzalnosc";
import Zrodla from "../Zrodla";
import { MAT_CIEPLNE } from "@/lib/materialy-cieplne";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator rozszerzalności cieplnej — GCat",
  opis: "Przelicz średnicę, otwór lub długość ciepłej części na 20 °C i odwrotnie. Porównaj wynik z granicami tolerancji i zobacz różnice między materiałami.",
  sciezka: "/kalkulator/rozszerzalnosc",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Rozszerzalnosc><Zrodla z={[
    { do: "Temperatura odniesienia 20 °C", s: S("iso-1") },
    { do: "Reguły rozstrzygania o zgodności z uwzględnieniem niepewności", s: S("iso-14253-1") },
    ...MAT_CIEPLNE.map((m) => ({ do: `α dla ${m.nazwa}`, s: S(m.src) })),
  ]} /></Rozszerzalnosc>;
}
