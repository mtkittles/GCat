"use client";
/*
  Sterowanie przekrojem na podglądzie 3D (paczka 3 symulatora): płytka i 5 osi — oś cięcia, suwak położenia i „Przez narzędzie”,
  wałek i 4. oś — kąt wycinka. Suwak ten sam co w grafikach (components/sterowanie.tsx).
*/
import { useId, useMemo, useState } from "react";
import { PrzelacznikZnak } from "@/components/Przelacznik";
import { Suwak } from "@/components/sterowanie";
import { arcParams, type Program } from "@/lib/parser";
import { isCyl } from "./cylinder";
import type { SimMode } from "./Simulator";
import { stockBoxes } from "./pieces";
import type { Przekroj } from "./przekroj3d";
import type { Setup } from "./setup";
import { miejsce } from "./odczyt";

type Os = "x" | "y";
const KROK = 0.5, pol = (v: number) => Math.round(v / KROK) * KROK;

/** Osie otworów i pełnych okręgów programu: suwak zatrzymuje się na nich, żeby cięcie szło przez środek otworu. */
export function osieOtworow(program: Program): Record<Os, number[]> {
  const x = new Set<number>(), y = new Set<number>(), d = (s: Set<number>, v: number) => s.add(Math.round(v * 1000) / 1000);
  for (const sg of program.segments) {
    if (sg.kind === "linear" && sg.to.z < sg.from.z - 0.5 && Math.hypot(sg.to.x - sg.from.x, sg.to.y - sg.from.y) < 1e-6) { d(x, sg.from.x); d(y, sg.from.y); }
    else if (sg.kind === "arc" && sg.plane === 17 && Math.abs(arcParams(sg).sweep) > 6.2) { d(x, sg.center.x); d(y, sg.center.y); }
  }
  return { x: [...x], y: [...y] };
}
/** Przeciągany suwak dosuwa się do osi otworu, gdy jest bliżej niż 1% zakresu; pojedynczy krok przyciskiem nie. */
export function dosun(v: number, stare: number, osie: number[], zakres: number): number {
  if (Math.abs(v - stare) <= KROK * 1.5) return v;
  const o = osie.reduce((a, q) => (Math.abs(q - v) < Math.abs(a - v) ? q : a), Infinity);
  return Math.abs(o - v) <= zakres * 0.01 ? o : v;
}

export function usePrzekroj(program: Program, lengths: number[], progress: number, setup: Setup, mode: SimMode, multi: boolean) {
  const [on, setOn] = useState(false), [os, setOs] = useState<Os>("y"), [poz, setPoz] = useState<Record<Os, number | null>>({ x: null, y: null }), [narz, setNarz] = useState(false), [kat, setKat] = useState(90);
  const wycinek = mode === "lathe" || isCyl(setup, mode);
  const zakres = useMemo(() => {
    const b = program.bounds, dl = Math.max(b.max.x - b.min.x, b.max.z - b.min.z, 2 * b.max.x, 20);
    if (wycinek) return { x: [0, 1], y: [0, 1], dl: mode === "lathe" ? Math.min(dl, 120) : Math.max(setup.stock.len, setup.stock.d) } as const;
    const cut = program.segments.filter((s) => s.kind !== "rapid" && s.kind !== "dwell"), k = stockBoxes(program, cut.length ? cut : program.segments, setup);
    if (!k.length) return { x: [-25, 25], y: [-25, 25], dl: 50 } as const;
    const x = [Math.min(...k.map((q) => q.x0)), Math.max(...k.map((q) => q.x1))] as const, y = [Math.min(...k.map((q) => q.y0)), Math.max(...k.map((q) => q.y1))] as const;
    return { x, y, dl: Math.max(x[1] - x[0], y[1] - y[0]) };
  }, [program, setup, mode, wycinek]);
  const osie = useMemo(() => (multi || wycinek ? { x: [], y: [] } : osieOtworow(program)), [program, multi, wycinek]);
  const [lo, hi] = zakres[os], srodek = pol((lo + hi) / 2), reczne = poz[os];
  /** Położenie narzędzia, a gdy stoi poza detalem: ostatnie nad nim. */
  const zaNarzedziem = useMemo(() => {
    if (!on || !narz || wycinek) return null;
    const total = lengths.reduce((a, b) => a + b, 0), { i, pos } = miejsce(program.segments, lengths, progress, total), wSrodku = (v: number) => v > lo + 0.2 && v < hi - 0.2;
    if (wSrodku(pos[os])) return pos[os];
    for (let k = Math.min(i, program.segments.length - 1); k >= 0; k--) { const v = program.segments[k].from[os]; if (wSrodku(v)) return v; }
    return null;
  }, [on, narz, wycinek, program, lengths, progress, os, lo, hi]);
  const p = zaNarzedziem ?? (reczne !== null && reczne > lo && reczne < hi ? reczne : srodek);
  const stan = useMemo<Przekroj | null>(() => (!on ? null : wycinek ? { rodzaj: "wycinek", kat } : { rodzaj: "plaszczyzna", os, poz: p }), [on, wycinek, kat, os, p]);
  return {
    on, przelacz: () => setOn((v) => !v), stan, wycinek, os, lo, hi, p, kat, setKat, narz, podzialka: Math.min(6, Math.max(1.2, zakres.dl / (multi ? 15 : 30))) /* ze stołem 4 i 5 osi detal zajmuje mniejszą część ekranu */,
    setOs: (o: Os) => setOs(o), setNarz,
    setP: (v: number) => { const c = dosun(v, p, osie[os], hi - lo); setNarz(false); setPoz((q) => ({ ...q, [os]: c })); },
  };
}

export function PasekPrzekroju({ p }: { p: ReturnType<typeof usePrzekroj> }) {
  const id = useId(), mm = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");
  return (
    <div className={`prz-pasek${p.wycinek ? " is-wal" : ""}`} role="group" aria-label="Przekrój detalu">
      {!p.wycinek && (
        <div className="prz-g">
          <div className="segmented prz-os" role="group" aria-label="Kierunek cięcia">
            {(["x", "y"] as const).map((o) => <button key={o} type="button" aria-pressed={p.os === o} onClick={() => p.setOs(o)} title={o === "x" ? "Płaszczyzna w poprzek osi X" : "Płaszczyzna w poprzek osi Y"}>{o.toUpperCase()}</button>)}
          </div>
          <button type="button" className="prz-n" role="switch" aria-checked={p.narz} onClick={() => p.setNarz(!p.narz)}>Przez narzędzie<PrzelacznikZnak on={p.narz} maly /></button>
        </div>
      )}
      {p.wycinek
        ? <Suwak id={id} n="Wycinek" min={0} max={180} step={5} v={p.kat} set={p.setKat} txt={`${p.kat}°`} />
        : <Suwak id={id} n="Cięcie w" sym={p.os.toUpperCase()} min={p.lo + KROK} max={p.hi - KROK} step={KROK} v={p.p} set={p.setP} txt={`${mm(p.p)} mm`} />}
    </div>
  );
}
