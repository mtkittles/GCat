/* Pasma mapy nagrzania: jasność rośnie razem z nagrzaniem, więc legenda działa też bez rozróżniania barw. */
export const PASMA: { od: number; opis: string; rgb: [number, number, number] }[] = [
  { od: 0, opis: "0–10%", rgb: [26, 32, 52] }, { od: 10, opis: "10–25%", rgb: [58, 42, 92] }, { od: 25, opis: "25–40%", rgb: [112, 44, 104] }, { od: 40, opis: "40–55%", rgb: [166, 54, 84] },
  { od: 55, opis: "55–70%", rgb: [212, 80, 52] }, { od: 70, opis: "70–85%", rgb: [240, 128, 32] }, { od: 85, opis: "85–100%", rgb: [250, 186, 60] }, { od: 100, opis: "ponad 100%", rgb: [255, 238, 170] },
];
export const pasmo = (p: number) => { let i = 0; while (i < PASMA.length - 1 && p >= PASMA[i + 1].od) i++; return i; };
