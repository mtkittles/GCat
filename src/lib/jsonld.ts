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

/** Okruszek widoczny na stronie: etykieta i adres względny (ostatni — bieżąca strona — bez adresu). */
export type Okruszek = { href?: string; label: string };

/**
 * BreadcrumbList (schema.org) z tych samych okruszków, które widać na stronie (SEO-13).
 * Google: developers.google.com/search/docs/appearance/structured-data/breadcrumb —
 * `item` jako pełny adres; ostatnia pozycja może go nie mieć (to bieżąca strona).
 */
export function jsonLdOkruszki(items: Okruszek[], base: string = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: it.href === "/" ? `${base}/` : `${base}${it.href}` } : {}),
    })),
  };
}

/** Artykuł Technologii jako Article — autor i wydawca: GCat (artykuły nie mają autora osoby). */
export function jsonLdArtykul(a: { href: string; title: string; short: string; dodano: string; zmieniono?: string }, base: string = SITE_URL) {
  const url = `${base}${a.href}`;
  const org = { "@type": "Organization", "@id": `${base}/#organizacja`, name: MARKA.nazwa, logo: { "@type": "ImageObject", url: `${base}${MARKA.logo}` } };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#artykul`,
    mainEntityOfPage: url,
    url,
    headline: a.title,
    description: a.short,
    datePublished: a.dodano,
    ...(a.zmieniono && a.zmieniono > a.dodano ? { dateModified: a.zmieniono } : {}),
    inLanguage: "pl-PL",
    image: [`${url}/opengraph-image`],
    author: [org],
    publisher: org,
    isPartOf: { "@id": `${base}/#witryna` },
  };
}

/** Hasło słownika jako DefinedTerm w zbiorze /slownik (schema.org/DefinedTerm). */
export function jsonLdHaslo(h: { href: string; term: string; def: string; aliases: string[] }, base: string = SITE_URL) {
  const url = `${base}${h.href}`, zbior = `${base}/slownik`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${url}#haslo`,
    url,
    name: h.term,
    ...(h.aliases.length ? { alternateName: h.aliases } : {}),
    description: h.def,
    inLanguage: "pl-PL",
    inDefinedTermSet: { "@type": "DefinedTermSet", "@id": `${zbior}#zbior`, name: "Słownik CNC — GCat", url: zbior },
  };
}

/** Lekcja gotowa w planie ścieżki — do `jsonLdKurs`. */
export type KursLekcja = { id: string; title: string; href: string; modul: string };

/**
 * Ścieżka nauki jako Course (schema.org). Google od 2025 nie pokazuje wyniku „Course Info”
 * (developers.google.com/search/blog/2025/06/simplifying-search-results) — znaczniki opisują
 * stronę dla innych wyszukiwarek i modeli; lekcje jako `hasPart` (LearningResource), umiejętności modułów w `teaches`.
 */
export function jsonLdKurs(k: { href: string; title: string; opis: string; umiejetnosci: string[]; lekcje: KursLekcja[] }, base: string = SITE_URL) {
  const url = `${base}${k.href}`;
  const org = { "@type": "Organization", "@id": `${base}/#organizacja`, name: MARKA.nazwa, url: `${base}/` };
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#kurs`,
    url,
    name: k.title,
    description: k.opis,
    inLanguage: "pl-PL",
    isAccessibleForFree: true,
    educationalLevel: "Beginner",
    provider: org,
    publisher: org,
    teaches: k.umiejetnosci,
    isPartOf: { "@id": `${base}/#witryna` },
    hasPart: k.lekcje.map((l) => ({
      "@type": "LearningResource",
      name: `${l.id} ${l.title}`,
      url: `${base}${l.href}`,
      learningResourceType: "lekcja",
      isPartOf: { "@id": `${url}#kurs` },
      about: l.modul,
    })),
  };
}

/** JSON do <script type="application/ld+json">: „<” zamienione, żeby tekst nie zamknął znacznika. */
export function jsonLdTekst(dane: unknown): string {
  return JSON.stringify(dane).replace(/</g, "\\u003c");
}
