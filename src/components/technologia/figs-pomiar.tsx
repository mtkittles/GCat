import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { GdtView } from "@/components/rys/symbols";
import { GDT_LABEL, type GdtItem, type GdtSym } from "@/lib/rys/model";
import { gdtGlyph } from "@/lib/rys/symbols";
import { DatumOrder, FlatnessScan, FrameReader, PositionZone } from "@/components/figs-lazy";

/* Pomiar i jakość: rysunki statyczne i rejestr grafik interaktywnych działu Tolerancje geometryczne (2026-12-16). */

const GRUPY: { n: string; baza: string; s: GdtSym[] }[] = [
  { n: "Kształt", baza: "bez bazy", s: ["str", "flat", "circ", "cyl"] },
  { n: "Kierunek", baza: "z bazą", s: ["par", "perp", "ang"] },
  { n: "Położenie", baza: "zwykle z bazą", s: ["pos", "coax", "sym"] },
  { n: "Bicie", baza: "z bazą", s: ["run", "trun"] },
  { n: "Profil", baza: "z bazą albo bez", s: ["pline", "psurf"] },
];
const NAZWA: Partial<Record<GdtSym, string>> = { coax: "Współosiowość" };
/** Znak charakterystyki w kwadracie. */
function Znak({ s, x, y }: { s: GdtSym; x: number; y: number }) {
  const g = gdtGlyph(s, x + 10, y, 6.4);
  return (
    <g>
      <rect x={x} y={y - 10} width={20} height={20} rx={2} className="p-sym" />
      {g.lines.map(([x1, y1, x2, y2], i) => <line key={`l${i}`} x1={x1} y1={y1} x2={x2} y2={y2} className="p-sym" />)}
      {g.circles.map(([cx, cy, r], i) => <circle key={`c${i}`} cx={cx} cy={cy} r={r} className="p-sym" />)}
      {g.paths.map((d, i) => <path key={`p${i}`} d={d} className="p-sym" />)}
      {g.heads.map(([p, u], i) => <path key={`h${i}`} d={`M ${p[0]} ${p[1]} L ${(p[0] - u[0] * 4 - u[1] * 1.5).toFixed(1)} ${(p[1] - u[1] * 4 + u[0] * 1.5).toFixed(1)} L ${(p[0] - u[0] * 4 + u[1] * 1.5).toFixed(1)} ${(p[1] - u[1] * 4 - u[0] * 1.5).toFixed(1)} Z`} className="f-sym" />)}
    </g>
  );
}
export function GdtSymbols() {
  const cw = 116, x0 = 14;
  const rows: { g: (typeof GRUPY)[number]; y: number }[] = [];
  let y = 52;
  for (const g of GRUPY) { rows.push({ g, y }); y += 20 + Math.ceil(g.s.length / 3) * 28 + 10; }
  return (
    <Fig id="pgs" title="Znaki tolerancji geometrycznych" h={y - 4}
      caption={<>Podział na grupy i znaki według ISO 1101; profil bywa z bazą albo bez, zależnie od tego, co ma ograniczać.</>}>
      {() => (
        <g>
          {rows.map(({ g, y: yy }) => (
            <g key={g.n}>
              <T x={x0} y={yy} cls="t-b">{g.n}</T><T x={346} y={yy} anchor="end" cls="t-sm t-mut">{g.baza}</T>
              <line x1={x0} y1={yy + 5} x2={346} y2={yy + 5} className="p-ext" />
              {g.s.map((s, i) => {
                const x = x0 + (i % 3) * cw, v = yy + 22 + Math.floor(i / 3) * 28;
                return <g key={s}><Znak s={s} x={x} y={v} /><T x={x + 25} y={v + 4} cls="t-sm">{NAZWA[s] ?? GDT_LABEL[s]}</T></g>;
              })}
            </g>
          ))}
        </g>
      )}
    </Fig>
  );
}

/* ================= rysunek płytki: bazy, wymiary teoretyczne, ramka ================= */
export function PlateDrawing() {
  const k = 2.5, ox = 74, oy = 196, X = (x: number) => ox + x * k, Y = (y: number) => oy - y * k;
  const ted = (x: number, y: number, s: string) => <g><rect x={x - 11} y={y - 8} width={22} height={15} className="p-sym" style={{ fill: "var(--paper)" }} /><T x={x} y={y + 4} anchor="middle" cls="t-mono">{s}</T></g>;
  const baza = (x: number, y: number, s: string, dir: "d" | "l") => dir === "d"
    ? <g><path d={`M ${x} ${y} l -6 9 h 12 z`} className="f-sym" /><line x1={x} y1={y + 9} x2={x} y2={y + 15} className="p-sym" /><rect x={x - 8} y={y + 15} width={16} height={16} className="p-sym" /><T x={x} y={y + 27} anchor="middle" cls="t-b">{s}</T></g>
    : <g><path d={`M ${x} ${y} l -9 -6 v 12 z`} className="f-sym" /><line x1={x - 9} y1={y} x2={x - 15} y2={y} className="p-sym" /><rect x={x - 31} y={y - 8} width={16} height={16} className="p-sym" /><T x={x - 23} y={y + 4} anchor="middle" cls="t-b">{s}</T></g>;
  const frame: GdtItem = { t: "gdt", id: "g", x: 218, y: 62, sym: "pos", tol: "0,2", dat: "A|B|C", dia: true, mod: "", size: 11, font: "sans" } as unknown as GdtItem;
  return (
    <Fig id="pgd" title="Płytka 80 × 50: położenie otworu na rysunku" h={248}
      legend={["dim"]}
      marks={[<>Wymiary teoretycznie dokładne: w ramkach, bez własnej tolerancji.</>, <>Ramka tolerancji pozycji pod wymiarem otworu.</>, <>Bazy B i C na bokach; baza A to spód płytki, niewidoczny w tym rzucie.</>]}
      caption={<>Rysunek poglądowy jednego z czterech otworów płytki; wymiary w milimetrach, wartości przyjęte.</>}>
      {(c) => (
        <g>
          <rect x={X(0)} y={Y(50)} width={80 * k} height={50 * k} rx={10 * k} className="p-con" fill="none" />
          <line x1={X(12)} y1={Y(10) + 16} x2={X(12)} y2={Y(10) - 16} className="axis-c" /><line x1={X(12) - 16} y1={Y(10)} x2={X(12) + 16} y2={Y(10)} className="axis-c" />
          <circle cx={X(12)} cy={Y(10)} r={3 * k} className="hole" />
          {/* 12 i 10 */}
          <line x1={X(0)} y1={Y(14)} x2={X(0)} y2={Y(62)} className="p-ext" /><line x1={X(12)} y1={Y(16)} x2={X(12)} y2={Y(62)} className="p-ext" />
          <line x1={X(0)} y1={Y(59)} x2={X(12)} y2={Y(59)} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />{ted(X(6), Y(59) - 12, "12")}
          <line x1={X(18)} y1={Y(10)} x2={X(94)} y2={Y(10)} className="p-ext" /><line x1={X(72)} y1={Y(0)} x2={X(94)} y2={Y(0)} className="p-ext" />
          <line x1={X(91)} y1={Y(0)} x2={X(91)} y2={Y(10)} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />{ted(X(91) + 18, Y(5), "10")}
          <path d={`M ${X(12) + 5.5} ${Y(10) - 5.5} L 186 52 H 214`} className="p-dim" />
          <T x={218} y={48} cls="t-mono">4× ⌀6 +0,1/0</T>
          <GdtView it={frame} />
          {baza(X(40), Y(0), "B", "d")}{baza(X(0), Y(28), "C", "l")}
          <circle cx={X(22)} cy={Y(59) - 12} r={8} className="step" /><text x={X(22)} y={Y(59) - 8} textAnchor="middle" className="step-n">1</text>
          <circle cx={340} cy={82} r={8} className="step" /><text x={340} y={86} textAnchor="middle" className="step-n">2</text>
          <circle cx={X(40) + 20} cy={Y(0) + 23} r={8} className="step" /><text x={X(40) + 20} y={Y(0) + 27} textAnchor="middle" className="step-n">3</text>
        </g>
      )}
    </Fig>
  );
}

export const pomiarFigs: Record<string, () => ReactNode> = {
  "tech-gdt-ramka": () => <FrameReader />,
  "tech-gdt-symbole": () => <GdtSymbols />,
  "tech-gdt-rysunek": () => <PlateDrawing />,
  "tech-gdt-pozycja": () => <PositionZone />,
  "tech-gdt-plaskosc": () => <FlatnessScan />,
  "tech-gdt-bazy": () => <DatumOrder />,
};
