import { describe, expect, it } from "vitest";
import { czyCiasteczkoGA, odczytajZgode, ZGODA_WERSJA } from "@/lib/zgoda";
import { cspZrodla } from "@/lib/security-headers";

/* Zgoda na Google Analytics (src/lib/zgoda.ts): ważność decyzji, ciasteczka do usunięcia, CSP. */
const T = Date.parse("2026-12-08T12:00:00Z");
const z = (o: object) => JSON.stringify({ analityka: true, data: "2026-12-01T12:00:00Z", v: ZGODA_WERSJA, ...o });

describe("zgoda na ciasteczka", () => {
  it("ważna decyzja: zgoda i odmowa", () => {
    expect(odczytajZgode(T, z({}))?.analityka).toBe(true);
    expect(odczytajZgode(T, z({ analityka: false }))?.analityka).toBe(false);
  });
  it("brak, śmieci, inna wersja, przeterminowana (> 12 mies.) albo z przyszłości → pytamy ponownie", () => {
    expect(odczytajZgode(T, null)).toBeNull();
    expect(odczytajZgode(T, "{zepsute")).toBeNull();
    expect(odczytajZgode(T, z({ analityka: "tak" }))).toBeNull();
    expect(odczytajZgode(T, z({ v: ZGODA_WERSJA + 1 }))).toBeNull();
    expect(odczytajZgode(T, z({ data: "2025-12-01T12:00:00Z" }))).toBeNull();
    expect(odczytajZgode(T, z({ data: "2027-01-01T12:00:00Z" }))).toBeNull();
  });
  it("wycofanie usuwa tylko ciasteczka GA", () => {
    for (const n of ["_ga", "_ga_ABC123", "_gid", "_gat_gtag"]) expect(czyCiasteczkoGA(n)).toBe(true);
    for (const n of ["theme", "gcat-zgoda", "sb-access-token", "_gallery"]) expect(czyCiasteczkoGA(n)).toBe(false);
  });
  it("CSP wpuszcza Google Analytics (skrypt, zgłoszenia, piksele)", () => {
    const c = cspZrodla({ https: true });
    expect(c["script-src"]).toContain("https://www.googletagmanager.com");
    expect(c["connect-src"]).toEqual(expect.arrayContaining(["https://*.google-analytics.com", "https://*.google.com"]));
    expect(c["img-src"]).toContain("https://*.google-analytics.com");
  });
});
