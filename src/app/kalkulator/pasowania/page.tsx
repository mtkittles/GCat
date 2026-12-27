import Pasowania from "./Pasowania";
import Zrodla from "../Zrodla";
import { sources } from "@/content/nauka/sources";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator pasowań ISO 286: H7/g6, H7/k6, H7/p6 — GCat",
  opis: "Średnica od 1 do 500 mm i dwa symbole, np. H7/g6: odchyłki, wymiary graniczne, luz albo wcisk i środek przedziału do programu.",
  sciezka: "/kalkulator/pasowania",
});
const S = (id: string) => { const { short, title, url } = sources[id]; return { short, title, url }; };
export default function Page() {
  return <Pasowania><Zrodla z={[
    { do: "Tolerancje normalne i odchyłki podstawowe", s: S("iso-286-1") },
    { do: "Oznaczenia, dla których norma podaje odchyłki", s: S("iso-286-2") },
    { do: "Wzory na luz i wcisk, tablice i przykłady do sprawdzenia rachunku", s: S("zut-pasowania-2025") },
    { do: "Porównanie odchyłek d9–r6 i E8–R7", s: S("miki-jis-b0401") },
    { do: "Porównanie odchyłek D9–P9, n6 i p6", s: S("elesa-iso-286") },
    { do: "Porównanie odchyłek b9–x6 dla małych średnic", s: S("mitsubishi-pasowania") },
  ]} /></Pasowania>;
}
