import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { programHref, readSimLink as czytaj, SIM_LINK_MAX, simHref, simParam } from "@/lib/simLink";

/* Program w adresie symulatora (paczka Z b): zapis i odczyt muszą dać ten sam program. */
const q = (href: string) => href.slice(href.indexOf("#"));
/** adres z „#…” (nowy zapis) albo „?…” (dawny) */
const adres = (s: string) => ({ hash: s.startsWith("#") ? s : "", search: s.startsWith("?") ? s : "" });
const readSimLink = (s: string) => czytaj(adres(s));

describe("simLink", () => {
  it("zapis → odczyt: program, tryb, półfabrykat, dialekt, nazwa (polskie znaki i komentarze)", () => {
    const p = { src: "G21 G90 G94 G17\n(ŁUK — ĆWICZENIE)\nG00 X0. Y0.\nM30", mode: "lathe" as const,
      stock: { x: 60, y: 40, z: 20, ox: 0, oy: 20, oz: 20 }, dialect: "sinumerik" as const, name: "G40 G41 G42 — przykład" };
    const href = simHref(p);
    expect(href).toMatch(/^\/symulator#kod=[A-Za-z0-9_-]+$/);
    expect(readSimLink(q(href))).toEqual(p);
  });
  it("dialekt fanuc i brak półfabrykatu nie trafiają do adresu", () => {
    const href = simHref({ src: "G00 X0.", mode: "mill", dialect: "fanuc" });
    expect(readSimLink(q(href))).toEqual({ src: "G00 X0.", mode: "mill" });
  });
  it("adres bez parametru albo z uszkodzonymi danymi → null", () => {
    expect(readSimLink("")).toBeNull();
    expect(readSimLink("?kod=@@@")).toBeNull();
    expect(readSimLink("?kod=" + btoa('{"src":"G00","mode":"wiertarka"}'))).toBeNull();
    expect(readSimLink("?kod=" + btoa(JSON.stringify({ src: "x".repeat(SIM_LINK_MAX + 1), mode: "mill" })))).toBeNull();
  });
  it("program z galerii: nowy zapis i dawne linki", () => {
    expect(programHref("walek")).toBe("/symulator#program=walek");
    expect(simParam(adres("#program=walek"), "program")).toBe("walek");
    expect(simParam(adres("?program=walek"), "program")).toBe("walek");
    expect(simParam(adres("#cokolwiek"), "program")).toBeNull();
  });
  it("żaden odnośnik w kodzie nie wraca do zapisu po „?” (osobny adres dla wyszukiwarki)", () => {
    const pliki = execSync("git ls-files src content", { encoding: "utf8" }).split("\n").filter((f) => /\.(tsx?|mdx|yaml)$/.test(f));
    expect(pliki.filter((f) => /\/symulator\?(kod|program)=/.test(readFileSync(f, "utf8")))).toEqual([]);
  });
  it("półfabrykat z niepełnymi polami jest pomijany", () => {
    const raw = btoa(JSON.stringify({ src: "G00 X0.", mode: "mill", stock: { x: 10, y: "a" } })).replace(/=+$/, "");
    expect(readSimLink("?kod=" + raw)).toEqual({ src: "G00 X0.", mode: "mill" });
  });
});
