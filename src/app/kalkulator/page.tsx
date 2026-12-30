import Calc from "./Calc";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Kalkulator parametrów skrawania: obroty, posuw, moc — GCat",
  opis: "Oblicz obroty wrzeciona, posuw, moc i moment dla frezowania, toczenia i wiercenia. Prędkość skrawania na start dla grup ISO, ze źródłem.",
  sciezka: "/kalkulator",
});
export default function Page() { return <Calc />; }
