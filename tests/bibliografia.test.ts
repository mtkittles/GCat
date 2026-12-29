import { describe, expect, it } from "vitest";
import { GET } from "@/app/bibliografia/cytowania/route";
import sitemap from "@/app/sitemap";
import { bibliografia, rodzajZrodla } from "@/lib/bibliografia";
import { doOtwarcia } from "@/lib/bibliografia-redakcja";
import { filtrujBib, RODZAJE, type FiltrBib } from "@/lib/bibliografia-typy";
import { sources } from "@/content/nauka/sources";
import { KALKULATORY } from "@/lib/kalkulatory";
import { ZRODLA_KALK } from "@/lib/kalkulatory-zrodla";
import { search } from "@/lib/searchIndex";
import { kopia, ocen, odnosniki, raport, serwis, sprawdz } from "../scripts/sprawdz-odnosniki";

const { dane, cytaty } = bibliografia();
const F: FiltrBib = { q: "", rodzaj: "", miejsce: "", kolejnosc: "cytowania" }, id = (f: Partial<FiltrBib>) => filtrujBib(dane, { ...F, ...f }).map((z) => z.id);

describe("bibliografia", () => {
  it("każde źródło z rejestru jest gdzieś cytowane, a każde cytowanie ma źródło", () => {
    expect(dane.zrodla.filter((z) => !z.m.length).map((z) => z.id)).toEqual([]);
    expect(Object.keys(cytaty).filter((x) => !sources[x])).toEqual([]);
    expect(dane.zrodla).toHaveLength(Object.keys(sources).length);
  });
  it("miejsca prowadzą do stron serwisu, bez powtórzeń", () => {
    const mapa = new Set(sitemap().map((x) => decodeURIComponent(new URL(x.url).pathname)));
    expect(dane.miejsca.map((m) => decodeURIComponent(m.href)).filter((h) => !mapa.has(h))).toEqual([]);
    expect(new Set(dane.miejsca.map((m) => m.href)).size).toBe(dane.miejsca.length);
  });
  it("czytelnik nie dostaje notatek redakcji", async () => {
    const wszystko = JSON.stringify(dane) + JSON.stringify(await GET().json());
    for (const s of Object.values(sources)) if (s.internal && s.internal.length > 40) expect(wszystko.includes(JSON.stringify(s.internal).slice(1, -1)), s.id).toBe(false);
    for (const x of doOtwarcia()) { const s = sources[x.id]; expect(x.powod, x.id).toBe(s.dawnyAdres ? "zniklo" : s.poznane ?? "brak"); expect(!!s.url, x.id).toBe(!s.dawnyAdres); }
    for (const s of Object.values(sources)) if (s.dawnyAdres) expect(wszystko.includes(s.dawnyAdres), s.id).toBe(false);
  });
  it("rodzaj źródła", () => {
    const r = (x: string) => rodzajZrodla(sources[x]);
    expect([r("fanuc"), r("iso513"), r("sandvik"), r("kuryjanski"), r("zak-grzesik-2017"), r("mms-moment"), r("haas-sk40-er32"), r("mitutoyo-kompendium-pl"), r("hse-mw5")]).toEqual(["sterowanie", "normy", "producenci", "uczelnie", "badania", "prasa", "producenci", "producenci", "normy"]);
    for (const x of RODZAJE) expect(dane.zrodla.filter((z) => z.r === x).length, x).toBeGreaterThan(20);
  });
  it("szukanie bez polskich znaków, po wszystkich słowach i po tytule strony, która cytuje", () => {
    expect(id({ q: "lancuchy wymiarowe" })).toContain("prz-lancuchy");
    expect(id({ q: "Kuryjanski skrawaniem" })).toEqual(["kuryjanski"]);
    expect(id({ q: "suwmiarki" })).toEqual(id({ q: "Suwmiarka" })); expect(id({ q: "suwmiarki" }).length).toBeGreaterThan(5); expect(id({ q: "iso 513" })).toContain("iso513");
    expect(id({ q: "zuzycie ostrza" }).length).toBeGreaterThan(5);
    expect(id({ q: "nie ma takiego słowa" })).toEqual([]);
    expect(id({ rodzaj: "normy", miejsce: "pomiar" })).toContain("iso1101"); expect(id({ rodzaj: "normy", miejsce: "pomiar" })).not.toContain("iso513");
    expect(id({})[0]).toBe("fanuc"); expect(id({ kolejnosc: "nazwa" })[0]).not.toBe("fanuc");
  });
  it("kalkulatory podają źródła z rejestru, strona jest w mapie witryny i w wyszukiwarce", () => {
    for (const k of KALKULATORY) { expect(ZRODLA_KALK[k.href]?.length, k.href).toBeGreaterThan(0); for (const z of ZRODLA_KALK[k.href]) expect(sources[z.id], z.id).toBeDefined(); }
    expect(sitemap().some((x) => x.url.endsWith("/bibliografia"))).toBe(true);
    expect(search("bibliografia")[0].href).toBe("/bibliografia");
  });
});

describe("sprawdzanie odnośników", () => {
  const siec = (f: (m: string) => number | Error) => (async (_u: string, i: RequestInit) => { const r = f(i.method!); if (r instanceof Error) throw r; return new Response(null, { status: r }); }) as unknown as typeof fetch;
  it("404 to martwy odnośnik, odmowa dla automatu nie", async () => {
    expect(ocen(200).stan).toBe("ok"); expect([404, 410].map((k) => ocen(k).stan)).toEqual(["martwy", "martwy"]); expect([401, 403, 429, 500, 503].map((k) => ocen(k).stan)).toEqual(Array(5).fill("niepewny"));
    expect((await sprawdz("https://a.pl", siec((m) => (m === "HEAD" ? 405 : 200)))).stan).toBe("ok");
    expect((await sprawdz("https://a.pl", siec(() => 404))).stan).toBe("martwy");
    expect(await sprawdz("https://a.pl", siec(() => Object.assign(new TypeError("fetch failed"), { cause: { code: "ENOTFOUND" } })))).toMatchObject({ stan: "martwy", powod: "nie ma takiej domeny" });
    expect((await sprawdz("https://a.pl", siec(() => Object.assign(new TypeError("fetch failed"), { cause: { code: "ECONNRESET" } })))).stan).toBe("niepewny");
  });
  it("kopia w Internet Archive: krótkie zapytanie, a gdy puste, pełny spis", async () => {
    const siec2 = (krotkie: unknown, spis: unknown) => (async (u: string) => Response.json(u.includes("/wayback/available") ? krotkie : spis)) as unknown as typeof fetch;
    expect(await kopia("https://a.pl/x", siec2({ archived_snapshots: { closest: { available: true, status: "200", url: "http://web.archive.org/web/1/https://a.pl/x" } } }, []))).toBe("https://web.archive.org/web/1/https://a.pl/x");
    expect(await kopia("https://a.pl/x", siec2({ archived_snapshots: {} }, [["timestamp", "original"], ["2025", "https://a.pl/x"]]))).toBe("https://web.archive.org/web/2025/https://a.pl/x");
    expect((await sprawdz("https://web.archive.org/web/2025/https://a.pl/x", siec2({ archived_snapshots: {} }, [["t", "o"], ["2025", "https://a.pl/x"]]))).stan).toBe("ok");
    expect((await sprawdz("https://web.archive.org/web/2025/https://a.pl/x", siec2({ archived_snapshots: {} }, []))).stan).toBe("niepewny");
    expect(await kopia("https://a.pl/x", siec2({ archived_snapshots: {} }, []))).toBeNull();
  });
  it("po czterech odmowach z rzędu nie pyta tego serwisu dalej", async () => {
    let n = 0; const w = await serwis(Array.from({ length: 9 }, (_, i) => ({ url: String(i) })), async (u) => { n++; return u === "2" ? { stan: "ok" } : { stan: "niepewny", powod: "odpowiedź 403" }; }, 0);
    expect(n).toBe(7); expect(w).toHaveLength(9); expect(w[8].w).toMatchObject({ powod: "serwis nie wpuszcza automatów" });
  });
  it("adresy bez powtórzeń, raport mieści się w zgłoszeniu na GitHubie", () => {
    const l = odnosniki(); expect(new Set(l.map((x) => x.url)).size).toBe(l.length); expect(l.length).toBeGreaterThan(500);
    for (const x of l) expect(x.url, x.id).toMatch(/^https?:\/\//);
    const r = raport(l.map((o, i) => ({ o, w: i % 9 === 0 ? { stan: "martwy", powod: "odpowiedź 404" } : i % 3 === 0 ? { stan: "niepewny", powod: "odpowiedź 403" } : { stan: "ok" } })), "2026-12-30");
    expect(r.tekst).toContain(`## Nie działa (${r.martwe})`); expect(r.tekst.length).toBeLessThan(65000);
  });
});
