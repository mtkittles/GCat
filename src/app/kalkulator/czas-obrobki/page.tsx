import CzasObrobki from "./CzasObrobki";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator czasu obróbki CNC: cykl i czas na sztukę — GCat",
  opis: "Czas toczenia, frezowania, wiercenia i gwintowania z listy zabiegów. Czas cyklu z wymianami narzędzi i czas na sztukę w partii, ze wzorami.",
  sciezka: "/kalkulator/czas-obrobki",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <CzasObrobki><Zrodla z={[
    { do: "Czas toczenia", s: S("mmc-wzory-toczenie") },
    { do: "Czas frezowania i droga głowicy", s: S("mmc-wzory-frezowanie") },
    { do: "Wydajność i czas przy frezowaniu", s: S("sandvik-tg-d") },
    { do: "Dobieg, wybieg i 12% czasu uzupełniającego", s: S("morek-czas-glowny") },
    { do: "Składniki normy czasu", s: S("prz-norma-czasu") },
    { do: "Obroty i posuw przy wierceniu", s: S("sandvik-wzory-wiercenie-arkusz") },
    { do: "Posuw w G84", s: S("haas-ap602") },
  ]} /></CzasObrobki>;
}
