import { glossary } from "./content";
import { hasloHref } from "@/lib/glossaryIndex";
import { gcodes } from "./gcodes";

/*
  Talia fiszek z treści serwisu. Każda karta ma pytanie (`ask`), przód i tył.
  Identyfikatory `t:<hasło>` i `g:<slug>` są takie jak przed paczką UF — zapisany postęp powtórek zostaje.
*/
import { DECKS, FREE_LIMIT, wolneKarty, type Flashcard } from "./flashcards-typy";
export { DECKS, FREE_LIMIT };
export type { DeckId, Flashcard } from "./flashcards-typy";

export const FLASHCARDS: Flashcard[] = [
  ...glossary.map((g): Flashcard => ({ id: `t:${g.term}`, deck: "slownik", ask: "Co to znaczy?", front: g.term, back: g.def, href: hasloHref(g.anchor) })),
  ...glossary.filter((g) => g.formulas?.length).map((g): Flashcard => ({
    id: `w:${g.anchor}`, deck: "wzory", ask: "Jaki to wzór?", front: g.term,
    lines: g.formulas!.map((f) => f.expr), note: g.formulas!.find((f) => f.example)?.example, href: hasloHref(g.anchor),
  })),
  ...gcodes.map((g): Flashcard => ({ id: `g:${g.slug}`, deck: "kody", ask: "Co robi ten kod?", front: g.code, frontMono: true, title: g.name, back: g.short, href: `/kody/${g.slug}` })),
  ...gcodes.map((g): Flashcard => ({ id: `k:${g.slug}`, deck: "kody", ask: "Jaki to kod?", front: g.name, title: g.code, titleMono: true, back: g.short, href: `/kody/${g.slug}` })),
];

export const freeCards = () => wolneKarty(FLASHCARDS);
