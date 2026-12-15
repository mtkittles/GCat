import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { Chip, chipGeo, dp, Noz, nozGeo, type Pt } from "./fig-skrawanie";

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
  const cx = 92, cy = 132, R = 74, h = 12;
  const g = nozGeo(cx + R, cy, 0.78, 84, 0);
  const ch = chipGeo({ tip: g.tip, d: g.d, n: g.n, back: [0, -1], up: [1, 0], h, phi: 24, lc: 30, r0: 30, sweep: 190 });
  const top: Pt = [300, 46], bot: Pt = [292, 214];
  const jetT = `M ${top[0] - 10} ${top[1] + 8} Q ${g.tip[0] + 40} ${g.tip[1] - 64} ${g.tip[0] + 6} ${g.tip[1] - 8}`;
  const jetB = `M ${bot[0] - 10} ${bot[1] - 6} Q ${g.tip[0] + 30} ${g.tip[1] + 70} ${g.tip[0] + 4} ${g.tip[1] + 10}`;
  return (
    <Fig id="tch" title="Chłodziwo precyzyjne przy toczeniu" h={248}
      legend={[["arc", "strumień chłodziwa"], ["acc", "wiór"], ["allow", "warstwa skrawana"], "stock"]}
      caption={<>Widok od czoła detalu: strumień nad płytką trafia w strefę skrawania od strony natarcia, a strumień pod płytką w powierzchnię przyłożenia (Sandvik Coromant).</>}>
      {(c) => (
        <g>
          <circle cx={cx} cy={cy} r={R + h} className="allow" />
          <circle cx={cx} cy={cy} r={R} fill={c.hatch} className="p-con" />
          <circle cx={cx} cy={cy} r={4} className="p-con" />
          <path d={`M ${cx - 40} ${cy - R - h - 12} A ${R + h + 12} ${R + h + 12} 0 0 1 ${cx + 40} ${cy - R - h - 12}`} className="p-con" markerEnd={c.a("dim")} fill="none" />
          <Chip g={ch} />
          <Noz g={g} hw={46} ln={300} />
          <path d={dp([[top[0] - 14, top[1] + 2], [top[0] + 50, top[1] - 6], [top[0] + 52, top[1] + 8], [top[0] - 10, top[1] + 14]])} className="ins-pin" />
          <path d={dp([[bot[0] - 14, bot[1] - 10], [bot[0] + 50, bot[1] - 2], [bot[0] + 48, bot[1] + 10], [bot[0] - 12, bot[1] + 2]])} className="ins-pin" />
          <path d={jetT} className="jet" markerEnd={c.a("arc")} />
          <path d={jetB} className="jet" markerEnd={c.a("arc")} />
          <T x={344} y={top[1] + 30} anchor="end" cls="t-sm t-b">nad płytką</T>
          <T x={344} y={bot[1] + 26} anchor="end" cls="t-sm t-b">pod płytką</T>
          <T x={cx} y={cy + 26} anchor="middle" cls="t-sm t-mut">detal</T>
        </g>
      )}
    </Fig>
  );
}

export const drganiaFigs: Record<string, () => ReactNode> = {
  "tech-drgania-regeneracyjne": () => <RegenerativeChatter />,
  "tech-chlodziwo-dysze": () => <CoolantJets />,
};
