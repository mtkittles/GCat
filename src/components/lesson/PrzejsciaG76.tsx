"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { glebokosciG76, glebokosciStale, GWINT, przekroje } from "@/lib/przejscia-gwintu";

/* Lekcja T7.1: głębokość kolejnych przejść i przekrój wióra. Rachunek: lib/przejscia-gwintu.ts. */
const TG = Math.tan(Math.PI / 6), SK = 118, G = 44, PR = 150;          // zarys: skala, średnica zewnętrzna, prawy brzeg bruzdy
const L = 200, B = 186, W = 150, H = 128, MAKS = 0.36, CZAS = 0.8;      // wykres: lewy brzeg, podstawa, rozmiar, zakres [mm²]
const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, n = 2) => v.toFixed(n).replace(".", ",");

function Przejscia() {
  const id = useId(), [q, setQ] = useState(300), [tryb, setTryb] = useState("g76"), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), od0 = () => setT0(t);
  const g = tryb === "g76" ? glebokosciG76(q / 1000) : glebokosciStale(q / 1000), A = przekroje(g), maks = Math.max(...A), rosnie = maks > 1.6 * A[0];
  const ile = play ? Math.min(g.length, Math.floor((t - t0) / CZAS) % (g.length + 2) + 1) : g.length, sz = W / g.length;
  // dosuw wzdłuż boku: prawy brzeg bruzdy zostaje, a wierzchołek noża schodzi w stronę uchwytu (jak w symulatorze)
  const v = (d: number) => `${PR},${G} ${r1(PR - d * TG * SK)},${r1(G + d * SK)} ${r1(PR - 2 * d * TG * SK)},${G}`;
  return (
    <Fig id="t71pg" code="G76 Q" title="Kolejne wejścia i przekrój wióra" h={212} legend={[["cut", "ostatnie pokazane przejście"], ["s2", "przekrój wióra"], ["cons", "wcześniejsze przejścia"]]}
      znak="uproszczony" znakOpis="Przekrój liczony dla ostrego zarysu 60°, bez promienia naroża płytki. Gwint M20 × 1,5 z lekcji: wysokość zwoju 0,92 mm, najmniejsze wejście 0,05 mm, naddatek 0,05 mm."
      caption={<>Po lewej bruzda gwintu w powiększeniu, po prawej pole przekroju wióra w kolejnych przejściach.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Kolejne wejścia" v={tryb} set={(k) => { setTryb(k); od0(); }} items={[["g76", "malejące, jak w G76"], ["stale", "stale równe"]]} />
        <div className="ws-rows"><Suwak id={`${id}-q`} n="Pierwsze wejście" sym="Q" min={150} max={450} step={50} v={q} set={(x) => { setQ(x); od0(); }} txt={`${pl(q / 1000)} mm`} /></div>
        <dl className="mht-dl">
          <div><dt>Adres w drugim bloku</dt><dd><code>{`Q${q}`}</code></dd></div>
          <div><dt>Liczba przejść</dt><dd><b>{g.length}</b></dd></div>
          <div><dt>Pierwszy wiór</dt><dd>{pl(A[0], 3)} mm²</dd></div>
          <div><dt>Największy wiór</dt><dd className={rosnie ? "t-bad" : undefined}><b>{pl(maks, 3)} mm²</b></dd></div>
        </dl>
        <p className={`t83-dna${rosnie ? " t-bad" : ""}`} aria-live="polite">{tryb === "stale" ? "Wejścia są równe, ale bruzda się poszerza. Przekrój wióra rośnie z każdym pełnym wejściem i coraz bardziej obciąża ostrze."
          : rosnie ? "Pierwsze wejście jest małe, więc o następnych decyduje najmniejsze wejście 0,05 mm. Przekrój wióra zaczyna wtedy rosnąć."
          : "Każde wejście jest płytsze od poprzedniego, dlatego przekrój wióra pozostaje podobny."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(x) => { if (x) od0(); setPlay(x); }} /><Przywroc /></div>
      </div>}>
      {() => <g ref={ref}>
        <line x1={12} x2={172} y1={G} y2={G} className="p-con" /><T x={14} y={G - 7} cls="t-mono t-sm">⌀20</T>
        {g.slice(0, ile).map((d, i) => <polyline key={i} points={v(d)} className={i === ile - 1 ? "p-cut thick" : "p-cons"} style={{ fill: i === ile - 1 ? "none" : undefined }} fill="none" />)}
        <line x1={12} x2={172} y1={r1(G + GWINT.h3 * SK)} y2={r1(G + GWINT.h3 * SK)} className="p-cons" /><T x={14} y={r1(G + GWINT.h3 * SK) + 15} cls="t-mono t-sm">⌀18,16</T>
        <line x1={L} x2={L + W + 4} y1={B} y2={B} className="ax" /><line x1={L} x2={L} y1={B} y2={B - H - 6} className="ax" />
        <T x={L} y={B - H - 14} cls="t-sm t-mut">przekrój wióra [mm²]</T>
        {[0.1, 0.2, 0.3].map((a) => <g key={a}><line x1={L - 3} x2={L} y1={r1(B - (a / MAKS) * H)} y2={r1(B - (a / MAKS) * H)} className="ax" /><T x={L - 5} y={r1(B - (a / MAKS) * H) + 4} anchor="end" cls="t-tick">{pl(a, 1)}</T></g>)}
        {A.slice(0, ile).map((a, i) => <rect key={i} x={r1(L + 3 + i * sz)} y={r1(B - (a / MAKS) * H)} width={r1(Math.max(2, sz - 3))} height={r1((a / MAKS) * H)} className="p-fill-s2" />)}
        <T x={L + 3 + sz / 2 - 1} y={B + 14} anchor="middle" cls="t-tick">1</T>{g.length > 1 && <T x={r1(L + 3 + (g.length - 0.5) * sz)} y={B + 14} anchor="middle" cls="t-tick">{g.length}</T>}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Przejscia);
