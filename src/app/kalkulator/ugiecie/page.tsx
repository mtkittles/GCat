import Ugiecie from "./Ugiecie";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator ugięcia wałka, wytaczaka i freza — GCat",
  opis: "Oblicz ugięcie wałka w uchwycie lub z kłem, cienkiej ścianki, wytaczaka i freza. Wynik w mikrometrach i wpływ na średnicę, ze wzorami.",
  sciezka: "/kalkulator/ugiecie",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Ugiecie><Zrodla z={[
    { do: "Wałek w uchwycie z kłem, wzór na ugięcie pod siłą", s: S("etb-belka-kiel") },
    { do: "Wspornik i moment bezwładności freza", s: S("mmc-sztywnosc-frez") },
    { do: "Moduły Younga trzonków i wzór dla wytaczaka", s: S("kennametal-wytaczak") },
    { do: "Siły promieniowa i styczna uginają wytaczak", s: S("cte-wytaczak") },
    { do: "80% średnicy freza jako przybliżenie", s: S("ijamt-frez-ugiecie") },
    { do: "Baryłka przy toczeniu wałka w kłach", s: S("starostin-walek") },
    { do: "Naddatek po ugięciu cienkiej ścianki", s: S("mejbel-cienka-scianka") },
    { do: "Moduł Younga stopu 6082", s: S("hydro-6082") },
  ]} /></Ugiecie>;
}
