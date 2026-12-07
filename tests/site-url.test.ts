import { afterEach, describe, expect, it, vi } from "vitest";

describe("SITE_URL", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });
  it("bez końcowego ukośnika ze zmiennej NEXT_PUBLIC_SITE_URL", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://gcat.pl/");
    const { SITE_URL } = await import("@/lib/site");
    expect(SITE_URL).toBe("https://gcat.pl");
  });
  it("na Vercel bez zmiennej — gcat.pl", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL", "1");
    const { SITE_URL } = await import("@/lib/site");
    expect(SITE_URL).toBe("https://gcat.pl");
  });
});
