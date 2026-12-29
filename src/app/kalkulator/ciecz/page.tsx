import Ciecz from "./Ciecz";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator emulsji: stężenie, dolewka, koszt — GCat",
  opis: "Policz koncentrat i wodę na nową emulsję, stężenie z odczytu refraktometru dolewkę z bilansu i roczny koszt cieczy. Ze wzorami i granicami modelu.",
  sciezka: "/kalkulator/ciecz",
});
export default function Page() {
  return <Ciecz><Zrodla z={zrodlaKalk("/kalkulator/ciecz")} /></Ciecz>;
}
