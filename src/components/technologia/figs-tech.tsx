import type { ReactNode } from "react";
import { Dim, Fig, Step, T } from "@/components/fig";
import { RowkiSrubowe } from "@/components/fig-narzedzia";
import { NARZEDZIA } from "@/lib/frezy2d";
import { HV } from "./tech-data";
import { frezyFigs } from "./figs-frezy";
import { miniFigs } from "./figs-mini";
import { Bazowanie3D, DoborFrezowania } from "@/components/figs-lazy";
import { podstawyFigs } from "./figs-podstawy";
import { mocowanieFigs } from "./figs-mocowanie";
import { otworyFigs } from "./figs-otwory";
import { strategieFigs } from "./figs-strategie";
import { materialyFigs } from "./figs-materialy";
import { nozeFigs } from "./figs-noze";
import { drganiaFigs } from "./figs-drgania";
import { plytkiFigs } from "./figs-plytki";
import { oprawkiFigs } from "./figs-oprawki";
import { obliczeniaFigs } from "./figs-obliczenia";
import { procesTechFigs } from "./figs-proces-tech";
import { procesTechFigs2 } from "./figs-proces-tech2";
import { procesTechFigs3 } from "./figs-proces-tech3";
import { procesTechFigs4 } from "./figs-proces-tech4";
import { procesSkrawaniaFigs } from "./figs-proces-skrawania";
import { matOblFigs } from "./figs-mat-obl";
import { obliczenia2Figs } from "./figs-obliczenia2";
import { plytki2Figs } from "./figs-plytki2";
import { pomiarFigs } from "./figs-pomiar";
import { chropFigs } from "./figs-chropowatosc";
import { czujnikiFigs } from "./figs-czujniki";
import { pasowaniaFigs } from "./figs-pasowania";
import { przyrzadyFigs } from "./figs-przyrzady";
import { rysunekFigs } from "./figs-rysunek";
import { procesFigs } from "./figs-proces";

/*
  Rysunki działu Technologia (V3.0) — ten sam styl co reszta serwisu (fig.tsx): szerokość 360, tekst 11 px,
  kolory o stałym znaczeniu. Klucze z prefiksem „tech-”. Dane liczbowe na rysunkach tylko ze źródeł artykułu.
*/

/* ================= budowa freza trzpieniowego (widok z boku, oś pozioma) ================= */
const FZ = NARZEDZIA.frezZasieg;
export function EndMillParts() {
  const ax = 108, u = 3.75, cx1 = 294;       // oś narzędzia, px na mm, czoło
  const X = (mm: number) => cx1 - mm * u;     // odległość od czoła wzdłuż osi
  const x0 = X(FZ.L), sx1 = X(FZ.zasieg), nx1 = X(FZ.lc), rc = (FZ.d / 2) * u, rs = (FZ.ds / 2) * u, rn = (FZ.dn / 2) * u;
  const top = ax - rc, bot = ax + rc, hf = X(38); // czoło oprawki
  // jedna krawędź obwodowa od czoła u dołu do góry zarysu; w połowie drogi przecina oś pod kątem linii śrubowej
  const tan = Math.tan((FZ.beta * Math.PI) / 180), droga = (Math.PI * rc) / tan, xo = cx1 - droga / 2;
  const kraw = Array.from({ length: 25 }, (_, i) => { const b = (droga * i) / 24; return `${i ? "L" : "M"}${(cx1 - b).toFixed(1)} ${(ax + rc * Math.cos((b * tan) / rc)).toFixed(1)}`; }).join("");
  const kat = (FZ.beta * Math.PI) / 180;
  return (
    <Fig id="tfb" code="frez" title="Frez palcowy — budowa" h={268} legend={[["acc", "krawędź skrawająca"], "dim", "cons"]}
      caption={<>Frez ⌀10 z szyjką w skali, wymiary z karty katalogowej: ostrza 22 mm, zasięg 32 mm, długość 72 mm. Długość ostrzy, zasięg i wysięg mierzy się od czoła frezu wzdłuż osi.</>}>
      {(c) => (
        <g>
          <line x1={10} y1={ax} x2={322} y2={ax} className="axis-c" />
          <path d={`M ${x0 + 3} ${ax - rs} H ${sx1} V ${ax + rs} H ${x0 + 3} L ${x0} ${ax + rs - 3} V ${ax - rs + 3} Z`} className="nt-chwyt" />
          <rect x={sx1} y={ax - rn} width={nx1 - sx1} height={2 * rn} className="nt-chwyt" />
          <RowkiSrubowe id="tfb" x1={nx1} x2={cx1} y={ax} d={2 * rc} beta={FZ.beta} z={FZ.z} />
          <path d={kraw} className="p-acc thick" fill="none" />
          <line x1={cx1} y1={top} x2={cx1} y2={bot} className="p-acc thick" />
          {/* kąt linii śrubowej: między osią a styczną do krawędzi */}
          <line x1={xo} y1={ax} x2={xo - 40 * Math.cos(kat)} y2={ax - 40 * Math.sin(kat)} className="p-cons" />
          <path d={`M ${xo - 30} ${ax} A 30 30 0 0 1 ${(xo - 30 * Math.cos(kat)).toFixed(1)} ${(ax - 30 * Math.sin(kat)).toFixed(1)}`} className="p-dim" />
          {/* odnośniki */}
          <line x1={84} y1={58} x2={84} y2={ax - rs} className="p-ext" /><Step x={84} y={50} n={1} />
          <line x1={(sx1 + nx1) / 2} y1={58} x2={(sx1 + nx1) / 2} y2={ax - rn} className="p-ext" /><Step x={(sx1 + nx1) / 2} y={50} n={2} />
          <line x1={226} y1={58} x2={226} y2={top} className="p-ext" /><Step x={226} y={50} n={3} />
          <line x1={270} y1={58} x2={xo - 9} y2={ax - 8} className="p-ext" /><Step x={270} y={50} n={4} />
          <line x1={316} y1={64} x2={cx1 + 1} y2={top + 8} className="p-ext" /><Step x={316} y={56} n={5} />
          <line x1={272} y1={152} x2={264} y2={bot - 5} className="p-ext" /><Step x={274} y={160} n={6} />
          <line x1={232} y1={152} x2={xo - 28} y2={ax - 8} className="p-ext" /><Step x={230} y={160} n={7} />
          {/* wymiary */}
          <Dim c={c} x1={cx1 + 18} y1={top} x2={cx1 + 18} y2={bot} label="D" lside={-1} />
          <line x1={cx1} y1={top} x2={cx1 + 22} y2={top} className="p-ext" /><line x1={cx1} y1={bot} x2={cx1 + 22} y2={bot} className="p-ext" />
          {/* czoło oprawki: wysięg liczony od niego */}
          <rect x={4} y={ax - 32} width={hf - 4} height={64} className="opr" opacity={0.55} />
          <T x={(4 + hf) / 2} y={ax - 38} anchor="middle" cls="t-sm t-mut">oprawka</T>
          <line x1={nx1} y1={bot} x2={nx1} y2={198} className="p-ext" /><line x1={sx1} y1={ax + rs} x2={sx1} y2={222} className="p-ext" />
          <line x1={hf} y1={ax + 32} x2={hf} y2={246} className="p-ext" /><line x1={cx1} y1={bot} x2={cx1} y2={250} className="p-ext" />
          <Dim c={c} x1={nx1} y1={194} x2={cx1} y2={194} label="długość ostrzy" lside={-1} cls="t-sm" />
          <Dim c={c} x1={sx1} y1={218} x2={cx1} y2={218} label="zasięg" lside={-1} />
          <Dim c={c} x1={hf} y1={242} x2={cx1} y2={242} label="wysięg od czoła oprawki" lside={-1} />
        </g>
      )}
    </Fig>
  );
}

/* ================= twardość materiałów narzędziowych (zakresy HV) ================= */

export function ToolHardness() {
  const x0 = 116, x1 = 342, max = 12000, X = (v: number) => x0 + (v / max) * (x1 - x0);
  const y0 = 30, dy = 27;
  const ticks = [0, 2000, 4000, 6000, 8000, 10000, 12000];
  return (
    <Fig id="tth" code="HV" title="Twardość materiałów narzędziowych — zakresy dla grup" h={226} legend={[["acc", "zakres twardości HV"]]}
      caption={<>Zakresy twardości według tabeli Mitsubishi Materials; konkretny gatunek ma jedną wartość z karty katalogowej.</>}>
      {() => (
        <g>
          {ticks.map((t) => <line key={t} x1={X(t)} y1={y0 - 12} x2={X(t)} y2={y0 + dy * HV.length - 8} className="gr-min" />)}
          {HV.map(([name, a, b], i) => {
            const y = y0 + i * dy;
            const label = `${fmt(a)}–${fmt(b)}`;
            const right = X(b) + 4 + label.length * 6 <= 358; // etykieta za paskiem albo — gdy się nie mieści — przed nim
            return (
              <g key={name}>
                <T x={x0 - 8} y={y + 4} anchor="end">{name}</T>
                <rect x={X(a)} y={y - 7} width={Math.max(3, X(b) - X(a))} height={14} rx={3} className="allow" />
                <T x={right ? X(b) + 4 : X(a) - 4} y={y + 4} anchor={right ? "start" : "end"} cls="t-mono t-sm t-mut">{label}</T>
              </g>
            );
          })}
          {ticks.map((t) => <T key={t} x={X(t)} y={y0 + dy * HV.length + 6} anchor="middle" cls="t-tick">{t / 1000}</T>)}
          <T x={x1} y={y0 + dy * HV.length + 22} anchor="end" cls="t-mut t-sm">tys. HV</T>
        </g>
      )}
    </Fig>
  );
}
/** zapis liczby jak w treści: spacja tysięcy od 10 000 */
const fmt = (v: number) => (v >= 10000 ? `${Math.floor(v / 1000)} ${String(v % 1000).padStart(3, "0")}` : String(v));

export const techFigs: Record<string, () => ReactNode> = {
  "tech-frez-budowa": () => <EndMillParts />,
  "tech-twardosc": () => <ToolHardness />,
  ...frezyFigs,
  ...podstawyFigs,
  ...miniFigs,
  "tech-dobor-frezowania": () => <DoborFrezowania />,
  ...mocowanieFigs,
  ...otworyFigs,
  ...strategieFigs,
  ...materialyFigs,
  ...nozeFigs,
  ...drganiaFigs,
  ...plytkiFigs,
  ...oprawkiFigs,
  ...obliczeniaFigs,
  ...procesFigs,
  ...procesTechFigs,
  ...procesTechFigs2,
  ...procesTechFigs3,
  ...procesTechFigs4,
  ...procesSkrawaniaFigs,
  ...matOblFigs,
  ...obliczenia2Figs,
  ...plytki2Figs,
  ...pomiarFigs,
  ...rysunekFigs,
  ...chropFigs,
  ...przyrzadyFigs, ...czujnikiFigs, ...pasowaniaFigs,
  "tech-bazowanie-3d": () => <Bazowanie3D />,
};
