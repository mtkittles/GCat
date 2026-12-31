import { Code, Dim, Fig, mapper, Pt, Step, T } from "@/components/fig";
import { NarozeRowka } from "@/components/figs-lazy";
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
    <Fig id="t61gr" code="G75" title="Podcięcie 4 × ⌀17 nożem o szerokości 3 mm" h={240} legend={["walek", ["noz", "nóż w pierwszym wcięciu"], ["cons", "nóż w drugim wcięciu"], "rap"]}
      caption={<>Punkt P to lewe naroże noża, którego położenie podaje Z. Pierwsze wcięcie sięga do Z−16, a drugie do czoła stopnia.</>}>
      {(c) => (
        <g>
          <Walek m={m} pts={[[-11, 10], [-16, 10], [-16, 8.5], [-20, 8.5], [-20, 14], [-21, 15], [-25, 15]]} polowa od={6.5} urwany />
          <Noz typ="rowek" tip={[m.X(-19), m.Y(8.5)]} s={m.u} dl={14} />
          <path d={`M ${m.X(-20)} ${m.Y(17.5)} V ${m.Y(8.5)} H ${m.X(-17)}`} className="p-cons" />
          <Pt x={m.X(-19)} y={m.Y(8.5)} label="P" pos="sw" cls="t-acc t-b" dot="pt-acc" />
          <Dim x1={m.X(-20)} y1={m.Y(10)} x2={m.X(-16)} y2={m.Y(10)} off={-m.u * 0.6} label="4" c={c} cls="t-mono" />
          <Dim x1={m.X(-14)} y1={m.Y(8.5)} x2={m.X(-14)} y2={m.Y(10)} label="1,5" c={c} lside={1} cls="t-mono" />
          <line x1={m.X(-16)} y1={m.Y(8.5)} x2={m.X(-13)} y2={m.Y(8.5)} className="p-cons" />
          <T x={m.X(-14.6)} y={m.Y(10) - 8} cls="t-mut">czop ⌀20</T>
          <T x={m.X(-18)} y={m.Y(7.3)} anchor="middle" cls="t-mono t-b">⌀17</T>
          <T x={m.X(-24.6)} y={m.Y(16)} cls="t-mut">stopień ⌀30</T>
          <Step x={m.X(-17.5)} y={m.Y(14)} n={1} />
          <Step x={m.X(-17.5)} y={m.Y(9.4)} n={2} />
          <Step x={m.X(-19.5)} y={m.Y(15.6)} n={3} />
          <line x1={m.X(-15.4)} y1={m.Y(13)} x2={m.X(-15.4)} y2={m.Y(17.2)} className="p-rap thick" markerEnd={c.a("rap")} />
          <Step x={m.X(-15.4) + 14} y={m.Y(15)} n={4} />
          <T x={m.X(-15.4) + 26} y={m.Y(15) + 4} cls="t-rap t-mono t-sm">X44</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T6.1: wcinanie z wycofaniem ================= */
export function GroovePeck() {
  const X = (z: number) => 90 + z * 30, Y = (r: number) => 30 + (11 - r) * 55;
  return (
    <Fig id="t61pk" code="P R" title="Jedno wcięcie cyklu G75" h={200} legend={["cut", "rap"]}
      znak="bez skali" znakOpis="Kolejne ruchy są odsunięte od siebie, aby było je widać. W rzeczywistości nóż porusza się po jednej linii w osi X."
      notes={<><Code k="cut">P1500: wejście 1,5 mm na stronę</Code><Code k="rap">R0.5: wycofanie 0,5 mm</Code></>}
      caption={<>Po każdym wejściu nóż wycofuje się o R. Z dna wraca do średnicy początkowej i przesuwa się o Q do następnego wcięcia.</>}>
      {() => (
        <g>
          <line x1={X(0)} y1={Y(11)} x2={X(0)} y2={Y(9.5) - 3} className="p-cut thick" markerEnd="url(#t61pk-a-cut)" />
          <line x1={X(0) + 8} y1={Y(9.5)} x2={X(0) + 8} y2={Y(10) + 3} className="p-rap" markerEnd="url(#t61pk-a-rap)" />
          <line x1={X(0) + 16} y1={Y(10)} x2={X(0) + 16} y2={Y(8.5) - 3} className="p-cut thick" markerEnd="url(#t61pk-a-cut)" />
          <line x1={X(0) + 24} y1={Y(8.5)} x2={X(0) + 24} y2={Y(11) + 3} className="p-rap" markerEnd="url(#t61pk-a-rap)" />
          {[11, 10, 9.5, 8.5].map((r) => <line key={r} x1={X(0) - 30} y1={Y(r)} x2={X(0) + 60} y2={Y(r)} className="p-ext" />)}
          <T x={X(0) + 66} y={Y(11) + 4} cls="t-mono">⌀22: początek</T>
          <T x={X(0) + 66} y={Y(10) + 4} cls="t-mono t-rap">⌀20: po wycofaniu</T>
          <T x={X(0) + 66} y={Y(9.5) + 4} cls="t-mono t-cut">⌀19: 1. wejście</T>
          <T x={X(0) + 66} y={Y(8.5) + 4} cls="t-mono t-cut t-b">⌀17: dno</T>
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
    <Fig id="t62dr" code="G74" title="Otwór ⌀8 w osi wałka" h={212} legend={["dim", ["stock", "przekrój przez otwór"], ["noz", "wiertło"]]}
      caption={<>Oś wiertła pokrywa się z osią obrotu, czyli z X0. Z−15 to położenie wierzchołka, a pełna średnica kończy się wcześniej.</>}>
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
          <T x={m.X(-6)} y={m.Y(1.4)} anchor="middle" cls="t-mono t-b">⌀8</T>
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
    <Fig id="t62pk" code="Q R" title="Wejścia cyklu G74 od Z2 do Z−15" h={236} legend={["cut", "rap"]}
      znak="bez skali" znakOpis="Kolejne wejścia są narysowane jedno pod drugim, aby było je widać. Wiertło porusza się cały czas w osi X0."
      caption={<>Jeden wiersz to jedno wejście wierzchołka wiertła. Ostatnie jest krótsze, bo do dna zostają 2 mm.</>}>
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
          <T x={X(2) - 12} y={row(5) + 28} anchor="end" cls="t-mono t-sm">G97 S600</T>
        </g>
      )}
    </Fig>
  );
}

export const t6Figs = {
  "t61-groove": () => <ReliefGroove />,
  "t61-naroze": () => <NarozeRowka />,
  "t61-peck": () => <GroovePeck />,
  "t62-drill": () => <AxialDrill />,
  "t62-pecks": () => <DrillPecks />,
};
