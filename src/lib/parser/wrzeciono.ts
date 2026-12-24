import type { MachineState, Program, Segment } from "./types";

/*
  Obroty wrzeciona i czas ruchu z jednego rachunku: odczyty symulatora, podsumowanie programu i kapsuła czasu.
  G96 (FANUC, sterowanie stałą prędkością skrawania): n = 1000 · vc / (π · D), ograniczone przez G50 S.
  W bloku G00 obroty liczy się dla punktu końcowego ruchu, bez zmian po drodze.
*/

/** Przyjęty do czasu limit obrotów, gdy program nie ma G50 S (na maszynie: parametr sterowania). */
export const LIMIT_DOMYSLNY = 4000;

/** Stan sterowania, z którym wykonano odcinek. Linia podprogramu może być wykonana kilka razy, z różnym stanem. */
export const stateOf = (program: Program, sg: Segment | undefined): MachineState | undefined =>
  sg ? sg.st ?? program.lines[sg.line]?.state : undefined;

/** Prędkość skrawania G96 w m/min (w trybie calowym S oznacza ft/min). */
const vcMetr = (st: Pick<MachineState, "css" | "units">) => (st.css ?? 0) * (st.units === "inch" ? 0.3048 : 1);

/** Obroty z G96 na promieniu x [obr/min], przycięte do G50; null — oś bez limitu. */
export function obrotyG96(st: Pick<MachineState, "css" | "units" | "maxRpm">, x: number): number | null {
  const vc = vcMetr(st), d = 2 * Math.abs(x), max = st.maxRpm ?? Infinity;
  if (vc <= 0) return 0;
  const n = Math.min(max, d > 1e-6 ? (1000 * vc) / (Math.PI * d) : Infinity);
  return Number.isFinite(n) ? n : null;
}

export interface Obroty {
  tryb: 96 | 97;
  /** wartość zadana w programie: prędkość skrawania (G96) albo obroty (G97); null — brak S */
  zadane: number | null;
  /** obroty w tym punkcie [obr/min]; null — nie da się ich podać (brak S albo D = 0 bez limitu) */
  n: number | null;
  /** obroty stoją na limicie G50 */
  limit: boolean;
  stoi: boolean;
  /** G97 bez S: obroty przeliczone z G96 w chwili przełączenia */
  zG96: boolean;
}

/** Obroty dla promienia x w układzie programu [mm] — bez dynamiki wrzeciona. */
export function obroty(st: MachineState, x: number): Obroty {
  const stoi = st.spindleOn === "off";
  if (st.css == null) return { tryb: 97, zadane: st.spindle, n: stoi ? 0 : st.spindle, limit: false, stoi, zG96: !!st.zG96 };
  const n = obrotyG96(st, x);
  return { tryb: 96, zadane: st.css, n: stoi ? 0 : n, limit: !stoi && n !== null && n > 0 && n === st.maxRpm, stoi, zG96: false };
}

/** Średnia z max(k·|x|, b) na odcinku x0–x1: średni czas jednego obrotu przy G96 z limitem (bez całkowania numerycznego). */
function sredniCzasObrotu(x0: number, x1: number, k: number, b: number): number {
  const xb = b / k;
  const G = (x: number) => { const a = Math.abs(x); return Math.sign(x) * (a <= xb ? b * a : b * xb + (k * (a * a - xb * xb)) / 2); };
  return Math.abs(x1 - x0) < 1e-9 ? Math.max(k * Math.abs(x0), b) : (G(x1) - G(x0)) / (x1 - x0);
}

/** Czas odcinka [s] o drodze `len` przy zaprogramowanym posuwie; G00 umownie 20 m/min, obrót osi 3000 °/min. */
export function czasOdcinka(sg: Segment, st: MachineState | undefined, len: number, rapidRate = 20000): number {
  if (sg.kind === "dwell") return sg.seconds;
  const rot = sg.a ? Math.abs(sg.a.to - sg.a.from) : 0, droga = len || rot;
  if (sg.kind === "rapid") return (droga / (rot && !len ? 3000 : rapidRate)) * 60;
  const f = st?.feed ?? 200;
  if (st?.feedMode !== 95) return (droga / Math.max(1, f)) * 60;
  if (!st.css) return (droga / Math.max(1, f * (st.spindle ?? 1000))) * 60;
  // min/obr = max(π·D / (1000·vc), 1/limit)
  return (droga / f) * 60 * sredniCzasObrotu(sg.from.x, sg.to.x, (2 * Math.PI) / (1000 * vcMetr(st)), 1 / (st.maxRpm ?? LIMIT_DOMYSLNY));
}

/** Słowo T jak w programie: tokarka z numerem korektora — cztery cyfry (T0404), pozostałe dwie. */
export const slowoT = (n: number | null, mode: "mill" | "lathe") => `T${String(n ?? 0).padStart(mode === "lathe" && (n ?? 0) >= 100 ? 4 : 2, "0")}`;
