import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";

/*
  Rysunki V3.5b (dział Materiały): zakresy prędkości skrawania z tabel ISCAR.
  Pasek = zakres Vc z tabeli, kreska w środku = wartość na start (środek zakresu, zalecenie ISCAR).
*/

type Row = { g: string; n: string; bars: { k: "acc" | "dim"; a: number; b: number }[] };

function RangeBars({ rows, max, step, x0 = 118, y0 = 36, dy = 34 }: { rows: Row[]; max: number; step: number; x0?: number; y0?: number; dy?: number }) {
  const x1 = 344, sx = (v: number) => x0 + ((x1 - x0) * v) / max;
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const yb = y0 + dy * rows.length - 10;
  return (
    <g>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={sx(v)} y1={y0 - 14} x2={sx(v)} y2={yb} className="p-ext" />
          <T x={sx(v)} y={yb + 14} anchor="middle" cls="t-sm t-mut">{v}</T>
        </g>
      ))}
      <T x={x1} y={yb + 30} anchor="end" cls="t-sm t-mut">Vc [m/min]</T>
      {rows.map((r, i) => {
        const y = y0 + i * dy, h = r.bars.length > 1 ? 9 : 12;
        return (
          <g key={r.g + r.n}>
            <T x={12} y={y + 4} cls="t-b">{r.g}</T>
            <T x={12} y={y + 17} cls="t-sm t-mut">{r.n}</T>
            {r.bars.map((b, j) => {
              const by = r.bars.length > 1 ? y - 10 + j * 13 : y - 6, m = sx((b.a + b.b) / 2);
              return (
                <g key={j}>
                  <rect x={sx(b.a)} y={by} width={sx(b.b) - sx(b.a)} height={h} className="holder" />
                  <line x1={sx(b.a) + 1} y1={by + h / 2} x2={sx(b.b) - 1} y2={by + h / 2} className={`p-${b.k} thick`} />
                  <line x1={m} y1={by - 2} x2={m} y2={by + h + 2} className={`p-${b.k}`} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/* ================= stale (P): toczenie IC8250 i frezowanie (karta 4557) w czterech grupach ================= */
export function SteelVc() {
  const rows: Row[] = [
    { g: "gr. 1", n: "<0,25% C", bars: [{ k: "acc", a: 250, b: 380 }, { k: "dim", a: 210, b: 300 }] },
    { g: "gr. 2", n: "≥0,25% C", bars: [{ k: "acc", a: 240, b: 340 }, { k: "dim", a: 200, b: 250 }] },
    { g: "gr. 6", n: "niskostop., 200 HB", bars: [{ k: "acc", a: 170, b: 300 }, { k: "dim", a: 160, b: 240 }] },
    { g: "gr. 8", n: "ulepszana, 300 HB", bars: [{ k: "acc", a: 190, b: 260 }, { k: "dim", a: 130, b: 200 }] },
  ];
  return (
    <Fig id="tst" code="P" title="Prędkość skrawania stali według ISCAR" h={206}
      legend={[["acc", "toczenie, IC8250"], ["dim", "frezowanie, karta 4557"]]}
      caption={<>Zakresy Vc z tabel ISCAR dla czterech grup VDI 3323; pionowa kreska to środek zakresu, przyjęty jako wartość na start.</>}>
      {() => <RangeBars rows={rows} max={400} step={100} />}
    </Fig>
  );
}

/* ================= stal austenityczna (grupa 14): pięć gatunków tokarskich ISCAR ================= */
export function StainlessGrades() {
  const rows: Row[] = [
    { g: "IC807", n: "PVD", bars: [{ k: "acc", a: 100, b: 200 }] },
    { g: "IC808", n: "PVD", bars: [{ k: "acc", a: 90, b: 200 }] },
    { g: "IC3028", n: "PVD", bars: [{ k: "acc", a: 50, b: 120 }] },
    { g: "IC6015", n: "CVD", bars: [{ k: "acc", a: 140, b: 250 }] },
    { g: "IC6025", n: "CVD", bars: [{ k: "acc", a: 120, b: 180 }] },
  ];
  return (
    <Fig id="tsm" code="M" title="Toczenie stali austenitycznej — Vc według gatunku" h={232}
      legend={[["acc", "zakres Vc, grupa 14"]]}
      caption={<>Ta sama grupa materiałowa i pięć gatunków płytek ISCAR; każdy gatunek ma inny zakres Vc.</>}>
      {() => <RangeBars rows={rows} max={300} step={50} dy={30} />}
    </Fig>
  );
}

export const materialyFigs: Record<string, () => ReactNode> = {
  "tech-vc-stale": () => <SteelVc />,
  "tech-vc-nierdzewne": () => <StainlessGrades />,
};
