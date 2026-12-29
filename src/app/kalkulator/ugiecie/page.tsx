import Ugiecie from "./Ugiecie";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator ugięcia wałka, wytaczaka i freza — GCat",
  opis: "Oblicz ugięcie wałka w uchwycie lub z kłem, cienkiej ścianki, wytaczaka i freza. Wynik w mikrometrach i wpływ na średnicę, ze wzorami.",
  sciezka: "/kalkulator/ugiecie",
});
export default function Page() {
  return <Ugiecie><Zrodla z={zrodlaKalk("/kalkulator/ugiecie")} /></Ugiecie>;
}
