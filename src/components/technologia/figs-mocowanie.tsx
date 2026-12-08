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

/* ================= imadło maszynowe — budowa (przekrój wzdłuż śruby) ================= */
export function ViseParts() {
  const bed = 124, base = 168, top = 78;
  return (
    <Fig id="tim" title="Imadło maszynowe — budowa" h={206}
      legend={[["acc", "płyty szczęk i siła mocowania Fsp"]]}
      marks={[<>Korpus z prowadnicą, przykręcony do stołu.</>, <>Szczęka stała: baza w osi Y.</>, <>Szczęka ruchoma, przesuwana śrubą.</>, <>Śruba z łożyskiem oporowym; kręci się ją rękojeścią na sześciokącie.</>, <>Podkładka równoległa: baza w osi Z.</>, <>Przedmiot: dół na podkładce, nie wyżej niż górna krawędź szczęk.</>]}
      caption={<>Przekrój imadła maszynowego wzdłuż śruby; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={4} y1={base} x2={356} y2={base} className="axis-c" />
          <T x={352} y={base + 14} anchor="end" cls="t-sm t-mut">stół</T>
          <path d={P([[18, bed], [332, bed], [332, base], [18, base]])} className="holder" />
          <path d={P([[30, top - 12], [80, top - 12], [80, bed], [30, bed]])} className="holder" />
          <path d={P([[80, top], [88, top], [88, bed], [80, bed]])} className="p-fill-acc" />
          <path d={P([[80, top], [88, top], [88, bed], [80, bed]])} className="p-acc" fill="none" />
          <path d={P([[210, top - 12], [262, top - 12], [262, bed + 10], [210, bed + 10]])} className="holder" />
          <path d={P([[202, top], [210, top], [210, bed], [202, bed]])} className="p-fill-acc" />
          <path d={P([[202, top], [210, top], [210, bed], [202, bed]])} className="p-acc" fill="none" />
          <path d={P([[150, bed + 16], [336, bed + 16], [336, bed + 26], [150, bed + 26]])} className="cutter" />
          {Array.from({ length: 11 }, (_, i) => <line key={i} x1={160 + i * 16} y1={bed + 16} x2={166 + i * 16} y2={bed + 26} className="p-ext" />)}
          <path d={P([[336, bed + 12], [350, bed + 12], [350, bed + 30], [336, bed + 30]])} className="cutter" />
          <path d={P([[94, 102], [196, 102], [196, bed], [94, bed]])} className="cutter" />
          <path d={P([[88, 60], [202, 60], [202, 102], [88, 102]])} fill={c.hatch} className="p-con" />
          <line x1={250} y1={56} x2={214} y2={56} className="p-acc" markerEnd={c.a("acc")} />
          <T x={254} y={60} cls="t-sm t-acc">Fsp</T>
          <line x1={210} y1={top} x2={226} y2={top} className="p-ext" />
          <line x1={202} y1={60} x2={226} y2={60} className="p-ext" />
          <Dim c={c} x1={222} y1={60} x2={222} y2={top} label="h" lside={1} />
          <Step x={60} y={150} n={1} />
          <line x1={55} y1={top - 12} x2={55} y2={40} className="p-ext" /><Step x={55} y={34} n={2} />
          <line x1={248} y1={top - 12} x2={290} y2={40} className="p-ext" /><Step x={296} y={34} n={3} />
          <line x1={320} y1={bed + 16} x2={320} y2={104} className="p-ext" /><Step x={320} y={98} n={4} />
          <line x1={120} y1={bed} x2={120} y2={146} className="p-ext" /><Step x={120} y={152} n={5} />
          <line x1={146} y1={60} x2={146} y2={40} className="p-ext" /><Step x={146} y={34} n={6} />
        </g>
      )}
    </Fig>
  );
}

/* ================= ustawienie imadła czujnikiem (widok z góry) ================= */
export function ViseIndicate() {
  const y0 = 64, y1 = 150, xL = 54, xR = 306, jaw = 92;
  return (
    <Fig id="tiu" title="Ustawienie imadła równolegle do osi X" h={196}
      legend={[["acc", "droga czujnika wzdłuż szczęki stałej"]]}
      marks={[<>Śruba lewa dokręcona: oś obrotu imadła przy ustawianiu.</>, <>Śruba prawa lekko dokręcona: imadło da się obrócić lekkim stuknięciem.</>, <>Końcówka czujnika na płycie szczęki stałej; stół jedzie w X.</>, <>Odczyty na obu końcach szczęki mają być takie same.</>]}
      caption={<>Imadło na stole frezarki w widoku z góry; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          {[30, 176].map((y) => <line key={y} x1={4} y1={y} x2={356} y2={y} className="p-cons" />)}
          <T x={8} y={192} cls="t-sm t-mut">rowek teowy stołu</T>
          <path d={P([[xL, y0], [xR, y0], [xR, y1], [xL, y1]])} className="holder" />
          <path d={P([[xL + 6, y0 + 6], [xR - 6, y0 + 6], [xR - 6, jaw], [xL + 6, jaw]])} className="holder" />
          <line x1={xL + 6} y1={jaw} x2={xR - 6} y2={jaw} className="thick p-acc" />
          <path d={P([[xL + 6, y1 - 30], [xR - 6, y1 - 30], [xR - 6, y1 - 6], [xL + 6, y1 - 6]])} className="holder" />
          <circle cx={xL - 14} cy={(y0 + y1) / 2} r={7} className="cutter" />
          <circle cx={xR + 14} cy={(y0 + y1) / 2} r={7} className="holder" />
          <line x1={xL + 30} y1={jaw + 12} x2={xR - 30} y2={jaw + 12} className="p-acc" markerEnd={c.a("acc")} />
          <T x={180} y={jaw + 28} anchor="middle" cls="t-sm t-acc">X</T>
          <circle cx={xL + 30} cy={jaw + 4} r={4} className="p-con" fill="none" />
          <circle cx={xR - 30} cy={jaw + 4} r={4} className="p-con" fill="none" strokeDasharray="2 2" />
          <T x={xL + 30} y={y0 - 8} anchor="middle" cls="t-sm">0,00</T>
          <T x={xR - 30} y={y0 - 8} anchor="middle" cls="t-sm">0,00</T>
          <line x1={xL - 14} y1={(y0 + y1) / 2 + 9} x2={xL - 14} y2={y1 + 10} className="p-ext" /><Step x={xL - 14} y={y1 + 16} n={1} />
          <line x1={xR + 14} y1={(y0 + y1) / 2 + 9} x2={xR + 14} y2={y1 + 10} className="p-ext" /><Step x={xR + 14} y={y1 + 16} n={2} />
          <line x1={xL + 30} y1={jaw + 8} x2={xL + 60} y2={y1 - 36} className="p-ext" /><Step x={xL + 66} y={y1 - 40} n={3} />
          <line x1={xR - 30} y1={y0 - 4} x2={xR - 30} y2={y0 - 2} className="p-ext" /><Step x={xR - 6} y={y0 - 12} n={4} />
          <T x={180} y={y1 - 14} anchor="middle" cls="t-sm t-mut">szczęka ruchoma</T>
          <T x={180} y={y0 + 20} anchor="middle" cls="t-sm t-mut">szczęka stała</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= bazowanie 3-2-1 (rzut z przodu i z góry) ================= */
export function Locate321() {
  const tri = (x: number, y: number, dir: "up" | "down" | "right") => {
    const s = 8;
    const pts: Pt[] = dir === "up" ? [[x, y], [x - s, y + s * 1.4], [x + s, y + s * 1.4]]
      : dir === "down" ? [[x, y], [x - s, y - s * 1.4], [x + s, y - s * 1.4]]
      : [[x, y], [x - s * 1.4, y - s], [x - s * 1.4, y + s]];
    return <path d={P(pts)} className="cutter" />;
  };
  return (
    <Fig id="tbz" title="Bazowanie 3-2-1" h={218}
      legend={[["acc", "siła mocowania — w stronę podpór i oparć"]]}
      marks={[<>Trzy podpory pod spodem: płaszczyzna bazowa.</>, <>Dwa oparcia z boku: kierunek i obrót wokół osi pionowej.</>, <>Jedno oparcie z czoła: położenie wzdłuż.</>]}
      caption={<>Klocek oparty na sześciu punktach; widok z przodu (po lewej) i z góry (po prawej), proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <line x1={180} y1={8} x2={180} y2={210} className="p-cons" />
          <T x={90} y={20} anchor="middle" cls="t-b">Z przodu</T>
          <T x={270} y={20} anchor="middle" cls="t-b">Z góry</T>
          {/* z przodu */}
          <path d={P([[34, 80], [160, 80], [160, 140], [34, 140]])} fill={c.hatch} className="p-con" />
          {tri(52, 140, "up")}{tri(142, 140, "up")}
          <path d={P([[97, 140], [89, 151], [105, 151]])} className="cutter" strokeDasharray="2 2" />
          {tri(34, 110, "right")}
          <line x1={97} y1={46} x2={97} y2={76} className="p-acc" markerEnd={c.a("acc")} />
          <line x1={176} y1={110} x2={164} y2={110} className="p-acc" markerEnd={c.a("acc")} />
          <Step x={97} y={172} n={1} />
          <line x1={52} y1={152} x2={92} y2={168} className="p-ext" /><line x1={142} y1={152} x2={102} y2={168} className="p-ext" />
          <Step x={14} y={110} n={3} />
          {/* z góry */}
          <path d={P([[214, 70], [340, 70], [340, 150], [214, 150]])} fill={c.hatch} className="p-con" />
          {tri(236, 70, "down")}{tri(318, 70, "down")}
          {tri(214, 110, "right")}
          {[[232, 136], [322, 136], [277, 86]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} className="p-con" fill="none" strokeDasharray="2 2" />)}
          <line x1={277} y1={196} x2={277} y2={154} className="p-acc" markerEnd={c.a("acc")} />
          <line x1={358} y1={110} x2={344} y2={110} className="p-acc" markerEnd={c.a("acc")} />
          <Step x={277} y={40} n={2} />
          <line x1={236} y1={58} x2={270} y2={44} className="p-ext" /><line x1={318} y1={58} x2={284} y2={44} className="p-ext" />
          <Step x={194} y={110} n={3} />
          <T x={277} y={210} anchor="middle" cls="t-sm t-mut">podpory spodu — linią przerywaną</T>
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
  "tech-imadlo-budowa": () => <ViseParts />,
  "tech-imadlo-ustawienie": () => <ViseIndicate />,
  "tech-bazowanie-321": () => <Locate321 />,
};
