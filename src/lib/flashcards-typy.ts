/* Typy i stałe fiszek bez danych treści — do komponentu klienta (talia przychodzi z serwera jako props). */
export type DeckId = "slownik" | "wzory" | "kody";
export interface Flashcard {
  id: string; deck: DeckId;
  /** pytanie nad przodem karty */
  ask: string;
  front: string; frontMono?: boolean;
  /** wyróżniona pierwsza linia odpowiedzi (nazwa kodu albo sam kod) */
  title?: string; titleMono?: boolean;
  /** tekst odpowiedzi */
  back?: string;
  /** wzory — osobne linie czcionką stałej szerokości */
  lines?: string[];
  /** dopisek pod odpowiedzią (przykład liczbowy) */
  note?: string;
  href: string;
}

export const DECKS: Record<DeckId, string> = { slownik: "Słownik", wzory: "Wzory", kody: "Kody G i M" };

/** Free: tyle pierwszych haseł słownika. */
export const FREE_LIMIT = 15;
export const wolneKarty = (all: Flashcard[]) => all.filter((c) => c.deck === "slownik").slice(0, FREE_LIMIT);
