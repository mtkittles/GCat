import { Dim, Fig, Pt, Step, T } from "@/components/fig";
import { PrzejsciaG76 } from "@/components/figs-lazy";
import { Walek } from "@/components/fig-narzedzia";
import { bruzda, sciezkaZarysu } from "@/lib/zarys-gwintu";

/* Rysunki modułu T7 — toczenie gwintu. Z w prawo, X (promień) w górę. */

/* ================= T7.1: profil M20×1,5 ================= */
export function ThreadProfile() {
  const p = 78, x0 = 54, xk = 292, yg = 74;               // skok w pikselach, środek pierwszego wierzchołka, koniec przekroju, średnica zewnętrzna
  const g = bruzda(p), yd = yg + g.h3, W = x0 + 1.5 * p, yo = yg + g.ostrze;
  const naBoku = (r: number) => ({ dx: r / 2, dy: r * Math.cos(Math.PI / 6) }), k = naBoku(g.ostrze / Math.cos(Math.PI / 6)), l = naBoku(44);
  return (
    <Fig id="t71pr" code="P h3" title="Zarys gwintu zewnętrznego M20 × 1,5" h={196} legend={["dim", "walek"]}
      caption={<>Podziałka P to odległość sąsiednich zwojów. Wysokość zwoju 0,92 mm mierzy się w kierunku osi X, na jedną stronę.</>}>
      {(c) => (
        <g>
          <defs><clipPath id="t71pr-c"><rect x={16} y={0} width={xk - 16} height={196} /></clipPath></defs>
          <path clipPath="url(#t71pr-c)" d={`M ${x0 - p} 172 V ${yg} ${sciezkaZarysu({ P: p, n: 5, x0: x0 - p, y0: yg })} V 172 Z`} className="p-con walek-kon" />
          <line x1={xk} y1={yg} x2={xk} y2={172} className="p-con" />
          <line x1={16} y1={yg} x2={330} y2={yg} className="p-cons" />
          <line x1={16} y1={yd} x2={330} y2={yd} className="p-cons" />
          <path d={`M ${W - k.dx} ${yo - k.dy} L ${W} ${yo} L ${W + k.dx} ${yo - k.dy}`} className="p-dim" />
          <path d={`M ${W - l.dx} ${yo - l.dy} A 44 44 0 0 1 ${W + l.dx} ${yo - l.dy}`} className="p-dim" />
          <T x={W} y={yo - 49} anchor="middle" cls="t-mono t-b">60°</T>
          {[2, 3].map((n) => <line key={n} x1={x0 + n * p} y1={yg - 3} x2={x0 + n * p} y2={yg - 24} className="p-ext" />)}
          <Dim x1={x0 + 2 * p} y1={yg - 20} x2={x0 + 3 * p} y2={yg - 20} label="P 1,5" c={c} cls="t-mono t-acc t-b" />
          <Dim x1={318} y1={yg} x2={318} y2={yd} label="" c={c} />
          <T x={324} y={(yg + yd) / 2 + 4} cls="t-mono t-acc t-b">0,92</T>
          <T x={20} y={yg - 8} cls="t-mono">⌀20</T>
          <T x={20} y={yd + 16} cls="t-mono">⌀18,16</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T7.2: przejście G32 ================= */
export function G32Pass() {
  const X = (z: number) => 26 + (z + 20) * 13, Y = (r: number) => 180 - (r - 8.5) * 55;
  return (
    <Fig id="t72pl" code="G32" title="Jedno przejście gwintu w czterech blokach" h={212} legend={["rap", ["cut", "G32: przejście gwintu"], "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać głębokość przejścia i drogę powrotu."
      caption={<>Nóż wchodzi na głębokość, wykonuje przejście, wycofuje się w osi X i wraca. Następne przejście zaczyna się na tej samej współrzędnej Z.</>}>
      {(c) => (
        <g>
          <Walek m={{ X, Y }} pts={[[0, 10], [-16, 10], [-16, 9.2], [-20, 9.2]]} polowa od={8.5} urwany />
          <line x1={X(5)} y1={Y(11)} x2={X(5)} y2={Y(9.775) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={X(5)} y1={Y(9.775)} x2={X(-17) + 3} y2={Y(9.775)} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={X(-17)} y1={Y(9.775)} x2={X(-17)} y2={Y(11) + 3} className="p-rap" markerEnd={c.a("rap")} />
          <line x1={X(-17)} y1={Y(11)} x2={X(5) - 3} y2={Y(11)} className="p-rap" markerEnd={c.a("rap")} />
          <T x={X(5) - 6} y={Y(11) - 8} anchor="end" cls="t-mono t-b">X22 Z5</T>
          <T x={X(5) - 6} y={Y(9.775) + 16} anchor="end" cls="t-mono t-sm">X19.55</T>
          <T x={X(-6)} y={Y(10) - 6} anchor="middle" cls="t-cut t-b">G32 Z-17. F1.5</T>
          <T x={X(-18)} y={Y(8.5) + 14} anchor="middle" cls="t-mut t-sm">podcięcie</T>
          <T x={X(-8)} y={Y(8.5) + 14} anchor="middle" cls="t-mut t-sm">czop ⌀20</T>
        </g>
      )}
    </Fig>
  );
}


/* ================= T7.1: przykład — gwint na wałku ================= */
export function ThreadJob() {
  const zx = (z: number) => 18 + (z + 32) * (318 / 42), ry = (r: number) => 214 - (r - 7) * 24;
  return (
    <Fig id="t71jb" code="G76" title="Gwint M20 × 1,5 na czopie wałka" h={236} legend={["rap", ["cut", "pierwsze przejście"], ["acc", "ostatnie przejście, średnica rdzenia"], "walek"]}
      znak="bez skali" znakOpis="Skala promieniowa jest powiększona, aby było widać różnicę między pierwszym a ostatnim przejściem."
      caption={<>Rozbieg zaczyna się na Z5, przed czołem. Przejścia kończą się w rowku wybiegowym, przed stopniem ⌀30.</>}>
      {(c) => (
        <g>
          <Walek m={{ X: zx, Y: ry }} pts={[[0, 10], [-16, 10], [-16, 8.5], [-20, 8.5], [-20, 14], [-21, 15], [-30, 15]]} polowa od={7} urwany />
          <rect x={zx(-16)} y={ry(10)} width={zx(0) - zx(-16)} height={ry(9.08) - ry(10)} className="p-fill-acc" />
          {/* początek przejść przesuwa się w Z razem z głębokością: dosuw wzdłuż boku zarysu */}
          <line x1={zx(5)} y1={ry(11)} x2={zx(4.83)} y2={ry(9.7) - 3} className="p-rap thick" markerEnd={c.a("rap")} />
          <line x1={zx(4.83)} y1={ry(9.7)} x2={zx(-17) + 3} y2={ry(9.7)} className="p-cut thick" markerEnd={c.a("cut")} />
          <line x1={zx(-17)} y1={ry(9.08)} x2={zx(4.47)} y2={ry(9.08)} className="p-acc" strokeDasharray="4 3" />
          <Pt x={zx(5)} y={ry(11)} label="X22 Z5" pos="n" cls="t-mono t-sm" />
          <T x={zx(6)} y={ry(9.7) + 4} cls="t-mono t-cut t-sm">X19.4</T>
          <T x={zx(6)} y={ry(9.08) + 4} cls="t-mono t-acc t-b t-sm">X18.16</T>
          <Pt x={zx(-17)} y={ry(9.7)} label="Z−17" pos="n" cls="t-mono t-b t-sm" />
          <Step x={zx(-8)} y={ry(8.6)} n={1} />
          <Step x={zx(-18)} y={ry(11.2)} n={2} />
          <Step x={zx(1)} y={ry(10.5)} n={3} />
          <Step x={zx(9.5)} y={ry(11)} n={4} />
          <T x={zx(-25)} y={ry(11.5)} anchor="middle" cls="t-mut t-sm">stopień ⌀30</T>
          <T x={zx(-4)} y={ry(7.6)} anchor="middle" cls="t-mut t-sm">czop ⌀20</T>
          <line x1={zx(0)} y1={ry(7)} x2={zx(0)} y2={ry(12)} className="p-cons" strokeDasharray="3 3" />
          <T x={zx(0.4)} y={ry(12)} cls="t-mut t-sm">Z0</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= T7.2: przykład — sześć przejść G32 ================= */
export function G32Depths() {
  const cx = 130, top = 46, sc = 150; /* 1 mm = 150 px */
  const tan30 = Math.tan(Math.PI / 6);
  // średnice z programu lekcji T7.2; numer kroku stoi przy pierwszym i ostatnim przejściu grupy
  const PRZEJSCIA: [number, number][] = [[19.55, 1], [19.18, 2], [18.84, 2], [18.57, 3], [18.35, 3], [18.16, 4]];
  const v = (d: number) => `${cx - d * sc * tan30},${top} ${cx},${top + d * sc} ${cx + d * sc * tan30},${top}`;
  return (
    <Fig id="t72dp" code="G32" title="Kształt bruzdy po sześciu przejściach" h={206} legend={[["dim", "bruzda po kolejnym przejściu"], ["acc", "bruzda gotowa"]]}
      znak="przykład" znakOpis="Głębokości obliczono ze wzoru Sandvik Coromant dla sześciu przejść. Inna płytka albo materiał mogą wymagać innego rozkładu."
      caption={<>Przekrój jednej bruzdy w powiększeniu. Przy dosuwie prostopadłym skrawają obie krawędzie, dlatego kolejne wejścia są płytsze.</>}>
      {() => (
        <g>
          <line x1={20} y1={top} x2={340} y2={top} className="p-cons" />
          <T x={24} y={top - 6} cls="t-mut t-sm">⌀20</T>
          {PRZEJSCIA.map(([x, n], i) => {
            const d = (20 - x) / 2, ost = i === PRZEJSCIA.length - 1;
            return (
              <g key={x}>
                <polyline points={v(d)} className={ost ? "p-acc thick" : "p-dim"} style={{ fill: "none" }} />
                <line x1={cx + 4} y1={top + d * sc} x2={250} y2={top + d * sc} className="p-ext" />
                <T x={254} y={top + d * sc + 4} cls={ost ? "t-mono t-acc t-b t-sm" : "t-mono t-sm"}>{`X${x}`}</T>
                <Step x={i % 2 ? 336 : 316} y={top + d * sc} n={n} />
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

export const t7Figs = {
  "t71-profile": () => <ThreadProfile />,
  "t71-przejscia": () => <PrzejsciaG76 />,
  "t72-g32": () => <G32Pass />,
  "t71-job": () => <ThreadJob />,
  "t72-depths": () => <G32Depths />,
};
