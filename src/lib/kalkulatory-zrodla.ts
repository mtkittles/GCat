import { sources, type Source } from "@/content/nauka/sources";
import { MAT_CIEPLNE } from "@/lib/materialy-cieplne";

/*
  Źródła kalkulatorów w jednym miejscu: strona kalkulatora pokazuje je pod rachunkiem, a bibliografia (/bibliografia) liczy z nich
  miejsca cytowania. `do` mówi, do czego źródło posłużyło.
*/
export const ZRODLA_KALK: Record<string, { do: string; id: string }[]> = {
  // kalkulator główny ma pod rachunkiem własny opis źródeł (Calc.tsx); tu ten sam spis dla bibliografii
  "/kalkulator": [
    { do: "Wzory na obroty i posuw", id: "kuryjanski" },
    { do: "Dobór parametrów jako kompromis dokładności, wydajności i kosztu", id: "storch" },
    { do: "Wydajność, moc netto i moment przy frezowaniu", id: "sandvik-wzory-frezowanie" },
    { do: "Wydajność i moc netto przy toczeniu", id: "sandvik-wzory-toczenie" },
    { do: "Wartości kc1 i mc grup materiałowych", id: "iscar-grupy-materialow" },
    { do: "Przeliczenie kc1 na kc", id: "sandvik-tg-d" },
    { do: "Średnia grubość wióra przy frezowaniu", id: "tungaloy-grubosc-wiora" },
    { do: "Prędkości skrawania grup P–H przy frezowaniu", id: "iscar-vc-frezowanie" },
    { do: "Prędkości skrawania frezów pełnowęglikowych, grupa N", id: "iscar-vc-frezy-vhm" },
    { do: "Prędkości skrawania przy wierceniu", id: "iscar-ic908-wiertla" },
    { do: "Otwór pod gwintownik i reguła D − P", id: "iso2306" },
    { do: "Teoretyczna wysokość nierówności po toczeniu", id: "mmc-wzory-toczenie" },
  ],
  "/kalkulator/otwor-pod-gwint": [
    { do: "Średnica wewnętrzna D₁", id: "iso724" },
    { do: "Tolerancja 6H gwintów drobnozwojnych", id: "iso965-2" },
    { do: "Wiertła pod gwinty zwykłe i reguła D − P", id: "iso2306" },
    { do: "Granice 6H, wiertła pod gwinty drobnozwojne, zakres otworu pod wygniatak", id: "ceratizit-gwintowniki" },
    { do: "Reguła i wiertła pod wygniatak, odchyłka otworu, formy nakroju", id: "walter-gwinty-2024" },
    { do: "Wpływ otworu na moment, trwałość i średnicę wewnętrzną gwintu wygniatanego", id: "walter-gwinty-2012" },
    { do: "Posuw w G84", id: "haas-ap602" },
  ],
  "/kalkulator/czas-obrobki": [
    { do: "Czas toczenia", id: "mmc-wzory-toczenie" },
    { do: "Czas frezowania i droga głowicy", id: "mmc-wzory-frezowanie" },
    { do: "Wydajność i czas przy frezowaniu", id: "sandvik-tg-d" },
    { do: "Dobieg, wybieg i 12% czasu uzupełniającego", id: "morek-czas-glowny" },
    { do: "Składniki normy czasu", id: "prz-norma-czasu" },
    { do: "Obroty i posuw przy wierceniu", id: "sandvik-wzory-wiercenie-arkusz" },
    { do: "Posuw w G84", id: "haas-ap602" },
  ],
  "/kalkulator/pasowania": [
    { do: "Tolerancje normalne i odchyłki podstawowe", id: "iso-286-1" },
    { do: "Oznaczenia, dla których norma podaje odchyłki", id: "iso-286-2" },
    { do: "Wzory na luz i wcisk, tablice i przykłady do sprawdzenia rachunku", id: "zut-pasowania-2025" },
    { do: "Porównanie odchyłek d9–r6 i E8–R7", id: "miki-jis-b0401" },
    { do: "Porównanie odchyłek D9–P9, n6 i p6", id: "elesa-iso-286" },
    { do: "Porównanie odchyłek b9–x6 dla małych średnic", id: "mitsubishi-pasowania" },
  ],
  "/kalkulator/ugiecie": [
    { do: "Wałek w uchwycie z kłem, wzór na ugięcie pod siłą", id: "etb-belka-kiel" },
    { do: "Wspornik i moment bezwładności freza", id: "mmc-sztywnosc-frez" },
    { do: "Moduły Younga trzonków i wzór dla wytaczaka", id: "kennametal-wytaczak" },
    { do: "Siły promieniowa i styczna uginają wytaczak", id: "cte-wytaczak" },
    { do: "80% średnicy freza jako przybliżenie", id: "ijamt-frez-ugiecie" },
    { do: "Baryłka przy toczeniu wałka w kłach", id: "starostin-walek" },
    { do: "Naddatek po ugięciu cienkiej ścianki", id: "mejbel-cienka-scianka" },
    { do: "Moduł Younga stopu 6082", id: "hydro-6082" },
  ],
  "/kalkulator/rozszerzalnosc": [
    { do: "Temperatura odniesienia 20 °C", id: "iso-1" },
    { do: "Reguły rozstrzygania o zgodności z uwzględnieniem niepewności", id: "iso-14253-1" },
    ...MAT_CIEPLNE.map((m) => ({ do: `α dla ${m.nazwa}`, id: m.src })),
  ],
  "/kalkulator/ciecz": [
    { do: "Kolejność mieszania i współczynniki refraktometru", id: "masterfluids-stezenie" },
    { do: "Dolewka słabsza od stężenia roboczego przy parowaniu", id: "masterfluids-faq" },
    { do: "Dlaczego nie dolewać samej wody", id: "fuchs-ciecze" },
    { do: "Składniki kosztu cieczy", id: "rr105-koszt-cieczy" },
    { do: "Zerowanie i odczyt refraktometru", id: "blaser-refraktometr" },
  ],
  "/kalkulator/ciecz/karta": [
    { do: "Co i jak często mierzyć, olej obcy, przechowywanie zapisów", id: "hse-mw5" },
    { do: "Progi testu na bakterie", id: "hse-bakterie" },
    { do: "Stężenie z odczytu i współczynnika", id: "masterfluids-stezenie" },
  ],
  "/kalkulator/trwalosc": [
    { do: "Trwałość ekonomiczna i największej wydajności", id: "jardzioch-trwalosc" },
    { do: "Stałe z dwóch punktów i prędkość ekonomiczna", id: "machinerys-handbook-ekonomia" },
    { do: "Koszt krawędzi (s. 185, równanie 6.27)", id: "boothroyd-knight" },
    { do: "Rozrzut trwałości i czas wymiany", id: "vagnorius-wymiana" },
    { do: "Błędy modeli trwałości", id: "johansson-trwalosc" },
    { do: "Definicja trwałości", id: "iso3685" },
  ],
};
export interface ZrodloKalk { do: string; s: Pick<Source, "short" | "title" | "url"> }
export const zrodlaKalk = (href: string): ZrodloKalk[] => ZRODLA_KALK[href].map((x) => { const { short, title, url } = sources[x.id]; return { do: x.do, s: { short, title, url } }; });
