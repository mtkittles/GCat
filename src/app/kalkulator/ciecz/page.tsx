import Ciecz from "./Ciecz";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator emulsji: stężenie, dolewka, koszt — GCat",
  opis: "Policz koncentrat i wodę na nową emulsję, stężenie z odczytu refraktometru dolewkę z bilansu i roczny koszt cieczy. Ze wzorami i granicami modelu.",
  sciezka: "/kalkulator/ciecz",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Ciecz><Zrodla z={[
    { do: "Kolejność mieszania i współczynniki refraktometru", s: S("masterfluids-stezenie") },
    { do: "Dolewka słabsza od stężenia roboczego przy parowaniu", s: S("masterfluids-faq") },
    { do: "Dlaczego nie dolewać samej wody", s: S("fuchs-ciecze") },
    { do: "Składniki kosztu cieczy", s: S("rr105-koszt-cieczy") },
    { do: "Zerowanie i odczyt refraktometru", s: S("blaser-refraktometr") },
  ]} /></Ciecz>;
}
