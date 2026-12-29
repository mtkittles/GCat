/* Kontrola kolizji programu z treści, z takim samym półfabrykatem, tabelą narzędzi i torem jak w symulatorze. */
import { applyCompensation } from "@/components/simulator/compensation";
import { isCyl } from "@/components/simulator/cylinder";
import { kolizjeOdRazu, type Kolizja } from "@/components/simulator/kolizje";
import { isMultiAxis, toPartFrame } from "@/components/simulator/multiaxis";
import { defaultSetup, withProgramTools, type Setup, type Stock, type Tool } from "@/components/simulator/setup";
import { detectKin, playLength, type Program } from "@/lib/parser";

export function kontrola(program: Program, p: { src: string; mode: "mill" | "lathe"; stock?: Partial<Stock>; tools?: Record<number, Tool> }): Kolizja[] {
  const d = defaultSetup(p.mode), uzyte = new Set<number>(), opisy: Record<number, string> = {};
  for (const l of program.lines) for (const w of l.words) if (w.letter === "T") { const t = Math.floor(w.value); uzyte.add(t); if (l.comment && !opisy[t]) opisy[t] = l.comment; }
  const baza: Setup = { tools: p.tools ?? d.tools, stock: { ...d.stock, ...(p.stock ?? {}), auto: !p.stock } }, setup = withProgramTools(baza, [...uzyte].filter((n) => n > 0), p.mode, opisy);
  const piec = p.mode === "mill" && !isCyl(setup, p.mode) && isMultiAxis(program), c = applyCompensation(program, setup, p.mode);
  const segments = piec ? toPartFrame(program.segments, detectKin(p.src)) : c.active ? c.segments : program.segments;
  return kolizjeOdRazu({ program, segments, lengths: segments.map(playLength), setup, mode: p.mode });
}
