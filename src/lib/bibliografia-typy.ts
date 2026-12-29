/* Typy, nazwy i filtrowanie bibliografii: bez importu rejestru źródeł, bo używa ich komponent w przeglądarce (dane buduje lib/bibliografia.ts). */

export const RODZAJE = ["producenci", "uczelnie", "badania", "prasa", "normy", "sterowanie"] as const;
export type RodzajZrodla = (typeof RODZAJE)[number];
export const RODZAJ_NAZWA: Record<RodzajZrodla, string> = {
  producenci: "Producenci", uczelnie: "Podręczniki i uczelnie", badania: "Prace naukowe",
  prasa: "Prasa i portale", normy: "Normy i urzędy", sterowanie: "Instrukcje maszyn",
};

export const MIEJSCA = ["lekcja", "kod", "technologia", "pomiar", "haslo", "kalkulator", "labs"] as const;
export type RodzajMiejsca = (typeof MIEJSCA)[number];
export const MIEJSCE_NAZWA: Record<RodzajMiejsca, string> = {
  lekcja: "Lekcje", kod: "Karty kodów", technologia: "Technologia", pomiar: "Pomiar i jakość", haslo: "Słownik", kalkulator: "Kalkulatory", labs: "Labs",
};

/** Strona, która cytuje źródło. */
export interface MiejsceBib { k: RodzajMiejsca; href: string; t: string }
export interface PozycjaBib {
  id: string;
  /** krótka nazwa jak pod artykułem */
  s: string;
  /** autor, tytuł, wydanie, numer */
  d: string;
  r: RodzajZrodla;
  /** sterowanie, którego dotyczy */
  c?: string;
  /** zastrzeżenie dla czytelnika */
  n?: string;
  u?: string;
  /** data dostępu do strony */
  w?: string;
  /** numery miejsc z `miejsca`, bez powtórzeń */
  m: number[];
}
export interface DaneBib { zrodla: PozycjaBib[]; miejsca: MiejsceBib[] }
/** Cytowanie: numer miejsca, co źródło potwierdza, rozdział i strona. Wczytywane dopiero po rozwinięciu pozycji. */
export type CytatBib = [miejsce: number, co: string, gdzie?: string];

/** Adres prowadzi do kopii w Internet Archive, bo pierwotny przestał działać. */
export const czyKopia = (url: string) => url.startsWith("https://web.archive.org/");

export type Kolejnosc = "cytowania" | "nazwa";
export interface FiltrBib { q: string; rodzaj: RodzajZrodla | ""; miejsce: RodzajMiejsca | ""; kolejnosc: Kolejnosc }

/** Do porównań: małe litery, bez znaków diakrytycznych (Ł osobno, NFD go nie rozkłada), przekreślone o z klawiatury jak ⌀. */
export const szukBib = (t: string) => t.toLocaleLowerCase("pl").replace(/ł/g, "l").replace(/ø/g, "⌀").normalize("NFD").replace(/\p{M}/gu, "");

/** Każde słowo zapytania musi wystąpić w opisie źródła albo w tytule strony, która je cytuje. */
export function filtrujBib({ zrodla, miejsca }: DaneBib, f: FiltrBib): PozycjaBib[] {
  const slowa = szukBib(f.q).split(/\s+/).filter(Boolean);
  const wynik = zrodla.filter((z) => {
    if (f.rodzaj && z.r !== f.rodzaj) return false;
    if (f.miejsce && !z.m.some((i) => miejsca[i].k === f.miejsce)) return false;
    if (!slowa.length) return true;
    const t = szukBib([z.s, z.d, z.c, z.n, ...z.m.map((i) => miejsca[i].t)].filter(Boolean).join(" "));
    return slowa.every((x) => t.includes(x));
  });
  return f.kolejnosc === "nazwa" ? wynik.sort((a, b) => a.s.localeCompare(b.s, "pl")) : wynik;
}
