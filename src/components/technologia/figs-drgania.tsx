import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { RegenerativeLab } from "./interaktywne-drgania";
import { Chip, chipGeo, dp, Noz, nozGeo, type Pt } from "./fig-skrawanie";

/*
  Rysunki V3.4a cz. 2 (dział Proces skrawania: drgania, chłodzenie) — styl jak figs-proces.tsx:
  szerokość 360, materiał kreskowany, narzędzie w szarościach, mierzona wielkość kolorem parametru.
  Proporcje poglądowe.
*/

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
  "tech-drgania-regeneracyjne": () => <RegenerativeLab />,
  "tech-chlodziwo-dysze": () => <CoolantJets />,
};
