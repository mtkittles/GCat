import { describe, expect, it } from "vitest";
import { parseLog } from "@/lib/lastmod";

describe("lastmod (SEO-14)", () => {
  it("bierze datę najnowszego commita, który zmienił plik", () => {
    const out = ["@2026-12-12", "", "content/kody/g01.mdx", "@2026-12-08", "", "content/kody/g01.mdx", "content/kody/g02.mdx", ""].join("\n");
    const m = parseLog(out);
    expect(m.get("content/kody/g01.mdx")).toBe("2026-12-12");
    expect(m.get("content/kody/g02.mdx")).toBe("2026-12-08");
    expect(m.has("content/kody/g03.mdx")).toBe(false);
  });
});
