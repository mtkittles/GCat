/*
  Dawne kotwice artykułów Technologii i Pomiaru (raport 01–09, paczka G, próba T22): sekcje przemianowane albo przeniesione.
  Klucz artykułu → { dawna kotwica: obecna kotwica } albo pełny adres, gdy treść przeszła do innego artykułu.
  Kotwica w tym samym artykule: pusty <span id> w nagłówku docelowym (remark), działa bez JavaScriptu i po „wstecz”.
  Pełny adres: `DawnaKotwica` przenosi w przeglądarce, bo serwer nie widzi części po #.
  Kompletność pilnuje tests/dawne-kotwice.test.ts na liście z historii main (tests/fixtures/kotwice-technologia.json).
*/
const NARZEDZIA = { "zastosowanie": "dobór", "typowe-błędy": "na-co-uważać" };
const n = (parametry?: string, inne: Record<string, string> = {}) => ({ ...NARZEDZIA, ...(parametry ? { "parametry-startowe": parametry } : {}), ...inne });

export const DAWNE_KOTWICE: Record<string, Record<string, string>> = {
  "proces-technologiczny/tolerancje-iso-286": { "pojecia": "teoria", "przyklad": "pasowania" },
  "materialy/materialy-narzedziowe": { "weglik": "hss", "grupy-zastosowań-iso-513": "iso-513" },
  "materialy/materialy-obrabiane": {
    "skrawalnosc": "/technologia/materialy/skrawalnosc#teoria",
    "twardosc": "/technologia/materialy/skrawalnosc#twardosc",
    "sklad": "/technologia/materialy/skrawalnosc#sklad",
  },
  "mocowanie/bazowanie-i-mocowanie-przedmiotu": { "wzór-i-przykład": "inne-mocowania" },
  "mocowanie/bicie-i-wysieg": { "wzór-i-przykład": "wysieg" },
  "mocowanie/imadlo-maszynowe": { "wzór-i-przykład": "sila-mocowania" },
  "mocowanie/uchwyty-tokarskie-i-kiel": { "wzór-i-przykład": "teoria" },
  "narzedzia/frez-do-gwintow": n("dane-przykladu"),
  "narzedzia/frez-fazowy": n(),
  "narzedzia/frez-kulisty-i-z-narozem": n(),
  "narzedzia/frez-tarczowy-i-teowy": n(),
  "narzedzia/frez-trzpieniowy-walcowy": n(),
  "narzedzia/glowica-frezowa": n(),
  "narzedzia/gwintownik": n("dane-przykladu"),
  "narzedzia/nawiertak": n("dane-przykladu", { "rodzaje": "dobór" }),
  "narzedzia/noz-do-gwintow": n("przyklad-obliczeniowy"),
  "narzedzia/noz-tokarski-wewnetrzny": n("przyklad-obliczeniowy"),
  "narzedzia/noz-tokarski-zewnetrzny": n("przyklad-obliczeniowy"),
  "narzedzia/przecinak": n("przyklad-obliczeniowy"),
  "narzedzia/rozwiertak": n("przyklad-posuwu"),
  "narzedzia/wiertlo-krete": n("dane-przykladu"),
  "narzedzia/wiertlo-z-plytkami": n("dane-przykladu"),
  "narzedzia/wytaczadlo": n("dane-przykladu"),
  "obliczenia/czas-maszynowy": { "dobieg-i-wybieg": "teoria", "wzór-i-przykład": "teoria" },
  "obliczenia/grubosc-wiora": { "kat-przyporu": "teoria" },
  "plytki-iso/grupy-materialowe-iso-513": { "wzór-i-przykład": "przykład" },
  "plytki-iso/lamacze-wiora": { "wzór-i-przykład": "przykład" },
  "proces/chlodzenie": { "utrzymanie": "/technologia/proces/kontrola-cieczy#kontrola" },
  "proces/trwalosc-ostrza": { "zywotnosc": "teoria", "przyklad-stale": "taylor", "wzór-i-przykład": "taylor" },
  "proces/zuzycie-ostrza": { "mechanizmy": "teoria", "pasmo": "pomiar" },
  "tolerancje-geometryczne/ramka-tolerancji-i-bazy": {
    "płaskość-i-równoległość": "/pomiar/tolerancje-geometryczne/tolerancje-kierunku#płaskość-a-równoległość",
    "wzór-i-przykład": "/pomiar/tolerancje-geometryczne/tolerancje-polozenia#wzór-i-przykład",
    "maksimum-materiału": "/pomiar/tolerancje-geometryczne/tolerancje-polozenia#maksimum-materiału",
  },
};

/** Kotwice w tym samym artykule, pogrupowane po obecnej: { "dobór": ["zastosowanie"] }. */
export function kotwiceTutaj(klucz: string): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [stara, cel] of Object.entries(DAWNE_KOTWICE[klucz] ?? {})) if (!cel.startsWith("/")) (out[cel] ??= []).push(stara);
  return out;
}
/** Kotwice przeniesione do innego artykułu: { "utrzymanie": "/technologia/…#…" }. */
export const kotwiceGdzieIndziej = (klucz: string) => Object.fromEntries(Object.entries(DAWNE_KOTWICE[klucz] ?? {}).filter(([, cel]) => cel.startsWith("/")));
