import { arcParams, pointAt, stateOf, type Program, type Segment } from "@/lib/parser";
import { toolOf, type Setup } from "./setup";

/*
  Miejsca gwintów na widoku 3D frezarki (bez three.js, żeby dało się testować).
  Gwintownik: oś otworu to punkt toru, promień to promień narzędzia.
  Frez do gwintów: oś otworu to środek pełnego obiegu, promień to promień toru + promień freza.
  Dojazdy, łuki wejścia i wyjścia oraz obieg od zewnątrz (gwint na czopie) nie dają gwintu w otworze.
*/
export type ThreadHole = { x: number; y: number; top: number; bottom: number; pitch: number; r: number };
type Luk = Extract<Segment, { kind: "arc" }>;

const PELNY = 2 * Math.PI - 0.02;
const blisko = (a: number, b: number, tol = 0.05) => Math.abs(a - b) < tol;

/** Dla każdego odcinka: łuk należy do pełnego obiegu otworu (kolejne łuki o wspólnym środku i promieniu, wejście od środka). */
type Obieg = null | { x: number; y: number; R: number };
const pamiec = new WeakMap<Segment[], Obieg[]>(); // liczone raz na program, nie w każdej klatce
function obiegi(seg: Segment[]): Obieg[] {
  const juz = pamiec.get(seg);
  if (juz) return juz;
  const out: Obieg[] = seg.map(() => null);
  for (let i = 0; i < seg.length;) {
    const a = seg[i];
    if (a.kind !== "arc" || a.plane !== 17) { i++; continue; }
    const { r: R } = arcParams(a), { x, y } = a.center;
    let j = i, kat = 0;
    for (; j < seg.length; j++) {
      const b = seg[j] as Luk;
      if (b.kind !== "arc" || b.plane !== 17 || b.cw !== a.cw || !blisko(b.center.x, x) || !blisko(b.center.y, y) || !blisko(arcParams(b).r, R)) break;
      kat += Math.abs(arcParams(b).sweep);
    }
    // skąd frez wszedł na okrąg: połowa odcinka przed obiegiem leży w środku (otwór) albo na zewnątrz (czop)
    const przed = i > 0 ? pointAt(seg[i - 1], 0.5) : { x, y };
    if (kat >= PELNY && Math.hypot(przed.x - x, przed.y - y) < R + 1e-6) for (let k = i; k < j; k++) out[k] = { x, y, R };
    i = j;
  }
  pamiec.set(seg, out);
  return out;
}

export function threadHoles(program: Program, lengths: number[], progress: number, setup: Setup, mode: "mill" | "lathe"): ThreadHole[] {
  const holes: ThreadHole[] = [];
  const ob = obiegi(program.segments);
  let acc = 0;
  program.segments.forEach((sg, i) => {
    const len = lengths[i];
    const done = Math.min(1, Math.max(0, (progress - acc) / (len || 1)));
    acc += len;
    if (done <= 0 || sg.kind === "rapid") return;
    const t = toolOf(setup, stateOf(program, sg)?.tool ?? null, mode);
    if (t.kind !== "tap" && t.kind !== "threadmill") return;
    const frez = t.kind === "threadmill", o = ob[i];
    if (frez && !o) return;
    const p = pointAt(sg, done);
    const zw = frez ? Math.min(p.z, sg.from.z) : p.z; // frez idzie zwykle w górę, więc liczy się też początek zwoju
    if (zw >= 0) return;
    const x = frez ? o!.x : p.x, y = frez ? o!.y : p.y, r = Math.max(0.4, t.d / 2 + (frez ? o!.R : 0));
    const key = holes.find((h) => Math.abs(h.x - x) < 0.6 && Math.abs(h.y - y) < 0.6);
    if (key) { key.bottom = Math.min(key.bottom, zw); if (frez) key.r = Math.max(key.r, r); }
    else holes.push({ x, y, top: 0, bottom: zw, pitch: Math.max(0.3, Number.isFinite(t.flutes) ? Math.min(12, Math.max(0.2, t.flutes)) : 1.5), r });
  });
  return holes;
}
