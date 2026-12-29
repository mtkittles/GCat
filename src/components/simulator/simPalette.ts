/*
  Paleta kanwy 2D. Ciemny motyw: ciemne pole jak dotąd. Jasny: neutralne tło jak na stronie głównej (--sim-tlo,
  decyzja z 2026-12-29, wcześniej papier) i ciemniejsze odcienie tych samych barw, żeby linie i opisy były czytelne.
  Simulator.tsx trzyma paletę bieżącą (COLORS) i przepisuje do niej SIM_DARK albo SIM_LIGHT przy rysowaniu.
*/
export const SIM_DARK = {
  rapid: "#F59E0B",   // szybki przejazd
  linear: "#22C55E",  // ruch roboczy
  arc: "#38BDF8",     // interpolacja kołowa
  dwell: "#F97316",   // postój (G04) — bez ruchu, rysowany osobnym znacznikiem
  grid: "rgba(255,255,255,0.06)",
  axis: "rgba(255,255,255,0.22)", opis: "rgba(255,255,255,0.56)",
  tool: "#FFFFFF",
  stock: "rgba(255,255,255,0.04)",
  stockEdge: "rgba(255,255,255,0.14)",
  gridMinor: "rgba(148,163,184,0.09)", center: "rgba(255,255,255,0.35)", flat: "rgba(148,163,184,0.20)", frame: "rgba(148,163,184,0.45)",
  /** metal wałka na przekroju (r,g,b; krycie z gradientu) */
  metal: "176,186,200", latheEdge: "rgba(203,213,225,0.6)", latheEdgeIn: "rgba(203,213,225,0.25)",
  chuckFill: "rgba(100,116,139,0.55)", chuckEdge: "rgba(203,213,225,0.55)", label: "rgba(203,213,225,0.75)",
  trace: "rgba(249,115,22,0.12)", dashLight: "rgba(248,250,252,0.5)", faint: "rgba(255,255,255,0.18)",
  /** cel zadania (obszar obróbki wzorca) — fiolet toru wzorcowego, mocno przygaszony */
  refGhost: "rgba(167,139,250,0.22)", refFill: "rgba(167,139,250,0.55)", ref: "rgba(167,139,250,0.9)",
  /** protokół zadania (pakiet G): brakujący fragment wymaganego toru i tor poza wymaganym */
  devMiss: "#F87171", devOut: "rgba(248,113,113,0.85)",
  hudText: "rgba(248,250,252,0.9)", hudMuted: "rgba(148,163,184,0.85)", zero: "#F97316",
  holderFill: "rgba(120,127,138,0.6)", holderEdge: "rgba(190,197,207,0.75)", insertFill: "rgba(222,226,232,0.9)", insertEdge: "#FFFFFF", toolFill: "rgba(248,250,252,0.10)",
  probe: "rgba(90,169,240,0.9)", probeDot: "#5AA9F0", hudBg: "rgba(5,7,10,0.85)", hudBg2: "rgba(5,7,10,0.72)",
  dro0: "#F8FAFC", dro1: "#F97316", dro2: "#94A3B8", mLine: "rgba(249,115,22,0.4)", mEdge: "rgba(249,115,22,0.55)",
};
export const SIM_LIGHT: typeof SIM_DARK = {
  rapid: "#B45309", linear: "#15803D", arc: "#0369A1", dwell: "#C2410C",
  grid: "rgba(24,26,30,0.10)", axis: "rgba(24,26,30,0.55)", opis: "rgba(24,26,30,0.66)", tool: "#1C1917", stock: "rgba(24,26,30,0.05)", stockEdge: "rgba(24,26,30,0.35)",
  gridMinor: "rgba(96,102,112,0.12)", center: "rgba(24,26,30,0.45)", flat: "rgba(88,94,103,0.18)", frame: "rgba(88,94,103,0.5)",
  metal: "196,202,211", latheEdge: "rgba(24,26,30,0.6)", latheEdgeIn: "rgba(24,26,30,0.3)",
  chuckFill: "rgba(88,94,103,0.45)", chuckEdge: "rgba(24,26,30,0.55)", label: "rgba(24,26,30,0.75)",
  trace: "rgba(194,65,12,0.14)", dashLight: "rgba(24,26,30,0.5)", faint: "rgba(24,26,30,0.2)",
  refGhost: "rgba(109,40,217,0.14)", refFill: "rgba(109,40,217,0.35)", ref: "rgba(109,40,217,0.85)",
  devMiss: "#B91C1C", devOut: "rgba(185,28,28,0.8)",
  hudText: "#1C1917", hudMuted: "#57534E", zero: "#C2410C",
  holderFill: "rgba(120,127,138,0.55)", holderEdge: "rgba(24,26,30,0.6)", insertFill: "rgba(243,245,248,0.95)", insertEdge: "#3A3F47", toolFill: "rgba(24,26,30,0.06)",
  probe: "rgba(29,78,216,0.85)", probeDot: "#1D4ED8", hudBg: "rgba(255,255,255,0.94)", hudBg2: "rgba(255,255,255,0.88)",
  dro0: "#1C1917", dro1: "#C2410C", dro2: "#57534E", mLine: "rgba(194,65,12,0.5)", mEdge: "rgba(194,65,12,0.6)",
};
