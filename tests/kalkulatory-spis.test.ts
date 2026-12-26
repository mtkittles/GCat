/* Kalkulatory w wyszukiwarce serwisu: adresy istnieją, każda strona kalkulatora jest w spisie i w mapie witryny (SEO-09). */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KALKULATORY } from "@/lib/kalkulatory";
import { peek, search } from "@/lib/searchIndex";

describe("spis kalkulatorów", () => {
  it("zgadza się ze stronami i mapą witryny", () => {
    const strony = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? strony(`${d}/${x.name}`) : x.name === "page.tsx" ? [d.replace("src/app", "")] : []));
    expect(KALKULATORY.map((k) => k.href).sort()).toEqual(strony("src/app/kalkulator").sort());
    const mapa = readFileSync("src/app/sitemap.ts", "utf8"); for (const k of KALKULATORY) { expect(existsSync(`src/app${k.href}/page.tsx`)).toBe(true); expect(mapa, k.href).toContain(`u("${k.href}"`); }
  });
  it.each([["wiertło pod gwint", "/kalkulator/otwor-pod-gwint"], ["czas obróbki", "/kalkulator/czas-obrobki"], ["ugięcie", "/kalkulator/ugiecie"]])("„%s” znajduje kalkulator wśród pierwszych trzech wyników", (q, href) => {
    expect(search(q).slice(0, 3).map((h) => h.href)).toContain(href); expect(peek(href)?.kind).toBe("kalkulator");
  });
});
