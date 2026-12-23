/*
  Oprawki do narzędzi z chwytem walcowym (raport 01–09, paczka E4c2, karta 08.06).
  Wspólny zespół działu: frez ⌀10 z czterema ostrzami, trzpień kontrolny ⌀12 (ZESPOL w lib/mocowanie.ts).
  Dobór zwraca najwyżej dwa warianty z uzasadnieniem i listą rzeczy do sprawdzenia w karcie oprawki.
  Nie zatwierdza obrotów, momentu dokręcania ani zgodności zespołu.
*/

export type Typ = "er" | "weldon" | "hydro" | "termo" | "pmc";
export const TYPY: [Typ, string][] = [
  ["er", "Tulejkowa ER"], ["weldon", "Weldon"], ["hydro", "Hydrauliczna"], ["termo", "Termokurczliwa"], ["pmc", "Power Milling Chuck"],
];
export const NAZWA = Object.fromEntries(TYPY) as Record<Typ, string>;

/** Tulejka z rysunku: oznaczenie odczytane z tulejki (przyjęte do rysunku), zakres w mm. */
export const TULEJKA = { oznaczenie: "ER25 · 12–11", min: 11, max: 12 };
/** Czy chwyt o średnicy d mieści się w zakresie odczytanym z oznaczenia tulejki. */
export const wZakresie = (d: number, t: { min: number; max: number } = TULEJKA) => d >= t.min - 1e-9 && d <= t.max + 1e-9;

/** Ćwiczenie: obie karty definiują D jako średnicę tego samego trzpienia kontrolnego ⌀12. */
export const PUNKTY = { D: 12, a: 2.5, b: 3 };
export const odleglosc = (k: number, D = PUNKTY.D) => Math.round(k * D * 10) / 10;

export type Operacja = "wiercenie" | "zgrubne" | "wykanczanie";
export type Chwyt = "gladki-h6" | "weldon" | "gladki-bez";
export interface Wejscie {
  op?: Operacja;
  d?: number;
  chwyt?: Chwyt;
  bicie: "zwykle" | "male";
  dostep: "swobodny" | "ograniczony";
  nagrzewnica: boolean;
}
export interface Wariant { typ: Typ; dlaczego: string; sprawdz: string[] }
export interface Wynik { pytania: string[]; warianty: Wariant[]; odrzucone: [Typ, string][] }

const pl = (d: number) => String(d).replace(".", ",");
const SMUKLE: Typ[] = ["termo", "hydro"];

export function dobierz(w: Wejscie): Wynik {
  const pytania: string[] = [];
  if (!w.op) pytania.push("Jaką operację wykonasz tym narzędziem?");
  if (w.d === undefined) pytania.push("Jaka jest średnica chwytu? Odczytaj ją z chwytu albo karty narzędzia, nie z części skrawającej.");
  if (!w.chwyt) pytania.push("Jakie jest wykonanie chwytu: gładki czy ze spłaszczeniem Weldon? Przy gładkim podaj tolerancję z karty narzędzia.");
  if (pytania.length) return { pytania, warianty: [], odrzucone: [] };
  const d = w.d as number, op = w.op as Operacja, chwyt = w.chwyt as Chwyt;

  let kand: Typ[] = op === "wiercenie" ? ["er", "hydro"] : op === "zgrubne" ? ["weldon", "pmc", "termo"] : ["termo", "hydro"];
  if (op === "wiercenie" && w.bicie === "male") kand = ["hydro", "er"];
  if (w.dostep === "ograniczony") kand = [...kand.filter((t) => SMUKLE.includes(t)), ...kand.filter((t) => !SMUKLE.includes(t))];

  const odrzucone: [Typ, string][] = [];
  const odrzuc = (t: Typ, why: string) => { if (kand.includes(t)) { kand = kand.filter((k) => k !== t); odrzucone.push([t, why]); } };
  if (chwyt !== "weldon") odrzuc("weldon", "Oprawka Weldon wymaga chwytu ze spłaszczeniem.");
  if (!w.nagrzewnica) odrzuc("termo", "Bez nagrzewnicy nie zamocujesz narzędzia w oprawce termokurczliwej.");
  if (chwyt === "gladki-bez") odrzuc("termo", "Opisane wykonania wymagają chwytu h6; tolerancji tego chwytu nie znasz.");

  const obrys = "Sprawdź obrys całej oprawki względem ścian i dna kieszeni. Wysięg i ugięcie omawia lekcja Bicie i wysięg.";
  const plaski = "Czy karta tej oprawki dopuszcza chwyt ze spłaszczeniem Weldon.";
  const warianty = kand.slice(0, 2).map((typ): Wariant => {
    const s: string[] = [];
    let dlaczego = "";
    if (typ === "er") {
      dlaczego = "Jeden korpus i komplet tulejek obsługuje wiele średnic. Sandvik Coromant opisuje ER jako ekonomiczną oprawkę do wiercenia i lekkiego frezowania.";
      s.push(`Odczytaj zakres z oznaczenia tulejki: chwyt ⌀${pl(d)} mm musi się w nim mieścić.`, "Wsuń chwyt możliwie na pełną długość tulejki, nie mniej niż 2/3 (REGO-FIX, tulejki standardowe).");
      if (w.bicie === "male") s.push("Wymaganego bicia nie potwierdzi sama tulejka. Liczy się zespół: korpus, tulejka, nakrętka i narzędzie.");
    } else if (typ === "weldon") {
      dlaczego = "Śruba dociska spłaszczenie chwytu, więc narzędzie nie obróci się ani nie wysunie (SCHUNK).";
      s.push(`Średnica gniazda równa średnicy chwytu ⌀${pl(d)} mm.`, "Klasę wyważenia i dopuszczalne obroty odczytaj z karty oprawki.");
    } else if (typ === "hydro") {
      dlaczego = "Smukła oprawka z małym biciem do rozwiercania, wiercenia i lekkiego frezowania (Seco Tools).";
      s.push("Średnicę otworu, minimalną głębokość zacisku i tolerancję chwytu odczytaj z instrukcji modelu.", "Zdolność mocowania sprawdzaj według instrukcji modelu, np. sprawdzianem SCHUNK TENDO.");
    } else if (typ === "termo") {
      dlaczego = "Smukła końcówka daje dostęp do wąskich miejsc. Sandvik Coromant przypisuje jej małe bicie i średnią do dużej siłę zacisku.";
      s.push("Tolerancję i materiał chwytu porównaj z wymaganiami producenta (opisane wykonania: h6).", "Czas nagrzewania i chłodzenia według instrukcji nagrzewnicy.");
    } else {
      dlaczego = "Nakrętka z elementami igiełkowymi zaciska korpus na chwycie. Seco Tools przeznacza ją do frezowania zgrubnego i wykańczającego.";
      s.push(`Średnica gniazda albo tulejka redukcyjna do chwytu ⌀${pl(d)} mm.`);
    }
    if (chwyt === "weldon" && typ !== "weldon") s.push(plaski);
    if (w.dostep === "ograniczony") s.push(obrys);
    return { typ, dlaczego, sprawdz: s };
  });
  return { pytania, warianty, odrzucone };
}

/** Trzy przypadki z raportu 08.06. */
export const PRZYPADKI: [string, string, Wejscie][] = [
  ["wiercenie", "Wiercenie, mała seria, częsta zmiana średnic", { op: "wiercenie", d: 8, chwyt: "gladki-h6", bicie: "zwykle", dostep: "swobodny", nagrzewnica: false }],
  ["zgrubne", "Frezowanie zgrubne narzędziem ze spłaszczeniem", { op: "zgrubne", d: 12, chwyt: "weldon", bicie: "zwykle", dostep: "swobodny", nagrzewnica: false }],
  ["kieszen", "Wykańczanie głębokiej kieszeni", { op: "wykanczanie", d: 10, chwyt: "gladki-h6", bicie: "male", dostep: "ograniczony", nagrzewnica: true }],
];
