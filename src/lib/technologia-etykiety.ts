/*
  Typy i podpisy Technologii bez danych artykułów (SEO-08). `lib/technologia.ts` importuje całą zawartość działów, więc
  komponent klienta (`"use client"`) bierze podpisy stąd, a adresy i artykuły dostaje od strony we właściwościach.
  Pilnuje tego tests/figs-lazy.test.ts.
*/
export type ArtTyp = "narzedzie" | "temat" | "porownanie";
export type Obrobka = "frezowanie" | "toczenie" | "wiercenie";
export const TYP_LABEL: Record<ArtTyp, string> = { narzedzie: "Karta narzędzia", temat: "Temat", porownanie: "Porównanie" };
export const OBROBKA_LABEL: Record<Obrobka, string> = { frezowanie: "frezowanie", toczenie: "toczenie", wiercenie: "wiercenie" };
/** Obszar działu (pole `obszar` w dzialy.yaml): początek adresu i nazwa. */
export const BAZA = {
  tech: { href: "/technologia", title: "Technologia" },
  pomiar: { href: "/pomiar", title: "Pomiar i jakość" },
} as const;
export const levelName = (l: number) => (l === 1 ? "podstawy" : l === 2 ? "średni" : "zaawansowany");
