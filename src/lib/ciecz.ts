/*
  Ciecz obróbkowa (raport 01–09, 07.L06A i 07.L06B): bilans objętościowy mieszaniny, refraktometr, objawy.
  Stężenia w % objętości, objętości w litrach. Model dydaktyczny: objętości się sumują, ciecz jest wymieszana.
*/
/** Nowa mieszanina: ile koncentratu i wody na V litrów o stężeniu c. */
export const mieszanina = (V: number, c: number) => ({ koncentrat: (V * c) / 100, woda: V * (1 - c / 100) });
/** Stężenie z odczytu refraktometru i współczynnika z karty produktu. */
export const zOdczytu = (brix: number, wsp: number) => brix * wsp;
export type Dolewka = { ok: true; V: number; c: number; koncentrat: number; woda: number } | { ok: false; powod: "poziom" | "zaWysokie" | "ponad100" };
/** Dolewka, która doprowadza zbiornik z (V0, c0) do (V1, c1). */
export function dolewka(V0: number, c0: number, V1: number, c1: number): Dolewka {
  if (V1 <= V0) return { ok: false, powod: "poziom" };
  const V = V1 - V0, c = (V1 * c1 - V0 * c0) / V;
  if (c < -1e-9) return { ok: false, powod: "zaWysokie" };
  if (c > 100) return { ok: false, powod: "ponad100" };
  return { ok: true, V, c: Math.max(0, c), koncentrat: (V * Math.max(0, c)) / 100, woda: V * (1 - Math.max(0, c) / 100) };
}
/** Stężenie po dolaniu V litrów o stężeniu c. */
export const poDolaniu = (V0: number, c0: number, V: number, c: number) => (V0 * c0 + V * c) / (V0 + V);
/** Zbiornik po stratach: woda odparowuje sama, z wiórami ubywa gotowej mieszaniny. */
export function poStratach(V: number, c: number, para: number, wiory: number) {
  const V0 = V - para - wiory;
  return { V: V0, c: (c * (V - wiory)) / V0 };
}

/* ───────────── objawy ───────────── */
export interface Objaw { k: string; n: string; przyczyny: string[]; brak: string; sprawdz: string[]; pilne?: string }
/** Objaw → możliwe przyczyny, czego jeszcze nie wiadomo, co sprawdzić. Bez doboru środków chemicznych z samego objawu. */
export const OBJAWY: Objaw[] = [
  { k: "zapach", n: "przykry zapach", przyczyny: ["bakterie beztlenowe", "olej obcy odcinający dostęp powietrza, często po przerwie w pracy", "za niskie stężenie"], brak: "Liczba bakterii z testu zanurzeniowego i zapisy z ostatnich tygodni.", sprawdz: ["stężenie i pH", "warstwę oleju na powierzchni", "wióry i szlam w zbiorniku"], pilne: "Zapach zgniłych jaj może oznaczać siarkowodór. Nie pochylaj się nad zbiornikiem i zgłoś to." },
  { k: "piana", n: "piana", przyczyny: ["zassane powietrze, nieszczelność albo kawitacja pompy", "za niski poziom w zbiorniku", "miękka woda", "za wysokie stężenie", "ciśnienie wyższe niż zakres danej cieczy"], brak: "Kiedy piana się pojawia: przy starcie, po dolewce, czy przy wysokim ciśnieniu.", sprawdz: ["poziom cieczy", "stan pompy i przewodów", "twardość wody", "stężenie"] },
  { k: "korozja", n: "korozja części lub maszyny", przyczyny: ["za niskie stężenie", "sole z wody", "spadek pH", "mokre wióry zostawione na częściach, bo mogą zatrzymywać wilgoć"], brak: "Skład wody i materiał części.", sprawdz: ["stężenie i pH", "jakość wody", "czas, przez jaki części leżą mokre"] },
  { k: "osad", n: "osad, lepka warstwa", przyczyny: ["za wysokie stężenie", "twarda woda", "olej obcy", "drobne wióry"], brak: "Rodzaj cieczy i miejsce osadu: maszyna, części czy dno zbiornika.", sprawdz: ["stężenie", "filtry", "twardość wody"] },
  { k: "wahania", n: "stężenie się waha", przyczyny: ["dolewki samą wodą albo „na oko”", "różne proporcje parowania i wynoszenia z wiórami", "pomiar przy różnym poziomie", "zabrudzony refraktometr"], brak: "Zapis dolewek: ile litrów i o jakim stężeniu.", sprawdz: ["zerowanie refraktometru", "współczynnik z karty produktu", "poziom w chwili pomiaru"] },
  { k: "olej", n: "olej na powierzchni", przyczyny: ["wyciek oleju z prowadnic albo hydrauliki", "olej konserwacyjny z materiału"], brak: "Ile oleju ubywa z układów smarowania maszyny.", sprawdz: ["szczelność układów", "zbieracz oleju", "granicę w refraktometrze: rozmyta bywa skutkiem oleju"] },
  { k: "narzedzia", n: "szybsze zużycie albo gorszy transport wióra", przyczyny: ["za niskie stężenie", "za mały przepływ, zatkana dysza albo filtr", "zmiana materiału lub parametrów, a nie ciecz"], brak: "Co zmieniło się w tym samym czasie: narzędzie, materiał, program.", sprawdz: ["przepływ na wylocie narzędzia", "filtry", "stężenie", "stan ostrza"] },
];

/* ───────────── wiercenie ───────────── */
/** Powyżej tej głębokości (wielokrotność średnicy) Sandvik Coromant zaleca doprowadzenie przez wiertło. */
export const GLEB_ZEWN = 3;
