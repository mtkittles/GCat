"use client";
import { useSyncExternalStore } from "react";

/*
  Powrót do artykułu (raport 01–09, SG-16): ostatni nieskończony artykuł Technologii albo Pomiaru z sekcją, na której przerwano.
  Tylko w przeglądarce. Zapis powstaje dopiero po chwili czytania (SledzArtykul), a dojście do źródeł go usuwa.
*/
const KEY = "gcat:ostatni-artykul";
/** Starszego artykułu strona główna już nie podsuwa. */
export const WAZNY_DNI = 60;
export interface Ostatni { href: string; title: string; hash: string; sekcja: string; t: number }

const tekst = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
/** Dane z pamięci przeglądarki: tylko adres artykułu tego serwisu, świeży i z tytułem. */
export function czyscOstatni(v: unknown, teraz: number): Ostatni | null {
  const x = v as Partial<Ostatni> | null; if (!x || typeof x.href !== "string" || !/^\/(technologia|pomiar)\/[a-z0-9-]+\/[a-z0-9-]+$/.test(x.href) || !tekst(x.title, 1)) return null;
  if (typeof x.t !== "number" || !(teraz - x.t < WAZNY_DNI * 864e5)) return null;
  return { href: x.href, title: tekst(x.title, 120), hash: tekst(x.hash, 120), sekcja: tekst(x.sekcja, 120), t: x.t };
}
export const adresOstatni = (o: Ostatni) => (o.hash ? `${o.href}#${encodeURIComponent(o.hash)}` : o.href);

let mem: Ostatni | null = null, wczytane = false;
const sluchacze = new Set<() => void>();
function load(): Ostatni | null {
  if (wczytane) return mem;
  wczytane = true;
  try { mem = czyscOstatni(JSON.parse(window.localStorage.getItem(KEY) || "null"), Date.now()); } catch { mem = null; }
  return mem;
}
function subscribe(cb: () => void) {
  const inna = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { wczytane = false; load(); cb(); } };
  sluchacze.add(cb); window.addEventListener("storage", inna);
  return () => { sluchacze.delete(cb); window.removeEventListener("storage", inna); };
}
export const useOstatni = () => useSyncExternalStore(subscribe, load, () => null);
export const ostatni = () => load();
export function zapiszOstatni(o: Ostatni | null) {
  mem = o; wczytane = true;
  try { if (o) window.localStorage.setItem(KEY, JSON.stringify(o)); else window.localStorage.removeItem(KEY); } catch { /* bez zapisu */ }
  sluchacze.forEach((l) => l());
}
