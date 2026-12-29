/*
  Wygląd sceny 3D symulatora (paczka S1, decyzje Łukasza 2026-11-29): odbicia z mapy otoczenia, materiały
  (półfabrykat według materiału, ostrze, oprzyrządowanie), od 2026-12-29 jasny metal jak na stronie głównej i cienie,
  przełącznik jakości z wyborem automatycznym (pełna na komputerze, lżejsza na słabszym telefonie).
  Kolory toru (G00/G01/G02) się nie zmieniają: bez mapowania tonów, linie toru nie odbijają światła.
*/
import { useSyncExternalStore } from "react";
import type { Program } from "@/lib/parser";

export type MaterialPolf = "stal" | "nierdzewna" | "zeliwo" | "aluminium" | "mosiadz" | "tytan";
export const MATERIALY_POLF: { k: MaterialPolf; label: string }[] = [
  { k: "stal", label: "stal" },
  { k: "nierdzewna", label: "stal nierdzewna" },
  { k: "zeliwo", label: "żeliwo" },
  { k: "aluminium", label: "aluminium" },
  { k: "mosiadz", label: "mosiądz, miedź" },
  { k: "tytan", label: "tytan, stopy żaroodporne" },
];

/** Wygląd metalu w scenie (kolor bazowy, metaliczność, chropowatość odbić) — dobrany do oka, nie z normy. */
export const WYGLAD: Record<MaterialPolf, { color: number; metalness: number; roughness: number }> = {
  stal: { color: 0xc2c8d0, metalness: 0.62, roughness: 0.36 },
  nierdzewna: { color: 0xd3d6da, metalness: 0.7, roughness: 0.28 },
  zeliwo: { color: 0x8f9296, metalness: 0.4, roughness: 0.62 },
  aluminium: { color: 0xdfe3e8, metalness: 0.6, roughness: 0.32 },
  mosiadz: { color: 0xd9b65c, metalness: 0.72, roughness: 0.3 },
  tytan: { color: 0xaba69f, metalness: 0.6, roughness: 0.42 },
};
/** ostrze narzędzia (węglik, stal szybkotnąca) i oprzyrządowanie (uchwyt, szczęki, stół) */
export const WYGLAD_OSTRZE = { color: 0xd6dbe1, metalness: 0.62, roughness: 0.24 };
export const WYGLAD_OPRZYRZAD = { color: 0x5b6067, metalness: 0.7, roughness: 0.42 };
export const WYGLAD_SZCZEKI = { color: 0x7d838b, metalness: 0.7, roughness: 0.38 };
/** oprawka narzędzia (stal, jaśniejsza od stołu i uchwytu) i płytka wymienna (węglik, jasny jak na rysunkach) */
export const WYGLAD_OPRAWKA = { color: 0x868c95, metalness: 0.75, roughness: 0.34 };
export const WYGLAD_PLYTKA = { color: 0xd9dde2, metalness: 0.55, roughness: 0.34 };

/** Zagłębienia oprawki: rowki pod klucz, gniazda śrub. */
export const WYGLAD_WGLEBIENIE = { color: 0x2b2f35, metalness: 0.4, roughness: 0.7 };

/** Słowa kluczowe w komentarzu z materiałem (kolejność: najpierw nazwy szczegółowe). */
const SLOWA: [MaterialPolf, RegExp][] = [
  ["nierdzewna", /NIERDZ|INOX|\b(?:AISI\s*)?3(?:04|16)L?\b|1\.4(?:301|307|404|571|462)|DUPLEX/],
  ["zeliwo", /[ZŻ]ELIW|\bGJ[LS]\b|EN-GJ|\bGG\s?\d|\bGGG\s?\d/],
  ["aluminium", /ALUMIN|\bAL\b|\bPA\d|\bEN\s?AW|\b(?:6061|6082|7075|2017|5083)\b|ALSI/],
  ["mosiadz", /MOSI[AĄ]DZ|\bCUZN|BRAZ|BRĄZ|MIED[ZŹ]|\bCU\b|BRASS|COPPER/],
  ["tytan", /TYTAN|TITAN|TI-?6AL|\bTI\s?GR|INCONEL|INCO\s?718|NIMONIC|HASTELLOY/],
  ["stal", /\bSTAL|\bC45\b|42CRMO4|16MNCR5|S235|S355|\b1\.0\d{3}\b|STEEL/],
];

/**
  Materiał półfabrykatu z komentarza programu: `(MATERIAL: AL 6061)`, `(MATERIAŁ: STAL C45)` albo słowo w komentarzu
  półfabrykatu `(POLFABRYKAT 100X60X20 ALUMINIUM)`, `(SUROWKA: PRET FI40 MOSIADZ)`. Brak — null (scena przyjmie stal).
*/
export function materialZProgramu(program: Pick<Program, "lines">): MaterialPolf | null {
  for (const l of program.lines) {
    const c = l.comment?.toUpperCase();
    if (!c || !/MATERIA|POLFABRYKAT|PÓŁFABRYKAT|SUROW|PRET|PRĘT/.test(c)) continue;
    for (const [k, re] of SLOWA) if (re.test(c)) return k;
  }
  return null;
}

export type Jakosc = "auto" | "pelna" | "lekka";
export const JAKOSCI: { k: Jakosc; label: string }[] = [
  { k: "auto", label: "automatycznie" }, { k: "pelna", label: "pełna" }, { k: "lekka", label: "lekka" },
];
export interface Urzadzenie { szerokosc: number; pamiec?: number; rdzenie?: number }
/** Automat: lekka na wąskim ekranie przy małej pamięci albo niewielu rdzeniach; pełna wszędzie indziej. */
export function jakoscDla(pref: Jakosc, u: Urzadzenie): "pelna" | "lekka" {
  if (pref !== "auto") return pref;
  const telefon = u.szerokosc < 900;
  const slaby = (u.pamiec ?? 8) <= 4 || (u.rdzenie ?? 8) <= 4;
  return telefon && slaby ? "lekka" : "pelna";
}
export const urzadzenie = (): Urzadzenie => typeof window === "undefined" ? { szerokosc: 1440 } : {
  szerokosc: window.innerWidth,
  pamiec: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
  rdzenie: navigator.hardwareConcurrency,
};
/** Ekran dotykowy (telefon, tablet): niższa gęstość pikseli podczas obracania palcami. */
export const dotyk = () => typeof window !== "undefined" && !!window.matchMedia?.("(pointer: coarse)").matches;
/** Ustawienia jakości dla renderera: gęstość pikseli i cienie. */
export const parametryJakosci = (j: "pelna" | "lekka") => j === "pelna" ? { pikseleMax: 2, cienie: true } : { pikseleMax: 1.25, cienie: false };

const KLUCZ = "gcat-jakosc-3d";
const ZDARZENIE = "gcat:jakosc-3d";
const czytaj = (): Jakosc => { try { const v = localStorage.getItem(KLUCZ); return v === "pelna" || v === "lekka" ? v : "auto"; } catch { return "auto"; } };
const subskrybuj = (cb: () => void) => { window.addEventListener(ZDARZENIE, cb); window.addEventListener("storage", cb); return () => { window.removeEventListener(ZDARZENIE, cb); window.removeEventListener("storage", cb); }; };
/** Wybór jakości grafiki 3D zapisany w przeglądarce (ustawienie urządzenia, nie programu). */
export function useJakosc3d(): [Jakosc, (j: Jakosc) => void] {
  const j = useSyncExternalStore(subskrybuj, czytaj, () => "auto" as Jakosc);
  const ustaw = (v: Jakosc) => { try { localStorage.setItem(KLUCZ, v); } catch { /* tryb prywatny */ } window.dispatchEvent(new Event(ZDARZENIE)); };
  return [j, ustaw];
}

/** Efekty w scenie 3D włączane przez użytkownika, zapisane w przeglądarce. null — jeszcze nie wybrał, decyduje ustawienie domyślne. */
export type Efekt = "wiory" | "chlodziwo";
const kluczE = (e: Efekt) => `gcat-3d-${e}`, czytajE = (e: Efekt) => { try { const v = localStorage.getItem(kluczE(e)); return v === "1" ? true : v === "0" ? false : null; } catch { return null; } };
export function useEfekt3d(e: Efekt, domyslnie: boolean): [boolean, (v: boolean) => void] {
  const v = useSyncExternalStore(subskrybuj, () => czytajE(e), () => null);
  return [v ?? domyslnie, (n) => { try { localStorage.setItem(kluczE(e), n ? "1" : "0"); } catch { /* tryb prywatny */ } window.dispatchEvent(new Event(ZDARZENIE)); }];
}
/** Ile wiórów naraz w powietrzu. */
export const ILE_WIOROW = { pelna: 72, lekka: 36 } as const;
