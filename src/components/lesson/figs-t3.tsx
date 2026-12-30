import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { KierunekLuku } from "@/components/figs-lazy";
import { Walek } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";

/* Rysunki modułu T3 — ruchy na tokarce. Widok z boku: Z w prawo, X (promień) w górę. */

type M = ReturnType<typeof mapper>;
const P = (m: M, z: number, r: number) => `${m.X(z)},${m.Y(r)}`;

/* ================= T3.1: jedno przejście ================= */
/* Schemat bez zachowania skali: oś X (promień) rozciągnięta, żeby 2 mm były widoczne. */
export function PassLoop() {
  const X = (z: number) => 18 + (z + 60) * 4.6, Y = (r: number) => 200 - (r - 13) * 16;
  return (
    <Fig id="t31pl" code="G00 G01" title="Cztery ruchy przejścia zgrubnego" h={222} legend={["rap", "cut", ["bad", "powrót po powierzchni"], "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać odstęp noża od powierzchni pręta."
      notes={<><Code k="rap">G00 X36.4</Code><Code k="cut">G01 Z-54.8 F0.3</Code><Code k="cut">X42.</Code><Code k="rap">G00 Z2.</Code></>}
      caption={<>Dojazd na średnicę i powrót odbywają się poza materiałem. Toczenie i wyjście z materiału wykonujesz z posuwem.</>}>
      {(c) => (
        <g>
          <Walek m={{ X, Y }} pts={[[0, 18.2], [-54.8, 18.2], [-54.8, 20], [-60, 20]]} polowa od={13} urwany />
          <rect x={X(-54.8)} y={Y(20)} width={X(0) - X(-54.8)} height={Y(18.2) - Y(20)} className="allow" />
          <line x1={X(2)} y1={Y(22)} x2={X(2)} y2={Y(18.2) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={X(2)} y1={Y(18.2)} x2={X(-54.8) + 3} y2={Y(18.2)} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={X(-54.8)} y1={Y(18.2)} x2={X(-54.8)} y2={Y(21) + 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={X(-54.8)} y1={Y(21)} x2={X(2) - 3} y2={Y(21)} className="p-rap" markerEnd={c.a("rap")} />
          <line x1={X(-50)} y1={Y(17.3)} x2={X(-4)} y2={Y(17.3)} className="p-bad" markerEnd={c.a("bad")} />
          <T x={X(-27)} y={Y(17.3) + 16} anchor="middle" cls="t-bad">G00 Z2. bez wyjścia w osi X</T>
          <T x={X(-26)} y={Y(18.2) - 6} anchor="middle" cls="t-cut t-b">2. G01 Z-54.8</T>
          <T x={X(-26)} y={Y(21) - 6} anchor="middle" cls="t-rap t-b">4. G00 Z2.</T>
          <T x={X(2) + 6} y={Y(20.2)} cls="t-rap t-b">1.</T>
          <T x={X(-54.8) - 6} y={Y(18.6)} anchor="end" cls="t-cut t-b">3.</T>
          <Pt x={X(2)} y={Y(22)} label="X44 Z2" pos="w" cls="t-mono" />
          <T x={X(-27)} y={Y(13.8)} anchor="middle" cls="t-mut">pręt ⌀40</T>
        </g>
      )}
    </Fig>
  );
}


/* ================= T3.1: przykład — przejście i prześwity ================= */
export function PassClear() {
  const zx = (z: number) => 14 + (z + 84) * (332 / 98), ry = (r: number) => 208 - (r - 12) * 10.4;
  return (
    <Fig id="t31cl" code="G00" title="Odstęp noża od pręta i od szczęk" h={230} legend={["rap", "cut", "allow", "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać odstęp noża od powierzchni pręta."
      notes={<><Code k="rap">1  G00 X36.4</Code><Code k="cut">2  G01 Z-54.8 F0.3</Code><Code k="cut">3  X42.</Code><Code k="rap">4  G00 Z2.</Code></>}
      caption={<>Nóż wraca 1 mm nad powierzchnią pręta. Toczenie kończy się 15,2 mm od szczęk.</>}>
      {(c) => (
        <g>
          <rect x={zx(-84)} y={ry(28)} width={zx(-70) - zx(-84)} height={ry(20) - ry(28)} className="szczeka" />
          <Urwanie x1={zx(-84)} y1={ry(28)} x2={zx(-70)} y2={ry(28)} />
          <T x={zx(-77)} y={ry(28) - 5} anchor="middle" cls="t-mut t-sm">szczęki</T>
          <Walek m={{ X: zx, Y: ry }} pts={[[0, 18.2], [-54.8, 18.2], [-54.8, 20], [-84, 20]]} polowa od={12} urwany />
          <rect x={zx(-54.8)} y={ry(20)} width={zx(0) - zx(-54.8)} height={ry(18.2) - ry(20)} className="allow" />
          <line x1={zx(2)} y1={ry(22)} x2={zx(2)} y2={ry(18.2) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={zx(6.5)} y={ry(20)} n={1} />
          <line x1={zx(2)} y1={ry(18.2)} x2={zx(-54.8) + 3} y2={ry(18.2)} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={zx(-27)} y={ry(16.6)} n={2} />
          <line x1={zx(-54.8)} y1={ry(18.2)} x2={zx(-54.8)} y2={ry(21) + 3} className="p-cut thick" markerEnd={c.a("cut")} />
          <Step x={zx(-59)} y={ry(22.4)} n={3} />
          <line x1={zx(-54.8)} y1={ry(21)} x2={zx(2) - 3} y2={ry(21)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={zx(-27)} y={ry(22.4)} n={4} />
          <Pt x={zx(2)} y={ry(22)} label="X44 Z2" pos="ne" cls="t-mono t-sm" />
          <line x1={zx(-40)} y1={ry(20)} x2={zx(-40)} y2={ry(21)} className="p-dim" />
          <T x={zx(-41)} y={ry(23.6)} anchor="middle" cls="t-mono t-sm">1 mm</T>
          <Dim x1={zx(-70)} y1={ry(14)} x2={zx(-54.8)} y2={ry(14)} off={0} label="15,2" c={c} cls="t-mono t-b t-sm" lside={-1} />
          <line x1={zx(-54.8)} y1={ry(18.2)} x2={zx(-54.8)} y2={ry(13.5)} className="p-ext" />
          <T x={zx(-27)} y={ry(13.5)} anchor="middle" cls="t-mut t-sm">pręt ⌀40</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T3.2: kontur wykańczający ================= */
export function FinishContour() {
  const R: [number, number, number, number] = [-60, 14, -2, 24];
  const m = mapper(R, [10, 6, 340, 192]);
  const pts: [number, number][] = [[2, 7], [-1, 10], [-20, 10], [-20, 14], [-21, 15], [-40, 15], [-40, 18], [-55, 18], [-55, 21]];
  const labels: [number, number, string, "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw"][] = [[-1, 10, "X20 Z−1", "sw"], [-20, 14, "X28", "sw"], [-21, 15, "X30 Z−21", "nw"], [-40, 18, "X36", "nw"], [-55, 18, "Z−55", "sw"]];
  return (
    <Fig id="t32fc" code="G01" title="Kontur wykańczający z fazami" h={206} legend={["rap", "cut", "walek"]}
      notes={<><Code k="rap">G00 X14. Z2.</Code><Code k="cut">G01 X20. Z-1. F0.1</Code></>}
      caption={<>Prosta z punktu X14 Z2 pod kątem 45° przechodzi wprost w fazę na czole. Nóż wchodzi więc w materiał wzdłuż konturu.</>}>
      {() => (
        <g>
          <Walek m={m} pts={[[0, 9], ...pts.slice(1, 7), [-60, 18]]} polowa urwany />
          <line x1={m.X(-60)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(0)} className="axis-c" />
          <polyline points={pts.map(([z, r]) => P(m, z, r)).join(" ")} className="p-cut thick" style={{ fill: "none" }} />
          <line x1={m.X(2)} y1={m.Y(7)} x2={m.X(0)} y2={m.Y(9)} className="p-rap" />
          {labels.map(([z, r, l, pos]) => <Pt key={l} x={m.X(z)} y={m.Y(r)} label={l} pos={pos} cls="t-mono" />)}
          <Pt x={m.X(2)} y={m.Y(7)} label="X14 Z2" pos="se" cls="t-mono t-b" />
          <Step x={m.X(4)} y={m.Y(11)} n={1} />
          <Step x={m.X(-11)} y={m.Y(12.5)} n={2} />
          <Step x={m.X(-30)} y={m.Y(12.6)} n={3} />
          <Step x={m.X(-48)} y={m.Y(20.5)} n={4} />
        </g>
      )}
    </Fig>
  );
}

/* ================= T3.2: przejścia zgrubne ================= */
export function RoughLayers() {
  const R: [number, number, number, number] = [-59, 18, -2, 22];
  const m = mapper(R, [10, 8, 340, 108]);
  const layers: [number, number, number][] = [[18.2, -54.8, 20], [16, -39.8, 18.2], [15.2, -39.8, 16], [12.75, -19.8, 15.2], [10.2, -19.8, 12.75]];
  // średnice w kolumnie co 13 jednostek; do każdej prowadzi linia od swojego pasa
  const OPIS = (i: number) => m.Y(14.2) + (i - 2) * 13;
  return (
    <Fig id="t32rl" code="ap" title="Pięć przejść zgrubnych z pręta ⌀40" h={124} legend={[["acc", "przejścia 1, 3, 5"], ["s2", "przejścia 2, 4"], "walek"]}
      notes={<><Code k="cut">⌀36,4 → ⌀32 → ⌀30,4 → ⌀25,5 → ⌀20,4</Code></>}
      caption={<>Każdy pas to jedno przejście. Po ostatnim na każdym stopniu zostaje 0,2 mm naddatku na stronę.</>}>
      {() => (
        <g>
          {layers.map(([r, z, top], i) => (
            <g key={i}>
              <rect x={m.X(z)} y={m.Y(top)} width={-z * m.u} height={(top - r) * m.u} className={i % 2 ? "p-fill-s2" : "p-fill-acc"} />
              <line x1={m.X(0) + 1} y1={m.Y(r)} x2={m.X(0) + 15} y2={OPIS(i)} className="p-ext" />
              <T x={m.X(0) + 18} y={OPIS(i) + 4} cls="t-mono t-sm">{`⌀${(r * 2).toFixed(1).replace(".0", "").replace(".", ",")}`}</T>
            </g>
          ))}
          <Walek m={m} pts={[[0, 9], [-1, 10], [-20, 10], [-20, 14], [-21, 15], [-40, 15], [-40, 18], [-55, 18], [-55, 20], [-59, 20]]} polowa urwany />
          <line x1={m.X(-59)} y1={m.Y(0)} x2={m.X(8)} y2={m.Y(0)} className="axis-c" />
        </g>
      )}
    </Fig>
  );
}

/* ================= T3.3: promienie przy stopniu ================= */
export function StepArcs() {
  const R: [number, number, number, number] = [-43, -36.5, 13.8, 19.2];
  const m = mapper(R, [30, 8, 300, 206]);
  const u = m.u;
  return (
    <Fig id="t33ar" code="G02 G03" title="Stopień z promieniem R1 i zaokrągleniem R0,5" h={232} legend={["cut", "arc", "walek"]}
      notes={<><Code k="arc">Z-39. → G02 X32. Z-40. R1.</Code><Code k="arc">G01 X35. → G03 X36. Z-40.5 R0.5</Code></>}
      caption={<>Nóż przesuwa się od czoła w stronę uchwytu. Promień wklęsły w narożu to łuk G02, a zaokrąglenie krawędzi G03.</>}>
      {(c) => (
        <g>
          <path d={`M ${P(m, -36.5, 15)} L ${P(m, -39, 15)} A ${u} ${u} 0 0 1 ${P(m, -40, 16)} L ${P(m, -40, 17.5)} A ${0.5 * u} ${0.5 * u} 0 0 0 ${P(m, -40.5, 18)} L ${P(m, -43, 18)} L ${P(m, -43, 13.8)} L ${P(m, -36.5, 13.8)} Z`} className="walek" />
          {[[-39, 15], [-40, 16], [-40.5, 18]].map(([z, r]) => <line key={z} x1={m.X(z)} y1={m.Y(r)} x2={m.X(z)} y2={m.Y(13.8)} className="walek-kr" style={{ opacity: 0.45 }} />)}
          <line x1={m.X(-36.5)} y1={m.Y(15)} x2={m.X(-39)} y2={m.Y(15)} className="p-cut thick" />
          <path d={`M ${P(m, -39, 15)} A ${u} ${u} 0 0 1 ${P(m, -40, 16)}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <line x1={m.X(-40)} y1={m.Y(16)} x2={m.X(-40)} y2={m.Y(17.5)} className="p-cut thick" />
          <path d={`M ${P(m, -40, 17.5)} A ${0.5 * u} ${0.5 * u} 0 0 0 ${P(m, -40.5, 18)}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <line x1={m.X(-40.5)} y1={m.Y(18)} x2={m.X(-43)} y2={m.Y(18)} className="p-cut thick" />
          <T x={m.X(-39.2)} y={m.Y(15.3)} cls="t-arc t-b">G02 R1</T>
          <T x={m.X(-40.2)} y={m.Y(18.6)} anchor="middle" cls="t-arc t-b">G03 R0,5</T>
          <Pt x={m.X(-39)} y={m.Y(15)} label="X30 Z−39" pos="se" cls="t-mono" />
          <Pt x={m.X(-40)} y={m.Y(16)} label="X32 Z−40" pos="w" cls="t-mono" />
          <Pt x={m.X(-40.5)} y={m.Y(18)} label="X36 Z−40,5" pos="nw" cls="t-mono" />
          <Step x={m.X(-37.4)} y={m.Y(15.45)} n={1} />
          <Step x={m.X(-39.15)} y={m.Y(15.85)} n={2} />
          <Step x={m.X(-39.6)} y={m.Y(17.1)} n={3} />
          <Step x={m.X(-42.2)} y={m.Y(17.5)} n={4} />
        </g>
      )}
    </Fig>
  );
}

export const t3Figs = {
  "t31-pass": () => <PassLoop />,
  "t31-clear": () => <PassClear />,
  "t32-contour": () => <FinishContour />,
  "t32-rough": () => <RoughLayers />,
  "t33-arcs": () => <StepArcs />,
  "t33-kier": () => <KierunekLuku />,
};
