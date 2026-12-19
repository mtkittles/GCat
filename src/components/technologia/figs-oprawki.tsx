import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";

/*
  Rysunki V3.2f (dział Płytki ISO: oznaczenie oprawek ISO 5608) — styl jak figs-noze.tsx: szerokość 360,
  narzędzie w szarościach, krawędź skrawająca i kąt kolorem parametru. Proporcje poglądowe.
*/

const rad = (d: number) => (d * Math.PI) / 180;
const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= oprawka PCLNR 2525M12: wymiary i kąt przystawienia w oznaczeniu ================= */
export function HolderCode() {
  const tx = 104, ty = 58, kr = 95, krp = 5, L = 50;
  const d1: [number, number] = [-Math.cos(rad(kr)), Math.sin(rad(kr))];
  const d2: [number, number] = [Math.cos(rad(krp)), Math.sin(rad(krp))];
  const v1: [number, number] = [tx + L * d1[0], ty + L * d1[1]], v2: [number, number] = [tx + L * d2[0], ty + L * d2[1]];
  const v3: [number, number] = [v1[0] + L * d2[0], v1[1] + L * d2[1]];
  const xs0 = 150, xs1 = 200, yEnd = 232;
  return (
    <Fig id="tho" code="ISO 5608" title="Oprawka PCLNR 2525M12" h={262}
      legend={[["acc", "krawędź skrawająca i κr"], "dim"]}
      marks={[<>Kształt płytki: litera C, romb 80°.</>, <>Kąt przystawienia: litera L, 95°.</>, <>Wysokość h i szerokość b trzonka: 25 i 25 mm.</>, <>Długość oprawki l₁: litera M, 150 mm.</>]}
      caption={<>Widok z góry na oprawkę prawą (R) i przekrój trzonka; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={P([[tx + 4, ty - 2], [v2[0] + 14, v2[1] - 8], [xs1, v2[1] - 8], [xs1, yEnd], [xs0, yEnd], [xs0, v1[1] + 10], [v1[0] - 2, v1[1] + 8]])} className="holder" />
          <Plytka k="C" tip={[tx, ty]} kier={-(180 - kr + krp) / 2} s={L / (12.7 / Math.sin(rad(80)))} />
          <line x1={tx} y1={ty} x2={v1[0]} y2={v1[1]} className="p-acc thick" />
          <line x1={tx} y1={ty} x2={tx - 70} y2={ty} className="p-cons" markerEnd={c.a("cons")} />
          <T x={tx - 70} y={ty - 8} cls="t-sm t-mut">posuw</T>
          <path d={arc(tx, ty, 24, 180, 180 + kr)} className="p-acc" />
          {(() => { const [x, y] = at(tx, ty, 38, 180 + kr * 0.6); return <T x={x - 6} y={y + 8} anchor="middle" cls="t-acc t-b">κr</T>; })()}
          <Dim c={c} x1={xs0} y1={yEnd + 14} x2={xs1} y2={yEnd + 14} label="b" />
          <line x1={xs1} y1={yEnd} x2={244} y2={yEnd} className="p-ext" />
          <line x1={tx} y1={ty} x2={244} y2={ty} className="p-ext" />
          <Dim c={c} x1={236} y1={ty} x2={236} y2={yEnd} label="l₁" />
          <rect x={286} y={142} width={40} height={40} className="holder" />
          <Dim c={c} x1={340} y1={142} x2={340} y2={182} label="h" />
          <Dim c={c} x1={286} y1={196} x2={326} y2={196} label="b" />
          <T x={306} y={130} anchor="middle" cls="t-sm t-mut">przekrój</T>
          <g className="step-l">
          <line x1={v3[0] + 4} y1={v3[1] - 20} x2={196} y2={32} className="p-ext" /><Step x={202} y={26} n={1} />
          <line x1={tx - 12} y1={ty + 26} x2={56} y2={124} className="p-ext" /><Step x={50} y={132} n={2} />
          <line x1={326} y1={170} x2={348} y2={106} className="p-ext" /><Step x={348} y={98} n={3} />
          <line x1={236} y1={150} x2={270} y2={92} className="p-ext" /><Step x={276} y={86} n={4} />
          </g>
        </g>
      )}
    </Fig>
  );
}

export const oprawkiFigs: Record<string, () => ReactNode> = {
  "tech-oprawka-oznaczenie": () => <HolderCode />,
};
