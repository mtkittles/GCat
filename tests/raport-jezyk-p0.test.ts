import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import exercises from "../content/exercises.json";
import { checkExercise, type ExerciseSpec } from "@/lib/checker";
import { GRANICE_KONTROLI } from "@/components/simulator/useKolizje";

/*
  Raport o języku i nomenklaturze (2026-12-30), paczka 1: definicje i ostrzeżenia, od których zależy program
  albo ocena części. Tabela wykonania: docs/raport-jezyk-wykonanie.md. Zmiana treści jest dozwolona, sens ma zostać.
*/
const czytaj = (p: string) => readFileSync(p, "utf8").replace(/\s+/g, " ");
const haslo = (h: string) => czytaj(`content/slownik/${h}.yaml`);
const karta = (k: string) => czytaj(`content/kody/${k}.mdx`);

describe("raport o języku: P0", () => {
  it("punkt zerowy maszyny M i punkt referencyjny R to dwa hasła bez wspólnych nazw", () => {
    const m = haslo("zero-maszyny"), r = haslo("punkt-referencyjny");
    expect(m).toMatch(/Nie jest to to samo co punkt referencyjny R/);
    expect(m.split("def:")[0]).not.toMatch(/referencyjny|- baza/);
    expect(r).toMatch(/nie musi pokrywać się z punktem zerowym maszyny M/);
    expect(haslo("pozycja-maszynowa")).not.toMatch(/zera maszyny \(punktu referencyjnego\)/);
    expect(karta("g28")).toMatch(/G28 U0\./);
  });

  it("korekcja długości jest modalna: po wymianie może działać rejestr poprzedniego narzędzia", () => {
    for (const t of [haslo("korekcja-długości"), karta("g43-g49"), karta("m06"), czytaj("src/content/nauka/f4-1.ts")]) expect(t).toMatch(/może nadal działać|może nadal stosować/i);
  });

  it("skok a podziałka: Ph = z · P w haśle, w karcie G33 i w artykule o nożu do gwintów", () => {
    expect(haslo("skok-gwintu")).toMatch(/P_h = z · P/);
    expect(karta("g33")).toMatch(/Ph3P1,5/);
    const noz = czytaj("content/technologia/narzedzia/noz-do-gwintow.mdx");
    expect(noz).toMatch(/P_h = z · P/);
    expect(noz).not.toMatch(/L = z/);
  });

  it("rozbieg gwintu nie jest regułą „2 × skok”, a stałe obroty uzasadnia instrukcja", () => {
    const zle: string[] = [];
    for (const f of readdirSync("content/kody").filter((x) => x.endsWith(".mdx"))) {
      const t = czytaj(`content/kody/${f}`);
      if (/[Rr]ozbieg[^.]{0,20}≥ ?2|ten sam zwój przy G96|nie trafiał(by|yby) w ten sam zwój/.test(t)) zle.push(f);
    }
    expect(zle).toEqual([]);
  });

  it("zadania po prostokącie mówią o osi freza i braku korekcji, a wzorzec dalej je zalicza", () => {
    for (const slug of ["prostokat", "prostokat-zaokraglony", "program-pelny"]) {
      const e = (exercises as unknown as (ExerciseSpec & { slug: string; brief: string; steps: string[]; reference: string })[]).find((x) => x.slug === slug)!;
      expect(e.brief, slug).toMatch(/oś freza ⌀10/);
      expect(`${e.brief} ${e.steps.join(" ")}`, slug).toMatch(/bez korekcji promienia/);
      expect(e.brief, slug).not.toMatch(/kontur/i);
      expect(checkExercise(e.reference, e).passed, slug).toBe(true);
    }
  });

  it("symulator mówi, czego brak uwag nie potwierdza", () => {
    expect(GRANICE_KONTROLI).toMatch(/nie potwierdza, że program jest bezpieczny/);
    expect(readFileSync("src/components/simulator/Simulator.tsx", "utf8")).toMatch(/\{GRANICE_KONTROLI\}/);
  });

  it("pomiar i dokładność: bez twierdzeń bez warunków", () => {
    const pol = czytaj("content/technologia/tolerancje-geometryczne/tolerancje-polozenia.mdx");
    expect(pol).not.toMatch(/nigdy nie wychodzi mniejsze/);
    expect(czytaj("content/technologia/tolerancje-geometryczne/tolerancje-kierunku.mdx")).not.toMatch(/[Kk]ąt[^.]{0,120}w ramce/);
    expect(czytaj("content/technologia/proces-technologiczny/dokladnosc-obrobki.mdx")).not.toMatch(/Frez nie zrobi otworu H7/);
  });
});
