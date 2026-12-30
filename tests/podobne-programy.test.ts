import { describe, expect, it } from "vitest";
import { PROGRAMS } from "@/content/programy";
import { podobneProgramy } from "@/lib/podobne-programy";

/* Linkowanie między programami (2026-12-30): każdy program ma mieć odnośniki z innych stron programów, nie tylko z galerii. */
describe("podobne programy", () => {
  it("cztery różne programy z tej samej maszyny, bez bieżącego", () => {
    for (const p of PROGRAMS) {
      const { lista, kategoria } = podobneProgramy(p, PROGRAMS), s = lista.map((x) => x.slug);
      expect(s, p.slug).toHaveLength(4); expect(new Set(s).size).toBe(4); expect(s).not.toContain(p.slug);
      expect(lista.every((x) => x.mode === p.mode)).toBe(true);
      if (kategoria) expect(lista.every((x) => x.category === p.category)).toBe(true);
    }
  });
  it("do każdego programu prowadzą odnośnik z innego programu", () => {
    const n = new Map(PROGRAMS.map((p) => [p.slug, 0]));
    for (const p of PROGRAMS) for (const x of podobneProgramy(p, PROGRAMS).lista) n.set(x.slug, n.get(x.slug)! + 1);
    expect([...n].filter(([, k]) => k < 1)).toEqual([]);
  });
});
