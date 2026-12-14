import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* SEO-08: ciężkie bloki i dane słownika nie trafiają do JS każdej strony z treścią. */
const src = (p: string) => readFileSync(p, "utf8");

describe("SEO-08 — podział JS", () => {
  it("mapa MDX i Article importują ciężkie bloki tylko przez mdx-lazy (albo jako typ)", () => {
    for (const f of ["src/lib/mdx/components.tsx", "src/components/Article.tsx"]) {
      const s = src(f);
      for (const m of ["WzorSuwaki", "narzedzie3d/Narzedzie3D", "ArcCalc", "RijCalc", "materialy/FragmentMaterialu", "materialy/WyborMaterialu", "DekoderISO"])
        expect(s, `${f}: ${m}`).not.toMatch(new RegExp(`^import (?!type )[^;]*"@/components/${m}";`, "m"));
    }
  });
  it("Term wyszukuje hasło na serwerze, dymek w TermPop", () => {
    expect(src("src/components/ui/Term.tsx")).not.toMatch(/^"use client"/);
    expect(src("src/components/ui/TermPop.tsx")).toMatch(/^"use client"/);
    expect(src("src/components/ui/TermPop.tsx")).not.toMatch(/@\/lib\/(content|gcodes)"/);
  });
});
