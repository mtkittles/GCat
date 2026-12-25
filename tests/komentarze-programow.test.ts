import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/*
  Komentarz w nawiasie zamyka się w tej samej linii (audyt 2026-12-25). Parser czyta program blok po bloku, więc dalszy ciąg
  komentarza w następnej linii („ FAZA DO X20 Z-1, …”) był wykonywany jak ruch, a edytor podkreślał go na czerwono.
*/
const pliki = ["src/content", "src/content/nauka", "src/content/programy", "content", "content/kody"].flatMap((d) => readdirSync(d).filter((f) => /\.(ts|mdx|json)$/.test(f)).map((f) => `${d}/${f}`));
/** Linia programu z otwartym nawiasem komentarza: tekst wielkimi literami bez polskich znaków, jak na sterowaniu. */
const OTWARTY = /^[^()"'`]*\((?!RTP\b)[A-Z0-9 .,\-+=/:;×Ø]{6,}$/;

describe("komentarze w programach", () => {
  it("każdy nawias komentarza jest zamknięty w swojej linii", () => {
    const zle = pliki.flatMap((f) => readFileSync(f, "utf8").split(/\\n|\n/).filter((l) => OTWARTY.test(l.replace(/^\s*(?:(?:starter|solution|code|program|kod)\s*:\s*)?["'`]/, ""))).map((l) => `${f}: ${l.trim().slice(0, 80)}`));
    expect(zle).toEqual([]);
  });
});
