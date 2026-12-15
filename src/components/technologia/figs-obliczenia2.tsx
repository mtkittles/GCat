import type { ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Plytka } from "@/components/fig-narzedzia";
import { ChipVolume, ChipWindow, PeckDrilling, SpindleLimits, TurningTimer } from "./interaktywne-obliczenia2";

/*
  Rysunki paczki Obliczenia cz. 2 (2026-12-15): czas maszynowy, wydajność, moc i moment.
  Szerokość 360, tytuły paneli na y ≥ 40. Liczby — ze źródeł artykułów albo z ich przykładów.
*/

/* ================= struktura normy czasu (PRz) ================= */
function Box({ x, y, w, h, t, s, cls = "panel-bg", tc = "t-sm t-b" }: { x: number; y: number; w: number; h: number; t: string; s?: string; cls?: string; tc?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} className={cls} />
      <T x={x + w / 2} y={y + (s ? h / 2 - 2 : h / 2 + 4)} anchor="middle" cls={tc}>{t}</T>
      {s && <T x={x + w / 2} y={y + h / 2 + 12} anchor="middle" cls="t-sm t-mut">{s}</T>}
    </g>
  );
}
export function TimeNorm() {
  const ln = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} className="p-ext" />;
  return (
    <Fig id="tst" title="Z czego składa się norma czasu operacji" h={250}
      legend={[["acc", "czas główny: skrawanie"]]}
      caption={<>Struktura normy czasu według Politechniki Rzeszowskiej; czas maszynowy z artykułu to czas główny tg.</>}>
      {() => (
        <g>
          <Box x={110} y={44} w={140} h={36} t="tk = tpz/n + tj + tpt" tc="t-sm t-mono t-b" />
          {ln(140, 80, 60, 98)}{ln(180, 80, 180, 98)}{ln(220, 80, 300, 98)}
          <Box x={14} y={98} w={92} h={40} t="tpz / n" s="przygotowanie" />
          <Box x={134} y={98} w={92} h={40} t="tj" s="czas jednostkowy" />
          <Box x={254} y={98} w={92} h={40} t="tpt" s="przerwy techn." />
          {ln(160, 138, 110, 156)}{ln(200, 138, 250, 156)}
          <Box x={64} y={156} w={92} h={36} t="tw = tg + tp" tc="t-sm t-mono t-b" />
          <Box x={204} y={156} w={92} h={36} t="tu = to + tf" tc="t-sm t-mono t-b" />
          {ln(90, 192, 60, 206)}{ln(130, 192, 160, 206)}{ln(230, 192, 210, 206)}{ln(270, 192, 300, 206)}
          <Box x={14} y={206} w={92} h={40} t="tg" s="czas główny" cls="mht-on" />
          <Box x={114} y={206} w={92} h={40} t="tp" s="pomocniczy" />
          <Box x={214} y={206} w={60} h={40} t="to" s="obsługa" />
          <Box x={282} y={206} w={64} h={40} t="tf" s="potrzeby" />
        </g>
      )}
    </Fig>
  );
}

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
      legend={[["cut", "posuw roboczy"], "stock", "dim"]}
      caption={<>Droga L = l + ld + lw; wybieg przy toczeniu 1–5 mm, a przy toczeniu do odsadzenia wybiegu nie ma (MorekTECH).</>}>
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
      legend={[["acc", "przekrój warstwy skrawanej"], "stock", "dim"]}
      caption={<>W ciągu minuty ostrze zbiera pasek o przekroju ap · fn i długości Vc metrów, stąd Q = Vc · ap · fn w cm³/min (Sandvik Coromant).</>}>
      {(c) => (
        <g>
          <ellipse cx={80} cy={130} rx={30} ry={72} className="matryca" />
          <rect x={80} y={58} width={200} height={144} className="p-con" fill={c.hatch} />
          <ellipse cx={280} cy={130} rx={30} ry={72} className="p-con" fill={c.hatch} />
          <path d="M 80 58 H 280 M 80 202 H 280" className="p-con" />
          <rect x={258} y={58} width={22} height={14} className="mht-on" />
          <Dim c={c} x1={258} y1={50} x2={280} y2={50} label="fn" />
          <Dim c={c} x1={292} y1={58} x2={292} y2={72} label="ap" lside={-1} />
          <path d="M 300 66 C 330 66 340 90 340 120" className="p-acc thick" fill="none" markerEnd={c.a("acc")} />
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
  const x0 = 128, x1 = 330, max = 90, X = (v: number) => x0 + (v / max) * (x1 - x0);
  const y0 = 56, dy = 24, yb = y0 + dy * rows.length - 8;
  return (
    <Fig id="twv" title="Wydajność właściwa: cm³ wióra na kW i minutę" h={252}
      legend={[["acc", "zakres z kc1 grupy"]]}
      caption={<>V = 60 000 / kc dla zakresów kc1 ISCAR; przy rzeczywistej grubości wióra kc jest większe, więc wartości to górne oszacowanie.</>}>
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
                <T x={X(hi) + 6} y={y + 4} cls="t-sm t-mono t-mut">{Math.round(lo)}–{Math.round(hi)}</T>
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
  const cx = 130, cy = 140, R = 70;
  return (
    <Fig id="tmr" title="Moment na wrzecionie: siła razy ramię" h={244}
      legend={[["acc", "siła skrawania Fc"], ["cut", "moment Mc"], "stock", "dim"]}
      caption={<>Siła skrawania działa na promieniu D/2, więc Mc = Fc · D / 2000 w Nm; ta sama siła na większej średnicy daje większy moment.</>}>
      {(c) => (
        <g>
          <T x={20} y={46} cls="t-sm t-b">przekrój wałka, widok od czoła</T>
          <circle cx={cx} cy={cy} r={R} className="p-con" fill={c.hatch} />
          <circle cx={cx} cy={cy} r={3} className="pt" />
          <line x1={cx} y1={cy} x2={cx + R} y2={cy} className="p-dim" markerEnd={c.a("dim")} />
          <T x={cx + R / 2} y={cy - 6} anchor="middle" cls="t-sm t-mono">D/2</T>
          <Plytka k="C" tip={[cx + R, cy]} kier={0} s={2} />
          <line x1={cx + R + 4} y1={cy + 2} x2={cx + R + 4} y2={cy + 62} className="p-acc thick" markerEnd={c.a("acc")} />
          <T x={cx + R + 10} y={cy + 50} cls="t-sm t-mono t-b t-acc">Fc</T>
          <path d={`M ${cx - 40} ${cy - 30} A 50 50 0 0 1 ${cx + 30} ${cy - 40}`} className="p-cut thick" fill="none" markerEnd={c.a("cut")} />
          <T x={cx - 46} y={cy - 40} anchor="end" cls="t-sm t-mono t-b">Mc</T>
          <T x={250} y={90} cls="t-sm">Fc = kc · ap · fn</T>
          <T x={250} y={110} cls="t-sm">Mc = Fc · D / 2000</T>
          <T x={250} y={140} cls="t-sm t-mut">przykład:</T>
          <T x={250} y={156} cls="t-sm t-mono">Fc = 1860 N</T>
          <T x={250} y={172} cls="t-sm t-mono">D = 60 mm</T>
          <T x={250} y={188} cls="t-sm t-mono t-b">Mc ≈ 56 Nm</T>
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
