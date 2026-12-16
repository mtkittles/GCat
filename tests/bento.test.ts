import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* Żywe karty (BentoCards, 2026-12-08): każdy href w danych kart prowadzi do istniejącej strony albo treści. */
const PLIKI = ["src/app/page.tsx", "src/app/nauka/page.tsx", "src/app/kalkulator/Calc.tsx", "src/app/pomiar/page.tsx"];

function istnieje(href: string): boolean {
  const p = href.split(/[?#]/)[0];
  if (existsSync(`src/app${p}/page.tsx`)) return true;
  const labs = /^\/labs\/([^/]+)$/.exec(p);
  if (labs) return existsSync(`content/labs/${labs[1]}.mdx`) || existsSync(`src/app/labs/${labs[1]}/page.tsx`);
  const kod = /^\/kody\/([^/]+)$/.exec(p);
  if (kod) return existsSync(`content/kody/${kod[1]}.mdx`);
  const zad = /^\/zadania\/([^/]+)$/.exec(p);
  if (zad) return readFileSync("content/exercises.json", "utf8").includes(`"slug": "${zad[1]}"`);
  const tech = /^\/(?:technologia|pomiar)\/([^/]+)(?:\/([^/]+))?$/.exec(p);
  if (tech) return tech[2] ? existsSync(`content/technologia/${tech[1]}/${tech[2]}.mdx`) : existsSync(`content/technologia/${tech[1]}`);
  return false;
}

describe("karty bento — odnośniki", () => {
  it.each(PLIKI)("%s", (f) => {
    const hrefs = [...readFileSync(f, "utf8").matchAll(/href: "(\/[^"]*)"/g)].map((m) => m[1]);
    expect(hrefs.length).toBeGreaterThanOrEqual(2);
    for (const h of hrefs) expect(istnieje(h), h).toBe(true);
  });
  it("kotwica kalkulatora łuku istnieje na karcie G02", () => {
    expect(readFileSync("src/lib/mdx/components.tsx", "utf8")).toContain('id="kalkulator-zamiany-r-i-j"');
    expect(readFileSync("content/kody/g02.mdx", "utf8")).toMatch(/<Widget id="(arc|rij)"/);
  });
});
