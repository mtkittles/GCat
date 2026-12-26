"use client";
import { useSyncExternalStore } from "react";
import { czyscPlan, FREZARKA, type Plan } from "./czas-cyklu";

/* Lista zabiegów kalkulatora czasu w pamięci przeglądarki (jak karta kontroli cieczy). Dane nie są wysyłane. */
const KEY = "gcat:czas-obrobki";
interface Stan { plan: Plan; zapis: boolean }
const START: Stan = { plan: FREZARKA, zapis: true };
let mem = START, wczytane = false;
const sluchacze = new Set<() => void>();
function load(): Stan {
  if (wczytane) return mem;
  wczytane = true;
  try { mem = { plan: czyscPlan(JSON.parse(window.localStorage.getItem(KEY) || "null")) ?? FREZARKA, zapis: true }; } catch { mem = START; }
  return mem;
}
function subscribe(cb: () => void) {
  const zInnejKarty = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { wczytane = false; load(); cb(); } };
  sluchacze.add(cb); window.addEventListener("storage", zInnejKarty);
  return () => { sluchacze.delete(cb); window.removeEventListener("storage", zInnejKarty); };
}
/** `zapis: false` — przeglądarka odmówiła zapisu: lista zniknie po zamknięciu strony. */
export const usePlan = () => useSyncExternalStore(subscribe, load, () => START);
export const planTeraz = () => load().plan;
export function zapiszPlan(f: (p: Plan) => Plan) {
  const plan = f(load().plan); let zapis = true;
  try { window.localStorage.setItem(KEY, JSON.stringify(plan)); } catch { zapis = false; }
  mem = { plan, zapis }; sluchacze.forEach((l) => l());
}
