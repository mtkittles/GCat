import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";

/*
  Rysunki działu Proces technologiczny, część 2 (rozbudowa PT-1): przebieg wałka przez operacje, zabieg i przejścia,
  pozycje stołu obrotowego, klasyfikacja baz, bazy obróbkowe, stopnie swobody, liczba odbieranych stopni, przestalenie
  na kołkach, typowe układy baz, kołek z luzem, pasma tolerancji, rysunek konstrukcyjny i operacyjny, łańcuch wałka.
  Styl jak figs-proces-tech.tsx. Proporcje poglądowe.
*/

type Pt = [number, number];
const P = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (close ? " Z" : "");
const podpora = (x: number, y: number, k: string | number) => <path key={k} d={P([[x, y], [x - 7, y + 10], [x + 7, y + 10]])} className="cutter" />;

/** Obrys wałka stopniowanego (rzut z boku) z odcinków [x0, x1, połowa wysokości], oś na cy. */
function walek(cy: number, seg: [number, number, number][]) {
  const top: Pt[] = [], bot: Pt[] = [];
  seg.forEach(([x0, x1, h]) => { top.push([x0, cy - h], [x1, cy - h]); bot.unshift([x1, cy + h], [x0, cy + h]); });
  return P([...top, ...bot]);
}

/* ================= wałek przez kolejne operacje ================= */
export function PartRoute() {
  const rows: { lab: string; sub: string; seg: [number, number, number][]; jaws?: "L" | "R"; acc?: [number, number, number, "L" | "R"][]; slot?: boolean; cut?: number }[] = [
    { lab: "półfabrykat", sub: "pręt ⌀45", seg: [[130, 346, 18]], cut: 330 },
    { lab: "operacja 10", sub: "cięcie na długość", seg: [[130, 330, 18]], acc: [[330, 330, 18, "R"]] },
    { lab: "operacja 20", sub: "ustawienie 1", seg: [[130, 240, 18], [240, 330, 15]], jaws: "L", acc: [[240, 330, 15, "R"]] },
    { lab: "operacja 20", sub: "ustawienie 2", seg: [[130, 190, 14], [190, 240, 18], [240, 330, 15]], jaws: "R", acc: [[130, 190, 14, "L"]] },
    { lab: "operacja 30", sub: "frezowanie rowka", seg: [[130, 190, 14], [190, 240, 18], [240, 330, 15]], slot: true },
  ];
  const dy = 58, y0 = 36;
  return (
    <Fig id="ptw" title="Wałek w kolejnych operacjach" h={318}
      legend={[["acc", "powierzchnie obrobione w tym kroku"], "stock"]}
      caption={<>Ten sam wałek po każdej operacji i każdym ustawieniu; w ustawieniu 2 szczęki trzymają już obrobioną stronę A.</>}>
      {(c) => (
        <g>
          {rows.map((r, i) => {
            const cy = y0 + i * dy;
            return (
              <g key={i}>
                <T x={8} y={cy - 3} cls="t-sm t-b">{r.lab}</T>
                <T x={8} y={cy + 12} cls="t-sm t-mut">{r.sub}</T>
                <path d={walek(cy, r.seg)} fill={c.hatch} className="p-con" />
                <line x1={124} y1={cy} x2={352} y2={cy} className="axis-c" />
                {r.cut && <line x1={r.cut} y1={cy - 26} x2={r.cut} y2={cy + 26} className="p-acc" strokeDasharray="4 3" />}
                {r.acc?.map(([x0, x1, h, side], k) => {
                  if (x0 === x1) return <line key={k} x1={x0} y1={cy - h} x2={x0} y2={cy + h} className="p-acc thick" />;
                  // odsadzenie (x stopnia) → średnica → czoło na końcu przedmiotu
                  const [xs, xe] = side === "R" ? [x0, x1] : [x1, x0];
                  return <path key={k} d={`M ${xs} ${cy - 18} V ${cy - h} H ${xe} V ${cy + h} H ${xs} V ${cy + 18}`} className="p-acc thick" fill="none" />;
                })}
                {r.jaws === "L" && <><rect x={130} y={cy - 26} width={24} height={8} className="clamp" /><rect x={130} y={cy + 18} width={24} height={8} className="clamp" /></>}
                {r.jaws === "R" && <><rect x={300} y={cy - 23} width={24} height={8} className="clamp" /><rect x={300} y={cy + 15} width={24} height={8} className="clamp" /></>}
                {r.slot && <><rect x={262} y={cy - 15} width={44} height={5} className="p-fill-acc" /><path d={`M 262 ${cy - 15} V ${cy - 10} H 306 V ${cy - 15}`} className="p-acc thick" fill="none" />
                  <rect x={300} y={cy - 29} width={10} height={12} className="cutter" /></>}
              </g>
            );
          })}
          <T x={326} y={y0 + 4 * dy + 40} anchor="end" cls="t-sm t-mut">strona A</T>
          <T x={134} y={y0 + 4 * dy + 40} cls="t-sm t-mut">strona B</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= zabieg i przejścia na toczonym wałku ================= */
export function PassesFig() {
  const ax = 186, x0 = 70, x1 = 330; // oś wałka i zakres toczenia
  const r0 = 120, r1 = 98, r2 = 76, rf = 62; // promień pręta, po przejściu 1, po przejściu 2, po wykańczaniu (px)
  const yy = (r: number) => ax - r;
  return (
    <Fig id="ptz" title="Dwa zabiegi: zgrubny w dwóch przejściach i wykańczający" h={232}
      legend={[["cut", "warstwy zabiegu zgrubnego"], ["acc", "warstwa zabiegu wykańczającego"], "stock"]}
      caption={<>Połowa przekroju wałka nad osią; każda warstwa zgrubna to jedno przejście, warstwa wykańczająca to osobny zabieg.</>}>
      {(c) => (
        <g>
          <rect x={28} y={yy(r0) - 6} width={42} height={r0 + 6} className="clamp" />
          <rect x={x0} y={yy(rf)} width={x1 - x0} height={rf} fill={c.hatch} className="p-con" />
          <rect x={x0} y={yy(r0)} width={x1 - x0} height={r0 - r1} className="p-fill-cut" />
          <rect x={x0} y={yy(r1)} width={x1 - x0} height={r1 - r2} className="p-fill-cut" />
          <rect x={x0} y={yy(r2)} width={x1 - x0} height={r2 - rf} className="p-fill-acc" />
          <line x1={x0} y1={yy(r1)} x2={x1} y2={yy(r1)} className="p-cons" />
          <line x1={x0} y1={yy(r2)} x2={x1} y2={yy(r2)} className="p-cons" />
          <line x1={x0} y1={yy(rf)} x2={x1} y2={yy(rf)} className="p-acc thick" />
          <line x1={20} y1={ax} x2={350} y2={ax} className="axis-c" />
          <T x={200} y={yy(r0) + 14} anchor="middle" cls="t-sm">przejście 1</T>
          <T x={200} y={yy(r1) + 14} anchor="middle" cls="t-sm">przejście 2</T>
          <T x={200} y={yy(r2) + 10} anchor="middle" cls="t-sm t-acc t-b">wykańczanie</T>
          {/* płytka na początku przejścia 1, posuw w −Z */}
          <line x1={x1 - 4} y1={yy(r0) - 10} x2={x1 - 60} y2={yy(r0) - 10} className="p-cut" markerEnd={c.a("cut")} />
          <T x={x1 - 64} y={yy(r0) - 14} anchor="end" cls="t-sm t-mut">posuw</T>
          <Dim c={c} x1={316} y1={yy(r0)} x2={316} y2={yy(r1)} label="ap" cls="t-mono t-dim" lside={1} />
          <T x={46} y={ax + 18} anchor="middle" cls="t-sm t-mut">uchwyt</T>
          <T x={200} y={ax + 18} anchor="middle" cls="t-sm t-mut">oś wałka</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= pozycje na stole obrotowym ================= */
export function IndexPositions() {
  const cx = 116, cy = 120, R = 92, s = 62, rh = 34;
  const holes = [0, 1, 2, 3].map((k) => { const a = (-90 + k * 90) * Math.PI / 180; return [cx + rh * Math.cos(a), cy + rh * Math.sin(a)] as Pt; });
  return (
    <Fig id="ppo" title="Cztery pozycje na stole obrotowym" h={240}
      legend={[["acc", "otwór wiercony w pozycji 1"], ["arc", "obrót stołu o 90°"], "tool"]}
      caption={<>Widok z góry: wrzeciono stoi nad pozycją 1, a stół obraca przedmiot co 90°; cztery otwory w jednym ustawieniu.</>}>
      {(c) => (
        <g>
          <circle cx={cx} cy={cy} r={R} className="panel-bg" />
          <rect x={cx - s} y={cy - s} width={2 * s} height={2 * s} fill={c.hatch} className="p-con" />
          {holes.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7} className={k === 0 ? "p-acc thick" : "hole"} fill={k === 0 ? "none" : undefined} />)}
          {holes.map(([x, y], k) => <T key={`t${k}`} x={x + (k === 3 ? -13 : 11)} y={y + (k === 2 ? 16 : -8)} cls="t-sm t-b">{k + 1}</T>)}
          <circle cx={holes[0][0]} cy={holes[0][1]} r={11} className="tool" fill="none" />
          <path d={`M ${cx + R * Math.cos(-0.35)} ${cy + R * Math.sin(-0.35)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(0.9)} ${cy + R * Math.sin(0.9)}`} className="p-arc" markerEnd={c.a("arc")} fill="none" />
          <T x={236} y={70} cls="t-sm t-b">wrzeciono nad pozycją 1</T>
          <T x={236} y={92} cls="t-sm t-mut">stół: oś obrotowa</T>
          <T x={236} y={110} cls="t-sm t-mut">podział co 90°</T>
          <T x={236} y={140} cls="t-sm t-mut">jedno ustawienie,</T>
          <T x={236} y={158} cls="t-sm t-mut">cztery pozycje</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= klasyfikacja baz wg PN-83/M-01250 ================= */
export function BaseTree() {
  const W = 92, H = 22;
  const box = (x: number, y: number, t: string, acc = false) => (
    <g key={t}>
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={4} className={acc ? "allow" : "panel-bg"} />
      <T x={x} y={y + 4} anchor="middle" cls={`t-sm${acc ? " t-b" : ""}`}>{t}</T>
    </g>
  );
  const link = (x0: number, y0: number, x1: number, y1: number) => <path d={`M ${x0} ${y0 + H / 2} V ${(y0 + y1) / 2} H ${x1} V ${y1 - H / 2}`} className="p-cons" fill="none" />;
  const r = [24, 74, 124, 174, 224];
  return (
    <Fig id="pkb" title="Podział baz według PN-83/M-01250" h={262}
      legend={[["acc", "bazy, z którymi pracuje technolog przy obróbce"], ["cons", "podział na rodzaje"]]}
      caption={<>Uproszczony podział baz z normy; baza właściwa i zastępcza to nie osobne gałęzie, lecz cecha bazy produkcyjnej.</>}>
      {() => (
        <g>
          {link(180, r[0], 80, r[1])}{link(180, r[0], 260, r[1])}
          {link(260, r[1], 200, r[2])}{link(260, r[1], 308, r[2])}
          {link(200, r[2], 150, r[3])}{link(200, r[2], 252, r[3])}
          {link(150, r[3], 56, r[4])}{link(150, r[3], 156, r[4])}{link(150, r[3], 256, r[4])}
          {box(180, r[0], "baza")}
          {box(80, r[1], "konstrukcyjna")}{box(260, r[1], "produkcyjna")}
          {box(200, r[2], "technologiczna")}{box(308, r[2], "kontrolna")}
          {box(150, r[3], "obróbkowa", true)}{box(252, r[3], "montażowa")}
          {box(56, r[4], "stykowa", true)}{box(156, r[4], "nastawcza", true)}{box(256, r[4], "sprzężona", true)}
          <T x={180} y={252} anchor="middle" cls="t-sm t-mut">produkcyjna = konstrukcyjnej → właściwa; inna → zastępcza</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= bazy obróbkowe: stykowa, nastawcza, sprzężona ================= */
export function MachiningBases() {
  const col = (x0: number) => ({ L: x0 + 14, R: x0 + 104, top: 92, bot: 150 });
  return (
    <Fig id="pbo" title="Trzy rodzaje baz obróbkowych" h={226}
      legend={[["acc", "baza"], "stock"]}
      caption={<>Od lewej: przedmiot dotyka elementów ustalających, położenie mierzy sonda, baza powstaje w tym samym ustawieniu.</>}>
      {(c) => {
        const a = col(0), b = col(120), d = col(240);
        return (
          <g>
            <line x1={120} y1={10} x2={120} y2={216} className="p-cons" />
            <line x1={240} y1={10} x2={240} y2={216} className="p-cons" />
            <T x={60} y={42} anchor="middle" cls="t-b">stykowa</T>
            <T x={180} y={42} anchor="middle" cls="t-b">nastawcza</T>
            <T x={290} y={42} anchor="middle" cls="t-b">sprzężona</T>
            {/* stykowa: podpory i oparcie boczne */}
            <rect x={a.L} y={a.top} width={a.R - a.L} height={a.bot - a.top} fill={c.hatch} className="p-con" />
            {podpora(a.L + 16, a.bot, "s1")}{podpora(a.R - 16, a.bot, "s2")}
            <path d={P([[a.L, 121], [a.L - 10, 114], [a.L - 10, 128]])} className="cutter" />
            <line x1={a.L} y1={a.bot} x2={a.R} y2={a.bot} className="p-acc thick" />
            <line x1={a.L} y1={a.top} x2={a.L} y2={a.bot} className="p-acc thick" />
            <T x={60} y={186} anchor="middle" cls="t-sm t-mut">dotyka podpór</T>
            <T x={60} y={202} anchor="middle" cls="t-sm t-mut">i oparcia</T>
            {/* nastawcza: sonda mierzy bok */}
            <rect x={b.L} y={b.top} width={b.R - b.L} height={b.bot - b.top} fill={c.hatch} className="p-con" />
            <line x1={b.L - 8} y1={b.bot} x2={b.R + 8} y2={b.bot} className="p-con" />
            <rect x={b.R + 2} y={56} width={8} height={40} className="probe" />
            <line x1={b.R + 6} y1={96} x2={b.R + 6} y2={112} className="p-con" />
            <circle cx={b.R + 4} cy={116} r={4} className="ruby" />
            <line x1={b.R} y1={70} x2={b.R} y2={170} className="p-acc" strokeDasharray="4 3" />
            <T x={180} y={186} anchor="middle" cls="t-sm t-mut">położenie zmierzone</T>
            <T x={180} y={202} anchor="middle" cls="t-sm t-mut">sondą, nie oparciem</T>
            {/* sprzężona: dwa frezy w jednym ustawieniu */}
            <path d={P([[d.L, d.top], [d.L + 44, d.top], [d.L + 44, d.top + 24], [d.R, d.top + 24], [d.R, d.bot], [d.L, d.bot]])} fill={c.hatch} className="p-con" />
            <rect x={d.L + 10} y={d.top - 26} width={14} height={24} className="cutter" />
            <rect x={d.L + 62} y={d.top - 2} width={14} height={24} className="cutter" />
            <line x1={d.L} y1={d.top} x2={d.L + 44} y2={d.top} className="p-acc thick" />
            <line x1={d.L + 44} y1={d.top + 24} x2={d.R} y2={d.top + 24} className="p-acc thick" />
            <T x={300} y={186} anchor="middle" cls="t-sm t-mut">obie powierzchnie</T>
            <T x={300} y={202} anchor="middle" cls="t-sm t-mut">w jednym ustawieniu</T>
          </g>
        );
      }}
    </Fig>
  );
}

/* ================= sześć stopni swobody ================= */
export function DegreesOfFreedom() {
  const o: Pt = [176, 132], u = 44;
  const ax: Record<"X" | "Y" | "Z", Pt> = { X: [-0.866, 0.5], Y: [0.866, 0.5], Z: [0, -1] };
  const p = (v: Pt, k: number): Pt => [o[0] + v[0] * k, o[1] + v[1] * k];
  // sześcian: krawędzie od -u/2 do u/2 wzdłuż X, Y, Z
  const V = (x: number, y: number, z: number): Pt => [o[0] + (ax.X[0] * x + ax.Y[0] * y) , o[1] + (ax.X[1] * x + ax.Y[1] * y) - z];
  const h = u / 2;
  const faceTop = [V(-h, -h, h), V(h, -h, h), V(h, h, h), V(-h, h, h)];
  const faceL = [V(h, -h, h), V(h, h, h), V(h, h, -h), V(h, -h, -h)];
  const faceR = [V(-h, h, h), V(h, h, h), V(h, h, -h), V(-h, h, -h)];
  return (
    <Fig id="pss" title="Sześć stopni swobody przedmiotu" h={256}
      legend={[["cut", "przesunięcie wzdłuż osi"], ["arc", "obrót wokół osi"], "stock"]}
      caption={<>Swobodny przedmiot może przesunąć się wzdłuż trzech osi i obrócić wokół każdej z nich; ustalenie odbiera te ruchy.</>}>
      {(c) => (
        <g>
          <path d={P(faceL)} fill={c.hatch} className="p-con" />
          <path d={P(faceR)} fill={c.hatch} className="p-con" />
          <path d={P(faceTop)} className="p-con" fill="none" />
          {(["X", "Y", "Z"] as const).map((k) => {
            const v = ax[k];
            const a = p(v, 54), b = p(v, 104);
            const t = p(v, 122);
            const n: Pt = [-v[1], v[0]];
            const c1: Pt = [b[0] + n[0] * 13 - v[0] * 10, b[1] + n[1] * 13 - v[1] * 10];
            const c2: Pt = [b[0] - n[0] * 13 - v[0] * 10, b[1] - n[1] * 13 - v[1] * 10];
            return (
              <g key={k}>
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="p-cut" markerEnd={c.a("cut")} markerStart={c.a("cut")} />
                <path d={`M ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} A 14 7 0 1 1 ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}`} className="p-arc" markerEnd={c.a("arc")} fill="none"
                  transform={`rotate(${(Math.atan2(v[1], v[0]) * 180 / Math.PI + 90).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)})`} />
                <T x={t[0]} y={t[1] + 4} anchor="middle" cls="t-b">{k}</T>
              </g>
            );
          })}
          <T x={12} y={232} cls="t-sm t-mut">3 przesunięcia + 3 obroty = 6 stopni swobody</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= ile stopni swobody odebrać ================= */
export function DofCount() {
  const box = (x0: number, kind: 0 | 1 | 2, cHatch: string) => {
    const w = 84, hh = 34, dx = 20, dy = -14, y0 = 92;
    const F: Pt[] = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + hh], [x0, y0 + hh]];
    const T_: Pt[] = [[x0, y0], [x0 + dx, y0 + dy], [x0 + w + dx, y0 + dy], [x0 + w, y0]];
    const S: Pt[] = [[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + hh + dy], [x0 + w, y0 + hh]];
    return (
      <g>
        <path d={P(F)} fill={cHatch} className="p-con" />
        <path d={P(S)} fill={cHatch} className="p-con" />
        <path d={P(T_)} className={kind === 0 ? "p-fill-acc" : "p-con"} fill={kind === 0 ? undefined : "none"} />
        {kind === 0 && <path d={P(T_)} className="p-acc thick" fill="none" />}
        {kind === 1 && <path d={P([[x0 + 34, y0], [x0 + 34 + dx, y0 + dy], [x0 + 50 + dx, y0 + dy], [x0 + 50, y0]])} className="p-fill-acc" />}
        {kind === 1 && <path d={`M ${x0 + 34} ${y0} V ${y0 + 10} H ${x0 + 50} V ${y0}`} className="p-acc thick" fill="none" />}
        {kind === 2 && <ellipse cx={x0 + 52} cy={y0 - 6} rx={9} ry={4} className="p-acc thick" fill="none" />}
        {kind === 2 && <line x1={x0 + 52} y1={y0 - 2} x2={x0 + 52} y2={y0 + 24} className="p-acc" strokeDasharray="3 3" />}
      </g>
    );
  };
  return (
    <Fig id="pis" title="Ile stopni swobody trzeba odebrać" h={196}
      legend={[["acc", "obrabiana powierzchnia"], "stock"]}
      caption={<>Płytka i trzy obróbki: płaszczyzna, rowek równoległy do boku i otwór w określonym miejscu i na określoną głębokość.</>}>
      {(c) => (
        <g>
          {box(8, 0, c.hatch)}{box(128, 1, c.hatch)}{box(248, 2, c.hatch)}
          {[["płaszczyzna", "3"], ["rowek wzdłuż boku", "5"], ["otwór", "6"]].map(([t, n], i) => (
            <g key={t}>
              <T x={60 + i * 120} y={46} anchor="middle" cls="t-sm t-b">{t}</T>
              <T x={60 + i * 120} y={162} anchor="middle" cls="t-big t-acc">{n}</T>
              <T x={60 + i * 120} y={182} anchor="middle" cls="t-sm t-mut">stopnie</T>
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

/* ================= przestalenie: dwa kołki okrągłe a okrągły i ścięty ================= */
export function PinsOverlocation() {
  const plate = (x0: number, hatch: string) => <rect x={x0 + 10} y={60} width={150} height={90} fill={hatch} className="p-con" />;
  const diamond = (cx: number, cy: number, r: number) => {
    const f = r * 0.45; // ścięcia od strony kołka okrągłego i od zewnątrz
    const a = Math.acos(f / r);
    const pt = (ang: number): Pt => [cx + r * Math.cos(ang), cy - r * Math.sin(ang)];
    const [p1, p2, p3, p4] = [pt(a), pt(Math.PI - a), pt(Math.PI + a), pt(-a)];
    return `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${r} ${r} 0 0 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} L ${p3[0].toFixed(1)} ${p3[1].toFixed(1)} A ${r} ${r} 0 0 0 ${p4[0].toFixed(1)} ${p4[1].toFixed(1)} Z`;
  };
  return (
    <Fig id="pkk" title="Dwa otwory na dwóch kołkach" h={226}
      legend={[["bad", "kolizja: rozstaw otworów ≠ rozstaw kołków"], ["acc", "kierunek, w którym kołek ścięty nie ustala"]]}
      caption={<>Widok z góry: płytka z dwoma otworami; rozstaw otworów różni się od rozstawu kołków o kilka setnych, tu powiększony.</>}>
      {(c) => (
        <g>
          <line x1={180} y1={12} x2={180} y2={216} className="p-cons" />
          <T x={90} y={42} anchor="middle" cls="t-b">dwa kołki okrągłe</T>
          <T x={262} y={42} anchor="middle" cls="t-b">okrągły + ścięty</T>
          {plate(0, c.hatch)}
          <circle cx={46} cy={105} r={14} className="hole" />
          <circle cx={46} cy={105} r={12} className="cutter" />
          <circle cx={126} cy={105} r={14} className="hole" />
          <circle cx={134} cy={105} r={12} className="p-fill-bad" />
          <T x={90} y={176} anchor="middle" cls="t-sm t-bad">nie wejdzie albo się zaklinuje</T>
          {plate(180, c.hatch)}
          <circle cx={226} cy={105} r={14} className="hole" />
          <circle cx={226} cy={105} r={12} className="cutter" />
          <circle cx={306} cy={105} r={14} className="hole" />
          <path d={diamond(314, 105, 12)} className="cutter" />
          <line x1={292} y1={136} x2={336} y2={136} className="p-acc" markerStart={c.a("acc")} markerEnd={c.a("acc")} />
          <T x={270} y={176} anchor="middle" cls="t-sm t-mut">ścięcia wzdłuż linii kołków —</T>
          <T x={270} y={192} anchor="middle" cls="t-sm t-mut">ustala tylko obrót</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= typowe układy baz ================= */
export function TypicalLocating() {
  return (
    <Fig id="pub" title="Typowe układy baz" h={300}
      legend={[["acc", "powierzchnie bazowe przedmiotu"], "stock"]}
      caption={<>Cztery częste sposoby ustalenia: płyta z kołkami, uchwyt szczękowy, trzpień z kołnierzem i kły.</>}>
      {(c) => (
        <g>
          <line x1={180} y1={8} x2={180} y2={292} className="p-cons" />
          <line x1={8} y1={150} x2={352} y2={150} className="p-cons" />
          {/* 1. płaszczyzna + 2 kołki (przekrój) */}
          <T x={90} y={38} anchor="middle" cls="t-sm t-b">płaszczyzna + 2 kołki</T>
          <rect x={20} y={104} width={140} height={14} className="clamp" />
          <rect x={30} y={70} width={120} height={34} fill={c.hatch} className="p-con" />
          <rect x={52} y={72} width={14} height={46} className="cutter" />
          <rect x={114} y={72} width={14} height={46} className="cutter" />
          <line x1={30} y1={104} x2={150} y2={104} className="p-acc thick" />
          <T x={90} y={138} anchor="middle" cls="t-sm t-mut">spód i dwa otwory</T>
          {/* 2. uchwyt szczękowy */}
          <T x={262} y={38} anchor="middle" cls="t-sm t-b">uchwyt szczękowy</T>
          <rect x={192} y={46} width={22} height={84} className="clamp" />
          <path d={P([[214, 52], [244, 52], [244, 66], [226, 66], [226, 70], [214, 70]])} className="clamp" />
          <path d={P([[214, 128], [244, 128], [244, 114], [226, 114], [226, 110], [214, 110]])} className="clamp" />
          <rect x={226} y={70} width={110} height={40} fill={c.hatch} className="p-con" />
          <line x1={226} y1={70} x2={244} y2={70} className="p-acc thick" />
          <line x1={226} y1={110} x2={244} y2={110} className="p-acc thick" />
          <line x1={226} y1={70} x2={226} y2={110} className="p-acc thick" />
          <line x1={196} y1={90} x2={346} y2={90} className="axis-c" />
          <T x={270} y={138} anchor="middle" cls="t-sm t-mut">średnica i czoło</T>
          {/* 3. trzpień z kołnierzem */}
          <T x={90} y={170} anchor="middle" cls="t-sm t-b">trzpień z kołnierzem</T>
          <rect x={20} y={200} width={16} height={64} className="clamp" />
          <rect x={36} y={222} width={130} height={20} className="clamp" />
          <rect x={44} y={196} width={92} height={26} fill={c.hatch} className="p-con" />
          <rect x={44} y={242} width={92} height={26} fill={c.hatch} className="p-con" />
          <line x1={44} y1={222} x2={136} y2={222} className="p-acc thick" />
          <line x1={44} y1={242} x2={136} y2={242} className="p-acc thick" />
          <line x1={36} y1={196} x2={36} y2={268} className="p-acc thick" />
          <line x1={14} y1={232} x2={172} y2={232} className="axis-c" />
          <T x={90} y={286} anchor="middle" cls="t-sm t-mut">otwór i czoło tulei</T>
          {/* 4. kły */}
          <T x={270} y={170} anchor="middle" cls="t-sm t-b">kły</T>
          <rect x={214} y={214} width={112} height={36} fill={c.hatch} className="p-con" />
          <path d={P([[190, 220], [222, 232], [190, 244]])} className="cutter" />
          <path d={P([[350, 220], [318, 232], [350, 244]])} className="cutter" />
          <path d={`M 214 224 L 222 232 L 214 240`} className="p-acc thick" fill="none" />
          <path d={`M 326 224 L 318 232 L 326 240`} className="p-acc thick" fill="none" />
          <line x1={186} y1={232} x2={354} y2={232} className="axis-c" />
          <T x={270} y={286} anchor="middle" cls="t-sm t-mut">nakiełki na obu końcach</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= otwór na kołku z luzem ================= */
export function PinClearance() {
  const cx = 140, cy = 120, rp = 52, rh = 66, s = rh - rp;
  return (
    <Fig id="ptl" title="Otwór na kołku z luzem — przesunięcie osi" h={236}
      legend={[["acc", "przesunięcie osi otworu"]]}
      caption={<>Ten sam kołek i dwa skrajne położenia otworu: oparty o kołek od dołu i od góry; luz powiększono.</>}>
      {(c) => (
        <g>
          <circle cx={cx} cy={cy - s} r={rh} className="hole" fill="none" />
          <circle cx={cx} cy={cy + s} r={rh} className="p-con" fill="none" strokeDasharray="4 3" />
          <circle cx={cx} cy={cy} r={rp} className="cutter" />
          <circle cx={cx} cy={cy - s} r={2.5} className="pt" />
          <circle cx={cx} cy={cy + s} r={2.5} className="pt" />
          <line x1={cx} y1={cy - s} x2={300} y2={cy - s} className="p-ext" />
          <line x1={cx} y1={cy + s} x2={300} y2={cy + s} className="p-ext" />
          <Dim c={c} x1={292} y1={cy + s} x2={292} y2={cy - s} label="ΔY" cls="t-mono t-acc t-b" lside={-1} />
          <T x={cx} y={cy + 4} anchor="middle" cls="t-sm">kołek d</T>
          <T x={cx} y={cy - rh - s - 6} anchor="middle" cls="t-sm t-mut">otwór D</T>
          <T x={232} y={216} anchor="middle" cls="t-mono">ΔY = D max − d min</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= pasma tolerancji ogniw ================= */
export function ToleranceBands() {
  const x0 = 210, k = 600; // środek osi i px na mm
  const rows: [string, number, number, string][] = [["A₁ = 60 ±0,05", -0.05, 0.05, "p-fill-cut"], ["A₂ = 40 ±0,05", -0.05, 0.05, "p-fill-acc"]];
  const y = (i: number) => 48 + i * 40;
  return (
    <Fig id="ppt" title="Tolerancja ogniwa zamykającego jako suma" h={210}
      legend={[["cut", "udział A₁"], ["acc", "udział A₂"], "dim"]}
      caption={<>Każdy pasek to pole tolerancji; pole wymiaru X składa się z pól obu ogniw składowych, więc jest od nich szersze.</>}>
      {() => (
        <g>
          {[-0.1, -0.05, 0, 0.05, 0.1].map((v) => (
            <g key={v}>
              <line x1={x0 + v * k} y1={28} x2={x0 + v * k} y2={y(2) + 32} className="p-cons" />
              <T x={x0 + v * k} y={y(2) + 48} anchor="middle" cls="t-sm t-mut">{v === 0 ? "0" : `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(2).replace(".", ",")}`}</T>
            </g>
          ))}
          {rows.map(([t, a, b, cl], i) => (
            <g key={t}>
              <T x={8} y={y(i) + 4} cls="t-sm t-mono">{t}</T>
              <rect x={x0 + a * k} y={y(i) - 9} width={(b - a) * k} height={18} className={cl} />
              <rect x={x0 + a * k} y={y(i) - 9} width={(b - a) * k} height={18} className="p-con" fill="none" />
            </g>
          ))}
          <T x={8} y={y(2) + 22} cls="t-sm t-mono t-b">X = 20 ±0,10</T>
          <rect x={x0 - 0.1 * k} y={y(2) + 9} width={0.1 * k} height={18} className="p-fill-cut" />
          <rect x={x0} y={y(2) + 9} width={0.1 * k} height={18} className="p-fill-acc" />
          <rect x={x0 - 0.1 * k} y={y(2) + 9} width={0.2 * k} height={18} className="p-con thick" fill="none" />
          <T x={x0} y={y(2) + 68} anchor="middle" cls="t-sm t-mut">odchyłka od wymiaru nominalnego [mm]</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= rysunek konstrukcyjny i operacyjny ================= */
export function DesignVsOperation() {
  const blk = (x0: number, hatch: string, thick: boolean) => {
    const L = x0 + 34, R = x0 + 146, S = x0 + 94, top = 62, step = 100, bot = 176;
    return (
      <g>
        <path d={P([[L, top], [S, top], [S, step], [R, step], [R, bot], [L, bot]])} fill={hatch} className="p-con" />
        {thick && <path d={`M ${S} ${top} V ${step} H ${R}`} className="p-con" strokeWidth={3.2} fill="none" />}
        <T x={L + 6} y={top - 6} cls="t-sm t-b">A</T>
        <T x={L + 40} y={bot + 15} cls="t-sm t-b">C</T>
      </g>
    );
  };
  return (
    <Fig id="pko" title="Rysunek konstrukcyjny i rysunek operacyjny" h={236}
      legend={[["acc", "wymiar dla operatora"], "dim", "stock"]}
      caption={<>Po prawej szkic operacji: powierzchnie obrabiane grubą linią, wymiar przeliczony od bazy, na której leży przedmiot.</>}>
      {(c) => (
        <g>
          <line x1={180} y1={8} x2={180} y2={228} className="p-cons" />
          <T x={90} y={40} anchor="middle" cls="t-b">konstrukcyjny</T>
          <T x={262} y={40} anchor="middle" cls="t-b">operacyjny, op. 30</T>
          {blk(0, c.hatch, false)}
          <Dim c={c} x1={22} y1={176} x2={22} y2={62} label="60" lside={-1} />
          <line x1={94} y1={62} x2={168} y2={62} className="p-ext" />
          <line x1={146} y1={100} x2={168} y2={100} className="p-ext" />
          <Dim c={c} x1={160} y1={62} x2={160} y2={100} label="20" lside={-1} />
          {blk(180, c.hatch, true)}
          {[180 + 52, 180 + 128].map((x, i) => podpora(x, 176, i))}
          <line x1={326} y1={100} x2={350} y2={100} className="p-ext" />
          <line x1={326} y1={176} x2={350} y2={176} className="p-ext" />
          <Dim c={c} x1={342} y1={176} x2={342} y2={100} label="40" cls="t-mono t-acc t-b" lside={-1} />
          <T x={90} y={214} anchor="middle" cls="t-sm t-mono">60 ±0,05 · 20 ±0,1</T>
          <T x={270} y={214} anchor="middle" cls="t-sm t-mono t-acc">40 ±0,05</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= łańcuch wymiarowy wałka z trzema ogniwami ================= */
export function ShaftChain() {
  const cy = 96, x0 = 40, a2 = 84, x = 84, a3 = 112; // długości w px: 30, 30, 40 mm
  const xA = x0 + a2, xB = xA + x, xE = xB + a3;
  return (
    <Fig id="plw" title="Wałek: długość środkowego stopnia z trzech wymiarów" h={226}
      legend={[["acc", "ogniwo zamykające X"], "dim", "stock"]}
      caption={<>Toczone są długość całkowita i oba skrajne stopnie; środkowy stopień X wychodzi z różnicy.</>}>
      {(c) => (
        <g>
          <path d={walek(cy, [[x0, xA, 22], [xA, xB, 40], [xB, xE, 30]])} fill={c.hatch} className="p-con" />
          <line x1={x0 - 10} y1={cy} x2={xE + 10} y2={cy} className="axis-c" />
          {[x0, xA, xB, xE].map((v, i) => <line key={i} x1={v} y1={cy + 24} x2={v} y2={i === 0 || i === 3 ? 198 : 166} className="p-ext" />)}
          <Dim c={c} x1={x0} y1={158} x2={xA} y2={158} label="A₂ = 30" />
          <Dim c={c} x1={xA} y1={158} x2={xB} y2={158} label="X" cls="t-mono t-acc t-b" />
          <Dim c={c} x1={xB} y1={158} x2={xE} y2={158} label="A₃ = 40" />
          <Dim c={c} x1={x0} y1={190} x2={xE} y2={190} label="A₁ = 100" />
          <T x={xE + 4} y={40} anchor="end" cls="t-mono t-b">X = A₁ − A₂ − A₃ = 30</T>
        </g>
      )}
    </Fig>
  );
}

export const procesTechFigs2: Record<string, () => ReactNode> = {
  "tech-przebieg-walka": () => <PartRoute />,
  "tech-zabieg-przejscia": () => <PassesFig />,
  "tech-pozycje-stolu": () => <IndexPositions />,
  "tech-podzial-baz": () => <BaseTree />,
  "tech-bazy-obrobkowe-rodzaje": () => <MachiningBases />,
  "tech-stopnie-swobody": () => <DegreesOfFreedom />,
  "tech-ile-stopni": () => <DofCount />,
  "tech-przestalenie-kolki": () => <PinsOverlocation />,
  "tech-uklady-baz": () => <TypicalLocating />,
  "tech-kolek-luz": () => <PinClearance />,
  "tech-pasma-tolerancji": () => <ToleranceBands />,
  "tech-rysunek-operacyjny": () => <DesignVsOperation />,
  "tech-lancuch-walka": () => <ShaftChain />,
};
