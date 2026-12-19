import { czasOdcinka, inverseFrames, obroty, segmentLength, stateOf, type Program, type Segment } from "./index";

export interface ToolStat {
  tool: number;
  seconds: number;
  cutLength: number;   // droga robocza [mm]
  rapidLength: number; // droga jałowa [mm]
  minZ: number;
  blocks: number;
}

export interface ProgramStats {
  seconds: number;
  cutLength: number;
  rapidLength: number;
  blocks: number;
  moves: number;
  arcs: number;
  cycles: number;
  bounds: { min: { x: number; y: number; z: number }; max: { x: number; y: number; z: number } };
  tools: ToolStat[];
  feeds: { min: number; max: number } | null;
  spindle: { min: number; max: number } | null;
}

/** Czas odcinka [s] — ten sam rachunek co `program.seconds` (G96 z limitem, posuw na obrót, G00 umownie 20 m/min). */
export const segSeconds = (sg: Segment, program: Program, rapidRate = 20000) => czasOdcinka(sg, stateOf(program, sg), segmentLength(sg), rapidRate);

/** Podsumowanie programu: czas, drogi, zakresy i rozbicie na narzędzia. */
export function computeStats(program: Program): ProgramStats {
  const perTool = new Map<number, ToolStat>();
  let cutLength = 0, rapidLength = 0, seconds = 0, arcs = 0;
  const feeds: number[] = [], spins: number[] = [];

  for (const sg of program.segments) {
    const len = segmentLength(sg);
    const st0 = stateOf(program, sg), t = st0?.tool ?? 1;
    const secs = segSeconds(sg, program);
    seconds += secs;
    if (sg.kind === "rapid") rapidLength += len; else if (sg.kind !== "dwell") cutLength += len;
    if (sg.kind === "arc") arcs++;
    // obroty w ruchach roboczych: przy G96 z bieżącej średnicy i limitu G50
    if (st0 && (sg.kind === "linear" || sg.kind === "arc")) for (const p of [sg.from, sg.to]) { const n = obroty(st0, inverseFrames(p, st0).x).n; if (n) spins.push(n); }

    const st = perTool.get(t) ?? { tool: t, seconds: 0, cutLength: 0, rapidLength: 0, minZ: 0, blocks: 0 };
    st.seconds += secs;
    if (sg.kind === "rapid") st.rapidLength += len; else if (sg.kind !== "dwell") st.cutLength += len;
    st.minZ = Math.min(st.minZ, sg.to.z, sg.from.z);
    perTool.set(t, st);
  }

  let blocks = 0, cycles = 0;
  for (const l of program.lines) {
    if (!l.words.length) continue;
    blocks++;
    const t = l.state.tool ?? 1;
    const st = perTool.get(t);
    if (st) st.blocks++;
    if (l.words.some((w) => w.letter === "G" && ([73, 81, 82, 83, 84, 85, 86, 89].includes(w.value) || (w.value === 76 && l.state.cycle?.code === 76)))) cycles++;
    if (l.state.feed) feeds.push(l.state.feed);
  }

  return {
    seconds, cutLength, rapidLength, blocks,
    moves: program.segments.length, arcs, cycles,
    bounds: program.bounds,
    tools: [...perTool.values()].sort((a, b) => a.tool - b.tool),
    feeds: feeds.length ? { min: Math.min(...feeds), max: Math.max(...feeds) } : null,
    spindle: spins.length ? { min: Math.round(Math.min(...spins)), max: Math.round(Math.max(...spins)) } : null,
  };
}
