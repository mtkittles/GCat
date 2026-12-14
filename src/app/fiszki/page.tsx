import type { Metadata } from "next";
import Flashcards from "./Flashcards";
import RichDane from "@/components/RichDane";
import { daneRich } from "@/components/rich-serwer";
import { FLASHCARDS } from "@/lib/flashcards";

import { meta } from "@/lib/seo";
export const metadata: Metadata = meta({ tytul: "Fiszki — GCat", opis: "Hasła słownika, wzory i kody G/M jako fiszki z powtórkami metodą Leitnera.", sciezka: "/fiszki" });

// talia i dane `rich()` (wzory, dymki haseł) liczone przy buildzie — bez KaTeX i pełnej treści w JS strony
export default function FiszkiPage() {
  return <RichDane dane={daneRich(FLASHCARDS.map((c) => c.back ?? ""))}><Flashcards cards={FLASHCARDS} /></RichDane>;
}
