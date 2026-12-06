import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bramka, ekran, etykieta, przebiegi, sesja, type ZdarzenieZapisane } from "@/lib/zdarzenia";
import { trasa } from "@/components/zdarzenia/Odslony";

let n = 0;
const z = (p: Partial<ZdarzenieZapisane> & Pick<ZdarzenieZapisane, "typ" | "created_at">): ZdarzenieZapisane => ({
  id: ++n, sesja: "s1", etykieta: null, ekran: "telefon", zadanie: "pierwszy-ruch", ...p,
});

describe("przebiegi i bramka 2", () => {
  it("liczy próby, pierwsze OK i czas do OK", () => {
    const [p] = przebiegi([
      z({ typ: "zadanie_start", created_at: "2026-12-06T10:00:00Z" }),
      z({ typ: "zadanie_sprawdz", wynik: "nok", proba: 1, created_at: "2026-12-06T10:01:00Z" }),
      z({ typ: "podpowiedz", created_at: "2026-12-06T10:01:30Z" }),
      z({ typ: "zadanie_sprawdz", wynik: "ok", proba: 2, created_at: "2026-12-06T10:02:00Z" }),
      z({ typ: "rozwiazanie", created_at: "2026-12-06T10:03:00Z" }),
    ]);
    expect(p).toMatchObject({ proby: 2, okProba: 2, podpowiedzi: 1, rozwiazaniePrzedOk: false, samodzielnie: true, czasDoOk: 120 });
  });

  it("rozwiązanie przed OK to nie „samodzielnie”", () => {
    const [p] = przebiegi([
      z({ typ: "rozwiazanie", created_at: "2026-12-06T10:00:00Z" }),
      z({ typ: "zadanie_sprawdz", wynik: "ok", proba: 1, created_at: "2026-12-06T10:00:10Z" }),
    ]);
    expect(p.samodzielnie).toBe(false);
    expect(p.rozwiazaniePrzedOk).toBe(true);
  });

  it("bramka liczy uczestników po etykiecie, nie po sesji", () => {
    const p = przebiegi([
      z({ sesja: "a", etykieta: "A1", typ: "zadanie_sprawdz", wynik: "nok", created_at: "2026-12-06T10:00:00Z" }),
      z({ sesja: "b", etykieta: "A1", typ: "zadanie_sprawdz", wynik: "ok", created_at: "2026-12-07T10:00:00Z" }),
      z({ sesja: "c", etykieta: "A2", typ: "zadanie_sprawdz", wynik: "nok", created_at: "2026-12-06T10:00:00Z" }),
      z({ sesja: "d", typ: "zadanie_sprawdz", wynik: "ok", created_at: "2026-12-06T10:00:00Z" }),
    ]);
    expect(bramka(p, "pierwszy-ruch")).toEqual({ uczestnicy: 2, samodzielnie: 1 });
    expect(bramka(p, "inne")).toEqual({ uczestnicy: 0, samodzielnie: 0 });
  });
});

describe("ekran", () => {
  it("progi 640 i 1024 px", () => {
    expect(ekran(390)).toBe("telefon");
    expect(ekran(800)).toBe("tablet");
    expect(ekran(1440)).toBe("komputer");
    expect(ekran(0)).toBeNull();
  });
});

describe("etykieta i identyfikator", () => {
  let mem: Map<string, string>;
  beforeEach(() => {
    mem = new Map();
    const ls = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    };
    vi.stubGlobal("window", { localStorage: ls, location: { search: "" }, innerWidth: 390 });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("zwykły gość: nic nie zapisuje się na urządzeniu", () => {
    expect(etykieta("")).toBeNull();
    const id = sesja(null);
    expect(id).toMatch(/^[0-9a-f-]{36}$/);
    expect(sesja(null)).toBe(id);
    expect(mem.size).toBe(0);
  });

  it("link pilotażu zapisuje kod i identyfikator, ?pilot=0 je usuwa", () => {
    expect(etykieta("?pilot=A1")).toBe("A1");
    expect(etykieta("")).toBe("A1");
    const id = sesja("A1");
    expect(mem.get("gcat:sesja")).toBe(id);
    expect(etykieta("?pilot=0")).toBeNull();
    sesja(null);
    expect(mem.size).toBe(0);
  });

  it("odrzuca kod spoza wzorca", () => {
    expect(etykieta("?pilot=<script>")).toBeNull();
    expect(mem.size).toBe(0);
  });
});

describe("trasa odsłony", () => {
  it("podstawia parametry dynamiczne", () => {
    expect(trasa("/zadania/pierwszy-ruch", { slug: "pierwszy-ruch" })).toBe("/zadania/[slug]");
    expect(trasa("/technologia/frez/glebokosc", { sciezka: ["frez", "glebokosc"] })).toBe("/technologia/[...sciezka]");
    expect(trasa("/", {})).toBe("/");
    expect(trasa("/x", null)).toBe("/x");
  });
});
