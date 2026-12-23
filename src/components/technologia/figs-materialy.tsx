import type { ReactNode } from "react";
import { Fig, T } from "@/components/fig";
import { CwInconel, CwTwardosc, MaterialWiersz } from "./interaktywne-materialy-katalog";
import { OdRysunku, OdRysunkuSprawdz } from "./interaktywne-od-rysunku";

/*
  Rysunki V3.5b (dział Materiały): zakresy prędkości skrawania i skrawalność z publikacji ISCAR.
  Pasek = zakres Vc z tabeli. Bez kreski startu: producent nie podaje wartości początkowej dla tych tabel (raport 01–09, 09.01).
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
              const by = r.bars.length > 1 ? y - 10 + j * 13 : y - 6;
              return (
                <g key={j}>
                  <rect x={sx(b.a)} y={by} width={sx(b.b) - sx(b.a)} height={h} className="holder" />
                  <line x1={sx(b.a) + 1} y1={by + h / 2} x2={sx(b.b) - 1} y2={by + h / 2} className={`p-${b.k} thick`} />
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
      caption={<>Zakresy Vc z tabel ISCAR dla czterech grup VDI 3323. Producent nie podaje tu wartości na start; dobierasz ją według warunków.</>}>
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

/* ================= żeliwo (K): skrawalność względem żeliwa szarego perlitycznego (ISCAR World 2021) ================= */
export function CastIronRating() {
  const rows = [
    { g: "15", n: "szare ferrytyczne", v: 130 },
    { g: "16", n: "szare perlityczne", v: 100 },
    { g: "19", n: "ciągliwe ferrytyczne", v: 115 },
    { g: "20", n: "ciągliwe perlityczne", v: 93 },
    { g: "17", n: "sferoidalne ferr.-perl.", v: 75 },
    { g: "18", n: "sferoidalne perlityczne", v: 70 },
  ];
  const x0 = 150, x1 = 344, max = 140, sx = (v: number) => x0 + ((x1 - x0) * v) / max, y0 = 34, dy = 26;
  const yb = y0 + dy * rows.length - 10;
  return (
    <Fig id="tzl" code="K" title="Skrawalność żeliwa według ISCAR" h={226}
      legend={[["acc", "skrawalność, szare perlityczne = 100%"]]}
      caption={<>Średnia skrawalność rodzajów żeliwa względem żeliwa szarego perlitycznego; liczba przy nazwie to grupa VDI 3323.</>}>
      {() => (
        <g>
          {[0, 50, 100].map((v) => (
            <g key={v}>
              <line x1={sx(v)} y1={y0 - 14} x2={sx(v)} y2={yb} className={v === 100 ? "p-cons" : "p-ext"} />
              <T x={sx(v)} y={yb + 14} anchor="middle" cls="t-sm t-mut">{v}%</T>
            </g>
          ))}
          {rows.map((r, i) => {
            const y = y0 + i * dy;
            return (
              <g key={r.g}>
                <T x={12} y={y + 4} cls="t-b">{r.g}</T>
                <T x={34} y={y + 4} cls="t-sm t-mut">{r.n}</T>
                <rect x={sx(0)} y={y - 6} width={sx(r.v) - sx(0)} height={12} className="holder" />
                <line x1={sx(0) + 1} y1={y} x2={sx(r.v) - 1} y2={y} className="p-acc thick" />
                <T x={sx(r.v) + 4} y={y + 4} cls="t-sm">{r.v}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= aluminium i miedź (N): toczenie węglikiem IC20 a PCD ================= */
export function NonFerrousVc() {
  const rows: Row[] = [
    { g: "gr. 22", n: "Al do obr. plast.", bars: [{ k: "acc", a: 300, b: 1000 }, { k: "dim", a: 600, b: 2500 }] },
    { g: "gr. 23", n: "Al odlew., ≤12% Si", bars: [{ k: "acc", a: 300, b: 1000 }, { k: "dim", a: 600, b: 2500 }] },
    { g: "gr. 27", n: "mosiądz", bars: [{ k: "acc", a: 180, b: 400 }, { k: "dim", a: 600, b: 800 }] },
    { g: "gr. 28", n: "miedź elektrolit.", bars: [{ k: "acc", a: 150, b: 300 }, { k: "dim", a: 600, b: 800 }] },
  ];
  return (
    <Fig id="tal" code="N" title="Toczenie aluminium i miedzi — węglik a PCD" h={206}
      legend={[["acc", "węglik IC20"], ["dim", "PCD"]]}
      caption={<>Zakresy Vc z tabel ISCAR dla tych samych grup materiałowych; ostrze PCD ma zakresy przesunięte ku większym prędkościom.</>}>
      {() => <RangeBars rows={rows} max={2500} step={500} />}
    </Fig>
  );
}

/* ================= stopy żaroodporne i tytan (S): toczenie IC806 ================= */
export function HeatResistantVc() {
  const rows: Row[] = [
    { g: "gr. 31", n: "Fe, wyżarzone", bars: [{ k: "acc", a: 50, b: 80 }] },
    { g: "gr. 33", n: "Ni/Co, wyżarzone", bars: [{ k: "acc", a: 50, b: 80 }] },
    { g: "gr. 34", n: "Ni/Co, utwardzone", bars: [{ k: "acc", a: 30, b: 40 }] },
    { g: "gr. 36", n: "tytan czysty", bars: [{ k: "acc", a: 150, b: 200 }] },
    { g: "gr. 37", n: "tytan α+β", bars: [{ k: "acc", a: 50, b: 100 }] },
  ];
  return (
    <Fig id="tsr" code="S" title="Toczenie grupy S gatunkiem IC806" h={232}
      legend={[["acc", "zakres Vc, IC806"]]}
      caption={<>Zakresy Vc z jednej tabeli ISCAR: utwardzone stopy niklu mają kilka razy niższe Vc niż czysty tytan.</>}>
      {() => <RangeBars rows={rows} max={250} step={50} dy={30} />}
    </Fig>
  );
}

/* ================= materiały hartowane (H): materiał ostrza a twardość (ISCAR) ================= */
export function HardnessScale() {
  const x0 = 118, x1 = 344, lo = 30, hi = 70, sx = (v: number) => x0 + ((x1 - x0) * (v - lo)) / (hi - lo);
  const rows = [
    { n: "węglik", a: lo, b: 45, open: true },
    { n: "ceramika", a: 45, b: 60, open: false },
    { n: "PCBN", a: 55, b: 70, open: false },
  ];
  const y0 = 40, dy = 34, yb = y0 + dy * rows.length - 10;
  return (
    <Fig id="thh" code="H" title="Materiał ostrza a twardość według ISCAR" h={190}
      legend={[["acc", "zakres twardości obrabianego materiału"]]}
      caption={<>Węglik do 45 HRC, ceramika 45–60 HRC, PCBN 55–70 HRC; zakresy ceramiki i PCBN zachodzą na siebie.</>}>
      {() => (
        <g>
          {[30, 40, 45, 50, 55, 60, 65, 70].map((v) => (
            <g key={v}>
              <line x1={sx(v)} y1={y0 - 16} x2={sx(v)} y2={yb} className="p-ext" />
              <T x={sx(v)} y={yb + 14} anchor="middle" cls="t-sm t-mut">{v}</T>
            </g>
          ))}
          <T x={x1} y={yb + 30} anchor="end" cls="t-sm t-mut">HRC</T>
          {rows.map((r, i) => {
            const y = y0 + i * dy;
            return (
              <g key={r.n}>
                <T x={12} y={y + 4} cls="t-b">{r.n}</T>
                <rect x={sx(r.a)} y={y - 6} width={sx(r.b) - sx(r.a)} height={12} className="holder" />
                <line x1={sx(r.a) + 1} y1={y} x2={sx(r.b) - 1} y2={y} className="p-acc thick" strokeDasharray={r.open ? "4 3" : undefined} />
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

export const materialyFigs: Record<string, () => ReactNode> = {
  "tech-vc-stale": () => <SteelVc />,
  "tech-vc-nierdzewne": () => <StainlessGrades />,
  "tech-zeliwo-skrawalnosc": () => <CastIronRating />,
  "tech-vc-niezelazne": () => <NonFerrousVc />,
  "tech-vc-zaroodporne": () => <HeatResistantVc />,
  "tech-twardosc-ostrza": () => <HardnessScale />,
  "tech-material-wiersz": () => <MaterialWiersz />,
  "tech-cw-inconel": () => <CwInconel />,
  "tech-cw-twardosc": () => <CwTwardosc />,
  "tech-od-rysunku": () => <OdRysunku />,
  "tech-od-sprawdz": () => <OdRysunkuSprawdz />,
};
