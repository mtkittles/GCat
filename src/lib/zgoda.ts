/*
  Zgoda na ciasteczka analityczne (Google Analytics 4, tryb podstawowy Consent Mode v2 — decyzja Łukasza 2026-12-08).
  - Bez zmiennej NEXT_PUBLIC_GA_ID (format G-XXXXXXXX) nie ma ani banera, ani GA.
  - Bez zgody skrypt Google w ogóle się nie wczytuje. Odmowa jest tak samo łatwa jak zgoda.
  - Decyzja leży w localStorage (`gcat-zgoda`) — to przechowywanie niezbędne, bez osobnej zgody.
    Po 12 miesiącach albo po zmianie WERSJA baner pyta ponownie.
  - Wycofanie: link „Ustawienia ciasteczek” w stopce → odmowa usuwa ciasteczka _ga*.
  Vercel Web Analytics działa niezależnie (bez ciasteczek, src/components/zdarzenia/Odslony.tsx).
*/

const surowy = process.env.NEXT_PUBLIC_GA_ID ?? "";
/** Identyfikator usługi GA4; pusty, gdy zmienna nie ma formatu G-… (wtedy GA i baner są wyłączone). */
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(surowy) ? surowy : "";

export const ZGODA_KLUCZ = "gcat-zgoda";
/** Podbij, gdy zmieni się zakres ciasteczek — wszyscy dostaną baner ponownie. */
export const ZGODA_WERSJA = 1;
const WAZNOSC_MS = 365 * 24 * 3600 * 1000;

export interface Zgoda { analityka: boolean; data: string; v: number }

/** Zapisana decyzja albo null, gdy jej brak, jest nieważna, przeterminowana lub z innej wersji. */
export function odczytajZgode(teraz = Date.now(), raw?: string | null): Zgoda | null {
  try {
    const s = raw !== undefined ? raw : localStorage.getItem(ZGODA_KLUCZ);
    if (!s) return null;
    const z = JSON.parse(s) as Partial<Zgoda>;
    if (typeof z.analityka !== "boolean" || z.v !== ZGODA_WERSJA || typeof z.data !== "string") return null;
    const t = Date.parse(z.data);
    if (!Number.isFinite(t) || teraz - t > WAZNOSC_MS || t - teraz > 24 * 3600 * 1000) return null;
    return { analityka: z.analityka, data: z.data, v: z.v };
  } catch {
    return null;
  }
}

export const ZDARZENIE_ZGODA = "gcat-zgoda";
export const ZDARZENIE_USTAWIENIA = "gcat-zgoda-ustawienia";

export function zapiszZgode(analityka: boolean): Zgoda {
  const z: Zgoda = { analityka, data: new Date().toISOString(), v: ZGODA_WERSJA };
  try { localStorage.setItem(ZGODA_KLUCZ, JSON.stringify(z)); } catch { /* tryb prywatny: decyzja tylko do przeładowania */ }
  window.dispatchEvent(new CustomEvent<Zgoda>(ZDARZENIE_ZGODA, { detail: z }));
  return z;
}

/** Otwiera panel ustawień (link w stopce). */
export const otworzUstawieniaZgody = () => window.dispatchEvent(new Event(ZDARZENIE_USTAWIENIA));

/** Nazwy ciasteczek GA4 do usunięcia przy wycofaniu zgody. */
export const czyCiasteczkoGA = (nazwa: string) => nazwa === "_ga" || nazwa.startsWith("_ga_") || nazwa === "_gid" || nazwa.startsWith("_gat");

export function usunCiasteczkaGA() {
  const host = location.hostname;
  const domeny = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const c of document.cookie.split(";")) {
    const nazwa = c.split("=")[0].trim();
    if (!czyCiasteczkoGA(nazwa)) continue;
    for (const d of domeny) document.cookie = `${nazwa}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
  }
}
