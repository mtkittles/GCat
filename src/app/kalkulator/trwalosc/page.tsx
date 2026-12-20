import Trwalosc from "./Trwalosc";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator trwałości ostrza: Taylor i koszt — GCat",
  opis: "Policz stałe Taylora z dwóch prób, prędkość najniższego kosztu i największej wydajności oraz koszt i czas jednej części. Ze wzorami i granicami modelu.",
  sciezka: "/kalkulator/trwalosc",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Trwalosc><Zrodla z={[
    { do: "Trwałość ekonomiczna i największej wydajności", s: S("jardzioch-trwalosc") },
    { do: "Stałe z dwóch punktów i prędkość ekonomiczna", s: S("machinerys-handbook-ekonomia") },
    { do: "Koszt krawędzi (s. 185, równanie 6.27)", s: S("boothroyd-knight") },
    { do: "Rozrzut trwałości i czas wymiany", s: S("vagnorius-wymiana") },
    { do: "Błędy modeli trwałości", s: S("johansson-trwalosc") },
    { do: "Definicja trwałości", s: S("iso3685") },
  ]} /></Trwalosc>;
}
