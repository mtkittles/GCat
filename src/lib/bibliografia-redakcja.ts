import { sources } from "@/content/nauka/sources";

/** Źródło, którego dokumentu nikt jeszcze nie otworzył w całości: powód i notatka redakcji. Tylko dla API edytora, czytelnik tego nie dostaje. */
export interface DoOtwarcia { id: string; powod: "fragmenty" | "opis" | "brak"; notatka?: string }
export const doOtwarcia = (): DoOtwarcia[] => Object.values(sources)
  .filter((s) => s.url && (s.poznane || !s.internal))
  .map((s) => ({ id: s.id, powod: s.poznane ?? "brak", ...(s.internal ? { notatka: s.internal } : {}) }));
