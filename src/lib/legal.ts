/*
  Dane do stron prawnych (polityka prywatności, regulamin, stopka) — jedno miejsce.
  Administrator: osoba fizyczna bez działalności gospodarczej (decyzja Łukasza 2026-12-07: imię i nazwisko + e-mail,
  bez adresu na stronie). Zmiana treści dokumentów = nowa data `effective`.
*/
export const LEGAL = {
  /** Administrator danych i usługodawca. */
  admin: "Łukasz Kot",
  /** Kontakt w sprawach danych, reklamacji i punkt kontaktowy DSA (skrzynka OVH Zimbra). */
  email: "kontakt@gcat.pl",
  /** Data wejścia w życie obu dokumentów (zmiana 2026-12-08: Google Analytics za zgodą — ustaw na dzień scalenia). */
  effective: "8 grudnia 2026",
  /** Region bazy Supabase (ustawiony przy zakładaniu projektu). */
  supabaseRegion: "UE — Frankfurt (eu-central-1)",
} as const;

export const MAILTO = `mailto:${LEGAL.email}`;
