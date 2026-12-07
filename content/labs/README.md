# content/labs — wpisy GCat Labs (laboratorium)

> Źródło prawdy dla `/labs/<slug>`. Edycja: Keystatic, kolekcja „Labs — wpisy laboratorium” (`/keystatic`).
> Dane strony: `npm run tresci` → `content/.generated/labs.json`. Kontrola: `npm run audit:technologia` (źródła, liczby,
> programy, odnośniki), `audit:programy`, `audit:jezyk -- --technologia`. Pliki w formacie zapisu Keystatic (`tests/keystatic.test.ts`).

**Labs ≠ Technologia.** Technologia to kompendium ponadczasowe. Wpis Labs ma datę i autora, układ
**Problem → Analiza → Wniosek** (kotwice `problem`, `analiza`, `wniosek`) i kończy się odnośnikami do Technologii (`powiazane`).

**Pola** (`wpisLabsSchema` w `src/lib/mdx/schema.ts`): `title`, `slug` (= nazwa pliku, nie zmieniać), `kategoria`
(`studium` | `porownanie` | `dobor`), `rodzaj` (`obliczeniowe` — dane przyjęte do rachunku ze źródeł; `produkcja` —
obserwacje z obróbki), `data` (RRRR-MM-DD), `autor`, `short`, `obrobka`, `poziom`, `stan`, `sources`, `powiazane`.

Doświadczenia interaktywne (np. `/labs/r10`) to strony w kodzie — lista w `src/lib/labs.ts` (`DOSWIADCZENIA`);
ich adresy są zajęte (`LABS_ZAJETE` w schemacie).
