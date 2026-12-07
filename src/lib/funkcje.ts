/*
  Przełączniki funkcji serwisu.

  KONTA_WLACZONE — logowanie, konto, synchronizacja i plan Pro.
  Decyzja Łukasza 2026-12-07: wyłączone do czasu gotowego produktu. Cały serwis jest dostępny bez logowania,
  postęp zapisuje się w przeglądarce, funkcje „Pro” są odblokowane dla wszystkich (bez szkiców `plan: pro`).
  Formularz uwag działa bez pola e-mail (kontakt zwrotny: kontakt@gcat.pl).
  Włączenie: `true` + przywrócenie opisu kont w polityce prywatności i regulaminie (wersja z PR #231, commit 1f59894).
*/
export const KONTA_WLACZONE = false;
