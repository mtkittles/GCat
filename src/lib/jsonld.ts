import { SITE_URL } from "@/lib/site";

/*
  Dane strukturalne marki (schema.org, JSON-LD) na stronie głównej: WebSite + Organization.
  GCat = G-Code Analysis & Technology (pl. Analiza G-kodu i Technologia) — w alternateName i opisie.
  Pomagają wyszukiwarce powiązać nazwę „GCat” z gcat.pl (nazwa witryny w wynikach, logo marki).
  Google: nazwa witryny — WebSite na stronie głównej z `name` i `alternateName`
  (developers.google.com/search/docs/appearance/site-names), logo — Organization z `logo` i `url`
  (developers.google.com/search/docs/appearance/structured-data/organization; dawniej „logo”).
*/

/** Rozwinięcie nazwy (decyzja 2026-12-07): uzupełnia hasło strony głównej, nie zastępuje go. */
export const ROZWINIECIE = { en: "G-Code Analysis & Technology", pl: "Analiza G-kodu i Technologia" } as const;

export const MARKA = {
  nazwa: "GCat",
  rozwiniecie: ROZWINIECIE,
  inneNazwy: ["gcat.pl", `GCat — ${ROZWINIECIE.en}`, `GCat — ${ROZWINIECIE.pl}`, "GCat — nauka G-kodu"],
  opis: `GCat (${ROZWINIECIE.en} — ${ROZWINIECIE.pl}): nauka programowania CNC po polsku — lekcje frezowania i toczenia, karty kodów G i M, symulator toru narzędzia 2D/3D, kalkulatory i wiedza technologiczna.`,
  email: "kontakt@gcat.pl",
  logo: "/icon-512.png",          // 512 × 512 px, kwadrat (Google: min. 112 × 112)
  profile: ["https://github.com/mtkittles/GCat"],
} as const;

export function jsonLdMarka(base: string = SITE_URL) {
  const url = `${base}/`;
  const org = `${url}#organizacja`;
  const witryna = {
    "@type": "WebSite",
    "@id": `${url}#witryna`,
    url,
    name: MARKA.nazwa,
    alternateName: [...MARKA.inneNazwy],
    description: MARKA.opis,
    inLanguage: "pl-PL",
    publisher: { "@id": org },
  };
  const organizacja = {
    "@type": "Organization",
    "@id": org,
    url,
    name: MARKA.nazwa,
    alternateName: [MARKA.inneNazwy[0], ROZWINIECIE.en, ROZWINIECIE.pl],
    description: MARKA.opis,
    logo: { "@type": "ImageObject", url: `${base}${MARKA.logo}`, width: 512, height: 512 },
    email: MARKA.email,
    sameAs: [...MARKA.profile],
  };
  return { "@context": "https://schema.org", "@graph": [witryna, organizacja] as const };
}

/** Wpis Labs jako Article (schema.org) — Google: developers.google.com/search/docs/appearance/structured-data/article. */
export function jsonLdWpis(w: { slug: string; title: string; short: string; data: string; autor: string }, base: string = SITE_URL) {
  const url = `${base}/labs/${w.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#wpis`,
    mainEntityOfPage: url,
    url,
    headline: w.title,
    description: w.short,
    datePublished: w.data,
    inLanguage: "pl-PL",
    image: [`${base}/opengraph-image`],
    author: [{ "@type": "Person", name: w.autor }],
    publisher: { "@type": "Organization", "@id": `${base}/#organizacja`, name: MARKA.nazwa, logo: { "@type": "ImageObject", url: `${base}${MARKA.logo}` } },
    isPartOf: { "@id": `${base}/#witryna` },
  };
}

/** JSON do <script type="application/ld+json">: „<” zamienione, żeby tekst nie zamknął znacznika. */
export function jsonLdTekst(dane: unknown): string {
  return JSON.stringify(dane).replace(/</g, "\\u003c");
}
