import SimPage from "./SimPage";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Symulator CNC online 2D/3D: frezarka i tokarka — GCat",
  opis: "Testuj programy CNC w przeglądarce: tor narzędzia 2D/3D dla frezowania i toczenia, ubytek materiału i błędy G-kodu wskazane przez walidator.",
  sciezka: "/symulator",
});
/* Nagłówek strony dla czytników ekranu — widok symulatora nie ma tytułu na ekranie (pasek nad treścią pokazuje dział). */
export default function Page() {
  return (
    <>
      <h1 className="sr-only">Symulator G-kodu 2D/3D</h1>
      <SimPage />
    </>
  );
}
