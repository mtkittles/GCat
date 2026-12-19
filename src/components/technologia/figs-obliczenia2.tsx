import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { ChipVolume, ChipWindow, PeckDrilling, SpindleLimits, TimeNorm, TurningTimer } from "./interaktywne-obliczenia2";

/*
  Rysunki paczki Obliczenia cz. 2 (2026-12-15): czas maszynowy, wydajność, moc i moment.
  Szerokość 360, tytuły paneli na y ≥ 40. Liczby — ze źródeł artykułów albo z ich przykładów.
*/

/* ================= droga noża: dobieg i wybieg ================= */
export function ApproachOverrun() {
  const panel = (oy: number, title: string, wy: boolean) => {
    const x0 = 40, xF = 300, l = 190, xE = xF - l, ld = 18, lw = wy ? 14 : 0;
    const yS = oy + 24, yC = oy + 46;
    return (
      <g key={title}>
        <T x={20} y={oy + 2} cls="t-sm t-b">{title}</T>
        <rect x={x0} y={yS} width={xF - x0} height={34} className="p-con" fill="url(#tdb-h)" />
        {wy ? <rect x={xE - 20} y={yS} width={20} height={34} className="matryca" /> : <rect x={x0} y={yS - 14} width={xE - x0} height={48} className="p-con" fill="url(#tdb-h)" />}
        <line x1={xF + ld} y1={yC - 18} x2={xE - lw} y2={yC - 18} className="p-cut thick" markerEnd="url(#tdb-a-cut)" />
        <line x1={xF} y1={yC - 18} x2={xE} y2={yC - 18} className="p-acc thick" />
        <line x1={xF} y1={yS - 12} x2={xF} y2={yC + 14} className="p-cons" />
        <T x={xF - 4} y={yS - 6} anchor="end" cls="t-sm t-mono">Z0</T>
        <Plytka k="C" tip={[xF + ld, yC - 18]} kier={45} s={1.6} />
        <line x1={xE - lw} y1={yC + 22} x2={xF + ld} y2={yC + 22} className="p-ext" />
        {[xE - lw, xE, xF, xF + ld].map((x, i) => <line key={i} x1={x} y1={yC + 16} x2={x} y2={yC + 28} className="p-ext" />)}
        <T x={(xE + xF) / 2} y={yC + 40} anchor="middle" cls="t-sm t-mono">l</T>
        <T x={xF + ld / 2} y={yC + 40} anchor="middle" cls="t-sm t-mono">ld</T>
        {wy && <T x={xE - lw / 2} y={yC + 40} anchor="middle" cls="t-sm t-mono">lw</T>}
      </g>
    );
  };
  return (
    <Fig id="tdb" title="Droga noża: dobieg i wybieg" h={250}
      legend={[["acc", "nóż w materiale"], ["cut", "posuw poza materiałem"], "stock"]}
      caption={<>Cała strzałka to ruch z posuwem roboczym, a tylko jej środkowy odcinek zbiera materiał. Przy odsadzeniu ruch wzdłuż osi kończy się na ściance, więc wybiegu nie ma.</>}>
      {() => (
        <g>
          {panel(48, "toczenie z wybiegiem: L = ld + l + lw", true)}
          {panel(150, "toczenie do odsadzenia: L = ld + l", false)}
        </g>
      )}
    </Fig>
  );
}

/* ================= wydajność przy toczeniu: taśma ap × fn przesuwana z prędkością Vc ================= */
export function TurningRemoval() {
  return (
    <Fig id="twt" title="Wydajność przy toczeniu: pasek ap × fn" h={236}
      legend={[["acc", "pole ap · fn i kierunek skrawania"], ["cut", "kierunek posuwu"], "stock"]}
      caption={<>W ciągu minuty ostrze zbiera pasek o polu przekroju ap · fn i długości Vc metrów, stąd Q = Vc · ap · fn w cm³/min. Grubość i szerokość warstwy zależą jeszcze od kąta przystawienia.</>}>
      {(c) => (
        <g>
          <ellipse cx={80} cy={130} rx={30} ry={72} className="matryca" />
          <rect x={80} y={58} width={200} height={144} className="p-con" fill={c.hatch} />
          <ellipse cx={280} cy={130} rx={30} ry={72} className="p-con" fill={c.hatch} />
          <path d="M 80 58 H 280 M 80 202 H 280" className="p-con" />
          <rect x={258} y={58} width={22} height={14} className="mht-on" />
          <Dim c={c} x1={258} y1={50} x2={280} y2={50} label="fn" />
          <line x1={236} y1={50} x2={186} y2={50} className="p-cut thick" markerEnd={c.a("cut")} />
          <T x={180} y={54} anchor="end" cls="t-sm t-b t-cut">posuw</T>
          <Dim c={c} x1={292} y1={58} x2={292} y2={72} label="ap" lside={-1} />
          <path d="M 318 70 C 334 74 342 96 342 120" className="p-acc thick" fill="none" markerEnd={c.a("acc")} />
          <T x={344} y={140} anchor="end" cls="t-sm t-mono t-b t-acc">Vc</T>
          <path d="M 100 214 A 30 10 0 0 0 150 214" className="p-con" fill="none" markerEnd={c.a("dim")} />
          <T x={154} y={222} cls="t-sm t-mut">obrót detalu</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wydajność właściwa: ile cm³ wióra na 1 kW i minutę ================= */
export function SpecificRemoval() {
  const rows: [string, number, number][] = [
    ["aluminium", 700, 800],
    ["żeliwo", 1150, 1420],
    ["stal niestopowa", 1350, 1900],
    ["tytan", 1700, 2110],
    ["stal nierdzewna", 1875, 2150],
    ["stopy żaroodporne", 2600, 3300],
    ["materiały hartowane", 4500, 4700],
  ];
  const x0 = 128, x1 = 318, max = 100, X = (v: number) => x0 + (v / max) * (x1 - x0);
  const y0 = 56, dy = 24, yb = y0 + dy * rows.length - 8;
  return (
    <Fig id="twv" title="Ile cm³ na minutę przy mocy 1 kW" h={252}
      legend={[["acc", "zakres z referencyjnego kc1"]]}
      caption={<>Porównanie dla referencyjnego kc1 z tabeli ISCAR, czyli dla warstwy grubości 1 mm. Przy cieńszej warstwie kc jest większe, a wynik mniejszy.</>}>
      {() => (
        <g>
          {[0, 30, 60, 90].map((v) => <g key={v}>
            <line x1={X(v)} y1={y0 - 12} x2={X(v)} y2={yb} className="gr-min" />
            <T x={X(v)} y={yb + 14} anchor="middle" cls="t-tick">{v}</T>
          </g>)}
          <T x={x1} y={yb + 30} anchor="end" cls="t-sm t-mut">cm³/(kW·min)</T>
          {rows.map(([n, a, b], i) => {
            const y = y0 + i * dy, lo = 60000 / b, hi = 60000 / a;
            return (
              <g key={n}>
                <T x={x0 - 8} y={y + 4} anchor="end" cls="t-sm">{n}</T>
                <rect x={X(lo)} y={y - 6} width={Math.max(4, X(hi) - X(lo))} height={12} rx={4} className="mht-on" />
                <T x={X(hi) + 6} y={y + 4} cls="t-sm t-mono t-mut">{lo.toFixed(1).replace(".", ",")}–{hi.toFixed(1).replace(".", ",")}</T>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}

/* ================= moment = siła × ramię ================= */
export function TorqueArm() {
  // skala 0,78 px/mm: oba wałki w tych samych proporcjach, ta sama siła 1860 N
  const k = 0.78;
  const walek = (c: Parameters<typeof Dim>[0]["c"], cx: number, cy: number, D: number, mc: string) => {
    const R = (D / 2) * k, x = cx + R;
    return (
      <g key={D}>
        <circle cx={cx} cy={cy} r={R} className="p-con" fill={c.hatch} />
        <circle cx={cx} cy={cy} r={2.5} className="pt" />
        <line x1={cx} y1={cy} x2={x - 2} y2={cy} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
        <Plytka k="C" tip={[x, cy]} kier={0} s={1.3} />
        <path d={`M ${x - 7} ${cy} V ${cy + 7} H ${x}`} className="p-ext" fill="none" />
        <line x1={x} y1={cy} x2={x} y2={cy + 52} className="p-acc thick" markerEnd={c.a("acc")} />
        <T x={x + 6} y={cy + 48} cls="t-sm t-mono t-b t-acc">Fc</T>
        <T x={cx} y={232} anchor="middle" cls="t-sm t-mono">⌀{D}: ramię {D / 2} mm</T>
        <T x={cx} y={248} anchor="middle" cls="t-sm t-mono t-b">{mc}</T>
      </g>
    );
  };
  return (
    <Fig id="tmr" title="Ta sama siła, dwa ramiona" h={258}
      legend={[["acc", "siła skrawania Fc na ostrzu"], "stock", "dim"]}
      caption={<>Fc jest styczna do obwodu, czyli prostopadła do promienia. Przy tej samej sile 1860 N moment na ⌀200 mm jest ponad trzy razy większy niż na ⌀60 mm.</>}>
      {(c) => (
        <g>
          <T x={20} y={46} cls="t-sm t-b">przekrój wałka, skala wspólna</T>
          {walek(c, 108, 136, 200, "Mc = 186 Nm")}
          {walek(c, 276, 136, 60, "Mc ≈ 56 Nm")}
        </g>
      )}
    </Fig>
  );
}

export const obliczenia2Figs: Record<string, () => ReactNode> = {
  "tech-norma-czasu": () => <TimeNorm />,
  "tech-dobieg-wybieg": () => <ApproachOverrun />,
  "tech-wydajnosc-toczenie": () => <TurningRemoval />,
  "tech-wydajnosc-wlasciwa": () => <SpecificRemoval />,
  "tech-moment-ramie": () => <TorqueArm />,
  "tech-stoper-toczenia": () => <TurningTimer />,
  "tech-objetosc-wiora": () => <ChipVolume />,
  "tech-wrzeciono-punkt": () => <SpindleLimits />,
  "tech-okno-lamacza": () => <ChipWindow />,
  "tech-cykl-g83": () => <PeckDrilling />,
};
