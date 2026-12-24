/* Indeks słownika: grupa litery dla hasła i odmiana „hasło / hasła / haseł”. */

export const DIGITS = "0–9";

/** Grupa hasła w indeksie: pierwsza litera, a hasła zaczynające się cyfrą razem jako „0–9”. */
export const groupOf = (term: string) => {
  const c = term.trim().charAt(0).toLocaleUpperCase("pl");
  return /[0-9]/.test(c) ? DIGITS : c;
};

/** Kotwica hasła → część adresu bez polskich znaków: „bicie-narzędzia” → „bicie-narzedzia”. */
export const hasloSlug = (anchor: string) => anchor.replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
/** Strona hasła. Dawny adres `/slownik#<kotwica>` działa dalej (karta w słowniku, `Glossary.tsx`). */
export const hasloHref = (anchor: string) => `/slownik/${hasloSlug(anchor)}`;

/** „1 hasło”, „3 hasła”, „12 haseł”, „22 hasła”. */
export const hasla = (n: number) => {
  const d = n % 10, h = n % 100;
  return `${n} ${n === 1 ? "hasło" : d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? "hasła" : "haseł"}`;
};
