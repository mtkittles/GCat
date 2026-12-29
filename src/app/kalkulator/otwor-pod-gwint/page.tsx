import OtworGwint from "./OtworGwint";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Wiertło pod gwint: kalkulator i tabela M3–M39 — GCat",
  opis: "Średnica wiertła pod gwintownik i wygniatak dla gwintów metrycznych M3–M39, granice 6H, głębokość wiercenia i gwintowania oraz blok G84.",
  sciezka: "/kalkulator/otwor-pod-gwint",
});
export default function Page() {
  return <OtworGwint><Zrodla z={zrodlaKalk("/kalkulator/otwor-pod-gwint")} /></OtworGwint>;
}
