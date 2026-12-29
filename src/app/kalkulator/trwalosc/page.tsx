import Trwalosc from "./Trwalosc";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator trwałości ostrza: Taylor i koszt — GCat",
  opis: "Policz stałe Taylora z dwóch prób, prędkość najniższego kosztu i największej wydajności oraz koszt i czas jednej części. Ze wzorami i granicami modelu.",
  sciezka: "/kalkulator/trwalosc",
});
export default function Page() {
  return <Trwalosc><Zrodla z={zrodlaKalk("/kalkulator/trwalosc")} /></Trwalosc>;
}
