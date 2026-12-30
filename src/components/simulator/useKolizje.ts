"use client";
import { useEffect, useState } from "react";
import type { Program, Segment } from "@/lib/parser";
import { kolizje, type Kolizja } from "./kolizje";
import type { Setup } from "./setup";

/** Granice tej kontroli, pokazane pod symulatorem na /symulator (raport o języku 2026-12-30, P0). */
export const GRANICE_KONTROLI = "Symulator sprawdza tor na uproszczonym materiale, a uchwyt i oprawki mają przykładowe wymiary. Brak uwag nie potwierdza, że program jest bezpieczny na obrabiarce.";

const BRAK: Kolizja[] = [];
/** Najdłuższa porcja liczenia między klatkami [ms] i zwłoka po zmianie programu. */
const PORCJA = 7, ZWLOKA = 160;

/** Kontrola kolizji liczona porcjami w tle; do czasu wyniku (i dla zmienionego programu) lista jest pusta. */
export function useKolizje(program: Program, segments: Segment[], lengths: number[], setup: Setup, mode: "mill" | "lathe", on: boolean): Kolizja[] {
  const [w, setW] = useState<{ segments: Segment[]; setup: Setup; k: Kolizja[] } | null>(null);
  useEffect(() => {
    if (!on) return;
    const g = kolizje({ program, segments, lengths, setup, mode }); let id = 0;
    const krok = () => {
      const koniec = performance.now() + PORCJA;
      try { while (performance.now() < koniec) { const r = g.next(); if (r.done) { setW({ segments, setup, k: r.value }); return; } } }
      catch { setW({ segments, setup, k: BRAK }); return; } // nietypowy program nie może gasić symulatora
      id = window.setTimeout(krok, 0);
    };
    id = window.setTimeout(krok, ZWLOKA);
    return () => window.clearTimeout(id);
  }, [program, segments, lengths, setup, mode, on]);
  return on && w && w.segments === segments && w.setup === setup ? w.k : BRAK;
}

/** Kolizja, w której narzędzie stoi albo właśnie się porusza (błąd przed uwagą); null — brak. */
export const kolizjaTu = (k: Kolizja[], p: number): Kolizja | null => { const t = k.filter((x) => x.rodzaj !== "ostrze" && p >= x.od - 1e-3 && p <= x.do + 1e-3); return t.find((x) => x.level === "error") ?? t[0] ?? null; };
