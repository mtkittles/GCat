"use client";
/*
  Motyw podglądów symulatora. Od 2026-12-29 widok 2D i scena 3D stoją na tym samym neutralnym tle co modele strony głównej
  (--sim-tlo w globals.css); rysunki w treści zostają na papierze. W jasnym motywie linie, opisy i kolory ruchu przechodzą
  na ciemniejsze odcienie, żeby nie zlewały się z tłem (kontrast linii ≥ 3:1).
  Motyw strony to atrybut data-theme na <html> (lib/ui/prefs.ts); kanwy czytają go w chwili rysowania.
*/
import { useEffect, useState } from "react";

/** Najciemniejsze miejsce jasnego tła symulatora (środek --sim-tlo: 7% --ink na --card); do kontroli kontrastu. */
export const TLO_JASNE = "#EFEFEF";

export function isLight(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.theme === "light";
}

/** Bieżący motyw jako stan Reacta — zmiana motywu przerysowuje kanwy (2D) albo przebudowuje scenę (3D). */
export function useLightTheme(): boolean {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const read = () => setLight(isLight());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return light;
}

/**
 * Kolor opisu albo linii na jasnym tle: jasne odcienie z ciemnej sceny (pastelowe osie, żółty pomiar)
 * zamienione na ciemniejsze tej samej barwy. W ciemnym motywie bez zmian.
 */
const NA_JASNYM: Record<string, string> = {
  "#F59E0B": "#B45309", "#22C55E": "#15803D", "#38BDF8": "#0369A1", "#F97316": "#C2410C",
  "#EF4444": "#B91C1C", "#FCA5A5": "#B91C1C", "#86EFAC": "#15803D", "#7DD3FC": "#0369A1",
  "#FBBF24": "#A16207", "#FACC15": "#A16207", "#A78BFA": "#6D28D9", "#F9A8D4": "#BE185D",
  "#67E8F9": "#0E7490", "#5AA9F0": "#1D4ED8", "#94A3B8": "#575B63",
};
export function ink(hex: string, light = isLight()): string {
  return light ? NA_JASNYM[hex.toUpperCase()] ?? hex : hex;
}
