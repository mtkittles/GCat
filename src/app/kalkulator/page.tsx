import Calc from "./Calc";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator obrotów i posuwu — GCat",
  opis: "Obroty, posuw, moc i moment dla frezowania, toczenia i wiercenia. Prędkość skrawania na start dla grup materiałów ISO, z podanym źródłem.",
  sciezka: "/kalkulator",
});
export default function Page() { return <Calc />; }
