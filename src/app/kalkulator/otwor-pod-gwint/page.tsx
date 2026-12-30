import OtworGwint from "./OtworGwint";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Wiertło pod gwint M6, M8, M10: tabela i kalkulator — GCat",
  opis: "Jakie wiertło pod gwint? M6: 5 mm, M8: 6,8 mm, M10: 8,5 mm. Tabela M3–M39 dla gwintownika i wygniataka, granice 6H, głębokość wiercenia i blok G84.",
  sciezka: "/kalkulator/otwor-pod-gwint",
});
export default function Page() {
  return <OtworGwint><Zrodla z={zrodlaKalk("/kalkulator/otwor-pod-gwint")} /></OtworGwint>;
}
