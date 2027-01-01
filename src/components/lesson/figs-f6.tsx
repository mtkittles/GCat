import { Code, Dim, Fig, mapper, Pt, T } from "@/components/fig";
import { KatSpirali, OsGlowicy } from "@/components/figs-lazy";

/* Rysunki modułu F6: planowanie i kieszenie. Styl i kolory z fig.tsx. Oś głowicy: OsGlowicy (interaktywne-glowica.tsx), spirala: KatSpirali.tsx. */

type M = ReturnType<typeof mapper>;
const rr = (m: M, x0: number, y0: number, x1: number, y1: number, r: number, ccw = false) => {
  const R = r * m.u, s = ccw ? 0 : 1;
  if (!ccw) return `M ${m.X(x0)} ${m.Y(y0 + r)} L ${m.X(x0)} ${m.Y(y1 - r)} A ${R} ${R} 0 0 ${s} ${m.X(x0 + r)} ${m.Y(y1)} L ${m.X(x1 - r)} ${m.Y(y1)} A ${R} ${R} 0 0 ${s} ${m.X(x1)} ${m.Y(y1 - r)} L ${m.X(x1)} ${m.Y(y0 + r)} A ${R} ${R} 0 0 ${s} ${m.X(x1 - r)} ${m.Y(y0)} L ${m.X(x0 + r)} ${m.Y(y0)} A ${R} ${R} 0 0 ${s} ${m.X(x0)} ${m.Y(y0 + r)} Z`;
  return `M ${m.X(x0 + r)} ${m.Y(y0)} L ${m.X(x1 - r)} ${m.Y(y0)} A ${R} ${R} 0 0 0 ${m.X(x1)} ${m.Y(y0 + r)} L ${m.X(x1)} ${m.Y(y1 - r)} A ${R} ${R} 0 0 0 ${m.X(x1 - r)} ${m.Y(y1)} L ${m.X(x0 + r)} ${m.Y(y1)} A ${R} ${R} 0 0 0 ${m.X(x0)} ${m.Y(y1 - r)} L ${m.X(x0)} ${m.Y(y0 + r)} A ${R} ${R} 0 0 0 ${m.X(x0 + r)} ${m.Y(y0)} Z`;
};

/* ================= F6.1: planowanie jednym przejściem ================= */
export function FacePass() {
  const R: [number, number, number, number] = [-76, 156, -12, 66];
  const m = mapper(R, [8, 6, 344, 206]);
  const r = 31.5;
  return (
    <Fig id="f61fp" code="⌀63" title="Planowanie płytki jednym przejściem" h={230} legend={["cut", ["acc", "szerokość skrawania ae"], "plyta", ["cons", "oś płytki"]]}
      notes={<><Code k="rap">G00 X-40. Y28.</Code><Code k="cut">G01 X120. F400</Code></>}
      caption={<>Głowica zaczyna i kończy przejście w całości poza płytką. Jej oś przebiega na Y28, czyli 3 mm od osi płytki w stronę wejścia ostrzy.</>}>
      {(c) => (
        <g>
          <rect x={m.X(0)} y={m.Y(50)} width={80 * m.u} height={50 * m.u} className="p-con plyta" />
          {[-40, 40].map((x, i) => <circle key={x} cx={m.X(x)} cy={m.Y(28)} r={r * m.u} className={i === 1 ? "tool" : "p-cons"} />)}
          <line x1={m.X(-6)} y1={m.Y(25)} x2={m.X(86)} y2={m.Y(25)} className="p-cons" />
          <line x1={m.X(-40)} y1={m.Y(28)} x2={m.X(120) - 3} y2={m.Y(28)} className="p-cut thick" markerEnd={c.a("cut")} />
          <Pt x={m.X(-40)} y={m.Y(28)} label="X−40" pos="n" cls="t-mono" />
          <Pt x={m.X(120)} y={m.Y(28)} label="X120" pos="n" cls="t-mono" />
          <Dim x1={m.X(88)} y1={m.Y(0)} x2={m.X(88)} y2={m.Y(50)} label="ae 50" c={c} lpos={0.2} lside={1} cls="t-acc t-b t-mono" />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-b" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F6.1: strategie dla szerokiej powierzchni ================= */
function Strat({ x0, zig }: { x0: number; zig: boolean }) {
  const ys = [58, 98, 138], xa = x0 + 22, xb = x0 + 150;
  return (
    <g>
      <rect x={x0 + 30} y={44} width={112} height={108} className="solid-hatch" />
      {ys.map((y, i) => {
        const rev = zig && i % 2 === 1;
        return <line key={y} x1={rev ? xb : xa} y1={y} x2={rev ? xa + 3 : xb - 3} y2={y} className="p-cut thick" markerEnd="url(#f61st-a-cut)" />;
      })}
      {ys.slice(0, -1).map((y, i) => zig
        ? <line key={`c${y}`} x1={i % 2 === 0 ? xb : xa} y1={y} x2={i % 2 === 0 ? xb : xa} y2={ys[i + 1] - 3} className="p-cut" markerEnd="url(#f61st-a-cut)" />
        : <polyline key={`c${y}`} points={`${xb},${y} ${xb},${y + 12} ${xa},${ys[i + 1] - 8} ${xa},${ys[i + 1] - 3}`} className="p-rap" />)}
      <T x={x0 + 86} y={24} anchor="middle" cls="t-b">{zig ? "zygzak" : "jeden kierunek"}</T>
      <T x={x0 + 86} y={176} anchor="middle" cls="t-mut">{zig ? "krótsza droga" : "stały kierunek skrawania"}</T>
    </g>
  );
}
export function FaceStrategy() {
  return (
    <Fig id="f61st" code="G01" title="Powierzchnia szersza niż głowica" h={190} legend={["cut", "rap"]}
      caption={<>Przejścia w jednym kierunku wymagają powrotu poza materiałem. Zygzak skraca drogę, ale co drugie przejście ma odwrotny kierunek skrawania.</>}>
      {() => <g><Strat x0={2} zig={false} /><Strat x0={184} zig /></g>}
    </Fig>
  );
}

/* ================= F6.2: kieszeń prostokątna ================= */
export function RectPocket() {
  const R: [number, number, number, number] = [8, 52, 8, 42];
  const m = mapper(R, [10, 6, 340, 230]);
  return (
    <Fig id="f62rp" code="26×20" title="Kieszeń 26 × 20 mm: przejście zgrubne i kontur" h={252} legend={[["cut", "tor zgrubny"], ["arc", "przejście wykańczające"], ["acc", "najazd z korekcją"], "plyta"]}
      notes={<><Code k="cut">Y29. X23. Y21. X37. Y25.</Code><Code k="acc">G41 D1 G01 X24. Y21.</Code></>}
      caption={<>Tor zgrubny pokazuje drogę środka freza, 6 mm od ścian. Przejście wykańczające to współrzędne z rysunku, bo promień freza uwzględnia korekcja G41.</>}>
      {(c) => (
        <g>
          <rect x={m.X(8)} y={m.Y(42)} width={44 * m.u} height={34 * m.u} className="p-con plyta" />
          <path d={rr(m, 17, 15, 43, 35, 6)} className="panel-bg" />
          <path d={rr(m, 17, 15, 43, 35, 6)} className="p-arc thick" style={{ fill: "none" }} />
          <line x1={m.X(23)} y1={m.Y(25)} x2={m.X(37)} y2={m.Y(25)} className="p-cut thick" />
          <rect x={m.X(23)} y={m.Y(29)} width={14 * m.u} height={8 * m.u} className="p-cut" style={{ fill: "none" }} />
          <line x1={m.X(37)} y1={m.Y(25)} x2={m.X(24) + 2} y2={m.Y(21) - 1} className="p-acc dashed" />
          <path d={`M ${m.X(24)} ${m.Y(21)} A ${6 * m.u} ${6 * m.u} 0 0 0 ${m.X(30)} ${m.Y(15)}`} className="p-acc thick" markerEnd={c.a("acc")} />
          <circle cx={m.X(30)} cy={m.Y(25)} r={5 * m.u} className="tool" />
          <Pt x={m.X(30)} y={m.Y(15)} label="wejście X30 Y15" pos="s" cls="t-mono t-acc t-b" />
          <Dim x1={m.X(17)} y1={m.Y(35)} x2={m.X(43)} y2={m.Y(35)} off={-12} label="26" c={c} />
          <Dim x1={m.X(43)} y1={m.Y(15)} x2={m.X(43)} y2={m.Y(35)} off={-12} label="20" c={c} lside={-1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= F6.2: rampa ================= */
export function RampEntry() {
  const R: [number, number, number, number] = [14, 46, -7, 5];
  const m = mapper(R, [12, 6, 336, 176]);
  const pts = [...Array.from({ length: 9 }, (_, i) => [i % 2 ? 37 : 23, -i / 2]), [37, -4]];
  return (
    <Fig id="f62ra" code="rampa" title="Wejście po rampie, przekrój wzdłuż osi kieszeni" h={200} legend={[["cut", "rampa G01"], ["bad", "wejście pionowe"], "stock"]}
      notes={<><Code k="cut">G01 X37. Z-0.5 → X23. Z-1. → …</Code></>}
      caption={<>Środek freza schodzi o 0,5 mm na każde 14 mm drogi, czyli pod kątem ok. 2°. Podczas wejścia pionowego skrawałoby samo czoło.</>}>
      {(c) => (
        <g>
          <rect x={m.X(14)} y={m.Y(0)} width={32 * m.u} height={7 * m.u} fill={c.hatch} className="p-con" />
          <rect x={m.X(17)} y={m.Y(0)} width={26 * m.u} height={4 * m.u} className="panel-bg" />
          <polyline points={pts.map(([x, z]) => `${m.X(x)},${m.Y(z)}`).join(" ")} className="p-cut thick" />
          <line x1={m.X(20)} y1={m.Y(4)} x2={m.X(20)} y2={m.Y(-4) + 3} className="p-bad" markerEnd={c.a("bad")} />
          <T x={m.X(19.4)} y={m.Y(3.2)} anchor="end" cls="t-bad">pionowo</T>
          <T x={m.X(38)} y={m.Y(-1) + 4} cls="t-cut t-b">≈ 2°</T>
          <T x={m.X(45)} y={m.Y(-4) + 4} anchor="end" cls="t-mono">Z−4</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= F6.3: kieszeń okrągła ================= */
export function CirclePocket() {
  const R: [number, number, number, number] = [44, 76, 9, 41];
  const m = mapper(R, [10, 6, 340, 226]);
  const C = { x: 60, y: 25 };
  return (
    <Fig id="f63cp" code="⌀20" title="Kieszeń ⌀20: wejście i wykończenie ściany" h={250} legend={[["acc", "linia śrubowa i odcinek z G41"], ["arc", "ruch po łukach i ścianie"], "plyta"]}
      notes={<><Code k="acc">G03 I-4. Z-1.</Code><Code k="arc">G03 X70. Y25. R7.</Code><Code k="arc">G03 I-10.</Code></>}
      caption={<>Linia śrubowa, w tym widoku okrąg, pokazuje tor środka freza. Najazd, okrąg i odjazd to współrzędne z programu, które sterowanie odsuwa o promień freza.</>}>
      {(c) => (
        <g>
          <rect x={m.X(44)} y={m.Y(41)} width={32 * m.u} height={32 * m.u} className="p-con plyta" />
          <circle cx={m.X(C.x)} cy={m.Y(C.y)} r={10 * m.u} className="panel-bg" />
          <circle cx={m.X(C.x)} cy={m.Y(C.y)} r={10 * m.u} className="p-arc thick" style={{ fill: "none" }} />
          <circle cx={m.X(C.x)} cy={m.Y(C.y)} r={4 * m.u} className="p-acc thick" style={{ fill: "none" }} />
          <line x1={m.X(64)} y1={m.Y(25)} x2={m.X(63)} y2={m.Y(18) + 3} className="p-acc dashed" markerEnd={c.a("acc")} />
          <path d={`M ${m.X(63)} ${m.Y(18)} A ${7 * m.u} ${7 * m.u} 0 0 0 ${m.X(70)} ${m.Y(25)}`} className="p-arc" markerEnd={c.a("arc")} />
          <path d={`M ${m.X(70)} ${m.Y(25)} A ${7 * m.u} ${7 * m.u} 0 0 0 ${m.X(63)} ${m.Y(32)}`} className="p-arc dashed" markerEnd={c.a("arc")} />
          <Pt x={m.X(C.x)} y={m.Y(C.y)} />
          <T x={m.X(57.2)} y={m.Y(18.6)} anchor="middle" cls="t-mono">X60 Y25</T>
          <Pt x={m.X(64)} y={m.Y(25)} label="X64" pos="e" cls="t-mono t-acc" />
          <Pt x={m.X(70)} y={m.Y(25)} label="X70" pos="e" cls="t-mono t-b" />
          <T x={m.X(60)} y={m.Y(36.5)} anchor="middle" cls="t-arc t-b">⌀20</T>
        </g>
      )}
    </Fig>
  );
}

export const f6Figs = {
  "f61-face": () => <FacePass />,
  "f61-os": () => <OsGlowicy />,
  "f61-strategy": () => <FaceStrategy />,
  "f62-pocket": () => <RectPocket />,
  "f62-ramp": () => <RampEntry />,
  "f63-circle": () => <CirclePocket />,
  "f63-kat": () => <KatSpirali />,
};
