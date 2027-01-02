import { adres, bloki, P, PRET, Q, type Kontur } from "@/lib/kontur-g71";

/*
  Kontur dla cyklu G72 (karta G72, lekcja T5.2): kołnierz z pręta ⌀60. Zapis biegnie od uchwytu w stronę czoła, odwrotnie niż w G71,
  a pierwszy blok ma tylko Z. Punkty, bloki i program jak w lib/kontur-g71.ts, zgodność z parserem sprawdza tests/cykle-g72-g73.test.ts.
*/
export type KluczG72 = "kolnierz" | "faza" | "promienie";
const START = { x: 64, z: 1 }, CYKL = { U: 2, R: 1, naddX: 0.5, naddZ: 0.1, F: 0.25, Fwyk: 0.15 }; // U: głębokość warstwy, w G72 pod adresem W
const PIERWSZY = "Pierwszy blok konturu ma numer N100. Nóż przesuwa się na głębokość czoła kołnierza, 16 mm od czoła przedmiotu. Zapisujesz tylko Z, bo nóż jest już nad prętem, na X64.";
const OSTATNI = "Ostatni blok ma numer N200. Nóż wychodzi przed czoło, na Z punktu początkowego.";
export const KONTURY_G72: Record<KluczG72, Kontur> = {
  kolnierz: {
    nazwa: "Stopnie", poprzeczny: true, pret: PRET, start: START, cykl: CYKL, punkty: [
      { x: 64, z: -16, opis: PIERWSZY },
      { x: 40, z: -16, opis: "Czoło kołnierza, od zewnątrz do ⌀40. Zmienia się tylko średnica. F0.15 to posuw dla cyklu G70." },
      { x: 40, z: -8, opis: "Walec ⌀40. Nóż przesuwa się w stronę czoła, więc Z rośnie z −16 na −8." },
      { x: 24, z: -8, opis: "Czoło stopnia, z ⌀40 na ⌀24. W konturze dla G72 średnica maleje." },
      { x: 24, z: 1, opis: `Walec ⌀24 aż do czoła. ${OSTATNI}` },
    ],
  },
  faza: {
    nazwa: "Faza i stożek", poprzeczny: true, korekcja: true, pret: PRET, start: START, cykl: CYKL, punkty: [
      { x: 64, z: -16, opis: PIERWSZY },
      { x: 44, z: -16, opis: "Czoło kołnierza kończy się na ⌀44, bo tam zaczyna się stożek." },
      { x: 36, z: -8, opis: "Stożek z ⌀44 na ⌀36 na długości 8 mm. Zmieniają się obie osie, więc blok ma X i Z." },
      { x: 24, z: -8, opis: "Czoło stopnia do ⌀24. Zmienia się tylko X." },
      { x: 24, z: -2, opis: "Walec ⌀24 kończy się 2 mm przed czołem, bo tam zaczyna się faza 2 × 45°." },
      { x: 18, z: 1, opis: `Faza przedłużona przed czoło: na Z0 ma ⌀20, a 1 mm dalej 20 − 2 · 1 = 18. ${OSTATNI}` },
    ],
  },
  promienie: {
    nazwa: "Promienie", poprzeczny: true, korekcja: true, pret: PRET, start: START, cykl: CYKL, punkty: [
      { x: 64, z: -16, opis: PIERWSZY },
      { x: 46, z: -16, opis: "Czoło kołnierza kończy się na ⌀46, bo promień R3 zajmuje 6 mm średnicy: 40 + 6 = 46." },
      { x: 40, z: -13, luk: { kod: "G03", r: 3 }, opis: "Promień R3 w narożu wewnętrznym. W konturze dla G71 to samo naroże miałoby kod G02, bo nóż porusza się w przeciwną stronę." },
      { x: 40, z: -11, opis: "Krótki walec ⌀40 między promieniami. Po łuku wraca kod G01." },
      { x: 34, z: -8, luk: { kod: "G02", r: 3 }, opis: "Promień R3 na krawędzi stopnia. Łuk kończy się na czole stopnia, na ⌀34: 40 − 6 = 34." },
      { x: 24, z: -8, opis: "Czoło stopnia do ⌀24, znowu z kodem G01." },
      { x: 24, z: 1, opis: `Walec ⌀24 aż do czoła. ${OSTATNI}` },
    ],
  },
};
export const blokiG72 = ({ cykl: c }: Kontur): [string, string] => [`G72 W${adres(c.U)} R${adres(c.R)}`, `G72 P${P} Q${Q} U${adres(c.naddX)} W${adres(c.naddZ)} F${c.F}`];
/** Cały program. Kontur biegnie w stronę czoła, więc przed G70 potrzebne jest G41, a nie G42. */
export function programG72(k: Kontur): string {
  const dojazd = `G00 X${adres(k.start.x)} Z${adres(k.start.z)}`, G70 = `G70 P${P} Q${Q}`;
  const wyk = k.korekcja ? ["G00 X66. Z4.", `G41 ${dojazd}`, G70, "G40 G00 X100. Z50."] : [G70, "G00 X100. Z50."];
  return [`(SUROWKA: PRET FI${PRET})`, "G18 G21 G40 G80 G99", "G54", "T0101 (NOZ R0.8)", "G50 S2500", "G96 S180 M03", dojazd, ...blokiG72(k), ...bloki(k), ...wyk, "M05", "M30"].join("\n");
}
/** Warstwy G72: cykl odlicza W od punktu początkowego w stronę uchwytu. */
export function warstwyG72(k: Kontur): number[] {
  const dno = Math.min(...k.punkty.map((p) => p.z)) + k.cykl.naddZ, w: number[] = [];
  for (let z = k.start.z - k.cykl.U; z > dno + 1e-6; z -= k.cykl.U) w.push(+z.toFixed(3));
  return w;
}
