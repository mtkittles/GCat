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
import { OPISY } from "@/content/seo-opisy";
import { OPIS_MAX } from "@/lib/seo";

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
  it("żadna strona z treścią nie ma opisu uciętego, za krótkiego ani powtórzonego", async () => {
    const zle: string[] = [], bylo = new Map<string, string>(); let n = 0;
    for (const u of adresy) for (const [re, g, k] of TRASY) {
      const m = u.match(re); if (!m) continue;
      const d = (await (g as G)({ params: Promise.resolve(Object.fromEntries(k.map((x, i) => [x, m[i + 1]])) as never) })).description ?? ""; n++;
      if (d.endsWith("…") || d.length < 70 || d.length > OPIS_MAX) zle.push(`${u} [${d.length}] ${d}`);
      if (bylo.has(d)) zle.push(`${u} = ${bylo.get(d)}`);
      bylo.set(d, u); break;
    }
    expect(zle).toEqual([]);
    expect(n).toBeGreaterThan(390);
  });
});
