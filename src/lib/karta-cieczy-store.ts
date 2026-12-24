"use client";
import { useSyncExternalStore } from "react";
import { czyscKarte, PUSTA, type Karta } from "./karta-cieczy";

/* Karta kontroli cieczy w pamięci przeglądarki. Dane nie są wysyłane; kopię daje plik CSV. */
const KEY = "gcat:karta-cieczy";
interface Stan { karta: Karta; zapis: boolean }
const START: Stan = { karta: PUSTA, zapis: true };
let mem = START, wczytane = false;
const sluchacze = new Set<() => void>();
function load(): Stan {
  if (wczytane) return mem;
  wczytane = true;
  try { mem = { karta: czyscKarte(JSON.parse(window.localStorage.getItem(KEY) || "null")), zapis: true }; } catch { mem = START; }
  return mem;
}
function subscribe(cb: () => void) {
  const zInnejKarty = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { wczytane = false; load(); cb(); } };
  sluchacze.add(cb); window.addEventListener("storage", zInnejKarty);
  return () => { sluchacze.delete(cb); window.removeEventListener("storage", zInnejKarty); };
}
/** `zapis: false` — przeglądarka odmówiła zapisu (tryb prywatny, brak miejsca): dane znikną po zamknięciu strony. */
export const useKarta = () => useSyncExternalStore(subscribe, load, () => START);
export function zapiszKarte(f: (k: Karta) => Karta) {
  const karta = f(load().karta); let zapis = true;
  try { window.localStorage.setItem(KEY, JSON.stringify(karta)); } catch { zapis = false; }
  mem = { karta, zapis }; sluchacze.forEach((l) => l());
}
export const nowyId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const nic = () => () => {};
/** Dzisiejsza data (RRRR-MM-DD) po stronie przeglądarki; na serwerze pusta. */
export const useDzis = () => useSyncExternalStore(nic, () => new Date().toLocaleDateString("sv-SE"), () => "");
