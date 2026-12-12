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
/** Frez trzpieniowy z boku: chwyt + część robocza z rowkami, płaskie czoło; yb = czoło. `ghost` — położenie początkowe. */
function EndMill({ cx, yb, ghost }: { cx: number; yb: number; ghost?: boolean }) {
  const r = 10, lf = 26, ls = 12;
  return (
    <g opacity={ghost ? 0.35 : 1}>
      <rect x={cx - r} y={yb - lf - ls} width={2 * r} height={ls} className="holder" />
      <rect x={cx - r} y={yb - lf} width={2 * r} height={lf} className="cutter" />
      {[0, 1, 2].map((k) => <line key={k} x1={cx - r} y1={yb - 4 - k * 9} x2={cx + r} y2={yb - 12 - k * 9} className="p-sym" />)}
    </g>
  );
}

export function EntryMethods() {
  const PH = 132;
  const panel = (x0: number, y0: number, title: string, body: (top: number, cx: number) => ReactNode) => {
    const top = y0 + 80, cx = x0 + 90;
    return (
      <g>
        <T x={cx} y={y0 + 16} anchor="middle" cls="t-b">{title}</T>
        {body(top, cx)}
      </g>
    );
  };
  return (
    <Fig id="twe" title="Wejście freza w materiał" h={2 * PH + 4}
      legend={[["cut", "tor freza"], ["arc", "tor po helisie"], ["acc", "kąt rampy α"]]}
      caption={<>Cztery sposoby zejścia freza na głębokość kieszeni, widok z boku; otwór wiercony wcześniej jest większy od średnicy freza. Przy rampie i helisie półprzezroczysty frez pokazuje położenie na początku ruchu; proporcje poglądowe.</>}>
      {(c) => {
        const mat = (x0: number, top: number, cut?: Pt[]) => {
          const pts: Pt[] = cut ? [[x0 + 8, top], ...cut, [x0 + 172, top], [x0 + 172, top + 40], [x0 + 8, top + 40]] : [[x0 + 8, top], [x0 + 172, top], [x0 + 172, top + 40], [x0 + 8, top + 40]];
          return <path d={P(pts)} fill={c.hatch} className="p-con" />;
        };
        const dep = 24;
        return (
          <g>
            <line x1={180} y1={6} x2={180} y2={2 * PH} className="p-cons" />
            <line x1={4} y1={PH} x2={356} y2={PH} className="p-cons" />
            {panel(0, 0, "Otwór wiercony wcześniej", (top, cx) => (
              <g>
                {mat(0, top, [[cx - 13, top], [cx - 13, top + 32], [cx + 13, top + 32], [cx + 13, top]])}
                <EndMill cx={cx} yb={top + dep} />
                <line x1={cx + 22} y1={top - 30} x2={cx + 22} y2={top + dep} className="p-cut" markerEnd={c.a("cut")} />
              </g>
            ))}
            {panel(180, 0, "Helisa", (top, cx) => {
              const pts: string[] = [];
              const h0 = top - 12, h1 = top + dep, ra = 16;
              for (let i = 0; i <= 150; i++) { const t = (i / 150) * 3 * 2 * Math.PI; pts.push(`${i ? "L" : "M"} ${(cx + ra * Math.sin(t)).toFixed(1)} ${(h0 + (i / 150) * (h1 - h0) + 4 * Math.cos(t)).toFixed(1)}`); }
              return (
                <g>
                  {mat(180, top, [[cx - ra - 10, top], [cx - ra - 10, top + dep], [cx + ra + 10, top + dep], [cx + ra + 10, top]])}
                  <EndMill cx={cx - ra} yb={h0} ghost />
                  <path d={pts.join(" ")} className="p-arc" fill="none" />
                  <EndMill cx={cx + ra} yb={h1} />
                </g>
              );
            })}
            {panel(0, PH, "Rampa", (top, cx) => {
              const sx = cx - 56, ex = cx + 40;
              return (
                <g>
                  {mat(0, top, [[sx - 10, top], [ex - 10, top + dep], [ex + 10, top + dep], [ex + 10, top]])}
                  <EndMill cx={sx} yb={top} ghost />
                  <EndMill cx={ex} yb={top + dep} />
                  <line x1={sx} y1={top} x2={ex} y2={top + dep} className="p-cut" markerEnd={c.a("cut")} />
                  <line x1={sx} y1={top} x2={sx + 60} y2={top} className="p-cons" />
                  <path d={`M ${sx + 40} ${top} A 40 40 0 0 1 ${(sx + 40 * Math.cos(Math.atan2(dep, ex - sx))).toFixed(1)} ${(top + 40 * Math.sin(Math.atan2(dep, ex - sx))).toFixed(1)}`} className="p-acc" fill="none" />
                  <T x={sx + 44} y={top + 9} cls="t-sm t-acc">α</T>
                </g>
              );
            })}
            {panel(180, PH, "Wejście pionowe", (top, cx) => (
              <g>
                {mat(180, top, [[cx - 10, top], [cx - 10, top + dep], [cx + 10, top + dep], [cx + 10, top]])}
                <EndMill cx={cx} yb={top + dep} />
                <line x1={cx + 18} y1={top - 30} x2={cx + 18} y2={top + dep} className="p-cut" markerEnd={c.a("cut")} />
                <T x={cx} y={top + 54} anchor="middle" cls="t-sm t-mut">frez musi skrawać czołem</T>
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

/* ================= kolejność zabiegów na płytce: stan po każdym kroku ================= */
export function OperationOrder() {
  const PW = 180, PH = 112, w = 124, h = 64;
  const titles = ["Planowanie", "Obrys czopa", "Nawiercanie", "Wiercenie"];
  return (
    <Fig id="tko" title="Kolejność zabiegów na płytce" h={2 * PH + 8}
      legend={[["acc", "zabieg w danym kroku"], ["cut", "tor narzędzia"]]}
      marks={[<>Planowanie górnej powierzchni głowicą.</>, <>Obrys czopa: zgrubnie, potem na gotowo.</>, <>Nawiercanie trzech otworów.</>, <>Wiercenie trzech otworów.</>]}
      caption={<>Widok z góry na płytkę w jednym zamocowaniu, stan po każdym zabiegu. Kolorem zabieg wykonany w tym kroku; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={PW} y1={6} x2={PW} y2={2 * PH} className="p-cons" />
          <line x1={4} y1={PH} x2={356} y2={PH} className="p-cons" />
          {titles.map((t, i) => {
            const ox = (i % 2) * PW, oy = Math.floor(i / 2) * PH;
            const x = ox + (PW - w) / 2, y = oy + 34, bx = x + 22, by = y + 14, bw = w - 44, bh = h - 28;
            const holes = [0.22, 0.5, 0.78].map((f) => [bx + bw * f, by + bh / 2] as Pt);
            const plate = <rect x={x} y={y} width={w} height={h} className={i === 0 ? "p-fill-acc" : "panel-bg"} />;
            return (
              <g key={t}>
                <Step x={ox + 16} y={oy + 16} n={i + 1} />
                <T x={ox + 30} y={oy + 20} cls="t-b">{t}</T>
                {plate}
                <rect x={x} y={y} width={w} height={h} className="p-con" fill="none" />
                {i === 0 && (
                  <g>
                    <path d={`M ${x - 10} ${y + 12} L ${x + w + 10} ${y + 12} M ${x + w + 10} ${y + 32} L ${x - 10} ${y + 32} M ${x - 10} ${y + 52} L ${x + w + 10} ${y + 52}`} className="p-cut" />
                    <circle cx={x + w + 10} cy={y + 52} r={16} className="cutter" />
                  </g>
                )}
                {i >= 1 && <rect x={bx} y={by} width={bw} height={bh} className={i === 1 ? "p-fill-acc" : "holder"} />}
                {i === 1 && (
                  <g>
                    <rect x={bx} y={by} width={bw} height={bh} className="p-acc" />
                    <rect x={bx - 7} y={by - 7} width={bw + 14} height={bh + 14} rx={7} className="p-cut" fill="none" />
                    <circle cx={bx + bw + 7} cy={by + bh / 2} r={7} className="cutter" />
                  </g>
                )}
                {i === 2 && holes.map(([hx, hy], k) => <circle key={k} cx={hx} cy={hy} r={3.2} className="pt-acc" />)}
                {i === 3 && holes.map(([hx, hy], k) => <circle key={k} cx={hx} cy={hy} r={6} className="p-acc" fill="none" />)}
              </g>
            );
          })}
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
