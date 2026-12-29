import Karta from "./Karta";
import Zrodla from "../../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Karta kontroli cieczy obróbkowej: CSV i PDF — GCat",
  opis: "Zapisuj stężenie, pH, temperaturę i testy na bakterie dla każdej maszyny. Wykres z zakresem z karty produktu, plik CSV i wydruk A4.",
  sciezka: "/kalkulator/ciecz/karta",
});
export default function Page() {
  return <Karta><Zrodla z={zrodlaKalk("/kalkulator/ciecz/karta")} /></Karta>;
}
