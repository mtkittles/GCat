import { ROZWINIECIE } from "@/lib/jsonld";
import { OG_SIZE, ogKarta } from "./og/karta";

export const alt = `GCat — ${ROZWINIECIE.pl}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/* Obraz karty udostępniania całej strony (strony bez własnego obrazka biorą go przez meta() w src/lib/seo.ts). */
export default function OpenGraphImage() {
  return ogKarta({
    kicker: `${ROZWINIECIE.en} · ${ROZWINIECIE.pl}`,
    title: "Naucz się czytać i pisać G-kod.",
    opis: "Lekcje frezowania i toczenia, symulator 2D/3D, karty kodów Fanuc i Sinumerik, technologia obróbki.",
    kod: "G01 X50. Y20. F300  (posuw liniowy)",
    chips: ["frezowanie", "toczenie"],
  });
}
