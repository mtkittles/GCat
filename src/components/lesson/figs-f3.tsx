import { Code, Fig, mapper, Pt, Step, T, Dim } from "@/components/fig";
import { FrezPion } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";
import { TorG00 } from "@/components/figs-lazy";

/* Rysunki modułu F3: ruchy. Styl i kolory z fig.tsx. */

/* ================= F3.1: bezpieczny najazd ================= */
export function SafeApproach() {
  const R: [number, number, number, number] = [-40, 62, -24, 57];
  const m = mapper(R, [10, 6, 340, 236]);
  const S = { x: 40, z: 50 }, E = { x: -20, z: 5 }, dol = -5;
  // jeden blok na Z−5, gdy oś Z jest szybsza: Z kończy ruch, gdy oś X jest w X7; powierzchnia Z0 w X10
  const knee = { x: 7, z: dol }, styk = { x: 10, z: 0 };
  return (
    <Fig id="f31ap" code="G00" title="Dwa sposoby najazdu, widok z boku" h={250} legend={["rap", "bad", ["plyta", "półfabrykat"]]}
      notes={<><Code k="rap">G00 X-20. Y10.</Code><Code k="rap">G00 Z5.</Code><Code k="bad">G00 X-20. Y10. Z-5.</Code></>}
      znak="przykład" znakOpis="Czerwony tor to jeden z możliwych przebiegów: oś Z porusza się tu prawie dwa razy szybciej niż oś X. Kształt toru zależy od maszyny."
      caption={<>Po osobnych blokach (1, 2) frez schodzi dopiero obok płytki. Po jednym bloku może wejść w materiał ruchem szybkim.</>}>
      {(c) => (
        <g>
          <path d={`M${m.X(62)} ${m.Y(0)}H${m.X(-2)}V${m.Y(-20)}H${m.X(62)}`} className="p-con plyta" />
          <Urwanie x1={m.X(62)} y1={m.Y(0)} x2={m.X(62)} y2={m.Y(-20)} />
          <line x1={m.X(-40)} y1={m.Y(0)} x2={m.X(-2)} y2={m.Y(0)} className="p-cons" />
          <T x={m.X(60)} y={m.Y(0) + 14} anchor="end" cls="t-mut t-mono">Z0</T>
          <line x1={m.X(S.x)} y1={m.Y(S.z)} x2={m.X(E.x) + 3} y2={m.Y(S.z)} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={m.X(E.x)} y1={m.Y(S.z)} x2={m.X(E.x)} y2={m.Y(E.z) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <polyline points={`${m.X(S.x)},${m.Y(S.z)} ${m.X(knee.x)},${m.Y(knee.z)} ${m.X(-13)},${m.Y(dol)}`} className="p-bad" markerEnd={c.a("bad")} />
          <path d={`M${m.X(styk.x) - 6} ${m.Y(0) - 6}l12 12m0 -12l-12 12`} className="p-bad thick" />
          <T x={m.X(29)} y={m.Y(24)} cls="t-bad t-b">jeden blok</T>
          <Step x={m.X(8)} y={m.Y(S.z)} n={1} />
          <Step x={m.X(E.x) - 14} y={m.Y(36)} n={2} />
          <Pt x={m.X(S.x)} y={m.Y(S.z)} label="X40 Z50" pos="s" cls="t-mono t-b" />
          {/* frez ⌀10 w położeniu docelowym: krawędzie X−25 i X−15 */}
          <FrezPion x={m.X(E.x)} yTip={m.Y(E.z)} d={10 * m.u} lc={16 * m.u} ch={6 * m.u} opacity={0.7} />
          <Pt x={m.X(E.x)} y={m.Y(E.z)} label="Z5" pos="sw" cls="t-mono t-b" />
          <line x1={m.X(-15)} y1={m.Y(E.z)} x2={m.X(-15)} y2={m.Y(-15)} className="p-ext" />
          <Dim c={c} x1={m.X(-15)} y1={m.Y(-12)} x2={m.X(-2)} y2={m.Y(-12)} label="13" lside={1} />
          <T x={m.X(-15) - 4} y={m.Y(-15)} anchor="end" cls="t-mono t-sm">X−15</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.3: znak R ================= */
export function RSign() {
  const A = { x: 110, y: 146 }, B = { x: 250, y: 146 }, r = 86;
  return (
    <Fig id="f33rs" code="R±" title="Dwa łuki G02 o tym samym promieniu" h={196} legend={["arc"]}
      notes={<><Code k="arc">G02 X… Y… R43.</Code><Code k="arc">G02 X… Y… R-43.</Code></>}
      caption={<>Punkty A i B łączą dwa łuki o tym samym promieniu i kierunku. Dodatnia wartość R wybiera krótki, a ujemna długi.</>}>
      {(c) => (
        <g>
          <path d={`M ${A.x} ${A.y} A ${r} ${r} 0 0 1 ${B.x} ${B.y}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <path d={`M ${A.x} ${A.y} A ${r} ${r} 0 1 1 ${B.x} ${B.y}`} className="p-arc dashed" markerEnd={c.a("arc")} />
          <Pt x={A.x} y={A.y} label="A, początek" pos="w" cls="t-b" />
          <Pt x={B.x} y={B.y} label="B, koniec" pos="e" cls="t-b" />
          <T x={180} y={138} anchor="middle" cls="t-arc t-b">R+, krótki</T>
          <T x={180} y={62} anchor="middle" cls="t-arc t-b">R−, długi</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.3: naroże płytki ================= */
export function CornerArc() {
  const R: [number, number, number, number] = [-14, 36, 20, 62];
  const m = mapper(R, [12, 6, 336, 226]);
  const C = { x: 10, y: 40 };
  const part = `M ${m.X(0)} ${m.Y(20)} L ${m.X(0)} ${m.Y(40)} A ${10 * m.u} ${10 * m.u} 0 0 1 ${m.X(10)} ${m.Y(50)} L ${m.X(36)} ${m.Y(50)} L ${m.X(36)} ${m.Y(20)} Z`;
  return (
    <Fig id="f33co" code="R15" title="Naroże R10 i tor środka freza ⌀10" h={248} legend={["cut", "arc", "plyta", "allow"]}
      notes={<><Code k="con">naroże przedmiotu R10</Code><Code k="arc">G02 X10. Y55. R15.</Code></>}
      caption={<>Naroże przedmiotu ma promień 10 mm, a tor środka freza 15 mm. Oba łuki mają wspólny środek w położeniu X10 Y40.</>}>
      {(c) => (
        <g>
          <rect x={m.X(-2)} y={m.Y(52)} width={38 * m.u} height={32 * m.u} className="allow" />
          <path d={part} style={{ fill: "var(--paper)" }} />
          <path d={part} className="p-con plyta" />
          <line x1={m.X(-5)} y1={m.Y(20)} x2={m.X(-5)} y2={m.Y(40)} className="p-cut thick" />
          <path d={`M ${m.X(-5)} ${m.Y(40)} A ${15 * m.u} ${15 * m.u} 0 0 1 ${m.X(10)} ${m.Y(55)}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <line x1={m.X(10)} y1={m.Y(55)} x2={m.X(36)} y2={m.Y(55)} className="p-cut thick" />
          <circle cx={m.X(-5)} cy={m.Y(40)} r={5 * m.u} className="tool" />
          <line x1={m.X(C.x)} y1={m.Y(C.y)} x2={m.X(C.x) - 15 * m.u * Math.cos(Math.PI / 4) + 2} y2={m.Y(C.y) - 15 * m.u * Math.sin(Math.PI / 4) + 2} className="p-dim" markerEnd={c.a("dim")} />
          <T x={m.X(C.x) - 7.5 * m.u * Math.cos(Math.PI / 4) + 6} y={m.Y(C.y) - 7.5 * m.u * Math.sin(Math.PI / 4) + 12} cls="t-arc t-b t-mono">R15</T>
          <line x1={m.X(C.x)} y1={m.Y(C.y)} x2={m.X(C.x) - 10 * m.u * Math.cos(Math.PI / 2.4) + 1} y2={m.Y(C.y) - 10 * m.u * Math.sin(Math.PI / 2.4) + 2} className="p-dim" markerEnd={c.a("dim")} />
          <T x={m.X(C.x) - 5 * m.u * Math.cos(Math.PI / 2.4) + 6} y={m.Y(C.y) - 5 * m.u * Math.sin(Math.PI / 2.4)} cls="t-b t-mono">R10</T>
          <T x={m.X(-5)} y={m.Y(40) + 5 * m.u + 14} anchor="middle" cls="t-mono t-sm">⌀10</T>
          <Pt x={m.X(C.x)} y={m.Y(C.y)} label="środek X10 Y40" pos="se" cls="t-mono" />
          <Pt x={m.X(-5)} y={m.Y(40)} label="X−5 Y40" pos="w" cls="t-mono t-b" />
          <Pt x={m.X(10)} y={m.Y(55)} label="X10 Y55" pos="n" cls="t-mono t-b" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.4: pełny okrąg przez I ================= */
export function FullCircle() {
  const R: [number, number, number, number] = [-6, 86, -6, 56];
  const m = mapper(R, [12, 6, 336, 214]);
  const C = { x: 40, y: 25 }, r = 10;
  return (
    <Fig id="f34fc" code="I J" title="Pełny okrąg z adresem I" h={236} legend={["arc", "acc", "plyta"]}
      notes={<><Code k="arc">G02 I-10. J0.</Code><Code k="acc">I = 40 − 50</Code></>}
      caption={<>Środek okręgu leży 10 mm od punktu początkowego w kierunku X−. Pomarańczowy pierścień to rowek wykonany frezem ⌀10.</>}>
      {(c) => (
        <g>
          <rect x={m.X(0)} y={m.Y(50)} width={80 * m.u} height={50 * m.u} className="p-con plyta" />
          <circle cx={m.X(C.x)} cy={m.Y(C.y)} r={10 * m.u} className="allow" style={{ fill: "none", strokeWidth: 10 * m.u, stroke: "color-mix(in srgb, var(--accent) 30%, transparent)", strokeDasharray: "none" }} />
          <circle cx={m.X(C.x)} cy={m.Y(C.y)} r={r * m.u} className="p-arc thick" />
          <path d={`M ${m.X(50)} ${m.Y(25)} A ${r * m.u} ${r * m.u} 0 0 1 ${m.X(40)} ${m.Y(15)}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <line x1={m.X(50)} y1={m.Y(25) - 14} x2={m.X(40) + 2} y2={m.Y(25) - 14} className="p-acc" markerEnd={c.a("acc")} />
          <T x={m.X(45)} y={m.Y(25) - 20} anchor="middle" cls="t-acc t-b t-mono">I−10</T>
          <Pt x={m.X(C.x)} y={m.Y(C.y)} label="środek X40 Y25" pos="sw" cls="t-mono" />
          <Pt x={m.X(50)} y={m.Y(25)} label="początek i koniec" pos="e" cls="t-mono t-b" />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-b" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.2: przykład — tor środka wokół płytki ================= */
export function PlatePath() {
  const R: [number, number, number, number] = [-26, 100, -14, 66];
  const m = mapper(R, [10, 8, 340, 214]);
  const P: [number, number][] = [[-5, 10], [-5, 55], [85, 55], [85, -5], [-5, -5], [-5, 10]];
  return (
    <Fig id="f32pp" code="G01" title="Kontur gotowy 80 × 50 i tor środka freza ⌀10" h={232} legend={["cut", "plyta", "allow"]}
      notes={<><Code k="cut">Y55. → X85. → Y-5. → X-5. → Y10.</Code></>}
      caption={<>Tor środka leży 5 mm na zewnątrz konturu gotowego, więc obwód freza przebiega po konturze, a ostrza usuwają naddatek. Numery odpowiadają krokom przykładu.</>}>
      {(c) => (
        <g>
          <rect x={m.X(-2)} y={m.Y(52)} width={84 * m.u} height={54 * m.u} className="allow" />
          <rect x={m.X(0)} y={m.Y(50)} width={80 * m.u} height={50 * m.u} style={{ fill: "var(--paper)" }} />
          <rect x={m.X(0)} y={m.Y(50)} width={80 * m.u} height={50 * m.u} className="p-con plyta" />
          <circle cx={m.X(-5)} cy={m.Y(25)} r={5 * m.u} className="tool" />
          <T x={m.X(-5) - 5 * m.u - 4} y={m.Y(25) + 4} anchor="end" cls="t-mono t-sm">⌀10</T>
          <line x1={m.X(-20)} y1={m.Y(10)} x2={m.X(-5) - 3} y2={m.Y(10)} className="p-cut" markerEnd={c.a("cut")} />
          <Pt x={m.X(-20)} y={m.Y(10)} label="X−20 Y10" pos="n" cls="t-mono t-sm" />
          {P.slice(0, -1).map((p, i) => {
            const q = P[i + 1];
            return <line key={i} x1={m.X(p[0])} y1={m.Y(p[1])} x2={m.X(q[0])} y2={m.Y(q[1])} className="p-cut thick" markerEnd={c.a("cut")} />;
          })}
          <T x={m.X(-5) - 6} y={m.Y(40)} anchor="end" cls="t-cut t-b t-mono">X−5</T>
          <T x={m.X(40)} y={m.Y(55) - 7} anchor="middle" cls="t-cut t-b t-mono">Y55</T>
          <T x={m.X(85) + 6} y={m.Y(25)} cls="t-cut t-b t-mono">X85</T>
          <T x={m.X(40)} y={m.Y(-5) + 15} anchor="middle" cls="t-cut t-b t-mono">Y−5</T>
          <Step x={m.X(-5) + 16} y={m.Y(40)} n={1} />
          <Step x={m.X(20)} y={m.Y(55) + 13} n={2} />
          <Step x={m.X(85) - 14} y={m.Y(25)} n={3} />
          <Step x={m.X(20)} y={m.Y(-5) - 13} n={4} />
          <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="ne" cls="t-b" dot="pt-acc" />
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.4: przykład — to samo naroże przez I, J ================= */
export function CornerIJ() {
  const R: [number, number, number, number] = [-16.5, 33.5, 20, 62];
  const m = mapper(R, [12, 6, 336, 226]);
  const part = `M ${m.X(0)} ${m.Y(20)} L ${m.X(0)} ${m.Y(40)} A ${10 * m.u} ${10 * m.u} 0 0 1 ${m.X(10)} ${m.Y(50)} L ${m.X(33.5)} ${m.Y(50)} L ${m.X(33.5)} ${m.Y(20)} Z`;
  return (
    <Fig id="f34ij" code="I J" title="Naroże z adresami I oraz J" h={248} legend={["arc", "acc", "plyta"]}
      notes={<><Code k="arc">G02 X10. Y55. I15. J0.</Code></>}
      caption={<>Strzałka pokazuje odległość od punktu początkowego łuku do jego środka. Wartość J wynosi zero, więc nie ma swojej strzałki.</>}
      marks={[<>I = 10 − (−5) = 15</>, <>J = 40 − 40 = 0</>, <>kierunek G02</>, <>punkt końcowy X10 Y55</>]}>
      {(c) => (
        <g>
          <path d={part} className="p-con plyta" />
          <path d={`M ${m.X(-5)} ${m.Y(40)} A ${15 * m.u} ${15 * m.u} 0 0 1 ${m.X(10)} ${m.Y(55)}`} className="p-arc thick" markerEnd={c.a("arc")} />
          <line x1={m.X(-5)} y1={m.Y(40)} x2={m.X(10) - 3} y2={m.Y(40)} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={m.X(2.5)} y={m.Y(40) - 8} anchor="middle" cls="t-acc t-b t-mono">I15</T>
          <Step x={m.X(2.5)} y={m.Y(40) - 26} n={1} />
          <T x={m.X(10) + 6} y={m.Y(40) - 8} cls="t-acc t-b t-mono">J0</T>
          <Step x={m.X(10) + 34} y={m.Y(40) - 12} n={2} />
          <Step x={m.X(-3)} y={m.Y(52)} n={3} />
          <Pt x={m.X(10)} y={m.Y(40)} label="środek X10 Y40" pos="s" cls="t-mono t-sm" />
          <Pt x={m.X(-5)} y={m.Y(40)} label="X−5 Y40" pos="w" cls="t-mono t-b t-sm" />
          <Pt x={m.X(10)} y={m.Y(55)} label="X10 Y55" pos="n" cls="t-mono t-b" />
          <Step x={m.X(10) + 52} y={m.Y(55) - 14} n={4} />
        </g>
      )}
    </Fig>
  );
}

/* ================= F3.5: przykład — Z w czasie, postój na dnie ================= */
export function DwellTime() {
  // oś pozioma: czas bez skali, pionowa: Z (−3..6); trzy obroty na dnie przy S600 = 0,3 s
  const X = (t: number) => 60 + t * 270, Y = (z: number) => 30 + (6 - z) * 16, a = 0.3, b = 0.6;
  return (
    <Fig id="f35dw" code="G04" title="Położenie Z podczas nawiercania" h={206} legend={["cut", "rap", ["acc", "postój"]]}
      notes={<><Code k="cut">G01 Z-2. F36</Code><Code k="acc">G04 X0.3</Code><Code k="rap">G00 Z5.</Code></>}
      znak="bez skali" znakOpis="Czasu ruchu roboczego i odjazdu nie narysowano w skali. Zejście z posuwem 36 mm/min trwa znacznie dłużej niż postój."
      caption={<>Podczas postoju położenie Z się nie zmienia, a narzędzie wykonuje trzy obroty na dnie.</>}
      marks={[<>ruch roboczy na dno, posuw F36</>, <>postój 0,3 s, czyli trzy obroty przy S600</>, <>odjazd ruchem szybkim</>]}>
      {() => (
        <g>
          <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0)} className="p-cons" strokeDasharray="3 3" />
          <T x={X(0) - 6} y={Y(0) + 4} anchor="end" cls="t-mut t-sm">Z0</T>
          <T x={X(0) - 6} y={Y(5) + 4} anchor="end" cls="t-mono t-sm">Z5</T>
          <T x={X(0) - 6} y={Y(-2) + 4} anchor="end" cls="t-mono t-sm">Z−2</T>
          <line x1={X(0)} y1={Y(5)} x2={X(a)} y2={Y(-2)} className="p-cut thick" />
          <line x1={X(a)} y1={Y(-2)} x2={X(b)} y2={Y(-2)} className="p-acc thick" />
          <line x1={X(b)} y1={Y(-2)} x2={X(b + 0.04)} y2={Y(5)} className="p-rap thick" />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={X(a + (k * (b - a)) / 3)} y1={Y(-2) + 5} x2={X(a + (k * (b - a)) / 3)} y2={Y(-2) + 12} className="p-acc" />)}
          <T x={X((a + b) / 2)} y={Y(-2) + 26} anchor="middle" cls="t-acc t-b t-sm">0,3 s, trzy obroty</T>
          <Step x={X(0.1)} y={Y(1.6)} n={1} />
          <Step x={X((a + b) / 2)} y={Y(-2) - 14} n={2} />
          <Step x={X(b + 0.09)} y={Y(2)} n={3} />
          <T x={X(1)} y={Y(-3) + 18} anchor="end" cls="t-mut t-sm">czas →</T>
        </g>
      )}
    </Fig>
  );
}

export const f3Figs = {
  "f31-tor": () => <TorG00 />,
  "f31-approach": () => <SafeApproach />,
  "f33-rsign": () => <RSign />,
  "f33-corner": () => <CornerArc />,
  "f34-circle": () => <FullCircle />,
  "f32-path": () => <PlatePath />,
  "f34-ij": () => <CornerIJ />,
  "f35-dwell": () => <DwellTime />,
};
