"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent as RPointer } from "react";
import { chwytModelu } from "@/lib/ui/chwyt";
import { useTheme } from "@/lib/ui/prefs";
import { nowyModel, stanNarzedzia, WIDOK_FREZ, WIDOK_TOK, type Klatka3D, type Kolory, type Model3D } from "./bryla3d";
import type { HDetal } from "./heroData";

/** Kolory ruchu i akcentu z motywu strony, do rysowania na płótnie. */
export function koloryPlotna(el: Element, jasny: boolean): Kolory {
  const cs = getComputedStyle(el), v = (n: string) => cs.getPropertyValue(n).trim();
  return { g0: v("--pv-g0") || v("--path-g00"), g1: v("--pv-g1") || v("--path-g01"), g2: v("--pv-g2") || v("--path-g02"), akcent: v("--accent"), jasny };
}

/*
  Model obróbki na płótnie sterowany z zewnątrz ruchem `seg` i jego częścią `f` (droga detalu, okno programu). Ten sam wygląd co pokaz
  na pierwszym ekranie. Model można obrócić palcem, myszą i strzałkami; ruch w pionie przewija stronę (chwytModelu).
*/
export default function BrylaPlotno({ d, seg, f, gra, goraca = null, label, className = "" }: { d: HDetal; seg: number; f: number; gra: boolean; goraca?: number | null; label: string; className?: string }) {
  const plotno = useRef<HTMLCanvasElement>(null), model = useRef<Model3D | null>(null), motyw = useTheme();
  const s = useRef({ ...(d.mode === "lathe" ? WIDOK_TOK : WIDOK_FREZ), W: 0, H: 0, blisko: false, obrot: 0, t: 0, kol: null as Kolory | null, trzyma: false, x: 0, y: 0 });
  const stan = useRef({ seg, f, gra, goraca });

  const rysuj = useCallback(() => {
    const c = plotno.current, ctx = c?.getContext("2d"), q = s.current; if (!c || !ctx || !q.W || !q.kol || !q.blisko) return;
    const { seg, f, gra, goraca } = stan.current, teraz = performance.now(); if (gra) q.obrot -= Math.min(0.05, (teraz - q.t) / 1000) * 15; q.t = teraz;
    model.current ??= nowyModel(d); model.current.wytnij(seg, f);
    const k: Klatka3D = { st: stanNarzedzia(d, seg, f, q.obrot, 1, gra || f < 1), kol: q.kol, tor: 1, goraca };
    model.current.rysuj(ctx, q.W, q.H, c.width / q.W, q, k);
  }, [d]);

  useEffect(() => {
    const c = plotno.current; if (!c) return;
    s.current.kol = koloryPlotna(c, motyw === "light");
    const mierz = () => { const r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (!r.width || !W) return; s.current.W = W; s.current.H = H; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); rysuj(); };
    // poza ekranem model się nie rysuje, żeby nie opóźniał wejścia na stronę
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !s.current.blisko) { s.current.blisko = true; rysuj(); } }, { rootMargin: "300px" }); io.observe(c);
    mierz(); const ro = new ResizeObserver(mierz); ro.observe(c); return () => { ro.disconnect(); io.disconnect(); };
  }, [motyw, rysuj]);
  useEffect(() => (plotno.current ? chwytModelu(plotno.current) : undefined), []);
  useLayoutEffect(() => { stan.current = { seg, f, gra, goraca }; rysuj(); }, [seg, f, gra, goraca, rysuj]);

  const obroc = (dx: number, dy: number) => { const q = s.current, tok = d.mode === "lathe"; q.az += dx * 0.0085 * (tok ? -1 : 1); if (tok) q.az = Math.min(1.15, Math.max(0.18, q.az)); q.el = Math.min(tok ? 0.8 : 1.35, Math.max(tok ? 0.1 : 0.3, q.el + dy * 0.006)); rysuj(); };
  const chwyc = (e: RPointer<HTMLCanvasElement>) => { const q = s.current; q.trzyma = true; q.x = e.clientX; q.y = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); };
  const ciagnij = (e: RPointer<HTMLCanvasElement>) => { const q = s.current; if (!q.trzyma) return; obroc(e.clientX - q.x, e.clientY - q.y); q.x = e.clientX; q.y = e.clientY; };
  const pusc = () => { s.current.trzyma = false; };
  const klawisz = (e: KeyboardEvent) => { const x = e.key === "ArrowLeft" ? -24 : e.key === "ArrowRight" ? 24 : 0; if (!x) return; e.preventDefault(); obroc(x, 0); };
  return <canvas ref={plotno} role="img" tabIndex={0} aria-label={`${label} Strzałki w lewo i w prawo obracają model.`} className={`br-plotno ${className}`} onPointerDown={chwyc} onPointerMove={ciagnij} onPointerUp={pusc} onPointerCancel={pusc} onKeyDown={klawisz} />;
}
