import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { FLASHCARDS, freeCards } from "@/lib/flashcards";
import { FREE_LIMIT, wolneKarty } from "@/lib/flashcards-typy";

/* SEO-08 cz. 3: /kalkulator i /fiszki bez KaTeX i pełnej treści w JS strony. */
const src = (p: string) => readFileSync(p, "utf8");
const statyczne = (s: string) => [...s.matchAll(/^\s*import\s+(?!type\b)[^;]*?from\s*["']([^"']+)["']/gm)].map((m) => m[1]);

describe("SEO-08 cz. 3", () => {
  test("kalkulator ładuje KaTeX dopiero w przeglądarce", () => {
    for (const f of ["Calc", "pola", "ugiecie/Ugiecie", "rozszerzalnosc/Rozszerzalnosc"]) for (const m of ["@/components/Wzor", "katex"]) expect(statyczne(src(`src/app/kalkulator/${f}.tsx`)), f).not.toContain(m);
    expect(src("src/app/kalkulator/pola.tsx")).toContain('import("@/components/Wzor")');
  });
  test("fiszki dostają talię z serwera", () => {
    const s = src("src/app/fiszki/Flashcards.tsx");
    for (const m of ["@/lib/flashcards", "@/components/Rich", "@/lib/content", "@/lib/gcodes", "katex"]) expect(statyczne(s)).not.toContain(m);
    expect(statyczne(src("src/lib/flashcards-typy.ts"))).toEqual([]);
    expect(src("src/app/fiszki/page.tsx")).toContain("cards={FLASHCARDS}");
  });
  test("talia Free bez zmian", () => {
    expect(wolneKarty(FLASHCARDS)).toEqual(freeCards());
    expect(freeCards()).toHaveLength(FREE_LIMIT);
  });
});
