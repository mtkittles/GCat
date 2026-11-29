import type { ReactNode } from "react";
import { Dim, Fig, T, type Ctx } from "@/components/fig";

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
      caption={<>Przekrój wióra między dwoma kolejnymi ostrzami przy tym samym posuwie na ostrze fz; proporcje poglądowe.</>}>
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
      caption={<>Głowica zaczyna przed materiałem i kończy, gdy cała wyjdzie poza przedmiot, więc droga jest dłuższa od przedmiotu o średnicę.</>}>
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
          <Dim c={c} x1={c1} y1={y - R - 20} x2={c2} y2={y - R - 20} label="L = l + Dc" cls="t-mono t-b" />
          <Dim c={c} x1={xa} y1={y + 46} x2={xb} y2={y + 46} label="l" lside={1} />
          <line x1={xa} y1={y + 30} x2={xa} y2={y + 50} className="p-ext" />
          <line x1={xb} y1={y + 30} x2={xb} y2={y + 50} className="p-ext" />
          <Dim c={c} x1={c1 - R} y1={y + R + 30} x2={c1 + R} y2={y + R + 30} label="Dc" lside={1} />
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
      caption={<>Przekrój ap × ae przesuwa się w ciągu minuty o drogę vf; proporcje poglądowe.</>}>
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
          <T x={180} y={196} anchor="middle" cls="t-mono">Q = ap · ae · vf / 1000</T>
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
};
