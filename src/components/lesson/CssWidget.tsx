"use client";
import { useId, useState } from "react";
import PasekRysunku from "@/components/PasekRysunku";
import { Przywroc, Suwak } from "@/components/sterowanie";
import { tex } from "@/components/Wzor";
import { zOpisami } from "@/lib/opisy";

/*
  Stała prędkość skrawania (G96): obroty rosną, gdy średnica maleje,
  aż do limitu G50. Suwak średnicy + wykres n(D).
*/

const W = 340, H = 180, L = 44, B = 150, R = 330, T = 14;
const DMAX = 80, NMAX = 4500;
const X = (d: number) => L + (d / DMAX) * (R - L);
const Y = (n: number) => B - (n / NMAX) * (B - T);

function CssWidget({ vc0 = 200, limit0 = 3000 }: { vc0?: number; limit0?: number }) {
  const id = useId(), pl = (x: number) => String(x).replace(".", ",");
  const [d, setD] = useState(40);
  const [vc, setVc] = useState(vc0);
  const [limit, setLimit] = useState(limit0);
  const raw = (1000 * vc) / (Math.PI * Math.max(d, 0.5));
  const n = Math.min(raw, limit);
  const clamped = raw > limit;
  const dLimit = (1000 * vc) / (Math.PI * limit);
  const pts = Array.from({ length: 80 }, (_, i) => { const dd = 1 + (i / 79) * (DMAX - 1); return `${X(dd)},${Y(Math.min(NMAX, (1000 * vc) / (Math.PI * dd)))}`; }).join(" ");
  const ptsL = Array.from({ length: 80 }, (_, i) => { const dd = 1 + (i / 79) * (DMAX - 1); return `${X(dd)},${Y(Math.min(limit, (1000 * vc) / (Math.PI * dd)))}`; }).join(" ");
  return (
    <figure className="fig css">
      <PasekRysunku code="G96" title="Prędkość obrotowa przy stałej prędkości skrawania" />
      <div className="fz">
        <svg viewBox={`0 0 ${W + 20} ${H + 12}`} role="img" aria-label={`Prędkość obrotowa ${Math.round(n)} obr/min na średnicy ${pl(d)} mm`}>
          <line x1={L} y1={B} x2={R} y2={B} className="css-ax" />
          <line x1={L} y1={B} x2={L} y2={T} className="css-ax" />
          {[0, 20, 40, 60, 80].map((v) => <text key={v} x={X(v)} y={B + 14} textAnchor="middle" className="css-t">{v}</text>)}
          {[0, 1000, 2000, 3000, 4000].map((v) => <text key={v} x={L - 5} y={Y(v) + 3} textAnchor="end" className="css-t">{v}</text>)}
          <text x={R} y={B + 28} textAnchor="end" className="css-t">średnica ⌀ [mm]</text>
          <text x={L} y={T - 3} className="css-t">n [obr/min]</text>
          <polyline points={pts} className="css-raw" />
          <polyline points={ptsL} className="css-cur" />
          <line x1={L} y1={Y(limit)} x2={R} y2={Y(limit)} className="css-lim" />
          <text x={R} y={Y(limit) - 4} textAnchor="end" className="css-limt">G50 S{limit}</text>
          <line x1={X(d)} y1={B} x2={X(d)} y2={Y(n)} className="css-drop" />
          <circle cx={X(d)} cy={Y(n)} r={5} className={clamped ? "css-dot is-lim" : "css-dot"} />
        </svg>
      </div>
      <div className="fig-notes"><div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}d`} n="Średnica toczenia" sym="D" min={1} max={DMAX} step={0.5} v={d} set={setD} txt={`${pl(d)} mm`} />
          <Suwak id={`${id}v`} n="Prędkość skrawania (G96)" sym="v_c" min={20} max={500} step={5} v={vc} set={setVc} txt={`${vc} m/min`} />
          <Suwak id={`${id}l`} n="Ograniczenie obrotów (G50)" min={500} max={4500} step={100} v={limit} set={setLimit} txt={`${limit} obr/min`} />
        </div>
        <div className="ia-akcje"><Przywroc zmienione={d !== 40 || vc !== vc0 || limit !== limit0} onClick={() => { setD(40); setVc(vc0); setLimit(limit0); }} /></div>
        <div className="ws-wynik" aria-live="polite"><span>n = <b>{Math.round(n)}</b> obr/min</span></div>
        <p className={`t83-dna${clamped ? " t-bad" : ""}`}>
        {clamped
          ? `Działa ograniczenie G50, więc wrzeciono utrzymuje ${limit} obr/min. Poniżej ⌀${pl(Number(dLimit.toFixed(1)))} prędkość skrawania jest mniejsza niż ${vc} m/min.`
          : <><span dangerouslySetInnerHTML={{ __html: tex(String.raw`n = \frac{1000 \cdot ${vc}}{\pi \cdot ${String(d).replace(".", ",")}} \approx ${Math.round(raw)}\ \text{obr/min}`, false) }} />. Prędkość skrawania wynosi {vc} m/min.</>}
        </p>
      </div></div>
    </figure>
  );
}

export default zOpisami("css", CssWidget);
