import Karta from "./Karta";
import Zrodla from "../../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Karta kontroli cieczy obróbkowej: CSV i PDF — GCat",
  opis: "Zapisuj stężenie, pH, temperaturę i testy na bakterie dla każdej maszyny. Wykres z zakresem z karty produktu, plik CSV i wydruk A4.",
  sciezka: "/kalkulator/ciecz/karta",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Karta><Zrodla z={[
    { do: "Co i jak często mierzyć, olej obcy, przechowywanie zapisów", s: S("hse-mw5") },
    { do: "Progi testu na bakterie", s: S("hse-bakterie") },
    { do: "Stężenie z odczytu i współczynnika", s: S("masterfluids-stezenie") },
  ]} /></Karta>;
}
