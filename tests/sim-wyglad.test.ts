import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseProgram } from "@/lib/parser";
import { mdxPrograms } from "@/lib/mdx/programs";
import { PROGRAMS } from "@/content/programy";
import { JAKOSCI, MATERIALY_POLF, WYGLAD, jakoscDla, materialZProgramu, parametryJakosci } from "@/components/simulator/wyglad3d";

/* S1 — wygląd sceny 3D symulatora: materiał półfabrykatu z komentarza, jakość grafiki (zasada 4: zmiana symulatora z testem). */
const mat = (src: string) => materialZProgramu(parseProgram(src));

describe("materiał półfabrykatu z komentarza programu", () => {
  it("rozpoznaje materiał w komentarzu MATERIAL i w komentarzu półfabrykatu", () => {
    expect(mat("(MATERIAL: AL 6061)\nG0 X0")).toBe("aluminium");
    expect(mat("(MATERIAŁ: STAL C45)\nG0 X0")).toBe("stal");
    expect(mat("(MATERIAL: STAL NIERDZEWNA 1.4301)\nG0 X0")).toBe("nierdzewna");
    expect(mat("(MATERIAL 316L)\nG0 X0")).toBe("nierdzewna");
    expect(mat("(POLFABRYKAT 100X60X20 ALUMINIUM)\nG0 X0")).toBe("aluminium");
    expect(mat("(SUROWKA: PRET FI40, WYSIEG 70, MOSIADZ)\nG0 X0")).toBe("mosiadz");
    expect(mat("(MATERIAL: ZELIWO EN-GJL-250)\nG0 X0")).toBe("zeliwo");
    expect(mat("(MATERIAL: TI6AL4V)\nG0 X0")).toBe("tytan");
    expect(mat("(MATERIAL: INCONEL 718)\nG0 X0")).toBe("tytan");
  });
  it("bez materiału — null (scena przyjmuje stal); komentarze narzędzi nie dają materiału", () => {
    expect(mat("(POLFABRYKAT 100X60X20)\nG0 X0")).toBeNull();
    expect(mat("(SUROWKA: PRET FI40, WYSIEG 70)\nG0 X0")).toBeNull();
    expect(mat("(T1 FREZ FI10 - KIESZEN)\nG0 X0")).toBeNull();
  });
  it("żaden gotowy program ani program z treści nie dostaje materiału przypadkiem", () => {
    // programy, w których materiał podano celowo (decyzja o materiale detalu z kursu)
    const celowo: Record<string, string> = { "walek-gcat": "stal" };
    const zle: string[] = [];
    for (const p of PROGRAMS) { const m = materialZProgramu(parseProgram(p.src, { diameterX: p.mode === "lathe" })); if (m !== (celowo[p.slug] ?? null)) zle.push(`${p.slug}: ${m}`); }
    const pliki = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? pliki(join(d, e.name)) : e.name.endsWith(".mdx") ? [join(d, e.name)] : []);
    for (const f of pliki("content")) for (const pr of mdxPrograms(readFileSync(f, "utf8"))) {
      const m = materialZProgramu(parseProgram(pr.src, { diameterX: pr.mode === "lathe" }));
      if (m) zle.push(`${f}: ${m}`);
    }
    expect(zle).toEqual([]);
  });
});

describe("jakość grafiki 3D", () => {
  it("automat: lekka tylko na wąskim ekranie słabego urządzenia; wybór ręczny wygrywa", () => {
    expect(jakoscDla("auto", { szerokosc: 1440, pamiec: 2, rdzenie: 2 })).toBe("pelna");
    expect(jakoscDla("auto", { szerokosc: 390, pamiec: 8, rdzenie: 8 })).toBe("pelna");
    expect(jakoscDla("auto", { szerokosc: 390, pamiec: 4 })).toBe("lekka");
    expect(jakoscDla("auto", { szerokosc: 390, rdzenie: 4 })).toBe("lekka");
    expect(jakoscDla("pelna", { szerokosc: 390, pamiec: 2 })).toBe("pelna");
    expect(jakoscDla("lekka", { szerokosc: 1440 })).toBe("lekka");
    expect(JAKOSCI.map((j) => j.k)).toEqual(["auto", "pelna", "lekka"]);
  });
  it("lekka bez cieni i z mniejszą gęstością pikseli", () => {
    expect(parametryJakosci("pelna").cienie).toBe(true);
    expect(parametryJakosci("lekka").cienie).toBe(false);
    expect(parametryJakosci("lekka").pikseleMax).toBeLessThan(parametryJakosci("pelna").pikseleMax);
  });
  it("każdy materiał ma wygląd, a schemat programów zna te same materiały", () => {
    for (const m of MATERIALY_POLF) expect(WYGLAD[m.k], m.k).toBeDefined();
    const schema = readFileSync("src/lib/mdx/schema.ts", "utf8");
    expect(schema).toContain(`mat: z.enum([${MATERIALY_POLF.map((m) => `"${m.k}"`).join(", ")}])`);
  });
});
