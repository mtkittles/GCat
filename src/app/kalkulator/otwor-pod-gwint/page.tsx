import OtworGwint from "./OtworGwint";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Wiertło pod gwint: kalkulator i tabela M3–M39 — GCat",
  opis: "Średnica wiertła pod gwintownik i wygniatak dla gwintów metrycznych M3–M39, granice 6H, głębokość wiercenia i gwintowania oraz blok G84.",
  sciezka: "/kalkulator/otwor-pod-gwint",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <OtworGwint><Zrodla z={[
    { do: "Średnica wewnętrzna D₁", s: S("iso724") },
    { do: "Tolerancja 6H gwintów drobnozwojnych", s: S("iso965-2") },
    { do: "Wiertła pod gwinty zwykłe i reguła D − P", s: S("iso2306") },
    { do: "Granice 6H, wiertła pod gwinty drobnozwojne, zakres otworu pod wygniatak", s: S("ceratizit-gwintowniki") },
    { do: "Reguła i wiertła pod wygniatak, odchyłka otworu, formy nakroju", s: S("walter-gwinty-2024") },
    { do: "Wpływ otworu na moment, trwałość i średnicę wewnętrzną gwintu wygniatanego", s: S("walter-gwinty-2012") },
    { do: "Posuw w G84", s: S("haas-ap602") },
  ]} /></OtworGwint>;
}
