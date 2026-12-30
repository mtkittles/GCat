import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { generateMetadata as metaHasla } from "@/app/slownik/[haslo]/page";
import { generateMetadata as metaTagu } from "@/app/technologia/tag/[tag]/page";
import { generateMetadata as metaPomiaru } from "@/app/pomiar/[dzial]/[slug]/page";
import { generateMetadata as metaDzialuPomiaru } from "@/app/pomiar/[dzial]/page";
import { generateMetadata as metaArtykulu } from "@/app/technologia/[dzial]/[slug]/page";
import { generateMetadata as metaDzialu } from "@/app/technologia/[dzial]/page";
import { generateMetadata as metaProgramu } from "@/app/programy/[slug]/page";
import { generateMetadata as metaZadania } from "@/app/zadania/[slug]/page";
import { generateMetadata as metaKodu } from "@/app/kody/[slug]/page";
import { generateMetadata as metaLabs } from "@/app/labs/[slug]/page";
import { generateMetadata as metaF } from "@/app/nauka/frezowanie/[slug]/page";
import { generateMetadata as metaT } from "@/app/nauka/toczenie/[slug]/page";
import { OPISY, TYTULY } from "@/content/seo-opisy";
import { meta, OPIS_MAX, opis, TYTUL_MAX } from "@/lib/seo";
import { metadata as metaGwintu } from "@/app/kalkulator/otwor-pod-gwint/page";
import { gwintPo } from "@/lib/otwor-gwint";

/* Opis w wynikach wyszukiwania: pełne zdania, 70–160 znaków, każdy inny. Dłuższy tekst ze strony dostaje własny opis w src/content/seo-opisy.ts. */
const adresy = sitemap().map((x) => new URL(x.url).pathname);
type G = (p: { params: Promise<never> }) => Promise<{ description?: string | null }>;
const TRASY: [RegExp, unknown, string[]][] = [
  [/^\/slownik\/([^/]+)$/, metaHasla, ["haslo"]], [/^\/technologia\/tag\/([^/]+)$/, metaTagu, ["tag"]],
  [/^\/technologia\/([^/]+)$/, metaDzialu, ["dzial"]], [/^\/technologia\/([^/]+)\/([^/]+)$/, metaArtykulu, ["dzial", "slug"]],
  [/^\/pomiar\/([^/]+)$/, metaDzialuPomiaru, ["dzial"]], [/^\/pomiar\/([^/]+)\/([^/]+)$/, metaPomiaru, ["dzial", "slug"]],
  [/^\/programy\/([^/]+)$/, metaProgramu, ["slug"]], [/^\/zadania\/([^/]+)$/, metaZadania, ["slug"]], [/^\/kody\/([^/]+)$/, metaKodu, ["slug"]],
  [/^\/labs\/(?!r10)([^/]+)$/, metaLabs, ["slug"]], [/^\/nauka\/frezowanie\/([^/]+)$/, metaF, ["slug"]], [/^\/nauka\/toczenie\/([^/]+)$/, metaT, ["slug"]],
];

describe("opisy w wynikach wyszukiwania", () => {
  it("własne opisy: istniejący adres, 70–160 znaków, pełne zdanie", () => {
    for (const [u, o] of Object.entries(OPISY)) { expect(adresy, u).toContain(u); expect(o.length, `${u}: ${o.length}`).toBeLessThanOrEqual(OPIS_MAX); expect(o.length, u).toBeGreaterThanOrEqual(70); expect(o, u).toMatch(/[^…]\.$/); }
  });
  it("skrót z kropką i otwarty nawias nie kończą opisu", () => {
    const t = "Stal na wiertła i gwintowniki, tania i ciągliwa, dobrze znosi uderzenia narzędzia. Ma niższą twardość niż węglik (ok. 200 HV), więc pracuje wolniej. " + "Dalszy ciąg opisu. ".repeat(6);
    expect(opis(t)).toMatch(/pracuje wolniej\.$/);
    expect(opis("Kod ISO opisuje płytkę (np. CNMG 120408 o kształcie rombu 80°) i jej wymiary, " + "a dalej wiele innych cech narzędzia ".repeat(5) + ".")).toMatch(/…$/);
  });
  it("kropka w kodzie nie gubi początku opisu", () => {
    expect(opis("Kostka na stole A/C z korekcją położenia przedmiotu (G54.4) i pracą w płaszczyźnie skośnej G68.2. Druga część opisu. " + "Reszta tekstu o programie. ".repeat(4))).toMatch(/^Kostka .*G68\.2\. Druga część opisu\./);
  });
  it("własne tytuły: istniejący adres, z „ — GCat” do 60 znaków, trafiają do strony i karty udostępniania", () => {
    for (const [u, t] of Object.entries(TYTULY)) {
      expect(adresy, u).toContain(u); expect(`${t} — GCat`.length, t).toBeLessThanOrEqual(TYTUL_MAX);
      const m = meta({ tytul: "Dawny — GCat", sciezka: u }); expect(m.title).toBe(`${t} — GCat`); expect(m.openGraph?.title).toBe(t);
    }
  });
  it("tytuły podstron się nie powtarzają", async () => {
    const bylo = new Map<string, string>(), zle: string[] = [];
    for (const u of adresy) for (const [re, g, k] of TRASY) {
      const m = u.match(re); if (!m) continue;
      const t = String((await (g as (p: unknown) => Promise<{ title?: unknown }>)({ params: Promise.resolve(Object.fromEntries(k.map((x, i) => [x, m[i + 1]]))) })).title);
      if (bylo.has(t)) zle.push(`${u} = ${bylo.get(t)}: ${t}`); bylo.set(t, u); break;
    }
    expect(zle).toEqual([]);
  });
  it("średnice wierteł w opisie kalkulatora zgadzają się z tabelą", () => {
    const o = String(metaGwintu.description);
    for (const id of ["M6", "M8", "M10"]) expect(o).toContain(`${id}: ${String(gwintPo(id).w).replace(".", ",")} mm`);
  });
  it("żadna strona z treścią nie ma opisu uciętego, za krótkiego ani powtórzonego", async () => {
    const zle: string[] = [], bylo = new Map<string, string>(); let n = 0;
    for (const u of adresy) for (const [re, g, k] of TRASY) {
      const m = u.match(re); if (!m) continue;
      const d = (await (g as G)({ params: Promise.resolve(Object.fromEntries(k.map((x, i) => [x, m[i + 1]])) as never) })).description ?? ""; n++;
      if (d.endsWith("…") || d.length < 70 || d.length > OPIS_MAX || (d.match(/\(/g)?.length ?? 0) !== (d.match(/\)/g)?.length ?? 0)) zle.push(`${u} [${d.length}] ${d}`);
      if (bylo.has(d)) zle.push(`${u} = ${bylo.get(d)}`);
      bylo.set(d, u); break;
    }
    expect(zle).toEqual([]);
    expect(n).toBeGreaterThan(390);
  });
});
