import { execSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* Waga krojów na telefonie (2026-12-30, scripts/kroj-podzbiory.py) i pierwszy ekran bez opóźnionego tekstu. */
const zakres = () => {
  const t = /ZAKRES = \[([\s\S]*?)\]\n/.exec(readFileSync("scripts/kroj-podzbiory.py", "utf8"))![1], s = new Set<number>();
  const bez = t.replace(/\*range\((0x[0-9A-F]+), (0x[0-9A-F]+)\)/gi, (_, a, b) => { for (let i = +a; i < +b; i++) s.add(i); return ""; });
  for (const m of bez.matchAll(/0x[0-9A-F]+/gi)) s.add(+m[0]);
  return s;
};
/** Znaki, które ma inny krój (inter-znaki.woff2) albo emoji i sterujące: poza sprawdzeniem. */
const POZA = /[\u2070-\u209C\u24B6-\u24E9\p{C}\p{Extended_Pictographic}\uFE0F★\u2028\u2029]/u;

describe("kroje", () => {
  it("pliki pobierane na każdej stronie zostają małe", () => {
    const kb = (n: string) => statSync(`src/app/fonts/${n}.woff2`).size / 1024;
    expect(kb("inter")).toBeLessThan(45); expect(kb("jetbrains-mono")).toBeLessThan(40); expect(kb("sora")).toBeLessThan(28); expect(kb("tekst")).toBeLessThan(25);
  });
  it("litery i znaki użyte w treści mieszczą się w zakresie skryptu", () => {
    const z = zakres(), brak = new Set<string>();
    for (const f of execSync("git ls-files content src/content", { encoding: "utf8" }).split("\n").filter((x) => /\.(tsx?|mdx|yaml|json)$/.test(x)))
      for (const c of readFileSync(f, "utf8")) if (c.codePointAt(0)! > 0x7e && !z.has(c.codePointAt(0)!) && !POZA.test(c)) brak.add(c);
    expect([...brak]).toEqual([]);
  });
  it("panele symulatora wtapiają się dopiero po przełączeniu zakładki", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const m of css.matchAll(/([^{}]+)\{[^{}]*animation: page-in/g)) for (const s of m[1].split(",")) expect(s).toContain("[data-przelaczone]");
  });
  it("hasło strony głównej nie zaczyna od opacity: 0 (LCP)", () => {
    const css = readFileSync("src/app/ruch.css", "utf8");
    expect(css).toMatch(/\.h3 > :is\(h1, p\) \{ animation-name: wsuniecie; \}/);
    expect(/@keyframes wsuniecie \{([^@]*?)\}\s*\}/.exec(css)![1]).not.toContain("opacity");
  });
});
