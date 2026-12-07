import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LEGAL } from "../src/lib/legal";

const strona = (p: string) => readFileSync(join(process.cwd(), "src/app", p, "page.tsx"), "utf8");

describe("dane prawne", () => {
  it("bez zaślepek w nawiasach kwadratowych", () => {
    for (const v of Object.values(LEGAL)) expect(v).not.toMatch(/\[|\]/);
  });

  it("administrator, e-mail i data uzupełnione", () => {
    expect(LEGAL.admin.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
    expect(LEGAL.email).toMatch(/^[^@\s]+@gcat\.pl$/);
    expect(LEGAL.effective).toMatch(/^\d{1,2} \p{L}+ \d{4}$/u);
  });

  it("polityka i regulamin podają kontakt; regulamin ma punkt kontaktowy DSA", () => {
    for (const p of ["polityka-prywatnosci", "regulamin"]) expect(strona(p)).toMatch(/LEGAL\.email/);
    expect(strona("regulamin")).toMatch(/2022\/2065/);
    expect(strona("polityka-prywatnosci")).toMatch(/OVH/);
  });
});
