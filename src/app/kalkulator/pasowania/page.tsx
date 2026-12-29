import Pasowania from "./Pasowania";
import Zrodla from "../Zrodla";
import { zrodlaKalk } from "@/lib/kalkulatory-zrodla";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator pasowań ISO 286: H7/g6, H7/k6, H7/p6 — GCat",
  opis: "Średnica od 1 do 500 mm i dwa symbole, np. H7/g6: odchyłki, wymiary graniczne, luz albo wcisk i środek przedziału do programu.",
  sciezka: "/kalkulator/pasowania",
});
export default function Page() {
  return <Pasowania><Zrodla z={zrodlaKalk("/kalkulator/pasowania")} /></Pasowania>;
}
