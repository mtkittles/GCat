/*
  Oznaczenie oprawek tokarskich wg ISO 5608 (oprawki i kasety z trzonkiem prostokątnym do płytek wymiennych) —
  dane dekodera <DekoderISO kod="PCLNR 2525M12" />. Dziesięć pozycji: 1–9 obowiązkowe, 10 opcjonalna; producent
  może dopisać do trzech znaków po kresce. Wartości jak w artykule plytki-iso/oznaczenie-oprawek-iso-5608
  (źródła: iso5608 rozdz. 3–4 tab. 1 i 3, mmc-oprawki-oznaczenie, mmc-pclnr-2525m12, tungaloy-oprawki-oznaczenie).
  Kształt płytki (2) i kąt przyłożenia (4) — te same litery co w ISO 1832 (src/lib/iso1832.ts).
*/
import { dekoduj, KSZTALTY, opisWielkosci, PRZYLOZENIA } from "./iso1832";

export type PozOprId = "mocowanie" | "ksztalt" | "odmiana" | "przylozenie" | "kierunek" | "wysokosc" | "szerokosc" | "dlugosc" | "wielkosc" | "opcja" | "producent";

/** nr 0 — znaki producenta po kresce (poza dziesięcioma pozycjami normy) */
export interface PozycjaOpr { id: PozOprId; nr: number; nazwa: string; obowiazkowa: boolean; opis: string }

export const POZYCJE_OPR: PozycjaOpr[] = [
  { id: "mocowanie", nr: 1, nazwa: "Sposób mocowania płytki", obowiazkowa: true, opis: "Jak płytka jest trzymana w gnieździe: docisk od góry, przez otwór albo śruba." },
  { id: "ksztalt", nr: 2, nazwa: "Kształt płytki", obowiazkowa: true, opis: "Ta sama litera co w 1. pozycji oznaczenia płytki (ISO 1832)." },
  { id: "odmiana", nr: 3, nazwa: "Odmiana oprawki", obowiazkowa: true, opis: "Kąt przystawienia κr, trzonek prosty albo odsadzony i rodzaj pracy. Kąt sprawdź na rysunku swojej oprawki." },
  { id: "przylozenie", nr: 4, nazwa: "Kąt przyłożenia płytki", obowiazkowa: true, opis: "Ta sama litera co w 2. pozycji oznaczenia płytki: N — płytka negatywowa, inna litera — pozytywowa." },
  { id: "kierunek", nr: 5, nazwa: "Kierunek", obowiazkowa: true, opis: "R — oprawka prawa, L — lewa, N — do pracy w obu kierunkach." },
  { id: "wysokosc", nr: 6, nazwa: "Wysokość trzonka h", obowiazkowa: true, opis: "W milimetrach, dwiema cyframi (8 mm zapisuje się jako 08)." },
  { id: "szerokosc", nr: 7, nazwa: "Szerokość trzonka b", obowiazkowa: true, opis: "W milimetrach, dwiema cyframi." },
  { id: "dlugosc", nr: 8, nazwa: "Długość oprawki l₁", obowiazkowa: true, opis: "Litera kodu długości." },
  { id: "wielkosc", nr: 9, nazwa: "Wielkość płytki", obowiazkowa: true, opis: "Ten sam symbol co na 5. pozycji oznaczenia płytki. Grubość, otwór i dopuszczone płytki podaje katalog oprawki." },
  { id: "opcja", nr: 10, nazwa: "Wykonanie specjalne", obowiazkowa: false, opis: "Pozycja opcjonalna, np. tolerancje specjalne. Znaczenie litery podaje norma i katalog oprawki." },
  { id: "producent", nr: 0, nazwa: "Oznaczenie producenta", obowiazkowa: false, opis: "Po kresce do trzech znaków producenta, poza normą — znaczenie w katalogu." },
];

/** 1 — sposób mocowania (ISO 5608 tab. 1: C, M, P, S; D — własne oznaczenie Mitsubishi Materials) */
export const MOCOWANIA: Record<string, string> = {
  C: "docisk od góry, płytka bez otworu",
  M: "docisk od góry i przez otwór",
  P: "mocowanie przez otwór, np. dźwignią",
  S: "śruba przez otwór",
  D: "podwójny docisk (oznaczenie Mitsubishi Materials, poza normą)",
};

/** 3 — odmiana: [kąt przystawienia κr, trzonek, praca] (ISO 5608:2012 tab. 3; kąty A–V także w kluczu Tungaloy) */
export const ODMIANY: Record<string, [number, "prosty" | "odsadzony", string]> = {
  A: [90, "prosty", "toczenie wzdłużne"],
  B: [75, "prosty", "toczenie wzdłużne"],
  C: [90, "prosty", "planowanie"],
  D: [45, "prosty", "toczenie wzdłużne"],
  E: [60, "prosty", "toczenie wzdłużne"],
  F: [90, "odsadzony", "planowanie"],
  G: [90, "odsadzony", "toczenie wzdłużne"],
  H: [107.5, "odsadzony", "toczenie wzdłużne"],
  J: [93, "odsadzony", "toczenie wzdłużne"],
  K: [75, "odsadzony", "planowanie"],
  L: [95, "odsadzony", "toczenie wzdłużne i planowanie"],
  M: [50, "prosty", "toczenie wzdłużne"],
  N: [63, "prosty", "toczenie wzdłużne"],
  P: [117.5, "odsadzony", "toczenie wzdłużne"],
  R: [75, "odsadzony", "toczenie wzdłużne"],
  S: [45, "odsadzony", "toczenie wzdłużne"],
  T: [60, "odsadzony", "toczenie wzdłużne"],
  U: [93, "odsadzony", "planowanie"],
  V: [72.5, "prosty", "toczenie wzdłużne"],
  W: [60, "odsadzony", "planowanie"],
  Y: [85, "odsadzony", "planowanie"],
};

/** 8 — długość oprawki: litera → mm (klucz Mitsubishi Materials) */
export const DLUGOSCI: Record<string, number> = { D: 60, E: 70, F: 80, H: 100, K: 125, M: 150, N: 160, P: 170, R: 200, S: 250, T: 300, U: 350 };

export interface Porownanie { pole: string; oprawka: string; plytka: string; ok: boolean }
/**
  Wstępne sprawdzenie płytki: kształt, kąt przyłożenia i wielkość z obu oznaczeń. Zgodność trzech pól zawęża wybór,
  ale nie potwierdza gniazda — grubość, otwór i sposób mocowania podaje katalog oprawki.
*/
export function porownajPlytke(oprawka: string, plytka: string): Porownanie[] {
  const o = Object.fromEntries(dekodujOprawke(oprawka).znaki.map((z) => [z.poz, z.s])), p = Object.fromEntries(dekoduj(plytka).znaki.map((z) => [z.poz, z.s]));
  return ([["kształt", "ksztalt"], ["kąt przyłożenia", "przylozenie"], ["wielkość", "wielkosc"]] as const).map(([pole, k]) => ({ pole, oprawka: o[k] ?? "", plytka: p[k] ?? "", ok: !!o[k] && o[k] === p[k] }));
}

export const KIERUNKI_OPR: Record<string, string> = { R: "oprawka prawa", L: "oprawka lewa", N: "oprawka do pracy w obu kierunkach" };

export interface ZnakOpr { poz: PozOprId; s: string; odczyt: string | null }
export interface DekodOpr { kod: string; znaki: ZnakOpr[]; plytka: string; blad?: string }

const RE = /^([A-Z])([A-Z])([A-Z])([A-Z])([RLN])\s*(\d{2})(\d{2})([A-Z])(\d{2})([A-Z])?(?:\s*-\s*([A-Z0-9]{1,3}))?$/;

/** Czy zapis wygląda na oznaczenie oprawki (5 liter, potem 4 cyfry, litera, 2 cyfry). */
export const toOprawka = (kod: string) => /^[A-Z]{5}\s*\d{4}[A-Z]\d{2}/.test(kod.trim().toUpperCase());

/** Odczyt oznaczenia, np. „PCLNR 2525M12”, „SVJBR 2020K16”, „CTGNR 3225M16Q”. */
export function dekodujOprawke(kodWe: string): DekodOpr {
  const kod = kodWe.trim().toUpperCase().replace(/\s+/g, " ");
  const m = kod.match(RE);
  if (!m) return { kod, znaki: [], plytka: "", blad: "Oznaczenie nie pasuje do wzoru ISO 5608 (np. PCLNR 2525M12): 5 liter, wysokość i szerokość trzonka, długość, wielkość płytki." };
  const [, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11] = m;
  const sh = KSZTALTY[k2];
  const od = ODMIANY[k3];
  const pr = k4 in PRZYLOZENIA ? PRZYLOZENIA[k4] : undefined;
  const l1 = DLUGOSCI[k8];
  const znaki: ZnakOpr[] = [
    { poz: "mocowanie", s: k1, odczyt: MOCOWANIA[k1] ?? null },
    { poz: "ksztalt", s: k2, odczyt: sh ? `płytka ${sh[0]}` : null },
    { poz: "odmiana", s: k3, odczyt: od ? `kąt przystawienia ${od[0].toLocaleString("pl-PL")}°, trzonek ${od[1]}, ${od[2]}` : null },
    { poz: "przylozenie", s: k4, odczyt: pr === undefined ? null : pr === null ? "kąt przyłożenia inny, opisany osobno" : `kąt przyłożenia płytki ${pr}°${pr === 0 ? " — płytka negatywowa" : " — płytka pozytywowa"}` },
    { poz: "kierunek", s: k5, odczyt: KIERUNKI_OPR[k5] ?? null },
    { poz: "wysokosc", s: k6, odczyt: `wysokość trzonka ${Number(k6)} mm` },
    { poz: "szerokosc", s: k7, odczyt: `szerokość trzonka ${Number(k7)} mm` },
    { poz: "dlugosc", s: k8, odczyt: l1 ? `długość oprawki ${l1} mm` : null },
    { poz: "wielkosc", s: k9, odczyt: opisWielkosci(k2, k9) },
  ];
  if (k10) znaki.push({ poz: "opcja", s: k10, odczyt: null });
  if (k11) znaki.push({ poz: "producent", s: k11, odczyt: "oznaczenie producenta, poza normą" });
  return { kod, znaki, plytka: `${k2}${k4}·· ${k9}··` };
}

export const pozycjaOpr = (id: PozOprId) => POZYCJE_OPR.find((p) => p.id === id)!;
