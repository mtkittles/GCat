import { sources } from "@/content/nauka/sources";

/** Źródło, którego dokumentu nikt jeszcze nie otworzył w całości albo którego strona zniknęła: powód i notatka redakcji. Tylko dla API edytora, czytelnik tego nie dostaje. */
export interface DoOtwarcia { id: string; powod: "zniklo" | "fragmenty" | "opis" | "brak"; notatka?: string; dawnyAdres?: string }
export const doOtwarcia = (): DoOtwarcia[] => Object.values(sources)
  .filter((s) => s.dawnyAdres || (s.url && (s.poznane || !s.internal)))
  .map((s) => ({ id: s.id, powod: s.dawnyAdres ? "zniklo" as const : s.poznane ?? "brak", ...(s.dawnyAdres ? { dawnyAdres: s.dawnyAdres } : {}), ...(s.internal ? { notatka: s.internal } : {}) }));
