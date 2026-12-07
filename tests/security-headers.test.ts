import { describe, expect, it } from "vitest";
import { csp, cspZrodla, naglowkiBezpieczenstwa, srodowiskoZProcesu } from "../src/lib/security-headers";

const naglowek = (env: Parameters<typeof naglowkiBezpieczenstwa>[0], key: string) =>
  naglowkiBezpieczenstwa(env).find((h) => h.key === key)?.value;

describe("nagłówki bezpieczeństwa", () => {
  it("produkcja: CSP zamyka źródła do własnej domeny i znanych usług", () => {
    const z = cspZrodla({ https: true });
    expect(z["default-src"]).toEqual(["'self'"]);
    expect(z["object-src"]).toEqual(["'none'"]);
    expect(z["base-uri"]).toEqual(["'self'"]);
    expect(z["frame-ancestors"]).toEqual(["'self'"]);
    expect(z["script-src"]).not.toContain("'unsafe-eval'");
    expect(z["connect-src"]).toEqual(expect.arrayContaining(["https://*.supabase.co", "https://api.github.com"]));
    expect(z).toHaveProperty("upgrade-insecure-requests");
    expect(csp({ https: true })).not.toMatch(/vercel\.live/);
  });

  it("żadna dyrektywa nie dopuszcza dowolnego źródła", () => {
    for (const env of [{}, { https: true }, { preview: true, https: true }, { dev: true }]) {
      for (const [k, v] of Object.entries(cspZrodla(env))) {
        expect(v, k).not.toContain("*");
        expect(v, k).not.toContain("https:");
        expect(v, k).not.toContain("http:");
      }
    }
  });

  it("podgląd Vercel: pasek vercel.live", () => {
    const z = cspZrodla({ preview: true, https: true });
    expect(z["script-src"]).toContain("https://vercel.live");
    expect(z["frame-src"]).toContain("https://vercel.live");
  });

  it("Google Fonts tylko dla panelu Keystatic", () => {
    expect(csp({ https: true })).not.toMatch(/fonts\.(googleapis|gstatic)/);
    const z = cspZrodla({ keystatic: true });
    expect(z["style-src"]).toContain("https://fonts.googleapis.com");
    expect(z["font-src"]).toContain("https://fonts.gstatic.com");
  });

  it("dev: eval dla React Refresh, lokalnie bez upgrade-insecure-requests", () => {
    expect(cspZrodla({ dev: true })["script-src"]).toContain("'unsafe-eval'");
    expect(csp({})).not.toMatch(/upgrade-insecure-requests/);
  });

  it("pozostałe nagłówki", () => {
    expect(naglowek({}, "X-Content-Type-Options")).toBe("nosniff");
    expect(naglowek({}, "X-Frame-Options")).toBe("SAMEORIGIN");
    expect(naglowek({}, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(naglowek({}, "Permissions-Policy")).toMatch(/camera=\(\)/);
    expect(naglowek({}, "Permissions-Policy")).not.toMatch(/fullscreen/);   // pełny ekran symulatora
  });

  it("środowisko z zmiennych procesu", () => {
    expect(srodowiskoZProcesu({ NODE_ENV: "production", VERCEL: "1", VERCEL_ENV: "preview" } as NodeJS.ProcessEnv))
      .toEqual({ dev: false, preview: true, https: true });
    expect(srodowiskoZProcesu({ NODE_ENV: "production" } as NodeJS.ProcessEnv))
      .toEqual({ dev: false, preview: false, https: false });
  });
});
