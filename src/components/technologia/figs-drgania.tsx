import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";

/*
  Rysunki V3.4a cz. 2 (dział Proces skrawania: drgania, chłodzenie) — styl jak figs-proces.tsx:
  szerokość 360, materiał kreskowany, narzędzie w szarościach, mierzona wielkość kolorem parametru.
  Proporcje poglądowe.
*/

const wavePts = (x0: number, x1: number, y: number, a: number, len: number, ph: number): [number, number][] => {
  const pts: [number, number][] = [];
  for (let x = x0; x <= x1; x += 4) pts.push([x, y + a * Math.sin(((x - x0) / len) * 2 * Math.PI + ph)]);
  return pts;
};
const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y.toFixed(1)}`).join(" ");

/* ================= drgania regeneracyjne: falistość z poprzedniego przejścia ================= */
export function RegenerativeChatter() {
  const x0 = 24, x1 = 300, len = 70, a = 8;
  const pv = wavePts(x0, x1, 86, a, len, 0), cu = wavePts(x0, x1, 118, a, len, 1.6);
  const prev = line(pv), cur = line(cu);
  const band = `${prev} L ${x1} 200 L ${x0} 200 Z`;
  const gap = `${line(pv)} ${[...cu].reverse().map(([x, y]) => `L ${x} ${y.toFixed(1)}`).join(" ")} Z`;
  const tip = cu[cu.length - 1];
  return (
    <Fig id="tdr" title="Drgania regeneracyjne" h={214}
      legend={[["cons", "powierzchnia po poprzednim obrocie"], ["acc", "bieżący tor ostrza"], "stock"]}
      caption={<>Falistość zostawiona przez poprzedni obrót zmienia grubość wióra w bieżącym, a zmienna siła znów pobudza drgania; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={band} fill={c.hatch} className="p-con" />
          <path d={gap} className="p-fill-acc" />
          <path d={prev} className="p-cons" />
          <path d={cur} className="p-acc thick" />
          <path d={`M ${tip[0]} ${tip[1].toFixed(1)} l 18 -44 l 30 0 l -6 52 Z`} className="cutter" />
          <T x={x0} y={56} cls="t-sm t-mut">poprzedni obrót</T>
          <T x={x0} y={150} cls="t-sm t-acc">bieżący obrót</T>
          <T x={180} y={190} anchor="middle" cls="t-mono">h zmienia się wzdłuż drogi ostrza</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= chłodziwo przy toczeniu: dysza nad płytką i pod płytką ================= */
export function CoolantJets() {
  const tx = 150, ty = 104;
  return (
    <Fig id="tch" title="Chłodziwo precyzyjne przy toczeniu" h={210}
      legend={[["acc", "strumień chłodziwa"], "stock"]}
      caption={<>Strumień nad płytką kieruje się na strefę skrawania od strony natarcia, a strumień pod płytką na powierzchnię przyłożenia.</>}>
      {(c) => (
        <g>
          <rect x={18} y={ty} width={tx - 18} height={86} fill={c.hatch} className="p-con" />
          <path d={`M ${tx} ${ty} L ${tx + 30} ${ty - 14} L ${tx + 80} ${ty - 14} L ${tx + 80} ${ty + 30} L ${tx + 18} ${ty + 30} Z`} className="cutter" />
          <path d={`M ${tx + 80} ${ty - 22} L ${tx + 190} ${ty - 22} L ${tx + 190} ${ty + 40} L ${tx + 80} ${ty + 40} Z`} className="holder" />
          <path d={`M ${tx + 140} ${ty - 70} Q ${tx + 70} ${ty - 62} ${tx + 8} ${ty - 6}`} className="p-acc thick" markerEnd={c.a("acc")} />
          <path d={`M ${tx + 140} ${ty + 86} Q ${tx + 60} ${ty + 78} ${tx + 12} ${ty + 16}`} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={tx + 146} y={ty - 72} cls="t-sm t-acc">nad płytką</T>
          <T x={tx + 146} y={ty + 92} cls="t-sm t-acc">pod płytką</T>
          <T x={60} y={ty - 10} anchor="middle" cls="t-sm t-mut">detal</T>
        </g>
      )}
    </Fig>
  );
}

export const drganiaFigs: Record<string, () => ReactNode> = {
  "tech-drgania-regeneracyjne": () => <RegenerativeChatter />,
  "tech-chlodziwo-dysze": () => <CoolantJets />,
};
