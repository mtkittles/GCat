import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { norm } from "@/lib/searchNorm";
import { rozbijSymbole } from "@/lib/symbole";
import szer from "./fixtures/inter-szerokosci.json";

/*
  Jeden zapis znaków w całym serwisie (audyt 2026-12-25, paczka 6a): średnica to ⌀ (U+2300), a nie litera Ø;
  prędkość skrawania i posuw piszemy małą literą: vc, vf, vfm w zdaniach, v_c, v_f, v_{fm} we wzorach.
*/
/** Archiwum starych lekcji, tytuły dokumentów w oryginale i wyrażenia, które mają przyjmować też Ø z programu użytkownika. */
const POZA = new Set([
  "content/glossary.json", "content/gcodes.json", "src/content/nauka/sources.ts",
  "src/components/simulator/setup.ts", "src/components/simulator/latheStock.ts", "src/lib/searchNorm.ts", "src/app/slownik/Glossary.tsx",
]);
const pliki = execFileSync("git", ["-c", "core.quotepath=false", "ls-files", "--cached", "--others", "--exclude-standard", "content", "src"], { encoding: "utf8", maxBuffer: 1 << 24 })
  .split("\n").filter((f) => /\.(mdx|yaml|json|tsx?|css)$/.test(f) && !POZA.has(f));

const szukaj = (re: RegExp) => pliki.flatMap((f) => {
  let s: string;
  try { s = readFileSync(f, "utf8"); } catch { return []; } // plik usunięty, jeszcze bez commitu
  return s.split("\n").flatMap((l, i) => (re.test(l) ? [`${f}:${i + 1}: ${l.trim().slice(0, 90)}`] : []));
});

describe("jeden zapis znaków", () => {
  it("średnica: ⌀, nigdy litera Ø", () => { expect(szukaj(/Ø/)).toEqual([]); });
  it("prędkość i posuw: vc, vf, vfm, a we wzorach v_c, v_f", () => {
    expect(szukaj(/(?<![\p{L}\d_])V(?:c|f|fm)(?![\p{L}\d_])|V_\{?[cf]/u)).toEqual([]);
  });
  it("krój znaków stoi pierwszy w każdym stosie i ma swój zakres", () => {
    const css = readFileSync("src/app/globals.css", "utf8"), lay = readFileSync("src/app/layout.tsx", "utf8");
    for (const k of ["sans", "display", "mono"]) expect(css).toMatch(new RegExp(`--font-${k}: var\\(--font-znaki\\), `));
    expect(lay).toMatch(/prop: "unicode-range", value: "[^"]*U\+2300/);
    // bez wyłączenia zapas Arial, który dokłada next/font, przejąłby wszystkie litery strony
    expect(lay).toMatch(/inter-znaki\.woff2[^\n]*adjustFontFallback: false/);
    for (const w of ["400", "700"] as const) expect(szer[w]["⌀"]).toBeGreaterThan(65);
  });
  it("wyszukiwarka: Ø i ø z klawiatury znajdują ⌀", () => {
    expect(norm("Ø10")).toBe(norm("⌀10"));
    expect(norm("ø10")).toBe(norm("⌀10"));
    expect(norm("⌀10")).toHaveLength(3);
  });
  it("wzory słownika: symbole z indeksem, reszta bez zmian", () => {
    expect(rozbijSymbole("vc = π · D · n / 1000")).toEqual([{ b: "v", i: "c" }, " = π · D · n / 1000"]);
    expect(rozbijSymbole("D_otw ≈ D − P")).toEqual([{ b: "D", i: "otw" }, " ≈ D − P"]);
    expect(rozbijSymbole("L_otw ≥ L_gw + z · P + zapas").filter((k) => typeof k !== "string")).toEqual([{ b: "L", i: "otw" }, { b: "L", i: "gw" }]);
    expect(rozbijSymbole("kc = kc1 · hm^(−mc)")).toEqual([{ b: "k", i: "c" }, " = ", { b: "k", i: "c1" }, " · ", { b: "h", i: "m" }, "^(−", { b: "m", i: "c" }, ")"]);
    expect(rozbijSymbole("zapas na wiór")).toEqual(["zapas na wiór"]);
  });
});
