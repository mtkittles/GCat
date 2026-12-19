import type { ReactNode } from "react";
import { Dim, Fig, Step, T, type Ctx } from "@/components/fig";
import { DrillExit } from "./interaktywne-glowica";

/*
  Rysunki V3.3b (dział Obliczenia: grubość wióra, czas maszynowy) — styl jak figs-plytki.tsx: szerokość 360,
  materiał kreskowany, krawędź skrawająca i mierzona wielkość kolorem parametru. Proporcje poglądowe.
*/

const rad = (d: number) => (d * Math.PI) / 180;
const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const x0 = cx + r * Math.cos(rad(a0)), y0 = cy - r * Math.sin(rad(a0));
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy - r * Math.sin(rad(a1));
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

/* ================= kąt przystawienia freza a grubość wióra ================= */
export function KrChip() {
  const yb = 128, ap = 66, fz = 46;
  const panel = (x0: number, kr: number, label: string, c: Ctx) => {
    const s = Math.sin(rad(kr)), co = Math.cos(rad(kr));
    const dir: [number, number] = [co, -s], len = ap / s;
    const f1: [number, number] = [x0 + 18, yb], f2: [number, number] = [x0 + 18 + fz, yb];
    const t1: [number, number] = [f1[0] + len * dir[0], f1[1] + len * dir[1]];
    const t2: [number, number] = [f2[0] + len * dir[0], f2[1] + len * dir[1]];
    const xR = x0 + 168;
    const m1: [number, number] = [f1[0] + 0.55 * len * dir[0], f1[1] + 0.55 * len * dir[1]];
    const hx = fz * s, m2: [number, number] = [m1[0] + hx * s, m1[1] + hx * co];
    return (
      <g>
        <T x={x0 + 88} y={22} anchor="middle" cls="t-b">κr = {kr}°</T>
        <rect x={x0 + 4} y={yb} width={xR - x0 - 4} height={18} fill={c.hatch} className="p-con" />
        <path d={P([f2, t2, [xR, t2[1]], [xR, yb]])} fill={c.hatch} className="p-con" />
        <path d={P([f1, f2, t2, t1])} className="p-fill-acc" />
        <line x1={f1[0]} y1={f1[1]} x2={t1[0]} y2={t1[1]} className="p-cons" />
        <line x1={f2[0]} y1={f2[1]} x2={t2[0]} y2={t2[1]} className="p-acc thick" />
        {kr < 90 && <path d={arc(f2[0], f2[1], 20, 0, kr)} className="p-acc" />}
        {kr < 90 && <T x={f2[0] + 24} y={f2[1] - 8} cls="t-acc t-sm">κr</T>}
        <Dim c={c} x1={m1[0]} y1={m1[1]} x2={m2[0]} y2={m2[1]} label="hex" cls="t-mono t-acc t-b" lside={kr < 90 ? 1 : -1} />
        <Dim c={c} x1={f1[0]} y1={yb + 30} x2={f2[0]} y2={yb + 30} label="fz" />
        <line x1={f1[0]} y1={yb} x2={f1[0]} y2={yb + 34} className="p-ext" />
        <line x1={f2[0]} y1={yb} x2={f2[0]} y2={yb + 34} className="p-ext" />
        <T x={x0 + 88} y={yb + 62} anchor="middle" cls="t-mono">{label}</T>
      </g>
    );
  };
  return (
    <Fig id="tkw" title="Kąt przystawienia freza a grubość wióra" h={200}
      legend={[["acc", "krawędź skrawająca i hex"], ["cons", "tor poprzedniego ostrza"], "stock"]}
      caption={<>Przekrój wióra między dwoma kolejnymi ostrzami przy tym samym posuwie na ostrze fz; frez pracuje na co najmniej połowie średnicy, proporcje poglądowe.</>}>
      {(c) => (
        <g>
          {panel(0, 90, "hex = fz", c)}
          <line x1={180} y1={30} x2={180} y2={190} className="p-cons" />
          {panel(184, 45, "hex ≈ 0,71 · fz", c)}
        </g>
      )}
    </Fig>
  );
}

/* ================= droga frezowania czołowego L = l + Dc ================= */
export function FaceMillPath() {
  const R = 38, y = 96, xa = 82, xb = 232, c1 = xa - R, c2 = xb + R;
  return (
    <Fig id="tcd" title="Droga głowicy przy frezowaniu czołowym" h={196}
      legend={[["cut", "tor środka głowicy"], "tool", "stock", "dim"]}
      caption={<>Oś głowicy startuje promień przed przedmiotem i kończy promień za nim, więc jej droga jest dłuższa od przedmiotu o średnicę. Przy przesuniętym torze albo łuku wjazdu drogę odczytaj z programu.</>}>
      {(c) => (
        <g>
          <rect x={xa} y={y - 30} width={xb - xa} height={60} fill={c.hatch} className="p-con" />
          <circle cx={c1} cy={y} r={R} className="tool" />
          <circle cx={c2} cy={y} r={R} className="tool" />
          <line x1={c1} y1={y} x2={c2 - 4} y2={y} className="p-cut thick" markerEnd={c.a("cut")} />
          <circle cx={c1} cy={y} r={2.5} className="pt" />
          <T x={c1} y={y + R + 16} anchor="middle" cls="t-sm t-mut">start</T>
          <T x={c2} y={y + R + 16} anchor="middle" cls="t-sm t-mut">koniec</T>
          <line x1={c1} y1={y - 4} x2={c1} y2={y - R - 26} className="p-ext" />
          <line x1={c2} y1={y - 4} x2={c2} y2={y - R - 26} className="p-ext" />
          <Dim c={c} x1={c1} y1={y - R - 20} x2={c2} y2={y - R - 20} label="L = Dc/2 + l + Dc/2" cls="t-mono t-b" />
          <Dim c={c} x1={xa} y1={y + 46} x2={xb} y2={y + 46} label="l" lside={1} />
          <line x1={xa} y1={y + 30} x2={xa} y2={y + 50} className="p-ext" />
          <line x1={xb} y1={y + 30} x2={xb} y2={y + 50} className="p-ext" />
          <Dim c={c} x1={c1} y1={y + R + 30} x2={xa} y2={y + R + 30} label="Dc/2" lside={1} />
          <Dim c={c} x1={xb} y1={y + R + 30} x2={c2} y2={y + R + 30} label="Dc/2" lside={1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= wydajność Q: objętość warstwy zebranej w minutę ================= */
export function RemovalRate() {
  const x0 = 70, x1 = 250, yb = 150, ap = 50, ox = 40, oy = -28;
  const A: [number, number] = [x0, yb], B: [number, number] = [x1, yb], C: [number, number] = [x1, yb - ap], D: [number, number] = [x0, yb - ap];
  const add = (p: [number, number]): [number, number] => [p[0] + ox, p[1] + oy];
  return (
    <Fig id="twq" title="Wydajność skrawania przy frezowaniu" h={214}
      legend={[["acc", "warstwa zebrana w ciągu minuty"], "dim"]}
      caption={<>Frez w ciągu minuty przesuwa się o vf i zbiera warstwę o przekroju ap × ae; proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={P([A, B, C, D])} className="p-fill-acc" />
          <path d={P([D, C, add(C), add(D)])} className="p-fill-acc" />
          <path d={P([B, add(B), add(C), C])} className="p-fill-acc" />
          <path d={P([A, B, C, D])} className="p-acc" />
          <path d={P([D, C, add(C), add(D)])} className="p-acc" />
          <path d={P([B, add(B), add(C), C])} className="p-acc" />
          <Dim c={c} x1={x0 - 14} y1={yb - ap} x2={x0 - 14} y2={yb} label="ap" />
          <Dim c={c} x1={x0 - 10} y1={yb - ap - 10} x2={x0 - 10 + ox} y2={yb - ap - 10 + oy} label="ae" lside={-1} />
          <line x1={x0} y1={yb + 4} x2={x0} y2={yb + 24} className="p-ext" />
          <line x1={x1} y1={yb + 4} x2={x1} y2={yb + 24} className="p-ext" />
          <Dim c={c} x1={x0} y1={yb + 18} x2={x1} y2={yb + 18} label="vf · 1 min" />
          <line x1={x1 + 54} y1={yb - 30} x2={x1 + 90} y2={yb - 30} className="p-cut thick" markerEnd={c.a("cut")} />
          <T x={x1 + 72} y={yb - 40} anchor="middle" cls="t-sm t-mut">posuw</T>
          <T x={180} y={yb + 52} anchor="middle" cls="t-mono t-b">Q = ap · ae · vf / 1000</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wydajność skrawania przy frezowaniu Q = ap · ae · vf ================= */
export function RemovalVolume() {
  const x0 = 54, y0 = 104, w = 62, h = 44, dx = 190, dy = -62;
  const A: [number, number] = [x0, y0], B: [number, number] = [x0 + w, y0], C: [number, number] = [x0 + w, y0 + h], D: [number, number] = [x0, y0 + h];
  const sh = (p: [number, number]): [number, number] => [p[0] + dx, p[1] + dy];
  return (
    <Fig id="tqf" title="Wydajność skrawania przy frezowaniu" h={206}
      legend={[["acc", "materiał zebrany w ciągu minuty"], "dim"]}
      caption={<>W ciągu minuty przekrój ap × ae przesuwa się o 600 mm i wycina 120 cm³ litego materiału. Proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <path d={P([A, B, sh(B), sh(A)])} className="p-fill-acc" />
          <path d={P([B, C, sh(C), sh(B)])} className="p-fill-acc" />
          <path d={P([A, B, C, D])} className="p-fill-acc" />
          <path d={P([A, B, sh(B), sh(A)])} className="p-acc" />
          <path d={P([B, C, sh(C), sh(B)])} className="p-acc" />
          <path d={P([A, B, C, D])} className="p-acc thick" />
          <Dim c={c} x1={x0 - 14} y1={y0} x2={x0 - 14} y2={y0 + h} label="ap" lside={1} />
          <Dim c={c} x1={x0} y1={y0 + h + 16} x2={x0 + w} y2={y0 + h + 16} label="ae" lside={1} />
          <line x1={C[0] + 8} y1={C[1] + 6} x2={sh(C)[0] + 8} y2={sh(C)[1] + 6} className="p-dim" markerEnd={c.a("dim")} />
          <T x={(C[0] + sh(C)[0]) / 2 + 22} y={(C[1] + sh(C)[1]) / 2 + 22} cls="t-mono t-dim">vf · 1 min</T>
          <T x={180} y={196} anchor="middle" cls="t-mono">5 · 40 · 600 mm³ = 120 cm³ w minutę</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= dobór parametrów wiercenia: wielkości przy wiertle ================= */
export function DrillQuantities() {
  const cx = 92, yt = 70, Rd = 26, tip = 14, yd = 172;   // yd — wierzchołek wiertła
  const ex = 272, ey = 126, Re = 62;
  return (
    <Fig id="tdw" code="Dc n vf Vc Mc" title="Wielkości przy wierceniu" h={240}
      legend={[["acc", "prędkość skrawania Vc i moment Mc"], ["cut", "posuw"], "stock"]}
      caption={<>Z lewej przekrój: wiertło Dc obraca się z obrotami n i zagłębia z posuwem minutowym vf (fn na obrót). Z prawej widok od czoła: Vc rośnie od zera w osi do największej na obwodzie, dlatego Vc z katalogu dotyczy średnicy Dc.</>}>
      {(c) => (
        <g>
          <path d={P([[20, yt], [cx - Rd, yt], [cx - Rd, yd - tip], [cx, yd], [cx + Rd, yd - tip], [cx + Rd, yt], [164, yt], [164, 214], [20, 214]])} fill={c.hatch} className="p-con" />
          <rect x={cx - Rd} y={40} width={2 * Rd} height={yd - tip - 40} className="cutter" />
          <path d={P([[cx - Rd, yd - tip], [cx + Rd, yd - tip], [cx, yd]])} className="cutter" />
          {[0, 1, 2].map((k) => <line key={k} x1={cx - Rd} y1={yd - tip - 10 - k * 30} x2={cx + Rd} y2={yd - tip - 34 - k * 30} className="p-sym" />)}
          <line x1={cx} y1={8} x2={cx} y2={yd + 16} className="axis-c" />
          <path d={arc(cx, 52, Rd + 10, 200, 340)} className="rot" markerEnd={c.a("dim")} />
          <T x={cx + Rd + 14} y={50} cls="t-sm">n</T>
          <line x1={cx - Rd} y1={40} x2={cx - Rd} y2={18} className="p-ext" /><line x1={cx + Rd} y1={40} x2={cx + Rd} y2={18} className="p-ext" />
          <path d={arc(cx, yd - tip - 2, Rd + 10, 210, 330)} className="p-acc" markerEnd={c.a("acc")} />
          <T x={cx - Rd - 14} y={yd - 2} anchor="end" cls="t-sm t-acc">Mc</T>
          <line x1={cx + Rd + 18} y1={74} x2={cx + Rd + 18} y2={112} className="p-cut" markerEnd={c.a("cut")} />
          <T x={cx + Rd + 24} y={100} cls="t-sm">vf</T>
          <Dim c={c} x1={cx - Rd} y1={22} x2={cx + Rd} y2={22} label="Dc" lside={-1} />
          <line x1={180} y1={10} x2={180} y2={230} className="p-cons" />
          <circle cx={ex} cy={ey} r={Re} className="holder" />
          <line x1={ex - Re - 8} y1={ey} x2={ex + Re + 8} y2={ey} className="axis-c" />
          <line x1={ex} y1={ey - Re - 8} x2={ex} y2={ey + Re + 8} className="axis-c" />
          {[0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1={ex + Re * f} y1={ey} x2={ex + Re * f} y2={ey - 44 * f} className="p-acc" markerEnd={c.a("acc")} />)}
          <line x1={ex} y1={ey} x2={ex + Re} y2={ey - 44} className="p-cons" />
          <circle cx={ex} cy={ey} r={2.5} className="pt" />
          <T x={ex - 4} y={ey + 16} anchor="end" cls="t-sm t-mut">Vc = 0</T>
          <T x={ex + Re} y={ey - 52} anchor="middle" cls="t-sm t-acc">Vc</T>
          <path d={arc(ex, ey, Re + 10, 120, 170)} className="rot" markerEnd={c.a("dim")} />
        </g>
      )}
    </Fig>
  );
}

/* ================= dobór parametrów toczenia: ap → fn → Vc ================= */
export function TurnQuantities() {
  const ay = 132, Ru = 66, ap = 16, Rm = Ru - ap, tx = 196, fn = 14;
  const cusps: string[] = [];
  for (let x = tx + 6; x < 330; x += fn) cusps.push(`M ${x} ${ay - Rm} A 9 9 0 0 0 ${x + fn} ${ay - Rm}`);
  return (
    <Fig id="tdt" code="ap fn Vc" title="Dobór parametrów toczenia — kolejność" h={240}
      legend={[["acc", "dobierana wielkość"], ["cut", "posuw"], ["cons", "średnica przed przejściem"], "stock"]}
      marks={[<>Głębokość skrawania ap — ile przejść zdejmie naddatek.</>, <>Posuw na obrót fn — odstęp śladów ostrza na powierzchni.</>, <>Prędkość skrawania Vc — prędkość obwodowa na średnicy Dm.</>]}
      caption={<>Toczenie wzdłużne z boku: nóż jedzie w lewo, do uchwytu, a za nim średnica jest mniejsza o 2·ap i ślady ostrza leżą co fn. Proporcje poglądowe.</>}>
      {(c) => (
        <g>
          <rect x={12} y={ay - Ru - 18} width={30} height={2 * Ru + 36} className="holder" />
          <path d={P([[42, ay - Ru], [tx, ay - Ru], [tx, ay - Rm], [336, ay - Rm], [336, ay + Rm], [tx, ay + Rm], [tx, ay + Ru], [42, ay + Ru]])} fill={c.hatch} className="p-con" />
          <path d={`M ${tx} ${ay - Ru} H 336 M ${tx} ${ay + Ru} H 336`} className="p-cons" fill="none" />
          <path d={cusps.join(" ")} className="p-acc" fill="none" />
          <line x1={20} y1={ay} x2={350} y2={ay} className="axis-c" />
          <path d={P([[tx, ay - Rm], [tx + 18, ay - Rm - 30], [tx + 46, ay - Rm - 30], [tx + 26, ay - Rm - 4]])} className="cutter" />
          <rect x={tx + 20} y={ay - Rm - 64} width={34} height={34} className="holder" />
          <line x1={tx - 4} y1={ay - Ru - 26} x2={tx - 54} y2={ay - Ru - 26} className="p-cut" markerEnd={c.a("cut")} />
          <T x={tx - 30} y={ay - Ru - 32} anchor="middle" cls="t-sm">posuw</T>
          <Dim c={c} x1={tx - 22} y1={ay - Ru} x2={tx - 22} y2={ay - Rm} label="ap" lside={1} />
          <Step x={tx - 76} y={ay - Rm - 8} n={1} />
          <line x1={tx + 6 + 2 * fn} y1={ay - Rm + 4} x2={tx + 6 + 2 * fn} y2={ay - Rm + 22} className="p-ext" />
          <line x1={tx + 6 + 3 * fn} y1={ay - Rm + 4} x2={tx + 6 + 3 * fn} y2={ay - Rm + 22} className="p-ext" />
          <T x={tx + 6 + 2.5 * fn} y={ay - Rm + 34} anchor="middle" cls="t-sm t-acc">fn</T>
          <Step x={tx + 6 + 4.5 * fn + 8} y={ay - Rm + 30} n={2} />
          <path d={arc(306, ay, Rm + 12, 70, 110)} className="p-acc" markerEnd={c.a("acc")} />
          <T x={306} y={ay - Rm - 18} anchor="middle" cls="t-sm t-acc">Vc</T>
          <Step x={330} y={ay - Rm - 22} n={3} />
          <path d={arc(344, ay, 11, 100, 260)} className="rot" markerEnd={c.a("dim")} />
          <T x={344} y={ay + 28} anchor="middle" cls="t-sm">n</T>
          <Dim c={c} x1={290} y1={ay - Rm} x2={290} y2={ay + Rm} label="Dm" lside={1} />
        </g>
      )}
    </Fig>
  );
}

export const obliczeniaFigs: Record<string, () => ReactNode> = {
  "tech-kat-grubosc-wiora": () => <KrChip />,
  "tech-droga-czolowe": () => <FaceMillPath />,
  "tech-wydajnosc-frezowanie": () => <RemovalVolume />,
  "tech-wydajnosc-q": () => <RemovalRate />,
  "tech-dobor-wiercenia": () => <DrillQuantities />,
  "tech-wyjscie-wiertla": () => <DrillExit />,
  "tech-dobor-toczenia": () => <TurnQuantities />,
};
