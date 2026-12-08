import SimPage from "./SimPage";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Symulator CNC online 2D/3D: frezarka i tokarka — GCat",
  opis: "Testuj programy CNC w przeglądarce: tor narzędzia 2D/3D dla frezowania i toczenia, ubytek materiału i błędy G-kodu wskazane przez walidator.",
  sciezka: "/symulator",
});
/* Jedyny H1 strony to tytuł banera w SimPage („Symulator” + niewidoczny dopisek „G-kodu 2D/3D”, B2 w SEO-01). */
export default function Page() {
  return <SimPage />;
}
