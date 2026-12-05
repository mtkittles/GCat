import SimPage from "./SimPage";
import { meta } from "@/lib/seo";
export const metadata = meta({
  tytul: "Symulator G-kodu — GCat",
  opis: "Wpisz program frezarki albo tokarki i zobacz tor narzędzia w 2D i 3D, ubytek materiału oraz błędy, które wskazuje walidator.",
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
