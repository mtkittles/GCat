import CzasObrobki from "./CzasObrobki";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator czasu obróbki CNC: cykl i czas na sztukę — GCat",
  opis: "Czas toczenia, frezowania, wiercenia i gwintowania z listy zabiegów. Czas cyklu z wymianami narzędzi i czas na sztukę w partii, ze wzorami.",
  sciezka: "/kalkulator/czas-obrobki",
});
export default function Page() {
  return <CzasObrobki><Zrodla z={zrodlaKalk("/kalkulator/czas-obrobki")} /></CzasObrobki>;
}
