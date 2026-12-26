import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { Noz, Walek, Wiertlo } from "@/components/fig-narzedzia";
import { Urwanie } from "@/components/fig-tokarka";

/* Rysunki modułu T6 — rowki i wiercenie osiowe. Z w prawo, X (promień) w górę. */

type M = ReturnType<typeof mapper>;
const P = (m: M, z: number, r: number) => `${m.X(z)},${m.Y(r)}`;

/* ================= T6.1: podcięcie pod gwint ================= */
export function ReliefGroove() {
  const R: [number, number, number, number] = [-25, -11, 6.5, 17.5];
  const m = mapper(R, [14, 6, 332, 214]);
  return (
    <Fig id="t61gr" code="G75" title="Podcięcie 4 × Ø17 nożem szerokim na 3 mm" h={240} legend={["walek", "noz", ["cons", "nóż w drugim wcięciu"]]}
      notes={<><Code k="acc">1. wcięcie: Z−19</Code><Code k="acc">2. wcięcie: Z−20</Code><Code k="con">P — lewe naroże</Code></>}
      caption={<>Nóż zmierzony na lewym narożu, więc Z w programie to położenie jego lewej krawędzi. Rowek jest szerszy niż nóż: wcięcie w Z−19 obrabia Z−19…−16, drugie w Z−20 dochodzi do stopnia.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[-11, 10], [-16, 10], [-16, 8.5], [-20, 8.5], [-20, 14], [-21, 15], [-25, 15]]} polowa od={6.5} urwany />
          <Noz typ="rowek" tip={[m.X(-19), m.Y(8.5)]} s={m.u} dl={14} />
          <path d={`M ${m.X(-20)} ${m.Y(17.5)} V ${m.Y(8.5)} H ${m.X(-17)}`} className="p-cons" />
          <Pt x={m.X(-19)} y={m.Y(8.5)} label="P" pos="sw" cls="t-acc t-b" dot="pt-acc" />
          <Dim x1={m.X(-20)} y1={m.Y(10)} x2={m.X(-16)} y2={m.Y(10)} off={-m.u * 0.6} label="4" c={c} cls="t-mono" />
          <Dim x1={m.X(-14)} y1={m.Y(8.5)} x2={m.X(-14)} y2={m.Y(10)} label="1,5" c={c} lside={1} cls="t-mono" />
          <line x1={m.X(-16)} y1={m.Y(8.5)} x2={m.X(-13)} y2={m.Y(8.5)} className="p-cons" />
          <T x={m.X(-15.6)} y={m.Y(11.6)} cls="t-mut">Ø20 pod gwint</T>
          <T x={m.X(-18)} y={m.Y(7.3)} anchor="middle" cls="t-mono t-b">Ø17</T>
          <T x={m.X(-24.6)} y={m.Y(16)} cls="t-mut">stopień Ø30</T>
          <Step x={m.X(-17.5)} y={m.Y(14)} n={1} />
          <Step x={m.X(-17.5)} y={m.Y(9.4)} n={2} />
          <Step x={m.X(-19.5)} y={m.Y(16.6)} n={3} />
        </g>
      )}
    </Fig>
  );
}

/* ================= T6.1: wcinanie z wycofaniem ================= */
export function GroovePeck() {
  const X = (z: number) => 90 + z * 30, Y = (r: number) => 30 + (11 - r) * 55;
  return (
    <Fig id="t61pk" code="P R" title="Jedno wcięcie G75 — schemat, skala powiększona" h={200} legend={["cut", "rap"]}
      notes={<><Code k="cut">P1500 — 1,5 mm na stronę</Code><Code k="rap">R0.5 — wycofanie</Code></>}
      caption={<>Nóż wcina się o P i cofa o R, żeby złamać wiór, a na dnie wraca szybko do średnicy startowej i przesuwa się o Q. P i Q podaje się bez kropki, w mikrometrach (system 0,001 mm): P1500 = 1,5 mm.</>}>
      {() => (
        <g>
          <line x1={X(0)} y1={Y(11)} x2={X(0)} y2={Y(9.5) - 3} className="p-cut thick" markerEnd="url(#t61pk-a-cut)" />
          <line x1={X(0) + 8} y1={Y(9.5)} x2={X(0) + 8} y2={Y(10) + 3} className="p-rap" markerEnd="url(#t61pk-a-rap)" />
          <line x1={X(0) + 16} y1={Y(10)} x2={X(0) + 16} y2={Y(8.5) - 3} className="p-cut thick" markerEnd="url(#t61pk-a-cut)" />
          <line x1={X(0) + 24} y1={Y(8.5)} x2={X(0) + 24} y2={Y(11) + 3} className="p-rap" markerEnd="url(#t61pk-a-rap)" />
          {[11, 10, 9.5, 8.5].map((r) => <line key={r} x1={X(0) - 30} y1={Y(r)} x2={X(0) + 60} y2={Y(r)} className="p-ext" />)}
          <T x={X(0) + 66} y={Y(11) + 4} cls="t-mono">Ø22 — start</T>
          <T x={X(0) + 66} y={Y(10) + 4} cls="t-mono t-rap">Ø20 — po wycofaniu</T>
          <T x={X(0) + 66} y={Y(9.5) + 4} cls="t-mono t-cut">Ø19 — 1. wejście</T>
          <T x={X(0) + 66} y={Y(8.5) + 4} cls="t-mono t-cut t-b">Ø17 — dno</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T6.2: wiercenie osiowe ================= */
export function AxialDrill() {
  const R: [number, number, number, number] = [-20, 23, -10.5, 12];
  const m = mapper(R, [12, 6, 336, 196]);
  const st = 4 / Math.tan((59 * Math.PI) / 180);          // stożek wiertła ⌀8 o kącie 118°
  return (
    <Fig id="t62dr" code="G74" title="Wiercenie w osi: G74 z wejściami po 3 mm" h={212} legend={["dim", ["stock", "przekrój przez otwór"], ["noz", "wiertło"]]}
      notes={<><Code k="cut">G74 Z-15. Q3000 F0.08</Code><Code k="con">G97 S1200</Code></>}
      caption={<>Wiertło stoi w osi (X0), a G74 wchodzi po Q = 3 mm, cofa się o R i wchodzi dalej, aż czubek dojdzie do Z−15. Obroty stałe (G97), bo w osi średnica jest zerowa.</>}>
      {(c) => (
        <g>
          <path d={`M ${m.X(-20)} ${m.Y(10)} H ${m.X(0)} V ${m.Y(-10)} H ${m.X(-20)}`} fill={c.hatch} className="p-con" />
          <Urwanie x1={m.X(-20)} y1={m.Y(10)} x2={m.X(-20)} y2={m.Y(-10)} />
          <polygon points={`${P(m, 0, 4)} ${P(m, -15 + st, 4)} ${P(m, -15, 0)} ${P(m, -15 + st, -4)} ${P(m, 0, -4)}`} className="hole" />
          <line x1={m.X(-15 + st)} y1={m.Y(4)} x2={m.X(-15 + st)} y2={m.Y(-4)} className="p-ext" />
          <g transform={`rotate(180 ${m.X(12.5)} ${m.Y(0)})`}>
            <Wiertlo id="t62w" x0={m.X(2)} xTip={m.X(23)} y={m.Y(0)} d={8 * m.u} lc={15 * m.u} dCh={8 * m.u} />
          </g>
          <line x1={m.X(-20) - 6} y1={m.Y(0)} x2={m.X(23) + 4} y2={m.Y(0)} className="axis-c" />
          <Dim x1={m.X(0)} y1={m.Y(7)} x2={m.X(-15)} y2={m.Y(7)} label="Z−15" c={c} lside={1} cls="t-mono t-b" />
          <line x1={m.X(-15)} y1={m.Y(0) - 3} x2={m.X(-15)} y2={m.Y(7) - 4} className="p-ext" />
          <T x={m.X(-6)} y={m.Y(1.4)} anchor="middle" cls="t-mono t-b">Ø8</T>
          <T x={m.X(12.5)} y={m.Y(-6.2)} anchor="middle" cls="t-mut t-sm">wiertło</T>
        </g>
      )}
    </Fig>
  );
}


/* ================= T6.2: przykład — wejścia G74 ================= */
export function DrillPecks() {
  const X = (z: number) => 318 - (2 - z) * 16, row = (i: number) => 52 + i * 24;
  const ends = [-1, -4, -7, -10, -13, -15];
  return (
    <Fig id="t62pk" code="Q R" title="G74 Z-15. Q3000: wejścia od Z2 do Z−15" h={236} legend={["cut", "rap"]}
      notes={<><Code k="con">1  G97 S1200 M03</Code><Code k="rap">2  G00 X0. Z2.</Code><Code k="acc">3  G74 R0.5 · 4  G74 Z-15. Q3000 F0.08</Code></>}
      caption={<>Każdy wiersz to jedno wejście czubka od Z2: po 3 mm z wycofaniem o 0,5 mm, ostatnie krótsze — do Z−15. Na końcu powrót ruchem szybkim do Z2.</>}>
      {(c) => (
        <g>
          <line x1={X(0)} y1={34} x2={X(0)} y2={row(5) + 12} className="p-cons" />
          <T x={X(0)} y={28} anchor="middle" cls="t-mut t-sm">czoło Z0</T>
          <line x1={X(-15)} y1={34} x2={X(-15)} y2={row(5) + 12} className="p-ext" />
          <T x={X(-15)} y={28} anchor="middle" cls="t-mono t-sm t-b">Z−15</T>
          <T x={X(2)} y={28} anchor="middle" cls="t-mono t-sm">Z2</T>
          {ends.map((z, i) => {
            const z0 = i === 0 ? 2 : ends[i - 1] + 0.5;
            return (
              <g key={z}>
                <line x1={X(z0)} y1={row(i)} x2={X(z) + 3} y2={row(i)} className="p-cut thick" markerEnd={c.a("cut")} />
                {i < ends.length - 1 && <line x1={X(z)} y1={row(i) + 6} x2={X(z + 0.5) - 1} y2={row(i) + 6} className="p-rap" />}
                <T x={X(z) - 6} y={row(i) + 4} anchor="end" cls="t-mono t-sm">{`Z${z}`.replace("-", "−")}</T>
              </g>
            );
          })}
          <line x1={X(-15)} y1={row(5) + 8} x2={X(2) - 3} y2={row(5) + 8} className="p-rap" markerEnd={c.a("rap")} />
          <Step x={X(2) + 14} y={row(0)} n={2} />
          <Step x={X(-4) + 2} y={row(1) + 16} n={3} />
          <Step x={X(-15) + 14} y={row(5) + 24} n={4} />
          <Step x={X(2)} y={row(5) + 24} n={1} />
          <T x={X(2) - 12} y={row(5) + 28} anchor="end" cls="t-mono t-sm">G97 S1200</T>
        </g>
      )}
    </Fig>
  );
}

export const t6Figs = {
  "t61-groove": () => <ReliefGroove />,
  "t61-peck": () => <GroovePeck />,
  "t62-drill": () => <AxialDrill />,
  "t62-pecks": () => <DrillPecks />,
};
