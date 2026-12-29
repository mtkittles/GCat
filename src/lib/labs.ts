/* GCat Labs — laboratorium: wpisy z content/labs/*.mdx (przez content/.generated/labs.json, npm run tresci)
   i doświadczenia interaktywne (strony w kodzie, np. /labs/r10). Decyzja 2026-12-07: oba formaty pod jednym /labs. */
import data from "../../content/.generated/labs.json";
import type { Sprawdzenie } from "@/lib/odcisk";
import type { Obrobka, TechArt } from "@/lib/technologia";

export type LabsKategoria = "studium" | "porownanie" | "dobor";
export type LabsFiltr = LabsKategoria | "doswiadczenie";

export interface WpisLabsDane extends Sprawdzenie {
  slug: string; title: string; kategoria: LabsKategoria; rodzaj: "obliczeniowe" | "produkcja";
  /** RRRR-MM-DD */
  data: string; autor: string; short: string; seoTitle?: string;
  obrobka: Obrobka[]; poziom: 1 | 2 | 3; 
  sources: { id: string; where: string; loc?: string; url?: string }[];
  powiazane: TechArt["powiazane"];
  headings: { id: string; label: string }[];
  thumb: { kind: "diagram" | "rys"; id: string } | null;
  minutes: number;
}

/** Wpisy od najnowszego. */
export const wpisy = data as unknown as WpisLabsDane[];
export const wpisBySlug = (s: string) => wpisy.find((w) => w.slug === s);
export const wpisHref = (w: { slug: string }) => `/labs/${w.slug}`;

export const KATEGORIA_LABEL: Record<LabsFiltr, string> = {
  studium: "Studium przypadku",
  porownanie: "Porównanie strategii",
  dobor: "Dobór narzędzi",
  doswiadczenie: "Doświadczenie",
};
export const RODZAJ_LABEL: Record<WpisLabsDane["rodzaj"], string> = {
  obliczeniowe: "Studium obliczeniowe",
  produkcja: "Z produkcji",
};
/** Wyjaśnienie rodzaju — pod nagłówkiem wpisu. */
export const RODZAJ_OPIS: Record<WpisLabsDane["rodzaj"], string> = {
  obliczeniowe: "Wartości przyjęte do rachunku ze wskazanych źródeł, nie z pomiarów na konkretnej maszynie. Parametry dla swojego narzędzia bierz z katalogu producenta.",
  produkcja: "Wnioski z obróbki na konkretnej maszynie i w konkretnym materiale — u Ciebie wynik może być inny.",
};

/** Doświadczenia interaktywne: zmieniasz jedną wartość i widzisz skutek na torze narzędzia. Kolejność z audytu produktu 01.12.2026. */
export const DOSWIADCZENIA: { href?: string; title: string; lead: string }[] = [
  { href: "/labs/r10", title: "R10: obrys a tor środka", lead: "Naroże R10, frez ⌀6 albo ⌀10 — jaki promień łuku wpisać bez korekcji." },
  { title: "G90 a G91", lead: "Ten sam program w wymiarach bezwzględnych i przyrostowych." },
  { title: "G96 z limitem obrotów", lead: "Stała prędkość skrawania przy malejącej średnicy." },
  { title: "Wejście po helisie", lead: "Średnica helisy, skok i korekta posuwu." },
  { title: "Chropowatość z naroża płytki", lead: "Posuw i promień naroża a teoretyczna wysokość nierówności." },
];

/** „7 grudnia 2026” */
export function dataPl(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const mies = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
  return `${d} ${mies[m - 1]} ${y}`;
}
