import { FrezPion, Plytka as PlytkaSkr, WiertloPion } from "@/components/fig-narzedzia";
import { Suwmiarka } from "@/components/fig-przyrzady";
import { KIESZEN, OTWORY, PODST, ROWKI, SKRAWANIE, STOP } from "./drogaData";

/*
  Rysunki w trzech kartach działów na stronie głównej (paczka 7, 2026-12-27), 340 × 170: ta sama płytka programowana,
  obrabiana i mierzona. Bez ruchu; napisy najmniej 14 jednostek. Kształty z bibliotek narzędzi i przyrządów, wymiary z drogaData.
*/
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Płytka z góry we współrzędnych programu; X i Y przenoszą milimetry na rysunek. */
function PlytkaZGory({ X, Y, k }: { X: (x: number) => number; Y: (y: number) => number; k: number }) {
  return (
    <g>
      <rect x={X(-STOP.x)} y={Y(STOP.h + STOP.y)} width={PODST.w * k} height={PODST.h * k} className="pg-podst" />
      <rect x={X(0)} y={Y(STOP.h)} width={STOP.w * k} height={STOP.h * k} rx={STOP.r * k} className="pg-stop" />
      <circle cx={X(KIESZEN.x)} cy={Y(KIESZEN.y)} r={(KIESZEN.d / 2) * k} className="pg-wn" />
      {ROWKI.xy.map(([x, y]) => <rect key={x} x={X(x)} y={Y(y + ROWKI.h)} width={ROWKI.w * k} height={ROWKI.h * k} rx={(ROWKI.h / 2) * k} className="pg-wn" />)}
      {OTWORY.xy.map(([x, y]) => <circle key={`${x}${y}`} cx={X(x)} cy={Y(y)} r={(OTWORY.d / 2) * k} className="pg-otw" />)}
    </g>
  );
}

/** Programowanie CNC: kontur stopnia z programu pokazowego i dwa bloki, które prowadzą frez po wyróżnionym odcinku. */
export function PodgladCnc() {
  const k = 2.05, X = (x: number) => r1(46 + x * k), Y = (y: number) => r1(135 - y * k), R = r1(15 * k);
  return (
    <svg viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <PlytkaZGory X={X} Y={Y} k={k} />
      <path d={`M${X(-20)} ${Y(10)}H${X(-5)}M${X(10)} ${Y(55)}H${X(70)}M${X(85)} ${Y(40)}V${Y(10)}M${X(70)} ${Y(-5)}H${X(10)}`} className="pv-g1 pg-tlo" />
      <path d={`M${X(70)} ${Y(55)}A${R} ${R} 0 0 1 ${X(85)} ${Y(40)}M${X(85)} ${Y(10)}A${R} ${R} 0 0 1 ${X(70)} ${Y(-5)}M${X(10)} ${Y(-5)}A${R} ${R} 0 0 1 ${X(-5)} ${Y(10)}`} className="pg-g2 pg-tlo" />
      <path d={`M${X(-5)} ${Y(10)}V${Y(40)}`} className="pv-g1 pg-on" /><path d={`M${X(-5)} ${Y(40)}A${R} ${R} 0 0 1 ${X(10)} ${Y(55)}`} className="pg-g2 pg-on" />
      <circle cx={X(10)} cy={Y(55)} r={5 * k} className="pg-frez" /><circle cx={X(10)} cy={Y(55)} r={2} className="pg-pkt" />
      <g className="pv-code pg-kod"><text x="240" y="66" className="pv-t-g1">G01 Y40.</text><text x="240" y="92" className="pv-t-g2">G02 X10.</text><text x="240" y="112" className="pv-t-g2">Y55. R15.</text></g>
    </svg>
  );
}

/** Technologia: frez przy stopniu, wiertło nad otworem i płytka CNMG 120408. */
export function PodgladTech() {
  const m = 6, top = 112, st = 92, baza = top + STOP.g * m, wx = st + OTWORY.xy[0][0] * m, prawo = 216;
  return (
    <svg viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <path d={`M${st - STOP.x * m} ${baza}H${st}V${top}H${prawo}V170H${st - STOP.x * m}Z`} className="pg-mat" />
      <FrezPion x={st - (SKRAWANIE.d * m) / 2} yTip={baza} d={SKRAWANIE.d * m} lc={22 * m} ch={30} z={SKRAWANIE.z} />
      <path d={`M${st} ${top}V${baza}H${st - STOP.x * m}`} className="pg-praca" />
      <WiertloPion x={wx} yTip={top - 8} d={OTWORY.d * m} lc={24 * m} />
      <path d={`M${wx} ${top - 4}V168`} className="pg-os" />
      <PlytkaSkr k="C" tip={[278, 26]} kier={-90} s={5.6} otwor={false} cls="nt-plytka" /><circle cx={278} cy={26 + 55} r={14} className="nt-otw" />
    </svg>
  );
}

/** Pomiar i jakość: suwmiarka na boku 90 mm i ramka tolerancji otworów. */
export function PodgladPomiar() {
  const k = 1.3, x0 = 36, y0 = 33, X = (x: number) => r1(x0 + (x + STOP.x) * k), Y = (y: number) => r1(66 + (STOP.h + STOP.y - y) * k), fx = 194, fy = 112;
  return (
    <svg viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <PlytkaZGory X={X} Y={Y} k={k} />
      <Suwmiarka x={x0} y={y0} s={k} v={PODST.w} on="zewn" />
      <rect x={fx} y={fy} width="132" height="30" className="pg-ramka" />
      <path d={`M${fx + 27} ${fy}v30M${fx + 75} ${fy}v30M${fx + 94} ${fy}v30M${fx + 113} ${fy}v30M${fx + 4} ${fy + 15}h19M${fx + 13.5} ${fy + 5.5}v19`} className="pg-linia" /><circle cx={fx + 13.5} cy={fy + 15} r="5.8" className="pg-linia" />
      <g className="pv-code pg-kod pv-t-ink2"><text x={fx + 51} y={fy + 20.5} textAnchor="middle">⌀0,2</text>{["A", "B", "C"].map((l, i) => <text key={l} x={fx + 84.5 + i * 19} y={fy + 20.5} textAnchor="middle">{l}</text>)}</g>
    </svg>
  );
}
