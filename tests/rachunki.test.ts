import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { licz, bladSuwakow, formatuj, parsuj, parsujWarunki, parsujZmienne, poza } from "@/lib/wyrazenie";
import { niezgodnosci } from "./latex-rachunek";

/*
  Raport 01–09, paczka C1 (próba T05): przeliczone przykłady w treści zgadzają się z podstawieniem,
  a π liczy się z pełną dokładnością — jak w suwakach i kalkulatorze.
*/
const pliki = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? pliki(p) : /\.(mdx|yaml)$/.test(f) ? [p] : []; });
const TRESC = ["content/technologia", "content/kody", "content/labs", "content/slownik"].flatMap(pliki);
const wzory = (p: string) => [...readFileSync(p, "utf8").matchAll(/<Wzor f="([^"]+)"[^>]*kind="obliczenie"/g)].map((m) => m[1]);

describe("rachunki w treści (T05)", () => {
  it("każdy wynik jest zaokrągleniem podstawienia", () => {
    const zle: string[] = []; let n = 0;
    for (const p of TRESC) for (const f of wzory(p)) { const r = niezgodnosci(f); n += r.sprawdzone; zle.push(...r.bledy.map((b) => `${p}: ${b}`)); }
    expect(zle).toEqual([]);
    expect(n).toBeGreaterThan(150);
  });
  it("lekcje: te same zasady w blokach obliczeń", () => {
    const zle: string[] = []; let n = 0;
    for (const f of readdirSync("src/content/nauka").filter((x) => x.endsWith(".ts")))
      for (const m of readFileSync(`src/content/nauka/${f}`, "utf8").matchAll(/f: "((?:[^"\\]|\\.)*)"[^}]*kind: "obliczenie"/g)) {
        const r = niezgodnosci(JSON.parse(`"${m[1]}"`)); n += r.sprawdzone; zle.push(...r.bledy.map((b) => `${f}: ${b}`));
      }
    expect(zle).toEqual([]);
    expect(n).toBeGreaterThan(10);
  });
  it("bez π zaokrąglonego do 3,14", () => {
    expect(TRESC.filter((p) => /(?<![\d,.])3[,.]14(?!\d)/.test(readFileSync(p, "utf8")))).toEqual([]);
  });
});

/** Blok <WzorSuwaki> z artykułu: wynik jak na ekranie dla podanych wartości. */
function suwaki(plik: string, wynik: string) {
  const b = [...readFileSync(plik, "utf8").matchAll(/<WzorSuwaki [^>]*(?:>[^>]*)*?\/>/g)].map((m) => m[0]).find((x) => x.includes(`wynik="${wynik}"`))!;
  const at = (k: string) => new RegExp(` ${k}="([^"]*)"`).exec(b)?.[1];
  const w = parsuj(at("oblicz")!), g = parsujWarunki(at("warunek") ?? ""), cyfry = Number(at("cyfry") ?? 2);
  const start = Object.fromEntries(parsujZmienne(at("zmienne")!).map((x) => [x.nazwa, x.start]));
  return (env: Record<string, number> = {}) => { const e = { ...start, ...env }, p = poza(g, e); return { wynik: p?.twardy ? null : formatuj(licz(w, e), cyfry), tekst: p?.tekst ?? null }; };
}
const T = "content/technologia";

describe("granice modeli (T06)", () => {
  it("promień naroża: f = 2·rε i więcej nie daje liczby, powrót do przykładu działa", () => {
    const h = suwaki(`${T}/plytki-iso/ksztalt-i-promien-naroza.mdx`, "h");
    expect(h()).toEqual({ wynik: "6,25", tekst: null });
    expect(h({ f: 0.39, r: 0.2 })).toMatchObject({ wynik: "95,06", tekst: expect.stringMatching(/^Blisko granicy/) });
    for (const f of [0.4, 0.41, 0.5]) expect(h({ f, r: 0.2 })).toMatchObject({ wynik: null, tekst: expect.stringMatching(/granicę modelu łuków/) });
    expect(h({ f: 0.2, r: 0.4 })).toEqual({ wynik: "12,5", tekst: null });
  });
  it("średnica skrawania: kula, naroże, zerowe zagłębienie i część walcowa", () => {
    const de = suwaki(`${T}/narzedzia/frez-kulisty-i-z-narozem.mdx`, "D_e");
    expect(de().wynik).toBe("11,24");
    expect(de({ d: 10, r: 5, a: 1 }).wynik).toBe("6");
    expect(de({ d: 10, r: 5, a: 5 })).toEqual({ wynik: "10", tekst: null });
    expect(de({ a: 0 })).toEqual({ wynik: null, tekst: "Brak zagłębienia, ostrze nie skrawa." });
    expect(de({ a: 2 })).toMatchObject({ wynik: null, tekst: expect.stringMatching(/De = D/) });
    expect(de({ d: 10, r: 6 })).toMatchObject({ wynik: null, tekst: expect.stringMatching(/połowa średnicy/) });
  });
  it("pocienienie: próby z karty 06.03", () => {
    const fz = suwaki(`${T}/obliczenia/grubosc-wiora.mdx`, "f_z");
    expect(fz().wynik).toBe("0,167");
    expect(fz({ k: 45 }).wynik).toBe("0,236");
    expect(fz({ k: 45, a: 0.5, h: 0.15 }).wynik).toBe("0,212");
    expect(fz({ a: 0.5 })).toEqual({ wynik: "0,1", tekst: null });
    expect(fz({ k: 10, a: 0.02 }).tekst).toMatch(/ponad trzy razy/);
  });
  it("zapis granic: błędy po polsku, warunek nie może wykluczać wartości startowych", () => {
    const b = { oblicz: "a / b", zmienne: "a: a 1–5 co 1 = 2; b: b 1–5 co 1 = 1" };
    expect(bladSuwakow({ ...b, warunek: "a > b : za małe" })).toBeNull();
    expect(bladSuwakow({ ...b, warunek: "a < b : za duże" })).toMatch(/wartości startowe nie spełniają/);
    expect(bladSuwakow({ ...b, warunek: "a > c : x" })).toMatch(/zmiennej „c”/);
    expect(bladSuwakow({ ...b, warunek: "a = b" })).toMatch(/oczekiwany zapis/);
    expect(licz(parsuj("0,5 + 0.25"), {})).toBe(0.75);
  });
});

/* Jednostki w legendzie wzoru to zwykły tekst: zapis [\\mu\\text{m}] pokazywał się na stronie dosłownie. */
it("legendy wzorów: opis i jednostki bez poleceń LaTeX", () => {
  const zle = readdirSync("content", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".mdx"))
    .flatMap((f) => [...readFileSync(`content/${f}`, "utf8").matchAll(/legend="([^"]*)"/g)].filter((m) => m[1].split(";").some((w) => w.split(" — ").slice(1).join(" ").includes("\\"))).map(() => f));
  expect(zle).toEqual([]);
});
