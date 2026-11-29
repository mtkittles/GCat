export interface MaterialPreset {
  id: string; name: string; group: "P" | "M" | "K" | "N" | "S" | "H";
  vcMill: [number, number];  // zakres Vc dla frezowania węglikiem z powłoką [m/min]
  vcTurn: [number, number];  // toczenie płytką z węglika powlekanego
  vcDrill: [number, number]; // wiertło pełnowęglikowe z powłoką (od V3.5b1; wcześniej wartości dla HSS)
  fz: [number, number];      // posuw na ostrze dla freza ⌀10 [mm]
  fTurn: [number, number];   // posuw na obrót przy toczeniu [mm/obr]
  kc1: number;               // właściwa siła skrawania kc1 dla wióra 1 mm [N/mm²] — tabela ISCAR (DIN/ISO 513, VDI 3323)
  mc?: number;               // wykładnik mc z tej samej tabeli; brak = tabela go nie podaje (grupa H)
  iscar: number;             // numer grupy materiałowej w tabeli ISCAR
  note?: string;
}

export const GROUPS: Record<string, string> = {
  P: "Stal", M: "Stal nierdzewna", K: "Żeliwo", N: "Metale nieżelazne", S: "Stopy trudnoobrabialne", H: "Materiały twarde",
};

export const MATERIALS: MaterialPreset[] = [
  /* Vc grup P i M (V3.5b1) — ISCAR: frezowanie karta 4557 (zalecane początkowe parametry, grupy VDI 3323),
     toczenie gatunek IC8250 (P) i IC6025 (M), wiercenie wiertło pełnowęglikowe IC908 ⌀3–20.
     16MnCr5: wiercenie z grupy 7 (grupa 6 nieczytelna w wyciągu). Duplex: ISCAR łączy go ze stalą austenityczną (grupa 14).
     Pozostałe grupy: zakresy bez źródła, do zastąpienia w V3.5b2 i V3.5b3 (vcDrill = dawne wartości HSS × 2,2). */
  { id: "s235", name: "Stal konstrukcyjna S235 / St3", group: "P", vcMill: [210, 300], vcTurn: [250, 380], vcDrill: [80, 120], fz: [0.04, 0.12], fTurn: [0.15, 0.4], kc1: 1350, mc: 0.21, iscar: 1 },
  { id: "c45", name: "Stal C45 (1.0503)", group: "P", vcMill: [200, 250], vcTurn: [240, 340], vcDrill: [80, 110], fz: [0.04, 0.1], fTurn: [0.15, 0.35], kc1: 1500, mc: 0.22, iscar: 2 },
  { id: "42crmo4", name: "Stal stopowa 42CrMo4 ulepszana", group: "P", vcMill: [130, 200], vcTurn: [190, 260], vcDrill: [60, 80], fz: [0.03, 0.08], fTurn: [0.12, 0.3], kc1: 1725, mc: 0.24, iscar: 8 },
  { id: "16mncr5", name: "Stal do nawęglania 16MnCr5", group: "P", vcMill: [160, 240], vcTurn: [170, 300], vcDrill: [70, 90], fz: [0.04, 0.1], fTurn: [0.15, 0.35], kc1: 1775, mc: 0.24, iscar: 6 },
  { id: "304", name: "Stal nierdzewna 1.4301 (304)", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.08], fTurn: [0.12, 0.3], kc1: 2150, mc: 0.2, iscar: 14, note: "Skłonna do umocnienia — nie schodź poniżej zakresu i nie pracuj bez chłodzenia." },
  { id: "316", name: "Stal nierdzewna 1.4404 (316L)", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.07], fTurn: [0.1, 0.28], kc1: 2150, mc: 0.2, iscar: 14 },
  { id: "duplex", name: "Stal duplex 1.4462", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.06], fTurn: [0.1, 0.25], kc1: 2150, mc: 0.2, iscar: 14 },
  { id: "gg25", name: "Żeliwo szare GJL-250", group: "K", vcMill: [150, 300], vcTurn: [180, 350], vcDrill: [66, 132], fz: [0.06, 0.2], fTurn: [0.2, 0.5], kc1: 1350, mc: 0.28, iscar: 16, note: "Zwykle na sucho — przerywane chłodzenie węglika powoduje mikropęknięcia." },
  { id: "ggg50", name: "Żeliwo sferoidalne GJS-500", group: "K", vcMill: [110, 220], vcTurn: [140, 260], vcDrill: [48, 88], fz: [0.05, 0.15], fTurn: [0.18, 0.45], kc1: 1350, mc: 0.28, iscar: 18 },
  { id: "alsi", name: "Aluminium AlSi (odlewnicze)", group: "N", vcMill: [300, 800], vcTurn: [350, 900], vcDrill: [132, 308], fz: [0.06, 0.2], fTurn: [0.1, 0.4], kc1: 700, mc: 0.25, iscar: 23 },
  { id: "al6061", name: "Aluminium 6061 / AW-6082", group: "N", vcMill: [400, 1000], vcTurn: [450, 1000], vcDrill: [154, 352], fz: [0.08, 0.25], fTurn: [0.1, 0.45], kc1: 800, mc: 0.25, iscar: 22, note: "Ograniczeniem są zwykle obroty wrzeciona, nie materiał." },
  { id: "brass", name: "Mosiądz CuZn39Pb3", group: "N", vcMill: [200, 500], vcTurn: [250, 600], vcDrill: [110, 242], fz: [0.05, 0.18], fTurn: [0.1, 0.4], kc1: 700, mc: 0.27, iscar: 26 },
  { id: "copper", name: "Miedź Cu-ETP", group: "N", vcMill: [150, 400], vcTurn: [180, 450], vcDrill: [88, 198], fz: [0.05, 0.15], fTurn: [0.1, 0.35], kc1: 700, mc: 0.27, iscar: 28 },
  { id: "ti64", name: "Tytan Ti-6Al-4V", group: "S", vcMill: [35, 70], vcTurn: [40, 80], vcDrill: [18, 40], fz: [0.03, 0.08], fTurn: [0.1, 0.25], kc1: 2110, mc: 0.22, iscar: 37, note: "Niska przewodność cieplna — ciepło zostaje w ostrzu. Chłodzenie obfite, posuw nie za mały." },
  { id: "inconel", name: "Inconel 718", group: "S", vcMill: [20, 45], vcTurn: [25, 55], vcDrill: [11, 26], fz: [0.02, 0.06], fTurn: [0.08, 0.2], kc1: 3300, mc: 0.24, iscar: 34, note: "Silne umocnienie. Stały posuw, ostrze zawsze pod materiałem." },
  { id: "hardened", name: "Stal hartowana 45–55 HRC", group: "H", vcMill: [40, 90], vcTurn: [60, 140], vcDrill: [11, 26], fz: [0.02, 0.06], fTurn: [0.05, 0.15], kc1: 4600, iscar: 38, note: "Płytki CBN lub ceramika; węglik tylko przy małym naddatku." },
];

/** Średnia grubość wióra hm [mm] przy frezowaniu bokiem frezem 90° (Tungaloy: hm = fz · 2 · (ae/Dc) / φ, φ — kąt przyporu w radianach). */
export function hmMill(fz: number, ae: number, d: number): number {
  const r = Math.min(Math.max(ae / d, 0), 1), phi = Math.acos(1 - 2 * r);
  return phi > 0 ? (fz * 2 * r) / phi : 0;
}
/** Grubość wióra przy toczeniu [mm]: hm = fn · sin κr (Sandvik Coromant); kalkulator przyjmuje κr = 90°. */
export const hmTurn = (f: number, kr = 90) => f * Math.sin((kr * Math.PI) / 180);
/** Grubość wióra przy wierceniu [mm]: fz · sin κr, fz = fn / 2 (Sandvik Coromant); κr = 70° dla kąta wierzchołkowego 140°. */
export const hmDrill = (f: number, kr = 70) => (f / 2) * Math.sin((kr * Math.PI) / 180);
/** Właściwa siła skrawania kc = kc1 · hm^(−mc) dla ostrza o kącie natarcia 0° (Sandvik Coromant). Bez mc w tabeli — kc1. */
export const kcOf = (m: Pick<MaterialPreset, "kc1" | "mc">, hm: number) => (m.mc && hm > 0 ? m.kc1 * hm ** -m.mc : m.kc1);

/** Współczynnik korekcyjny Vc dla materiału narzędzia. */
export const TOOL_MATERIAL: { id: string; name: string; f: number }[] = [
  { id: "hss", name: "HSS (stal szybkotnąca)", f: 0.35 },
  { id: "hsscо", name: "HSS-Co (kobaltowa)", f: 0.45 },
  { id: "carbide", name: "Węglik z powłoką", f: 1 },
  { id: "carbide_un", name: "Węglik bez powłoki", f: 0.75 },
  { id: "cermet", name: "Cermet", f: 1.25 },
  { id: "ceramic", name: "Ceramika", f: 3 },
];

/** Gwinty metryczne podstawowe: [skok, otwór pod gwintownik, średnica pod gwint zewnętrzny] */
export const THREADS: { name: string; pitch: number; drill: number; outer: number }[] = [
  { name: "M3", pitch: 0.5, drill: 2.5, outer: 2.9 },
  { name: "M4", pitch: 0.7, drill: 3.3, outer: 3.9 },
  { name: "M5", pitch: 0.8, drill: 4.2, outer: 4.9 },
  { name: "M6", pitch: 1.0, drill: 5.0, outer: 5.9 },
  { name: "M8", pitch: 1.25, drill: 6.8, outer: 7.9 },
  { name: "M10", pitch: 1.5, drill: 8.5, outer: 9.85 },
  { name: "M12", pitch: 1.75, drill: 10.2, outer: 11.85 },
  { name: "M14", pitch: 2.0, drill: 12.0, outer: 13.85 },
  { name: "M16", pitch: 2.0, drill: 14.0, outer: 15.85 },
  { name: "M20", pitch: 2.5, drill: 17.5, outer: 19.8 },
  { name: "M24", pitch: 3.0, drill: 21.0, outer: 23.8 },
  { name: "M30", pitch: 3.5, drill: 26.5, outer: 29.8 },
];

export const mid = (r: [number, number]) => (r[0] + r[1]) / 2;
