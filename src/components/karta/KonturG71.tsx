"use client";

import { mapper } from "@/components/fig";
import { zPrzykladem } from "@/components/sterowanie";
import { KONTURY, program } from "@/lib/kontur-g71";
import { KonturCyklu, type KonfigKonturu } from "./KonturCyklu";

const G: KonfigKonturu = {
  id: "g71ko", code: "G71", h: 228, m: mapper([-50, 12, -6, 34], [8, 8, 344, 212]), z0: -50, kontury: KONTURY, start: "stopnie", program, nazwaSim: "G71 i G70",
  znakOpis: "Górna połowa przedmiotu. Widać sam kontur, czyli to, co wykonuje cykl G70. Przejścia zgrubne cyklu G71 pokazuje poprzedni rysunek i symulator.",
};
export default zPrzykladem(function Budowa() { return <KonturCyklu g={G} />; });
