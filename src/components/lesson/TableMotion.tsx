"use client";
import { Zespol } from "@/components/fig-narzedzia";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przywroc, Suwak } from "@/components/sterowanie";
import { useEffect, useId, useRef, useState } from "react";
import { zOpisami } from "@/lib/opisy";

/*
  F0.1 — ten sam program X0 → X40 na dwa sposoby (#31, V08):
  u góry maszyna, na której jeździ stół (wrzeciono stoi), u dołu ten sam ruch względem detalu.
  Zero W zawsze na detalu, odczyt X ten sam. Ruch tylko po „Odtwórz”; przy „ogranicz ruch” bez animacji.
*/

const END = 40;
const U = 2; // px na mm
const X0 = 180; // narzędzie na starcie; przy stole przesuniętym o 40 mm zero W zostaje w polu rysunku
const DUR = 2400;

function Panel({ x, mode }: { x: number; mode: "table" | "tool" }) {
  const tableShift = mode === "table" ? -x * U : 0;
  const toolX = X0 + (mode === "tool" ? x * U : 0);
  const partX = X0 - 20 * U; // W na lewej krawędzi detalu, narzędzie startuje 20 mm na prawo od W
  return (
    <svg viewBox="0 0 360 170" role="img"
      aria-label={mode === "table" ? `Stół przesunięty o ${x} mm w lewo, wrzeciono nieruchome` : `Narzędzie ${x} mm w prawo względem przedmiotu`}>
      {/* wrzeciono z narzędziem: u góry stoi w miejscu, u dołu przesuwa się względem detalu */}
      <Zespol id={`tm-${mode}`} x={toolX} yN={36} s={0.6} L={50 / 0.6} d={12} wrz={26} />
      <circle cx={toolX} cy={86} r={2.6} className="tm-tip" />
      <g transform={`translate(${tableShift} 0)`}>
        <rect x={10} y={118} width={450} height={18} className="tm-table" />
        {[30, 80, 130, 180, 230, 280, 330, 380, 430].map((t) => <line key={t} x1={t} y1={118} x2={t} y2={136} className="tm-slot" />)}
        <rect x={partX} y={92} width={88 * U} height={26} className="tm-part" />
        <circle cx={partX} cy={92} r={3.4} className="tm-w" />
        <text x={partX + 5} y={87} className="tm-wl">W</text>
      </g>
      {mode === "table" ? (
        <g className="tm-arrow">
          <line x1={250} y1={154} x2={250 - 34} y2={154} />
          <path d={`M ${250 - 40} 154 l 8 -4.5 v 9 z`} />
          <text x={256} y={158}>ruch stołu w lewo</text>
        </g>
      ) : (
        <g className="tm-arrow">
          <line x1={toolX + 14} y1={64} x2={toolX + 48} y2={64} />
          <path d={`M ${toolX + 54} 64 l -8 -4.5 v 9 z`} />
          <text x={toolX + 58} y={68}>X+</text>
        </g>
      )}
    </svg>
  );
}

function TableMotion() {
  const id = useId();
  const [x, setX] = useState(0);
  const [playing, setPlaying] = useState(false);
  const raf = useRef<number | null>(null);
  const t0 = useRef(0);
  const x0 = useRef(0);

  useEffect(() => {
    if (!playing) return;
    t0.current = performance.now(); x0.current = x >= END ? 0 : x;
    const tick = (now: number) => {
      const v = Math.min(END, x0.current + ((now - t0.current) / DUR) * END);
      setX(v);
      if (v < END) raf.current = requestAnimationFrame(tick); else setPlaying(false);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const xr = Math.round(x);
  return (
    <figure className="fig tm">
      <PasekRysunku code="X" title="Ruch stołu i ruch narzędzia w bloku G01 X60." skala={false} />
      <div className="fz tm-panels">
        <div>
          <p className="tm-k">Na maszynie: przesuwa się stół, wrzeciono jest nieruchome</p>
          <Panel x={x} mode="table" />
        </div>
        <div>
          <p className="tm-k">Względem przedmiotu: przemieszcza się narzędzie</p>
          <Panel x={x} mode="tool" />
        </div>
      </div>
      <div className="fig-notes"><div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}x`} n="Odczyt położenia" sym="X" min={0} max={END} step={1} v={xr} set={(v) => { setPlaying(false); setX(v); }} txt={(20 + xr).toFixed(3)} /></div>
        <div className="ia-akcje">
          <Odtworz play={playing} set={(v) => { if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setX(END); return; } setPlaying(v); }} />
          <Przywroc zmienione={x !== 0} onClick={() => { setPlaying(false); setX(0); }} />
        </div>
      </div></div>
      <figcaption className="fig-cap">Narzędzie ma przejść z X20 do X60. Stół przesuwa się o 40 mm w lewo, co odpowiada ruchowi narzędzia względem przedmiotu o 40 mm w kierunku <b>X+</b>. Odczyt X jest w obu widokach taki sam.</figcaption>
    </figure>
  );
}

export default zOpisami("stol-ruch", TableMotion);
