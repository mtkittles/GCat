import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";

/*
  Rysunki V3.4b cz. 1 (dział Mocowanie: oprawki, złącza wrzeciona, bicie i wysięg) — styl jak figs-oprawki.tsx:
  szerokość 360, oprawka i wrzeciono w szarościach, element zaciskający i powierzchnie styku kolorem parametru.
  Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
/** górna połowa przekroju (punkty względem osi) + odbicie w dół */
const sym = (x0: number, ax: number, pts: Pt[]) => {
  const top = pts.map(([x, y]) => [x0 + x, ax + y] as Pt), bot = pts.map(([x, y]) => [x0 + x, ax - y] as Pt);
  return [P(top), P(bot)];
};

/* ================= cztery oprawki w przekroju ================= */
export function ChuckTypes() {
  const panel = (x0: number, y0: number, title: string, body: Pt[], extra: ReactNode, shank: string) => {
    const ax = y0 + 82;
    return (
      <g>
        <T x={x0 + 90} y={y0 + 18} anchor="middle" cls="t-b">{title}</T>
        <line x1={x0 + 2} y1={ax} x2={x0 + 178} y2={ax} className="axis-c" />
        {sym(x0, ax, body).map((d, i) => <path key={i} d={d} className="holder" />)}
        <path d={shank} className="cutter" />
        {extra}
      </g>
    );
  };
  const sh = (x0: number, ax: number) => P([[x0 + 42, ax - 10], [x0 + 174, ax - 10], [x0 + 174, ax + 10], [x0 + 42, ax + 10]]);
  // ER
  const e0 = 0, ey = 0, eax = ey + 82;
  const collet = (s: 1 | -1) => P([[54, 10], [54, 13], [88, 22], [98, 16], [98, 10]].map(([x, y]) => [e0 + x, eax - s * y] as Pt));
  const nut = (s: 1 | -1) => P([[82, 33], [108, 33], [108, 16], [100, 16], [100, 23], [82, 23]].map(([x, y]) => [e0 + x, eax - s * y] as Pt));
  // Weldon
  const w0 = 180, wy = 0, wax = wy + 82;
  const wShank = P([[w0 + 42, wax - 10], [w0 + 72, wax - 10], [w0 + 75, wax - 6], [w0 + 95, wax - 6], [w0 + 98, wax - 10], [w0 + 174, wax - 10], [w0 + 174, wax + 10], [w0 + 42, wax + 10]]);
  // hydrauliczna
  const h0 = 0, hy = 150, hax = hy + 82;
  // termokurczliwa
  const t0 = 180, ty = 150, tax = ty + 82;
  return (
    <Fig id="tmo" title="Oprawki do narzędzi z chwytem walcowym" h={300}
      legend={[["acc", "element zaciskający"]]}
      marks={[<>Tulejka ER, ściskana nakrętką na stożku korpusu.</>, <>Śruba dociskająca płaszczyznę chwytu Weldon.</>, <>Komora z olejem: śruba podnosi ciśnienie, tuleja ściska chwyt.</>, <>Wcisk: otwór nagrzanej oprawki kurczy się na chwycie.</>]}
      caption={<>Przekroje osiowe czterech oprawek z chwytem narzędzia; proporcje poglądowe.</>}>
      {() => (
        <g>
          <line x1={180} y1={8} x2={180} y2={292} className="p-cons" />
          <line x1={4} y1={150} x2={356} y2={150} className="p-cons" />
          {panel(e0, ey, "Tulejkowa ER", [[8, 32], [84, 32], [84, 23], [54, 13], [40, 13], [40, 0], [8, 0]],
            <g>
              <path d={collet(1)} className="p-fill-acc" /><path d={collet(1)} className="p-acc" fill="none" />
              <path d={collet(-1)} className="p-fill-acc" /><path d={collet(-1)} className="p-acc" fill="none" />
              <path d={nut(1)} className="holder" /><path d={nut(-1)} className="holder" />
              <T x={95} y={eax + 52} anchor="middle" cls="t-sm t-mut">nakrętka</T>
              <line x1={72} y1={eax - 17} x2={64} y2={eax - 44} className="p-ext" /><Step x={60} y={eax - 52} n={1} />
            </g>, sh(e0, eax))}
          {panel(w0, wy, "Weldon", [[8, 32], [112, 32], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              <path d={P([[w0 + 78, wax - 40], [w0 + 92, wax - 40], [w0 + 92, wax - 6], [w0 + 78, wax - 6]])} className="p-fill-acc" />
              <path d={P([[w0 + 78, wax - 40], [w0 + 92, wax - 40], [w0 + 92, wax - 6], [w0 + 78, wax - 6]])} className="p-acc" fill="none" />
              <line x1={w0 + 92} y1={wax - 34} x2={w0 + 120} y2={wax - 50} className="p-ext" /><Step x={w0 + 126} y={wax - 54} n={2} />
            </g>, wShank)}
          {panel(h0, hy, "Hydrauliczna", [[8, 32], [104, 32], [112, 24], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              {[1, -1].map((s) => (
                <g key={s}>
                  <path d={P([[h0 + 52, hax - s * 13], [h0 + 102, hax - s * 13], [h0 + 102, hax - s * 18], [h0 + 52, hax - s * 18]])} className="p-fill-acc" />
                  <path d={P([[h0 + 52, hax - s * 13], [h0 + 102, hax - s * 13], [h0 + 102, hax - s * 18], [h0 + 52, hax - s * 18]])} className="p-acc" fill="none" />
                </g>
              ))}
              <path d={P([[h0 + 22, hax - 44], [h0 + 32, hax - 44], [h0 + 32, hax - 20], [h0 + 22, hax - 20]])} className="cutter" />
              <path d={`M ${h0 + 32} ${hax - 22} L ${h0 + 52} ${hax - 16}`} className="p-acc" />
              <T x={h0 + 27} y={hax - 50} anchor="middle" cls="t-sm t-mut">śruba</T>
              <line x1={h0 + 86} y1={hax - 18} x2={h0 + 112} y2={hax - 46} className="p-ext" /><Step x={h0 + 118} y={hax - 52} n={3} />
            </g>, sh(h0, hax))}
          {panel(t0, ty, "Termokurczliwa", [[8, 32], [60, 32], [112, 15], [112, 10], [40, 10], [40, 0], [8, 0]],
            <g>
              <line x1={t0 + 62} y1={tax - 10} x2={t0 + 112} y2={tax - 10} className="p-acc thick" />
              <line x1={t0 + 62} y1={tax + 10} x2={t0 + 112} y2={tax + 10} className="p-acc thick" />
              <line x1={t0 + 96} y1={tax - 11} x2={t0 + 124} y2={tax - 44} className="p-ext" /><Step x={t0 + 130} y={tax - 50} n={4} />
            </g>, sh(t0, tax))}
        </g>
      )}
    </Fig>
  );
}

/* ================= złącza wrzeciona: SK/BT, HSK, Capto ================= */
export function SpindleInterfaces() {
  const face = 70;
  const col = (cx: number, title: string, kind: "sk" | "hsk" | "capto", hatch: string) => {
    const flange = kind === "sk" ? face + 5 : face;
    const rBot = 21, len = kind === "sk" ? 54 : 32, rTop = kind === "sk" ? 13 : 17;
    const yTop = face - len;
    const spindleTop = 6;
    // wrzeciono: blok z gniazdem stożka (połówki lewa/prawa)
    const half = (s: 1 | -1): Pt[] => {
      const inner: Pt[] = kind === "sk"
        ? [[cx + s * rBot, face], [cx + s * rTop, yTop], [cx + s * 8, yTop], [cx + s * 8, spindleTop]]
        : [[cx + s * rBot, face], [cx + s * rTop, yTop], [cx + s * 6, yTop], [cx + s * 6, spindleTop]];
      return [[cx + s * 52, spindleTop], [cx + s * 52, face], ...inner];
    };
    const taper: Pt[] = [[cx - rBot, flange], [cx - rTop, yTop], [cx + rTop, yTop], [cx + rBot, flange]];
    const fl = flange, fh = 20;
    return (
      <g>
        <T x={cx} y={face + 116} anchor="middle" cls="t-b">{title}</T>
        <line x1={cx} y1={2} x2={cx} y2={face + 98} className="axis-c" />
        {([1, -1] as const).map((s) => <path key={s} d={P(half(s))} fill={hatch} className="p-con" />)}
        <path d={P(taper)} className="cutter" />
        {kind !== "sk" && <path d={P([[cx - 11, flange], [cx - 9, yTop], [cx + 9, yTop], [cx + 11, flange]])} className="p-con" fill="none" />}
        {kind === "sk" && <path d={P([[cx - 5, yTop], [cx - 5, yTop - 10], [cx - 7, yTop - 12], [cx - 7, yTop - 20], [cx + 7, yTop - 20], [cx + 7, yTop - 12], [cx + 5, yTop - 10], [cx + 5, yTop]])} className="cutter" />}
        <path d={P([[cx - 32, fl], [cx + 32, fl], [cx + 32, fl + fh], [cx - 32, fl + fh]])} className="cutter" />
        <path d={P([[cx - 18, fl + fh], [cx + 18, fl + fh], [cx + 18, face + 62], [cx - 18, face + 62]])} className="cutter" />
        <line x1={cx - rBot} y1={flange} x2={cx - rTop} y2={yTop} className="p-acc thick" />
        <line x1={cx + rBot} y1={flange} x2={cx + rTop} y2={yTop} className="p-acc thick" />
        {kind !== "sk" && <>
          <line x1={cx - 32} y1={face} x2={cx - rBot} y2={face} className="p-acc thick" />
          <line x1={cx + rBot} y1={face} x2={cx + 32} y2={face} className="p-acc thick" />
        </>}
        {/* przekrój chwytu */}
        {kind === "sk" && <circle cx={cx} cy={face + 84} r={12} className="cutter" />}
        {kind === "hsk" && <><circle cx={cx} cy={face + 84} r={12} className="cutter" /><circle cx={cx} cy={face + 84} r={7} className="p-con" fill="none" /></>}
        {kind === "capto" && <>
          <path d={(() => { const r = 13, k = 0.2; const pts: string[] = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * 2 * Math.PI; const rr = r * (1 + k * Math.cos(3 * a)) / (1 + k); pts.push(`${i ? "L" : "M"} ${(cx + rr * Math.sin(a)).toFixed(1)} ${(face + 84 - rr * Math.cos(a)).toFixed(1)}`); } return pts.join(" ") + " Z"; })()} className="cutter" />
          <circle cx={cx} cy={face + 84} r={5} className="p-con" fill="none" />
        </>}
      </g>
    );
  };
  return (
    <Fig id="tsz" title="Złącza oprawki z wrzecionem" h={200}
      legend={[["acc", "powierzchnie styku"], ["stock", "wrzeciono"]]}
      caption={<>Stożek SK styka się z wrzecionem tylko na stożku, HSK i Capto także czołem kołnierza. Pod każdym złączem przekrój chwytu; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          {col(60, "SK / BT 7:24", "sk", c.hatch)}
          {col(180, "HSK 1:10", "hsk", c.hatch)}
          {col(300, "Capto 1:20", "capto", c.hatch)}
        </g>
      )}
    </Fig>
  );
}

/* ================= bicie i ugięcie przy wysięgu ================= */
export function RunoutOverhang() {
  const ox = 82, oy = 104, R = 46, e = 9, cx2 = ox + e;
  const teeth = [0, 90, 180, 270].map((a) => { const r = (a * Math.PI) / 180; return [cx2 + R * Math.cos(r), oy - R * Math.sin(r)] as Pt; });
  const hx = 262, hTop = 30, hBot = 76, L = 104, tr = 12, yTip = hBot + L, dy = -16;
  return (
    <Fig id="tbw" title="Bicie i ugięcie narzędzia" h={214}
      legend={[["acc", "bicie e i ugięcie y"], ["cons", "okrąg ostrzy bez bicia"], "dim"]}
      caption={<>Z lewej widok od czoła freza, którego oś jest przesunięta o e względem osi wrzeciona; z prawej ugięcie freza pod siłą F. Bicie i ugięcie przesadzone.</>}>
      {(c) => (
        <g>
          <T x={ox} y={18} anchor="middle" cls="t-b">Bicie</T>
          <circle cx={ox} cy={oy} r={R} className="p-cons" fill="none" />
          <circle cx={cx2} cy={oy} r={R} className="p-con" fill="none" />
          {teeth.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} className="pt" />)}
          <line x1={ox - 6} y1={oy} x2={ox + 6} y2={oy} className="p-cons" /><line x1={ox} y1={oy - 6} x2={ox} y2={oy + 6} className="p-cons" />
          <circle cx={cx2} cy={oy} r={2.5} className="pt" />
          <line x1={ox} y1={oy + 22} x2={ox} y2={oy + 4} className="p-ext" />
          <line x1={cx2} y1={oy + 22} x2={cx2} y2={oy + 4} className="p-ext" />
          <Dim c={c} x1={ox} y1={oy + 18} x2={cx2} y2={oy + 18} label="e" cls="t-mono t-acc t-b" lside={1} />
          <T x={ox + e + R + 8} y={oy - 6} cls="t-sm">R + e</T>
          <T x={ox + e - R - 8} y={oy - 6} anchor="end" cls="t-sm">R − e</T>
          <T x={ox} y={oy + R + 30} anchor="middle" cls="t-sm t-mut">ostrza na różnych promieniach</T>
          <line x1={180} y1={8} x2={180} y2={206} className="p-cons" />
          <T x={hx} y={18} anchor="middle" cls="t-b">Wysięg</T>
          <line x1={hx} y1={hTop - 4} x2={hx} y2={yTip + 14} className="axis-c" />
          <path d={P([[hx - 30, hTop], [hx + 30, hTop], [hx + 30, hBot - 14], [hx + 20, hBot], [hx - 20, hBot], [hx - 30, hBot - 14]])} className="holder" />
          <path d={`M ${hx - tr} ${hBot} Q ${hx - tr} ${hBot + L * 0.6} ${hx - tr - dy} ${yTip} L ${hx + tr - dy} ${yTip} Q ${hx + tr} ${hBot + L * 0.6} ${hx + tr} ${hBot} Z`} className="cutter" />
          <path d={`M ${hx} ${hBot} Q ${hx} ${hBot + L * 0.6} ${hx - dy} ${yTip}`} className="p-acc" fill="none" />
          <line x1={hx - tr - 40} y1={yTip - 8} x2={hx - tr - 4} y2={yTip - 8} className="p-dim" markerEnd={c.a("dim")} />
          <T x={hx - tr - 44} y={yTip - 4} anchor="end" cls="t-b">F</T>
          <line x1={hx + 34} y1={hBot} x2={hx + 52} y2={hBot} className="p-ext" />
          <line x1={hx + tr - dy + 2} y1={yTip} x2={hx + 52} y2={yTip} className="p-ext" />
          <Dim c={c} x1={hx + 46} y1={hBot} x2={hx + 46} y2={yTip} label="L" lside={1} />
          <line x1={hx - dy} y1={yTip + 2} x2={hx - dy} y2={yTip + 18} className="p-ext" />
          <Dim c={c} x1={hx} y1={yTip + 14} x2={hx - dy} y2={yTip + 14} label="y" cls="t-mono t-acc t-b" />
        </g>
      )}
    </Fig>
  );
}

/* ================= uchwyt szczękowy i kieł ================= */
export function ChuckTailstock() {
  const ax = 92, r = 14, xJ = 84, xEnd = 292;
  return (
    <Fig id="tuc" title="Wałek w uchwycie podparty kłem" h={196}
      legend={[["acc", "siła odśrodkowa Fc"], "dim"]}
      marks={[<>Korpus uchwytu.</>, <>Szczęka: siła zacisku Fsp działa do osi, siła odśrodkowa Fc na zewnątrz.</>, <>Przedmiot o średnicy D i długości wysunięcia L.</>, <>Kieł obrotowy w otworze nakiełka.</>, <>Tuleja konika.</>]}
      caption={<>Wałek zamocowany w uchwycie trzyszczękowym i podparty kłem konika; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={4} y1={ax} x2={356} y2={ax} className="axis-c" />
          <path d={P([[10, ax - 62], [60, ax - 62], [60, ax + 62], [10, ax + 62]])} className="holder" />
          <path d={P([[60, ax - 40], [xJ, ax - 40], [xJ, ax - r], [60, ax - r]])} className="cutter" />
          <path d={P([[60, ax + 40], [xJ, ax + 40], [xJ, ax + r], [60, ax + r]])} className="cutter" />
          <path d={P([[54, ax - r], [xEnd, ax - r], [xEnd, ax + r], [54, ax + r]])} fill={c.hatch} className="p-con" />
          <path d={P([[xEnd + 8, ax], [xEnd + 22, ax - 9], [xEnd + 22, ax + 9]])} className="cutter" />
          <path d={P([[xEnd + 22, ax - 14], [352, ax - 14], [352, ax + 14], [xEnd + 22, ax + 14]])} className="holder" />
          <path d={P([[xEnd, ax - 5], [xEnd + 8, ax], [xEnd, ax + 5]])} className="p-con" fill="none" />
          <line x1={66} y1={ax - 64} x2={66} y2={ax - 44} className="p-dim" markerEnd={c.a("dim")} />
          <T x={62} y={ax - 68} anchor="end" cls="t-sm">Fsp</T>
          <line x1={78} y1={ax - 44} x2={78} y2={ax - 66} className="p-acc" markerEnd={c.a("acc")} />
          <T x={82} y={ax - 68} cls="t-sm t-acc">Fc</T>
          <line x1={xJ} y1={ax + 44} x2={xJ} y2={ax + 70} className="p-ext" />
          <line x1={xEnd} y1={ax + r + 4} x2={xEnd} y2={ax + 70} className="p-ext" />
          <Dim c={c} x1={xJ} y1={ax + 64} x2={xEnd} y2={ax + 64} label="L" />
          <Dim c={c} x1={200} y1={ax - r} x2={200} y2={ax + r} label="D" lside={1} />
          <Step x={30} y={ax - 74} n={1} />
          <line x1={xJ - 6} y1={ax + 40} x2={xJ + 14} y2={ax + 52} className="p-ext" /><Step x={xJ + 20} y={ax + 54} n={2} />
          <line x1={150} y1={ax - r} x2={140} y2={ax - 34} className="p-ext" /><Step x={136} y={ax - 40} n={3} />
          <line x1={xEnd + 14} y1={ax - 6} x2={xEnd + 6} y2={ax - 34} className="p-ext" /><Step x={xEnd + 2} y={ax - 40} n={4} />
          <line x1={336} y1={ax - 14} x2={336} y2={ax - 34} className="p-ext" /><Step x={336} y={ax - 40} n={5} />
        </g>
      )}
    </Fig>
  );
}

export const mocowanieFigs: Record<string, () => ReactNode> = {
  "tech-oprawki-przekroj": () => <ChuckTypes />,
  "tech-zlacza-wrzeciona": () => <SpindleInterfaces />,
  "tech-bicie-wysieg": () => <RunoutOverhang />,
  "tech-uchwyt-kiel": () => <ChuckTailstock />,
};
