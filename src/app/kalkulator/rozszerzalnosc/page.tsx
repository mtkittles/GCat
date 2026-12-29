import Rozszerzalnosc from "./Rozszerzalnosc";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator rozszerzalności cieplnej — GCat",
  opis: "Przelicz średnicę, otwór lub długość ciepłej części na 20 °C i odwrotnie. Porównaj wynik z granicami tolerancji i zobacz różnice między materiałami.",
  sciezka: "/kalkulator/rozszerzalnosc",
});
export default function Page() {
  return <Rozszerzalnosc><Zrodla z={zrodlaKalk("/kalkulator/rozszerzalnosc")} /></Rozszerzalnosc>;
}
