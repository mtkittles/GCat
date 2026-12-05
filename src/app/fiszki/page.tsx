import type { Metadata } from "next";
import Flashcards from "./Flashcards";

import { meta } from "@/lib/seo";
export const metadata: Metadata = meta({ tytul: "Fiszki — GCat", opis: "Hasła słownika, wzory i kody G/M jako fiszki z powtórkami metodą Leitnera.", sciezka: "/fiszki" });

export default function FiszkiPage() { return <Flashcards />; }
