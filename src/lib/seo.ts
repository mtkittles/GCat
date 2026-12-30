import type { Metadata } from "next";
import { OPISY, TYTULY } from "@/content/seo-opisy";

/*
  Metadane strony (plan 90 dni, dni 31–60: canonical i opisy). Jeden zapis dla wszystkich stron publicznych:
  tytuł, opis do wyników wyszukiwania, adres kanoniczny i karta udostępniania (Open Graph) z tym samym tytułem i opisem.
  Adres pełny składa Next z `metadataBase` (SITE_URL w src/lib/site.ts): po podpięciu domeny w Vercel kanoniczne adresy
  przejdą na nią same (VERCEL_PROJECT_PRODUCTION_URL) albo z NEXT_PUBLIC_SITE_URL.
*/

/** Limit długości tytułu i opisu, przy którym wyszukiwarki zwykle nie ucinają tekstu. */
export const TYTUL_MAX = 60;
export const OPIS_MAX = 160;

/** Tytuł z części „Nazwa — Dział — GCat”: przy przekroczeniu limitu usuwa środkowe części (nazwa i „GCat” zostają). */
export function tytul(...czesci: string[]): string {
  const c = czesci.filter(Boolean);
  while (c.length > 2 && c.join(" — ").length > TYTUL_MAX) c.splice(c.length - 2, 1);
  return c.join(" — ");
}

/** Koniec fragmentu, który nie jest końcem zdania: skrót z kropką albo otwarty nawias („… niż węglik (ok.”). */
const NIE_KONIEC = /(?:^|[\s(„])(?:ok|np|m\.in|tzn|tj|tzw|wg|min|maks|nr|poz|rys|tab|śr|ang|zob|por|itd|itp|r|w)\.$/i;
const otwarte = (t: string) => (t.match(/\(/g)?.length ?? 0) > (t.match(/\)/g)?.length ?? 0);

/** Opis do limitu: całe zdania, a gdy pierwsze zdanie jest za długie — cięcie na granicy słowa z wielokropkiem. */
export function opis(tekst: string | undefined, max = OPIS_MAX): string | undefined {
  if (!tekst) return undefined;
  const t = tekst.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  // zdanie kończy kropka przed odstępem: „G54.4” i „0.5” zostają w całości
  const zdania: string[] = [];
  for (const cz of t.match(/.+?[.!?]+(?:\s+|$)/g) ?? []) {
    const ost = zdania.at(-1);
    if (ost && (NIE_KONIEC.test(ost.trim()) || otwarte(ost))) zdania[zdania.length - 1] = ost + cz; else zdania.push(cz);
  }
  let wynik = "";
  for (const z of zdania) { if ((wynik + z).trim().length > max) break; wynik += z; }
  if (wynik.trim().length >= 70) return wynik.trim();
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "")}…`;
}

export interface Strona {
  tytul: string;
  opis?: string;
  /** ścieżka strony, np. „/kody/g01” — adres kanoniczny i adres karty udostępniania */
  sciezka: string;
  /** strony prywatne i robocze: poza wyszukiwarką (konto, wyszukiwanie, certyfikat) */
  noindex?: boolean;
  /** strona ma własny opengraph-image.tsx w swoim katalogu (karty kodów, artykuły Technologii) */
  wlasnyObraz?: boolean;
}

/** Obraz karty udostępniania (src/app/opengraph-image.tsx). Strona z własnym openGraph nie dziedziczy go z układu. */
const OBRAZ = { url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "GCat — Analiza G-kodu i Technologia (G-Code Analysis & Technology)" };

const ogTytul = (t: string) => t.replace(/ — GCat$/, "");

/** Metadane strony publicznej: title, description, canonical, Open Graph i karta X/Twitter. */
export function meta({ tytul: t, opis: o, sciezka, noindex, wlasnyObraz }: Strona): Metadata {
  const obraz = wlasnyObraz ? { ...OBRAZ, url: `${sciezka}/opengraph-image`, alt: ogTytul(TYTULY[sciezka] ?? t) } : OBRAZ;
  const description = opis(OPISY[sciezka] ?? o);
  const pelny = TYTULY[sciezka] ? `${TYTULY[sciezka]} — GCat` : t;
  const og = ogTytul(pelny);
  return {
    title: pelny,
    ...(description ? { description } : {}),
    alternates: { canonical: sciezka },
    openGraph: { title: og, ...(description ? { description } : {}), url: sciezka, siteName: "GCat", locale: "pl_PL", type: "website", images: [obraz] },
    twitter: { card: "summary_large_image", title: og, ...(description ? { description } : {}), images: [obraz] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
