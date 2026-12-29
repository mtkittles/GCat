import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

/* Płynność serwisu (2026-12-29): wspólny arkusz ruchu, wtapianie bloków i przełącznik „Ruch”. */
const css = readFileSync("src/app/ruch.css", "utf8"), tsx = readFileSync("src/components/shell/Ruch.tsx", "utf8"), layout = readFileSync("src/app/layout.tsx", "utf8");

describe("ruch i lekkość", () => {
  it("wtapianie nie rusza klas ani stylów Reacta, chowa tylko to, co jest pod ekranem, i szanuje wyłączony ruch", () => {
    expect(tsx).not.toMatch(/classList|className|\.style\.opacity/);
    expect(tsx).toContain("e.boundingClientRect.top < window.innerHeight"); expect(tsx).toMatch(/if \(!ruch \|\|/); expect(tsx).toContain("beforeprint"); expect(tsx).toContain("focusin");
  });
  it("animują się przezroczystość i położenie, bez rozmycia i wymiarów w klatkach", () => {
    for (const [, k] of css.matchAll(/@keyframes [\w-]+ \{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g)) for (const [, w] of k.matchAll(/([\w-]+)\s*:/g)) expect(["opacity", "translate"], w).toContain(w);
  });
  it("arkusz ruchu jest ostatni, a przełącznik i „ogranicz ruch” zatrzymują animacje", () => {
    const im = [...layout.matchAll(/import "\.\/([\w-]+)\.css"/g)].map((m) => m[1]); expect(im.at(-1)).toBe("ruch");
    expect(css).toContain('html[data-ruch="0"]'); expect(css).toContain("prefers-reduced-motion: reduce");
    expect(readFileSync("src/lib/ui/prefs.ts", "utf8")).toContain('ruch:g("gcat:ruch")==="0"?"0":"1"'); expect(readFileSync("src/components/obszary/live.ts", "utf8")).toContain("inView && ruch");
  });
  it("tekst strony własnym krojem, rysunki SVG dalej Inter (szerokości napisów z testu rysunków)", () => {
    const g = readFileSync("src/app/globals.css", "utf8"); expect(g).toMatch(/--font-sans: var\(--font-znaki\), var\(--font-greka\), var\(--font-tekst\)/); expect(g).toMatch(/\nsvg \{ --font-sans: var\(--font-znaki\), var\(--font-inter\)/);
    expect(layout).toMatch(/inter = localFont\(\{[^}]*preload: false/);
  });
});
