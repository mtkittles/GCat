import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";

/*
  Rysunki V3.5a cz. 1 (dział Strategie obróbki): naddatek na wykańczanie, sposoby wejścia w materiał.
  Szerokość 360, materiał w szarości (hatch), naddatek i kąt rampy kolorem parametru, tor narzędzia w kolorze ruchu.
  Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";

/* ================= naddatek: zgrubnie → wstępnie na gotowo → na gotowo ================= */
export function StockAllowance() {
  // przekrój stopnia: gotowy kontur (ściana + dno), warstwa naddatku, obrys półfabrykatu
  const x0 = 40, y0 = 30, x1 = 320, y1 = 190, wx = 170, wy = 100, a = 12;
  const part: Pt[] = [[x0, y1], [x0, y0], [wx, y0], [wx, wy], [x1, wy], [x1, y1]];
  const band: Pt[] = [[wx, y0], [wx + a, y0], [wx + a, wy - a], [x1, wy - a], [x1, wy], [wx, wy]];
  return (
    <Fig id="tsn" title="Naddatek na wykańczanie" h={214}
      legend={[["acc", "naddatek na wykańczanie"], ["cons", "półfabrykat"]]}
      caption={<>Obróbka zgrubna zdejmuje materiał do konturu powiększonego o naddatek; przejście wykańczające zbiera równą warstwę ze ściany i dna.</>}>
      {(c) => (
        <g>
          <path d={P([[x0, y1], [x0, y0], [x1, y0], [x1, y1]])} className="p-cons" fill="none" />
          <path d={P(part)} fill={c.hatch} className="p-con" />
          <path d={P(band)} className="p-fill-acc" />
          <path d={`M ${wx + a} ${y0} L ${wx + a} ${wy - a} L ${x1} ${wy - a}`} className="p-acc" fill="none" />
          <T x={wx + a + 6} y={y0 + 26} cls="t-sm t-acc">aw</T>
          <T x={x1 - 40} y={wy - a - 6} anchor="middle" cls="t-sm t-acc">aw</T>
          <T x={wx + 80} y={y0 + 30} anchor="middle" cls="t-sm t-mut">zdjęte zgrubnie</T>
          <T x={x0 + 60} y={y1 - 14} anchor="middle" cls="t-sm t-mut">gotowy detal</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= cztery sposoby wejścia w materiał ================= */
export function EntryMethods() {
  const panel = (x0: number, y0: number, title: string, body: (top: number, cx: number) => ReactNode) => {
    const top = y0 + 62, cx = x0 + 90;
    return (
      <g>
        <T x={cx} y={y0 + 16} anchor="middle" cls="t-b">{title}</T>
        {body(top, cx)}
      </g>
    );
  };
  const tool = (cx: number, yb: number) => <path d={P([[cx - 10, yb - 34], [cx + 10, yb - 34], [cx + 10, yb], [cx - 10, yb]])} className="cutter" />;
  return (
    <Fig id="twe" title="Wejście freza w materiał" h={236}
      legend={["cut", "arc", ["acc", "kąt rampy α"]]}
      caption={<>Cztery sposoby zejścia freza na głębokość kieszeni; proporcje poglądowe.</>}>
      {(c) => {
        const mat = (x0: number, top: number, hole?: [number, number, number]) => {
          const pts: Pt[] = hole
            ? [[x0 + 8, top], [hole[0], top], [hole[0], top + hole[2]], [hole[1], top + hole[2]], [hole[1], top], [x0 + 172, top], [x0 + 172, top + 46], [x0 + 8, top + 46]]
            : [[x0 + 8, top], [x0 + 172, top], [x0 + 172, top + 46], [x0 + 8, top + 46]];
          return <path d={P(pts)} fill={c.hatch} className="p-con" />;
        };
        return (
          <g>
            <line x1={180} y1={6} x2={180} y2={230} className="p-cons" />
            <line x1={4} y1={118} x2={356} y2={118} className="p-cons" />
            {panel(0, 0, "Otwór wiercony wcześniej", (top, cx) => (
              <g>
                {mat(0, top, [cx - 13, cx + 13, 34])}
                {tool(cx, top - 8)}
                <line x1={cx} y1={top - 6} x2={cx} y2={top + 28} className="p-cut" markerEnd={c.a("cut")} />
              </g>
            ))}
            {panel(180, 0, "Helisa", (top, cx) => {
              const pts: string[] = [];
              for (let i = 0; i <= 120; i++) { const t = (i / 120) * 3 * 2 * Math.PI; pts.push(`${i ? "L" : "M"} ${(cx + 26 * Math.sin(t)).toFixed(1)} ${(top - 6 + (i / 120) * 36 + 5 * Math.cos(t)).toFixed(1)}`); }
              return (
                <g>
                  {mat(180, top)}
                  {tool(cx, top - 14)}
                  <path d={pts.join(" ")} className="p-arc" fill="none" />
                </g>
              );
            })}
            {panel(0, 118, "Rampa", (top, cx) => (
              <g>
                {mat(0, top)}
                {tool(cx - 50, top - 2)}
                <line x1={cx - 50} y1={top - 2} x2={cx + 50} y2={top + 26} className="p-cut" markerEnd={c.a("cut")} />
                <line x1={cx - 50} y1={top - 2} x2={cx + 60} y2={top - 2} className="p-cons" />
                <path d={`M ${cx + 4} ${top - 2} A 54 54 0 0 1 ${cx + 2} ${top + 13}`} className="p-acc" fill="none" />
                <T x={cx + 12} y={top + 10} cls="t-sm t-acc">α</T>
              </g>
            ))}
            {panel(180, 118, "Wejście pionowe", (top, cx) => (
              <g>
                {mat(180, top)}
                {tool(cx, top - 8)}
                <line x1={cx} y1={top - 6} x2={cx} y2={top + 22} className="p-cut" markerEnd={c.a("cut")} />
                <T x={cx} y={top + 40} anchor="middle" cls="t-sm t-mut">frez musi skrawać czołem</T>
              </g>
            ))}
          </g>
        );
      }}
    </Fig>
  );
}

/* ================= frezowanie trochoidalne rowka (widok z góry) ================= */
export function Trochoid() {
  const k = 5, yc = 92, rl = 3 * k, R = 5 * k, s = 1.5 * k, xs = 50, n = 20, xe = xs + n * s;
  const y0 = yc - rl - R, y1 = yc + rl + R, front = xe + rl + R;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = xs + i * s;
    for (let j = 0; j <= 12; j++) { const a = -Math.PI / 2 + (j / 12) * Math.PI; pts.push(`${(x + rl * Math.cos(a)).toFixed(1)} ${(yc - rl * Math.sin(a)).toFixed(1)}`); }
    const cx = x + s / 2, rb = Math.hypot(s / 2, rl), a0 = Math.atan2(rl, -s / 2), a1 = Math.atan2(-rl, s / 2) + 2 * Math.PI;
    for (let j = 1; j <= 12; j++) { const a = a0 + (j / 12) * (a1 - a0); pts.push(`${(cx + rb * Math.cos(a)).toFixed(1)} ${(yc - rb * Math.sin(a)).toFixed(1)}`); }
  }
  return (
    <Fig id="ttr" title="Frezowanie trochoidalne rowka" h={196}
      legend={["arc", "tool", "dim"]}
      caption={<>Widok z góry: środek freza krąży po pętlach przesuwanych o krok s, a ostrza zbierają wąski sierp materiału przy czole rowka.</>}>
      {(c) => (
        <g>
          <path d={P([[20, y0 - 30], [340, y0 - 30], [340, y0], [20, y0]])} fill={c.hatch} className="p-con" />
          <path d={P([[20, y1], [340, y1], [340, y1 + 30], [20, y1 + 30]])} fill={c.hatch} className="p-con" />
          <path d={P([[front, y0], [340, y0], [340, y1], [front, y1]])} fill={c.hatch} className="p-con" />
          <path d={"M " + pts.join(" L ")} className="p-arc" fill="none" />
          <circle cx={xe + rl} cy={yc} r={R} className="cutter" />
          <Dim c={c} x1={xe + rl - R} y1={yc + 6} x2={xe + rl + R} y2={yc + 6} label="Dc" />
          <Dim c={c} x1={34} y1={y0} x2={34} y2={y1} label="B" lside={1} />
          <line x1={xs + 10 * s} y1={yc - rl - 2} x2={xs + 10 * s} y2={y0 - 8} className="p-ext" />
          <line x1={xs + 11 * s} y1={yc - rl - 2} x2={xs + 11 * s} y2={y0 - 8} className="p-ext" />
          <T x={xs + 10.5 * s} y={y0 - 12} anchor="middle" cls="t-sm t-acc">s</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= kolejność zabiegów na płytce ================= */
export function OperationOrder() {
  const x0 = 40, y0 = 30, W = 280, H = 160, bx = x0 + 30, by = y0 + 30, bw = W - 60, bh = H - 60;
  const holes = [0.25, 0.5, 0.75].map((f) => [bx + bw * f, by + bh / 2] as Pt);
  return (
    <Fig id="tko" title="Kolejność zabiegów na płytce" h={214}
      legend={[["cons", "obrys półfabrykatu"]]}
      marks={[<>Planowanie górnej powierzchni głowicą.</>, <>Obrys czopa: zgrubnie, potem na gotowo.</>, <>Nawiercanie trzech otworów.</>, <>Wiercenie trzech otworów.</>]}
      caption={<>Widok z góry na płytkę; numery pokazują kolejność zabiegów w jednym zamocowaniu.</>}>
      {(c) => (
        <g>
          <path d={P([[x0, y0], [x0 + W, y0], [x0 + W, y0 + H], [x0, y0 + H]])} fill={c.hatch} className="p-cons" />
          <path d={P([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]])} className="holder" />
          {holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} className="p-con" fill="none" />)}
          {holes.map(([x, y], i) => <circle key={"c" + i} cx={x} cy={y} r={2.5} className="pt" />)}
          <Step x={x0 + 14} y={y0 + 14} n={1} />
          <line x1={bx + bw} y1={by + 20} x2={bx + bw + 22} y2={by + 6} className="p-ext" /><Step x={bx + bw + 30} y={by + 2} n={2} />
          <line x1={holes[0][0]} y1={holes[0][1] - 3} x2={holes[0][0] - 10} y2={by - 8} className="p-ext" /><Step x={holes[0][0] - 14} y={by - 14} n={3} />
          <line x1={holes[2][0] + 7} y1={holes[2][1] + 6} x2={holes[2][0] + 22} y2={by + bh + 14} className="p-ext" /><Step x={holes[2][0] + 28} y={by + bh + 18} n={4} />
        </g>
      )}
    </Fig>
  );
}

export const strategieFigs: Record<string, () => ReactNode> = {
  "tech-naddatek": () => <StockAllowance />,
  "tech-wejscie-w-material": () => <EntryMethods />,
  "tech-trochoida": () => <Trochoid />,
  "tech-kolejnosc-zabiegow": () => <OperationOrder />,
};
