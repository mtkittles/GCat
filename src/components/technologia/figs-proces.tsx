import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";

/*
  Rysunki V3.4a (dział Proces skrawania: wiór, zużycie ostrza, trwałość) — styl jak figs-plytki.tsx:
  szerokość 360, materiał kreskowany, narzędzie w szarościach, zużycie i mierzona wielkość kolorem parametru.
  Proporcje poglądowe.
*/

const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= tworzenie wióra: klin w materiale, płaszczyzna ścinania ================= */
export function ChipFormation() {
  const yS = 96, h = 26, ex = 176;
  return (
    <Fig id="twr" title="Tworzenie wióra" h={214}
      legend={[["acc", "płaszczyzna ścinania"], "stock", "dim"]}
      marks={[<>Płaszczyzna ścinania: tu materiał odkształca się i oddziela jako wiór.</>, <>Powierzchnia natarcia: po niej spływa wiór.</>]}
      caption={<>Ostrze ścina warstwę materiału przed krawędzią, a wiór spływa po powierzchni natarcia; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={P([[14, yS], [ex - 34, yS], [ex, yS + h], [ex, 190], [14, 190]])} fill={c.hatch} className="p-con" />
          <path d={P([[ex, yS + h], [346, yS + h], [346, 190], [ex, 190]])} fill={c.hatch} className="p-con" />
          <path d={P([[ex - 34, yS], [ex, yS + h], [ex + 22, 40], [ex - 10, 26], [ex - 52, 54]])} className="p-fill-acc" />
          <path d={P([[ex, yS + h], [ex + 64, yS + h - 4], [ex + 82, 30], [ex + 30, 30]])} className="cutter" />
          <line x1={ex - 34} y1={yS} x2={ex} y2={yS + h} className="p-acc thick" />
          <line x1={ex - 10} y1={yS + h + 14} x2={ex - 90} y2={yS + h + 14} className="p-cons" markerEnd={c.a("cons")} />
          <T x={ex - 92} y={yS + h + 30} cls="t-sm t-mut">ruch narzędzia</T>
          <Dim c={c} x1={24} y1={yS} x2={24} y2={yS + h} label="h" />
          <line x1={14} y1={yS + h} x2={ex} y2={yS + h} className="p-ext" />
          <T x={ex - 66} y={46} anchor="end" cls="t-sm">wiór</T>
          <T x={ex + 60} y={22} cls="t-sm">narzędzie</T>
          <Step x={ex - 64} y={yS + 2} n={1} />
          <Step x={ex + 40} y={yS + h - 34} n={2} />
          <T x={300} y={yS + h + 40} anchor="middle" cls="t-sm t-mut">materiał</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= formy zużycia ostrza: natarcie i przyłożenie ================= */
export function WearForms() {
  return (
    <Fig id="tfz" title="Formy zużycia ostrza" h={214}
      legend={[["acc", "zużycie"], ["cons", "granica głębokości skrawania"]]}
      marks={[<>Krater na powierzchni natarcia (KT — głębokość).</>, <>Narost przyklejony do krawędzi.</>, <>Pasmo zużycia przyłożenia (VB — szerokość).</>, <>Karb na linii głębokości skrawania.</>, <>Wykruszenie krawędzi.</>]}
      caption={<>Płytka widziana od strony natarcia i od strony przyłożenia; górna krawędź obu widoków to krawędź skrawająca.</>}>
      {(c) => (
        <g>
          <T x={92} y={22} anchor="middle" cls="t-b">natarcie</T>
          <rect x={22} y={60} width={140} height={112} className="holder" />
          <ellipse cx={84} cy={86} rx={46} ry={11} className="p-fill-acc" />
          <ellipse cx={84} cy={86} rx={46} ry={11} className="p-acc" />
          <path d="M 132 60 L 136 50 L 146 47 L 152 53 L 150 60 Z" className="p-fill-acc" />
          <path d="M 132 60 L 136 50 L 146 47 L 152 53 L 150 60" className="p-acc" />
          <line x1={22} y1={60} x2={162} y2={60} className="p-con thick" />
          <Step x={84} y={124} n={1} /><line x1={84} y1={116} x2={84} y2={98} className="p-ext" />
          <Step x={152} y={34} n={2} />
          <line x1={180} y1={30} x2={180} y2={190} className="p-cons" />
          <T x={270} y={22} anchor="middle" cls="t-b">przyłożenie</T>
          <rect x={200} y={60} width={140} height={112} className="holder" />
          <rect x={200} y={60} width={104} height={14} className="p-fill-acc" />
          <line x1={200} y1={74} x2={304} y2={74} className="p-acc" />
          <path d="M 296 60 L 304 84 L 312 60 Z" className="p-fill-acc" />
          <path d="M 296 60 L 304 84 L 312 60" className="p-acc" />
          <path d="M 236 60 L 240 68 L 246 66 L 250 60 Z" className="p-fill-acc" />
          <line x1={200} y1={60} x2={340} y2={60} className="p-con thick" />
          <line x1={304} y1={40} x2={304} y2={188} className="p-cons" />
          <T x={308} y={186} cls="t-sm t-mut">ap</T>
          <Dim c={c} x1={190} y1={60} x2={190} y2={74} label="VB" cls="t-mono t-acc t-b" lside={1} />
          <Step x={258} y={118} n={3} /><line x1={258} y1={110} x2={258} y2={76} className="p-ext" />
          <Step x={326} y={104} n={4} /><line x1={320} y1={98} x2={308} y2={82} className="p-ext" />
          <Step x={232} y={40} n={5} /><line x1={236} y1={47} x2={242} y2={60} className="p-ext" />
        </g>
      )}
    </Fig>
  );
}

/* ================= krzywa zużycia przyłożenia w czasie i trwałość T ================= */
export function WearCurve() {
  const x0 = 44, y0 = 176, x1 = 340, yTop = 30;
  const crit = 82, tT = 262;
  const curve = `M ${x0} ${y0} C ${x0 + 10} ${y0 - 40}, ${x0 + 24} ${y0 - 52}, ${x0 + 46} ${y0 - 56} L ${tT - 30} ${crit + 16} C ${tT - 4} ${crit + 8}, ${tT + 20} ${crit - 20}, ${tT + 40} ${yTop + 10}`;
  return (
    <Fig id="tkz" title="Zużycie przyłożenia w czasie" h={214}
      legend={[["acc", "zużycie VB"], ["cons", "kryterium trwałości"], "dim"]}
      caption={<>Trwałość T to czas skrawania, po którym zużycie osiąga przyjęte kryterium; kształt krzywej poglądowy.</>}>
      {(c) => (
        <g>
          <line x1={x0} y1={y0} x2={x1} y2={y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={x0} y1={y0} x2={x0} y2={yTop - 6} className="ax" markerEnd={c.a("dim")} />
          <T x={x1} y={y0 + 34} anchor="end" cls="t-ax">czas skrawania</T>
          <T x={x0 + 8} y={yTop} cls="t-ax">VB</T>
          <line x1={x0} y1={crit} x2={x1 - 10} y2={crit} className="p-cons" />
          <T x={x0 + 6} y={crit - 6} cls="t-sm t-mut">kryterium</T>
          <path d={curve} className="p-acc thick" />
          <line x1={tT} y1={crit} x2={tT} y2={y0} className="p-ext" />
          <T x={tT} y={y0 + 18} anchor="middle" cls="t-mono t-b">T</T>
          <T x={x0 + 22} y={y0 - 64} anchor="middle" cls="t-mono t-mut">I</T>
          <T x={(x0 + tT) / 2 + 10} y={crit + 52} anchor="middle" cls="t-mono t-mut">II</T>
          <T x={tT + 30} y={yTop + 40} anchor="middle" cls="t-mono t-mut">III</T>
        </g>
      )}
    </Fig>
  );
}

export const procesFigs: Record<string, () => ReactNode> = {
  "tech-tworzenie-wiora": () => <ChipFormation />,
  "tech-formy-zuzycia": () => <WearForms />,
  "tech-krzywa-zuzycia": () => <WearCurve />,
};
