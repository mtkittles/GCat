/*
  Sprawdzenie odnośników bibliografii (audyt, paczka 7b, decyzja Łukasza 2026-12-29): raz w miesiącu na GitHubie
  (.github/workflows/odnosniki.yml), ręcznie `npm run odnosniki`. Bierze adresy z rejestru źródeł i z pól `url` przy cytowaniach.
  Wynik: `odnosniki.md` z dwiema listami. „Nie działa” to 404, 410 i nieistniejąca domena, w dwóch próbach. „Bez odpowiedzi dla
  automatu” to odmowa, limit albo przekroczony czas: strona zwykle działa w przeglądarce, więc wymaga tylko spojrzenia.
  Jedno zapytanie naraz do jednego serwisu, z przerwą; przedstawiamy się nazwą i adresem strony.
*/
import { writeFileSync } from "node:fs";
import { sources } from "@/content/nauka/sources";
import { bibliografia } from "@/lib/bibliografia";
import { czyKopia } from "@/lib/bibliografia-typy";

export type Wynik = { stan: "ok" } | { stan: "martwy" | "niepewny"; powod: string };
const CZAS = 20_000, PRZERWA = 1_200, NARAZ = 12;
const AGENT = "GCatLinkCheck/1.0 (+https://gcat.pl/bibliografia)";
const spij = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Kod odpowiedzi → wniosek. 401, 403, 405, 429 i 5xx nie znaczą, że strony nie ma. */
export function ocen(kod: number): Wynik {
  if (kod >= 200 && kod < 400) return { stan: "ok" };
  return kod === 404 || kod === 410 ? { stan: "martwy", powod: `odpowiedź ${kod}` } : { stan: "niepewny", powod: `odpowiedź ${kod}` };
}

export async function sprawdz(url: string, pobierz: typeof fetch = fetch, czas = CZAS): Promise<Wynik> {
  // samo archiwum ogranicza automaty, więc zamiast otwierać kopię pytamy jego spis, czy ją ma
  if (czyKopia(url)) return (await kopia(url.replace(/^https:\/\/web\.archive\.org\/web\/\d+\//, ""), pobierz)) ? { stan: "ok" } : { stan: "niepewny", powod: "archiwum nie potwierdza kopii" };
  let w: Wynik = { stan: "niepewny", powod: "brak odpowiedzi" };
  // najpierw HEAD; serwis, który go nie obsługuje albo odpowiada błędem, dostaje zwykłe GET bez czytania treści
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const r = await pobierz(url, { method, redirect: "follow", signal: AbortSignal.timeout(czas), headers: { "User-Agent": AGENT, Accept: "text/html,application/pdf;q=0.9,*/*;q=0.8", "Accept-Language": "pl,en;q=0.8" } });
      await r.body?.cancel().catch(() => {});
      w = ocen(r.status);
      if (w.stan === "ok") return w;
    } catch (e) {
      const kod = ((e as { cause?: { code?: string } }).cause?.code) ?? (e as Error).name;
      w = kod === "ENOTFOUND" ? { stan: "martwy", powod: "nie ma takiej domeny" } : { stan: "niepewny", powod: kod === "TimeoutError" ? "przekroczony czas" : `błąd połączenia (${kod})` };
    }
  }
  return w;
}

/** Adresy jednego serwisu po kolei. Po czterech odmowach z rzędu nie pytamy dalej: serwis nie wpuszcza automatów. */
export async function serwis<T extends { url: string }>(lista: T[], pytaj: (url: string) => Promise<Wynik>, przerwa = PRZERWA): Promise<{ o: T; w: Wynik }[]> {
  const out: { o: T; w: Wynik }[] = []; let odmowy = 0;
  for (const o of lista) {
    if (odmowy >= 4) { out.push({ o, w: { stan: "niepewny", powod: "serwis nie wpuszcza automatów" } }); continue; }
    const w = await pytaj(o.url); odmowy = w.stan === "niepewny" ? odmowy + 1 : 0;
    out.push({ o, w }); await spij(przerwa);
  }
  return out;
}

/** Kopia strony w Internet Archive: adres zastępczy, gdy dokument zniknął. */
export async function kopia(url: string, pobierz: typeof fetch = fetch): Promise<string | null> {
  try {
    const r = await pobierz(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(CZAS), headers: { "User-Agent": AGENT } });
    const k = ((await r.json()) as { archived_snapshots?: { closest?: { available: boolean; status: string; url: string } } }).archived_snapshots?.closest;
    if (k?.available && k.status === "200") return k.url.replace(/^http:/, "https:");
  } catch { /* dalej pełny spis kopii */ }
  // krótkie zapytanie wyżej bywa puste mimo istniejącej kopii; spis CDX podaje ostatnią z odpowiedzią 200
  try {
    const r = await pobierz(`https://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(url)}&output=json&filter=statuscode:200&fl=timestamp,original&limit=-1`, { signal: AbortSignal.timeout(CZAS * 2), headers: { "User-Agent": AGENT } });
    const w = ((await r.json()) as string[][])[1];
    return w ? `https://web.archive.org/web/${w[0]}/${w[1]}` : null;
  } catch { return null; }
}

export interface Odnosnik { url: string; id: string; skrot: string; strony: string[] }
/** Adresy bez powtórzeń, z nazwą źródła i stronami serwisu, które go używają. */
export function odnosniki(): Odnosnik[] {
  const { dane } = bibliografia(), out = new Map<string, Odnosnik>();
  for (const z of dane.zrodla) if (z.u) out.set(z.u, { url: z.u, id: z.id, skrot: z.s, strony: z.m.map((i) => dane.miejsca[i].href) });
  for (const c of bibliografia().adresy) if (!out.has(c.url)) out.set(c.url, { url: c.url, id: c.id, skrot: sources[c.id]?.short ?? c.id, strony: [c.href] }); else if (!out.get(c.url)!.strony.includes(c.href)) out.get(c.url)!.strony.push(c.href);
  return [...out.values()];
}

export function raport(wyniki: { o: Odnosnik; w: Wynik; k?: string | null }[], dzien: string): { tekst: string; martwe: number; niepewne: number } {
  const wiersz = ({ o, w, k }: { o: Odnosnik; w: Wynik; k?: string | null }) => `- [ ] \`${o.id}\` ${o.skrot}: ${w.stan === "ok" ? "" : w.powod}\n  ${o.url}\n  kopia w Internet Archive: ${k ?? "brak"}\n  cytuje: ${o.strony.slice(0, 5).map((s) => `[${s}](https://gcat.pl${s})`).join(", ")}${o.strony.length > 5 ? ` i ${o.strony.length - 5} innych` : ""}`;
  // zgłoszenie na GitHubie mieści 65 tys. znaków, więc długa lista jest krótka w zapisie
  const krotko = ({ o, w }: { o: Odnosnik; w: Wynik }) => `- \`${o.id}\` ${w.stan === "ok" ? "" : w.powod}: ${o.url}`;
  const m = wyniki.filter((x) => x.w.stan === "martwy"), n = wyniki.filter((x) => x.w.stan === "niepewny");
  const tekst = [
    `Sprawdzone odnośniki: ${wyniki.length}, ${dzien}. Działa: ${wyniki.length - m.length - n.length}.`, "",
    `## Nie działa (${m.length})`, "", m.length ? "Trzeba znaleźć nowy adres albo inne źródło (`src/content/nauka/sources.ts`)." : "Brak.", "", ...m.map(wiersz), "",
    `<details><summary>Bez odpowiedzi dla automatu (${n.length})</summary>`, "", "Te strony odmawiają automatom albo odpowiadają za wolno. Zwykle działają w przeglądarce.", "", ...n.map(krotko), "", "</details>", "",
  ].join("\n");
  return { tekst, martwe: m.length, niepewne: n.length };
}

async function main() {
  const lista = odnosniki(), wedlug = new Map<string, Odnosnik[]>(), wyniki: { o: Odnosnik; w: Wynik; k?: string | null }[] = [];
  for (const o of lista) { const h = new URL(o.url).host; wedlug.set(h, [...(wedlug.get(h) ?? []), o]); }
  const serwisy = [...wedlug.values()].sort((a, b) => b.length - a.length);
  await Promise.all(Array.from({ length: NARAZ }, async () => {
    for (let s = serwisy.shift(); s; s = serwisy.shift()) wyniki.push(...await serwis(s, sprawdz));
  }));
  // druga próba po przerwie: chwilowa awaria nie trafia na listę
  await spij(20_000);
  for (const x of wyniki.filter((y) => y.w.stan === "martwy")) { x.w = await sprawdz(x.o.url); if (x.w.stan === "martwy") x.k = await kopia(x.o.url); await spij(PRZERWA); }
  wyniki.sort((a, b) => a.o.id.localeCompare(b.o.id));
  const r = raport(wyniki, new Date().toISOString().slice(0, 10));
  writeFileSync("odnosniki.md", r.tekst);
  console.log(r.tekst);
  if (process.env.GITHUB_OUTPUT) writeFileSync(process.env.GITHUB_OUTPUT, `martwe=${r.martwe}\nniepewne=${r.niepewne}\n`, { flag: "a" });
}
if (process.argv[1]?.endsWith("sprawdz-odnosniki.ts")) void main();
