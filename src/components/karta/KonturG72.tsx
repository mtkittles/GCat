"use client";

import { mapper } from "@/components/fig";
import { zPrzykladem } from "@/components/sterowanie";
import { KONTURY_G72, programG72 } from "@/lib/kontur-g72";
import { KonturCyklu, type KonfigKonturu } from "./KonturCyklu";

const G: KonfigKonturu = {
  id: "g72ko", code: "G72", h: 244, m: mapper([-26, 14, -5, 35], [8, 8, 344, 228]), z0: -26, zPodOsia: 22, kontury: KONTURY_G72, start: "kolnierz", program: programG72, nazwaSim: "G72 i G70",
  znakOpis: "Górna połowa kołnierza. Widać sam kontur, czyli to, co wykonuje cykl G70. Przejścia zgrubne cyklu G72 pokazuje poprzedni rysunek i symulator.",
};
export default zPrzykladem(function Budowa() { return <KonturCyklu g={G} />; });
