/*
  Obroty na podglądzie 3D (paczka 2 symulatora, 2026-12-29). Kierunek i to, czy wrzeciono się kręci, biorą się ze stanu programu:
  M03, M04, M05, S albo G96, postój w G76 i G86, nawrót w G84. Tempo jest zwolnione, bo prawdziwych obrotów ekran nie pokaże
  (przy 60 klatkach na sekundę frez wyglądałby, jakby stał albo kręcił się wstecz), ale większe S zawsze kręci się szybciej.
*/
import { LIMIT_DOMYSLNY, obroty, stateOf, type Program, type Segment } from "@/lib/parser";

export interface Obrot { /** 1 — M03, −1 — M04, 0 — stoi */ znak: -1 | 0 | 1; n: number }
const STOI: Obrot = { znak: 0, n: 0 };

/** Obroty na odcinku `sg` przy promieniu x [mm]. */
export function obrotPrzy(program: Program, sg: Segment | null | undefined, x: number): Obrot {
  const st = sg && stateOf(program, sg); if (!sg || !st || st.spindleOn === "off") return STOI;
  if (sg.kind !== "dwell" && sg.wrz) return STOI;
  const o = obroty(st, x), n = o.n ?? (st.css != null ? st.maxRpm ?? LIMIT_DOMYSLNY : 0); if (!(n > 0)) return STOI;
  // G84 (też G74 na frezarce): po dojściu do dna gwintownik wykręca się na odwrotnych obrotach
  const nawrot = st.cycle?.code === 84 && sg.kind === "linear" && sg.to.z > sg.from.z + 1e-9;
  const zn = st.spindleOn === "cw" ? 1 : -1;
  return { znak: (nawrot ? -zn : zn) as 1 | -1, n };
}

/** Obroty, z którymi pracuje każde narzędzie: z pierwszego ruchu roboczego. Na tokarce decydują o tym, w którą stronę patrzy płytka. */
export function kierunkiNarzedzi(program: Program): Map<number | null, "cw" | "ccw"> {
  const m = new Map<number | null, "cw" | "ccw">();
  for (const sg of program.segments) { if (sg.kind === "rapid" || sg.kind === "dwell") continue; const st = stateOf(program, sg); if (st && st.spindleOn !== "off" && !m.has(st.tool)) m.set(st.tool, st.spindleOn); }
  return m;
}

/** Tempo na podglądzie [obroty na sekundę] dla n [obr/min]; przy wielu ostrzach wolniej, żeby kolejne klatki dało się połączyć w ruch. */
export function tempo(n: number, z = 1): number { return n > 0 ? Math.min(3.2, 1.5 * Math.sqrt(n / 1000)) * Math.min(1, 4 / Math.max(1, z)) : 0; }

/** Wrzeciono z rozpędem: krótko przyspiesza, szybciej staje. `omega` w radianach na sekundę, `kat` skumulowany. */
export class Naped {
  omega = 0; kat = 0;
  /** true — wrzeciono się obróciło, trzeba narysować klatkę */
  krok(dt: number, cel: number): boolean {
    if (!this.omega && !cel) return false;
    this.omega += (cel - this.omega) * (1 - Math.exp(-dt / (cel ? 0.16 : 0.09)));
    if (!cel && Math.abs(this.omega) < 0.25) this.omega = 0;
    this.kat = (this.kat + this.omega * dt) % (Math.PI * 2);
    return true;
  }
}
