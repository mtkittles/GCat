export interface MaterialPreset {
  id: string; name: string; group: "P" | "M" | "K" | "N" | "S" | "H";
  vcMill: [number, number];  // zakres Vc dla frezowania węglikiem z powłoką [m/min]
  vcTurn: [number, number];  // toczenie płytką z węglika powlekanego
  vcDrill: [number, number] | null; // wiertło pełnowęglikowe IC908; null — tabela nie podaje Vc (E5: liczby bez źródła usunięte)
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
  /* Vc ze źródłem ISCAR (V3.5b1–b3), grupy materiałowe VDI 3323:
     frezowanie — karta 4557 (P, M, K) i tabela frezów pełnowęglikowych, katalog frezowania 2021 s. 86 (N);
     toczenie — gatunki IC8250 (P), IC6025 (M), IC5010 (K, płytka TNMG 160408-GN), IC20 (N, płytka TCMW 16T308), IC806 (S, H);
     wiercenie — wiertło pełnowęglikowe IC908 ⌀3–20 (katalog gwintowania 2023, s. 431).
     16MnCr5: wiercenie z grupy 7 (grupa 6 nieczytelna). Duplex: ISCAR łączy go ze stalą austenityczną (grupa 14).
     GJS-500 wiercenie: grupa 18 (wartość w wyciągu stoi między grupami 18 i 19).
     S i H (V3.5b3): frezowanie karta 4557, toczenie IC806 (CNGG 120408-PP), wiercenie IC908 (grupy 37 i 38).
     Bez danych: wiercenie mosiądzu, miedzi i Inconelu (IC908 nie podaje Vc dla grup 26–28 i 31–35) — vcDrill: null
     (raport 01–09, 09.01: wcześniejsze liczby 110–242, 88–198 i 11–26 nie miały źródła). */
  { id: "s235", name: "Stal konstrukcyjna S235 / St3", group: "P", vcMill: [210, 300], vcTurn: [250, 380], vcDrill: [80, 120], fz: [0.04, 0.12], fTurn: [0.15, 0.4], kc1: 1350, mc: 0.21, iscar: 1 },
  { id: "c45", name: "Stal C45 (1.0503)", group: "P", vcMill: [200, 250], vcTurn: [240, 340], vcDrill: [80, 110], fz: [0.04, 0.1], fTurn: [0.15, 0.35], kc1: 1500, mc: 0.22, iscar: 2 },
  { id: "42crmo4", name: "Stal stopowa 42CrMo4 ulepszana", group: "P", vcMill: [130, 200], vcTurn: [190, 260], vcDrill: [60, 80], fz: [0.03, 0.08], fTurn: [0.12, 0.3], kc1: 1725, mc: 0.24, iscar: 8 },
  { id: "16mncr5", name: "Stal do nawęglania 16MnCr5", group: "P", vcMill: [160, 240], vcTurn: [170, 300], vcDrill: [70, 90], fz: [0.04, 0.1], fTurn: [0.15, 0.35], kc1: 1775, mc: 0.24, iscar: 6 },
  { id: "304", name: "Stal nierdzewna 1.4301 (304)", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.08], fTurn: [0.12, 0.3], kc1: 2150, mc: 0.2, iscar: 14, note: "Umacnia się pod ostrzem (Mitsubishi Materials); przy toczeniu zawsze chłodziwo (Sandvik Coromant)." },
  { id: "316", name: "Stal nierdzewna 1.4404 (316L)", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.07], fTurn: [0.1, 0.28], kc1: 2150, mc: 0.2, iscar: 14 },
  { id: "duplex", name: "Stal duplex 1.4462", group: "M", vcMill: [60, 110], vcTurn: [120, 180], vcDrill: [25, 75], fz: [0.03, 0.06], fTurn: [0.1, 0.25], kc1: 2150, mc: 0.2, iscar: 14 },
  { id: "gg25", name: "Żeliwo szare GJL-250", group: "K", vcMill: [150, 265], vcTurn: [140, 500], vcDrill: [75, 90], fz: [0.06, 0.2], fTurn: [0.2, 0.5], kc1: 1350, mc: 0.28, iscar: 16, note: "Według ISCAR chłodzenie na mokro daje szok termiczny, który skraca trwałość ostrza." },
  { id: "ggg50", name: "Żeliwo sferoidalne GJS-500", group: "K", vcMill: [90, 150], vcTurn: [140, 500], vcDrill: [65, 80], fz: [0.05, 0.15], fTurn: [0.18, 0.45], kc1: 1350, mc: 0.28, iscar: 18 },
  { id: "alsi", name: "Aluminium AlSi (odlewnicze)", group: "N", vcMill: [700, 800], vcTurn: [300, 1000], vcDrill: [70, 300], fz: [0.06, 0.2], fTurn: [0.1, 0.4], kc1: 700, mc: 0.25, iscar: 23 },
  { id: "al6061", name: "Aluminium 6061 / AW-6082", group: "N", vcMill: [800, 900], vcTurn: [300, 1000], vcDrill: [70, 200], fz: [0.08, 0.25], fTurn: [0.1, 0.45], kc1: 800, mc: 0.25, iscar: 22, note: "Obroty z tabeli Vc często przekraczają limit wrzeciona — sprawdź maksymalne obroty maszyny i narzędzia." },
  { id: "brass", name: "Mosiądz CuZn39Pb3", group: "N", vcMill: [400, 450], vcTurn: [250, 600], vcDrill: null, fz: [0.05, 0.18], fTurn: [0.1, 0.4], kc1: 700, mc: 0.27, iscar: 26 },
  { id: "copper", name: "Miedź Cu-ETP", group: "N", vcMill: [500, 550], vcTurn: [150, 300], vcDrill: null, fz: [0.05, 0.15], fTurn: [0.1, 0.35], kc1: 700, mc: 0.27, iscar: 28 },
  { id: "ti64", name: "Tytan Ti-6Al-4V", group: "S", vcMill: [60, 90], vcTurn: [50, 100], vcDrill: [15, 35], fz: [0.03, 0.08], fTurn: [0.1, 0.25], kc1: 2110, mc: 0.22, iscar: 37, note: "Według Mitsubishi Materials ciepło zostaje w ostrzu, bo materiał słabo je przewodzi." },
  { id: "inconel", name: "Inconel 718", group: "S", vcMill: [20, 35], vcTurn: [30, 40], vcDrill: null, fz: [0.02, 0.06], fTurn: [0.08, 0.2], kc1: 3300, mc: 0.24, iscar: 34, note: "Umacnia się podczas skrawania (Sandvik Coromant)." },
  { id: "hardened", name: "Stal hartowana 45–55 HRC", group: "H", vcMill: [40, 80], vcTurn: [20, 80], vcDrill: [40, 70], fz: [0.02, 0.06], fTurn: [0.05, 0.15], kc1: 4600, iscar: 38, note: "ISCAR: węglik do 45 HRC, ceramika 45–60 HRC, PCBN 55–70 HRC." },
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
