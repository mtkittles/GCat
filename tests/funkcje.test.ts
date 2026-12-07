import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { KONTA_WLACZONE } from "../src/lib/funkcje";
import { FEATURES, can, type Feature } from "../src/lib/entitlements";

describe("serwis bez kont (KONTA_WLACZONE = false)", () => {
  it("przełącznik wyłączony", () => expect(KONTA_WLACZONE).toBe(false));

  it("wszystkie funkcje odblokowane dla planu Free, szkice Pro tylko dla redakcji", () => {
    for (const f of Object.keys(FEATURES) as Feature[]) {
      if (f === "proContent") { expect(can("free", f)).toBe(false); expect(can("free", f, { admin: true })).toBe(true); }
      else expect(can("free", f), f).toBe(true);
    }
  });

  it("polityka prywatności nie opisuje kont ani logowania Google", () => {
    const t = readFileSync(join(process.cwd(), "src/app/polityka-prywatnosci/page.tsx"), "utf8");
    expect(t).not.toMatch(/Usuń konto|Zaloguj przez Google|token sesji/);
    expect(t).toMatch(/bez kont/);
  });
});
