/*
  Wygląd sceny 3D symulatora (paczka S1, decyzje Łukasza 2026-11-29): odbicia z mapy otoczenia, materiały
  (półfabrykat według materiału, ostrze, oprzyrządowanie), obrysy krawędzi brył jak w modelu noża z artykułu,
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
  stal: { color: 0x9aa1aa, metalness: 0.85, roughness: 0.38 },
  nierdzewna: { color: 0xb6bbc2, metalness: 0.9, roughness: 0.27 },
  zeliwo: { color: 0x75787d, metalness: 0.55, roughness: 0.68 },
  aluminium: { color: 0xcbd0d6, metalness: 0.85, roughness: 0.3 },
  mosiadz: { color: 0xc9a54e, metalness: 0.9, roughness: 0.3 },
  tytan: { color: 0x8e8b86, metalness: 0.8, roughness: 0.42 },
};
/** ostrze narzędzia (węglik, stal szybkotnąca) i oprzyrządowanie (uchwyt, szczęki, stół) */
export const WYGLAD_OSTRZE = { color: 0xc6cbd2, metalness: 0.9, roughness: 0.24 };
export const WYGLAD_OPRZYRZAD = { color: 0x4d535c, metalness: 0.7, roughness: 0.45 };
/** oprawka narzędzia (stal, jaśniejsza od stołu i uchwytu) i płytka wymienna (węglik powlekany, ciemny) — S2 */
export const WYGLAD_OPRAWKA = { color: 0x8a9099, metalness: 0.8, roughness: 0.35 };
export const WYGLAD_PLYTKA = { color: 0x33373d, metalness: 0.6, roughness: 0.4 };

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
/** Ustawienia jakości dla renderera: gęstość pikseli i obrysy krawędzi półfabrykatu. */
export const parametryJakosci = (j: "pelna" | "lekka") => j === "pelna"
  ? { pikseleMax: 2, obrysPolf: true, katObrysu: 30 }
  : { pikseleMax: 1.25, obrysPolf: false, katObrysu: 40 };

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
