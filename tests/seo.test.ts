import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { meta, opis, tytul, OPIS_MAX, TYTUL_MAX } from "@/lib/seo";

describe("tytuł strony", () => {
  it("usuwa środkowe części, gdy całość jest za długa", () => {
    expect(tytul("Krótki", "Dział", "GCat")).toBe("Krótki — Dział — GCat");
    const t = tytul("Wałek stopniowany — gwint M24, trzy rowki, odcięcie", "gotowy program", "GCat");
    expect(t).toBe("Wałek stopniowany — gwint M24, trzy rowki, odcięcie — GCat");
    expect(tytul("A".repeat(80), "GCat")).toBe(`${"A".repeat(80)} — GCat`); // nazwa i „GCat” zostają
  });
});

describe("opis strony", () => {
  it("krótki zostaje bez zmian", () => expect(opis("Ruch po prostej z posuwem F.")).toBe("Ruch po prostej z posuwem F."));
  it("długi skraca do całych zdań w limicie", () => {
    const t = "Pierwsze zdanie ma sporo słów, żeby przekroczyć siedemdziesiąt znaków w samym sobie. Drugie zdanie dopycha opis daleko za limit stu sześćdziesięciu znaków, więc musi wypaść.";
    const o = opis(t)!;
    expect(o.length).toBeLessThanOrEqual(OPIS_MAX);
    expect(o.endsWith("sobie.")).toBe(true);
  });
  it("jedno długie zdanie tnie na granicy słowa z wielokropkiem", () => {
    const o = opis("słowo ".repeat(60))!;
    expect(o.length).toBeLessThanOrEqual(OPIS_MAX);
    expect(o.endsWith("słowo…")).toBe(true);
  });
});

describe("meta()", () => {
  it("canonical, karta udostępniania i noindex", () => {
    const m = meta({ tytul: "G01 — Interpolacja liniowa — GCat", opis: "Ruch po prostej.", sciezka: "/kody/g01" });
    expect(m.alternates?.canonical).toBe("/kody/g01");
    expect(m.openGraph).toMatchObject({ title: "G01 — Interpolacja liniowa", url: "/kody/g01", locale: "pl_PL" });
    expect(m.robots).toBeUndefined();
    expect(meta({ tytul: "Konto — GCat", sciezka: "/konto", noindex: true }).robots).toEqual({ index: false, follow: true });
  });
});

/* Każda strona publiczna ustawia metadane przez meta() — inaczej nie ma adresu kanonicznego ani własnej karty udostępniania. */
describe("strony publiczne", () => {
  const PRYWATNE = ["edytor", "edycja", "keystatic", "rysownik"];
  const strony: string[] = [];
  const szukaj = (d: string) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) { if (!PRYWATNE.includes(n)) szukaj(p); } else if (n === "page.tsx") strony.push(p);
    }
  };
  szukaj(join(process.cwd(), "src/app"));
  it.each(strony)("%s", (p) => {
    // strony działów i artykułów: meta() we wspólnym module strony.tsx (Technologia, Pomiar i jakość)
    const t = readFileSync(p, "utf8");
    const zrodlo = /\bmeta(Dzialu|Artykulu)\(/.test(t) ? readFileSync("src/components/technologia/strony.tsx", "utf8") : t;
    expect(zrodlo).toMatch(/\bmeta\(\{/);
  });
  it("limity", () => { expect(TYTUL_MAX).toBe(60); expect(OPIS_MAX).toBe(160); });
});
