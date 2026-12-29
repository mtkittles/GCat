"use client";
import { useCzas, useLive } from "@/components/obszary/live";
import { FrezPion, Plytka as PlytkaSkr, WiertloPion } from "@/components/fig-narzedzia";
import { Suwmiarka } from "@/components/fig-przyrzady";
import { KIESZEN, OTWORY, PODST, ROWKI, SKRAWANIE, STOP } from "./drogaData";

/*
  Rysunki w trzech kartach działów na stronie głównej (paczka 7, 2026-12-27), 340 × 170: ta sama płytka programowana,
  obrabiana i mierzona. Każdy rysunek to funkcja czasu w pętli; ruch tylko na ekranie (`useLive`), przy wyłączonym ruchu zostaje kadr
  startowy. Napisy najmniej 14 jednostek. Kształty z bibliotek narzędzi i przyrządów, wymiary z drogaData.
*/
const r1 = (v: number) => Math.round(v * 10) / 10, r2 = (v: number) => Math.round(v * 100) / 100;
/** ułamek odcinka [a, b] czasu, wygładzony */
const odc = (t: number, a: number, b: number) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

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

/* Kontur stopnia blok po bloku, środek freza ⌀10 (te same punkty co w src/content/homeDemo.ts, sprawdza tests/strona-glowna.test.ts). */
type Odcinek = { kod: string; a: [number, number]; b: [number, number]; s?: [number, number] };
export const KONTUR: Odcinek[] = [
  { kod: "G01 Y44.", a: [-5, 6], b: [-5, 44] }, { kod: "G02 X6. Y55. R11.", a: [-5, 44], b: [6, 55], s: [6, 44] },
  { kod: "G01 X74.", a: [6, 55], b: [74, 55] }, { kod: "G02 X85. Y44. R11.", a: [74, 55], b: [85, 44], s: [74, 44] },
  { kod: "G01 Y6.", a: [85, 44], b: [85, 6] }, { kod: "G02 X74. Y-5. R11.", a: [85, 6], b: [74, -5], s: [74, 6] },
  { kod: "G01 X6.", a: [74, -5], b: [6, -5] }, { kod: "G02 X-5. Y6. R11.", a: [6, -5], b: [-5, 6], s: [6, 6] },
];
const RT = STOP.r + SKRAWANIE.d / 2;
const DL = KONTUR.map(({ a, b, s }) => (s ? (RT * Math.PI) / 2 : Math.hypot(b[0] - a[0], b[1] - a[1]))), CALY = DL.reduce((x, y) => x + y, 0);
/** Punkt odcinka po ułamku f drogi; łuk jedzie zgodnie z zegarem (G02). */
const punkt = ({ a, b, s }: Odcinek, f: number): [number, number] => {
  if (!s) return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const k = Math.atan2(a[1] - s[1], a[0] - s[0]) - (f * Math.PI) / 2;
  return [s[0] + RT * Math.cos(k), s[1] + RT * Math.sin(k)];
};

/** Programowanie CNC: frez objeżdża stopień, a lista bloków przewija się razem z nim. */
export function PodgladCnc() {
  const [ref, live] = useLive<SVGSVGElement>(), PETLA = 9.5, JAZDA = 8.2, START = (JAZDA * (DL[0] + DL[1])) / CALY;
  const t = (useCzas(live) + START - 0.001) % PETLA, droga = Math.min(1, t / JAZDA) * CALY;
  const k = 1.6, X = (x: number) => r1(24 + x * k), Y = (y: number) => r1(126 - y * k), R = r1(RT * k);
  let i = 0, reszta = droga;
  while (i < KONTUR.length - 1 && reszta >= DL[i]) reszta -= DL[i++];
  const f = Math.min(1, reszta / DL[i]), [px, py] = punkt(KONTUR[i], f), krycie = r2(odc(t, 0, 0.35) * (1 - odc(t, PETLA - 0.6, PETLA - 0.1)));
  const d = ({ a, b, s }: Odcinek) => `M${X(a[0])} ${Y(a[1])}${s ? `A${R} ${R} 0 0 1 ${X(b[0])} ${Y(b[1])}` : `L${X(b[0])} ${Y(b[1])}`}`;
  return (
    <svg ref={ref} viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <PlytkaZGory X={X} Y={Y} k={k} />
      {KONTUR.map((o) => <path key={o.kod} d={d(o)} className={`${o.s ? "pg-g2" : "pv-g1"} pg-tlo`} />)}
      <g opacity={krycie}>
        {KONTUR.slice(0, i + 1).map((o, j) => <path key={o.kod} d={d(o)} className={`${o.s ? "pg-g2" : "pv-g1"} pg-on`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={j < i ? 0 : Math.round((1 - f) * 1000) / 1000} />)}
        <circle cx={r1(24 + px * k)} cy={r1(126 - py * k)} r={5 * k} className="pg-frez" /><circle cx={r1(24 + px * k)} cy={r1(126 - py * k)} r={2} className="pg-pkt" />
      </g>
      <g className="pv-code pg-kod pg-bloki">
        <g className="pg-lista" style={{ transform: `translateY(${-i * 25}px)` }}>
          {KONTUR.map((o, j) => <text key={o.kod} x="178" y={90 + j * 25} className={o.s ? "pv-t-g2" : "pv-t-g1"} opacity={j === i ? 1 : Math.abs(j - i) === 1 ? 0.38 : Math.abs(j - i) === 2 ? 0.14 : 0}>{o.kod}</text>)}
        </g>
      </g>
    </svg>
  );
}

/** Technologia: frez pracuje przy stopniu, wiertło wykonuje otwór, a płytka CNMG 120408 obraca się na następne naroże. */
export function PodgladTech() {
  const [ref, live] = useLive<SVGSVGElement>(), czas = useCzas(live), PETLA = 6, t = czas % PETLA, obieg = Math.floor(czas / PETLA);
  const m = 6, top = 112, st = 92, baza = top + STOP.g * m, wx = st + OTWORY.xy[0][0] * m, prawo = 216, r = (OTWORY.d * m) / 2, stozek = r / Math.tan((59 * Math.PI) / 180);
  // wiertło: dojazd nad płytkę, posuw przez materiał, wycofanie; otwór zostaje do końca obiegu
  const wgl = (u: number) => -8 + 6 * odc(u, 0.3, 0.8) + 78 * Math.max(0, Math.min(1, (u - 0.8) / 2.4)), y = top + wgl(Math.min(t, 3.2)) - 84 * odc(t, 3.5, 4.3), dno = top + wgl(Math.min(t, 3.2)), widac = 1 - odc(t, 5.4, 5.9);
  return (
    <svg ref={ref} viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <path d={`M${st - STOP.x * m} ${baza}H${st}V${top}H${prawo}V170H${st - STOP.x * m}Z`} className="pg-mat" />
      {dno > top && <path d={dno - stozek > top ? `M${wx - r} ${top}H${wx + r}V${r1(dno - stozek)}L${wx} ${r1(dno)}L${wx - r} ${r1(dno - stozek)}Z` : `M${r1(wx - (dno - top) * (r / stozek))} ${top}H${r1(wx + (dno - top) * (r / stozek))}L${wx} ${r1(dno)}Z`} className="pg-wol" opacity={r2(widac)} />}
      <FrezPion x={st - (SKRAWANIE.d * m) / 2} yTip={baza} d={SKRAWANIE.d * m} lc={22 * m} ch={30} z={SKRAWANIE.z} obrot={-czas * 170} />
      <path d={`M${st} ${top}V${baza}H${st - STOP.x * m}`} className="pg-praca" />
      <WiertloPion x={wx} yTip={r1(y)} d={OTWORY.d * m} lc={34 * m} obrot={-czas * 210} />
      <g className="pg-plytka" style={{ transform: `rotate(${(obieg + (t > 4.4 ? 1 : 0)) * 180}deg)` }}>
        <PlytkaSkr k="C" tip={[278, 26]} kier={-90} s={5.6} otwor={false} cls="nt-plytka" /><circle cx={278} cy={81} r={14} className="nt-otw" />
      </g>
    </svg>
  );
}

/** Pomiar i jakość: szczęki suwmiarki zamykają się na boku 90 mm, obok ramka tolerancji otworów. */
export function PodgladPomiar() {
  const [ref, live] = useLive<SVGSVGElement>(), t = useCzas(live) % 7.5;
  const v = PODST.w + 16 * (odc(t, 5.4, 6.4) - odc(t, 6.6, 7.5)), pewny = v < PODST.w + 0.02;
  const k = 1.3, x0 = 36, y0 = 33, X = (x: number) => r1(x0 + (x + STOP.x) * k), Y = (y: number) => r1(66 + (STOP.h + STOP.y - y) * k), fx = 194, fy = 122;
  return (
    <svg ref={ref} viewBox="0 0 340 170" className="rys-narz pg" aria-hidden>
      <PlytkaZGory X={X} Y={Y} k={k} />
      <Suwmiarka x={x0} y={y0} s={k} v={r2(v)} on="zewn" />
      <g className="pv-code pg-kod pv-t-ink2"><text x={fx + 66} y={102} textAnchor="middle" className={pewny ? "pg-wynik is-ok" : "pg-wynik"}>{v.toFixed(2).replace(".", ",")} mm</text></g>
      <rect x={fx} y={fy} width="132" height="30" className="pg-ramka" />
      <path d={`M${fx + 27} ${fy}v30M${fx + 75} ${fy}v30M${fx + 94} ${fy}v30M${fx + 113} ${fy}v30M${fx + 4} ${fy + 15}h19M${fx + 13.5} ${fy + 5.5}v19`} className="pg-linia" /><circle cx={fx + 13.5} cy={fy + 15} r="5.8" className="pg-linia" />
      <g className="pv-code pg-kod pv-t-ink2"><text x={fx + 51} y={fy + 20.5} textAnchor="middle">⌀0,2</text>{["A", "B", "C"].map((l, i) => <text key={l} x={fx + 84.5 + i * 19} y={fy + 20.5} textAnchor="middle">{l}</text>)}</g>
    </svg>
  );
}
