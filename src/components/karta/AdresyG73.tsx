"use client";

import { Dim, mapper, T } from "@/components/fig";
import { zPrzykladem } from "@/components/sterowanie";
import { bloki } from "@/lib/kontur-g71";
import { nowyMaterial, ruchy, type Ruch } from "@/lib/material-toczenia";
import { blokiG73, ODKUWKA, podzial, programG73, promienOdkuwki, PRZEJSCIA, WALEK as K } from "@/lib/powtarzanie-g73";
import { AdresyCyklu, Lupa, type KonfigAdresow, type Slowo } from "./AdresyCyklu";

/* Karta G73 (tokarka): co znaczą U, W i R w pierwszym bloku, a P, Q, U i W w drugim. Dane: lib/powtarzanie-g73.ts. */
const m = mapper([-50, 12, -2, 37], [8, 8, 344, 208]), D = podzial(ODKUWKA, PRZEJSCIA), pl = (v: number) => String(v).replace(".", ",");
const [g1, g2] = blokiG73(), g = [g1, g2].map((b) => b.split(" ")), kont = bloki(K), G70 = "G70 P100 Q200", LINIE = [g1, g2, ...kont, G70], NA_PRZEJSCIE = K.punkty.length + 1;
const PROGRAM: Slowo[][] = [
  [g[0][0], [g[0][1], "U1"], [g[0][2], "W1"], [g[0][3], "R"]],
  [g[1][0], [g[1][1], "P"], [g[1][2], "Q"], [g[1][3], "U2"], [g[1][4], "W2"], g[1][5]],
  ...kont.map((b) => b.split(" ")).map((b, i): Slowo[] => (i === 0 ? [[b[0], "P"], ...b.slice(1)] : i === kont.length - 1 ? [[b[0], "Q"], ...b.slice(1)] : b)),
  ["G70", ["P100", "P"], ["Q200", "Q"]],
];
/** tor j-tego przejścia zgrubnego: kontur odsunięty o resztę naddatku */
const przejscie = (j: number) => { const f = (PRZEJSCIA - 1 - j) / (PRZEJSCIA - 1); return K.punkty.map((p) => ({ z: p.z + K.cykl.naddZ + D.W * f, r: (p.x + K.cykl.naddX) / 2 + D.U * f })); };
const TORY = [0, 1, 2].map(przejscie), LUPA = { x: m.X(-34), y: m.Y(10) };

function stan(r: Ruch) {
  const n = Math.min(PRZEJSCIA - 1, Math.floor(r.nr / NA_PRZEJSCIE));
  if (r.linia === g2) return { linie: [0, 1], tekst: <><b>G73, przejście {n + 1} z {PRZEJSCIA}.</b> {n < PRZEJSCIA - 1 ? <>Nóż powtarza cały kontur, odsunięty o {pl(D.U * (PRZEJSCIA - 1 - n) / (PRZEJSCIA - 1))} mm na stronę i {pl(D.W * (PRZEJSCIA - 1 - n) / (PRZEJSCIA - 1))} mm w osi Z.</> : <>Ostatnie przejście zostawia tylko naddatek na wykończenie.</>}</> };
  return { linie: [LINIE.length - 1, LINIE.indexOf(r.linia)], tekst: <><b>G70 P100 Q200.</b> Nóż wykonuje bloki od N100 do N200 na wymiar z rysunku.</> };
}

const KONFIG: KonfigAdresow = {
  id: "g73ad", code: "G73", title: "Co znaczą adresy w blokach G73", h: 222, m, start: "U1", program: PROGRAM, stan,
  ruchy: ruchy(programG73(), g2, G70), surowka: nowyMaterial(-50, 1, promienOdkuwki(ODKUWKA)), gotowy: [[0, 15], [-20, 15], [-20, 24], [-40, 24], [-40, 30], [-50, 30]],
  blok: (i) => (i < 2 ? (i ? "drugim G73" : "pierwszym G73") : i === PROGRAM.length - 1 ? "G70" : "konturu"),
  legenda: [["cut", "przejście"], ["allow", "naddatek odkuwki"]],
  znakOpis: "Górna połowa wałka z odkuwki, czoło jest już splanowane. Linie przejść pomijają dojazdy i powroty, widać je po włączeniu ruchu. Kółko z lewej strony to powiększenie miejsca zaznaczonego na wałku.",
  opis: {
    U1: { tytul: "U4. w pierwszym bloku", co: "odsunięcie pierwszego przejścia w osi X, na stronę", x: "Naddatek 6 mm dzielisz na trzy przejścia po 2 mm. Po pierwszym zostają 4 mm, dlatego U4. Ta wartość jest promieniem, a nie średnicą." },
    W1: { tytul: "W2. w pierwszym bloku", co: "odsunięcie pierwszego przejścia w osi Z", x: "Na czołach stopni odkuwka ma 3 mm naddatku, czyli trzy przejścia po 1 mm. Po pierwszym zostają 2 mm." },
    R: { tytul: "R3 w pierwszym bloku", co: "liczba przejść po konturze", x: "Nóż powtarza cały kontur trzy razy, za każdym razem bliżej wymiaru. R jest tu liczbą całkowitą, a nie wycofaniem jak w G71 i G72." },
    P: { tytul: "P100 w drugim bloku", co: "numer pierwszego bloku konturu", x: "Tak samo jak w G71: kontur zaczyna się w bloku N100." },
    Q: { tytul: "Q200 w drugim bloku", co: "numer ostatniego bloku konturu", x: "Kontur kończy się w bloku N200. Bloki są takie same jak na karcie G71, bo kształt gotowego wałka się nie zmienił." },
    U2: { tytul: "U0.5 w drugim bloku", co: "naddatek na wykończenie w osi X, na średnicy", x: "W bloku z P i Q adres U to naddatek dla G70: 0,25 mm na stronę." },
    W2: { tytul: "W0.1 w drugim bloku", co: "naddatek na wykończenie w osi Z", x: "W bloku z P i Q adres W to naddatek na czołach stopni. Usuwa go G70." },
  },
  rysunek: (a, c) => <>
    {TORY.map((p, j) => <polyline key={j} points={p.map((q) => `${m.X(q.z).toFixed(1)},${m.Y(q.r).toFixed(1)}`).join(" ")} className="p-cut" style={{ fill: "none" }} opacity={a === "R" || a === "U1" || a === "W1" ? 1 : 0.55} />)}
    <polyline points={[[-20, 15], [-20, 24], [-40, 24]].map(([z, r]) => `${m.X(z).toFixed(1)},${m.Y(r).toFixed(1)}`).join(" ")} className="p-con thick" style={{ fill: "none" }} />
    {a === "R" && TORY.map((p, j) => <T key={j} x={m.X(p[0].z) + 5} y={m.Y(p[0].r) + 4} cls="t-mono t-b t-acc">{j + 1}</T>)}
    {a === "U1" && <>{[0, 2].map((j) => <line key={j} x1={m.X(TORY[j][0].z) + 2} x2={m.X(6) + 3} y1={m.Y(TORY[j][0].r)} y2={m.Y(TORY[j][0].r)} className="p-ext" />)}<Dim x1={m.X(6)} y1={m.Y(TORY[2][0].r)} x2={m.X(6)} y2={m.Y(TORY[0][0].r)} label="4 mm" c={c} cls="t-mono t-b t-acc" lside={1} /></>}
    {a === "P" && <><line x1={m.X(2)} x2={m.X(2)} y1={m.Y(31)} y2={m.Y(15) - 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(2) + 6} y={m.Y(26) + 4} cls="t-mono t-b t-acc">N100</T></>}
    {a === "Q" && <><line x1={m.X(-40)} x2={m.X(-40)} y1={m.Y(24)} y2={m.Y(31) + 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(-40) - 6} y={m.Y(24) + 15} anchor="end" cls="t-mono t-b t-acc">N200</T></>}
    {(a === "P" || a === "Q" || a === "R" || a === "U1") && <T x={m.X(-10)} y={m.Y(7)} anchor="middle" cls="t-mut">gotowy kształt</T>}
    {a === "W1" && <Lupa m={m} id="g73ad" {...LUPA} cel={{ z: -18.7, r: 21, s: 16 }}>{(X, Y, k) => <><rect x={k.x0} y={k.y0} width={X(-17) - k.x0} height={k.y1 - k.y0} className="allow" />{TORY.map((p, j) => <line key={j} x1={X(p[1].z)} x2={X(p[1].z)} y1={k.y0} y2={k.y1} className="p-cut" />)}
      <Dim x1={X(TORY[2][1].z)} y1={Y(20.6)} x2={X(TORY[0][1].z)} y2={Y(20.6)} label="2 mm" c={c} cls="t-mono t-b" /></>}</Lupa>}
    {(a === "U2" || a === "W2") && <Lupa m={m} id="g73ad" {...LUPA} cel={{ z: a === "U2" ? -20.05 : -19.79, r: 24, s: 84 }}>{(X, Y, k) => { const gr = 24.25, gz = -19.9; return <><path d={`M${k.x0} ${Y(24)}H${X(-20)}V${k.y1}H${k.x0}Z`} className="walek" /><path d={`M${k.x0} ${Y(24)}H${X(-20)}V${k.y1}`} className="p-con" />
      <path d={`M${k.x0} ${Y(gr)}H${X(gz)}V${k.y1}H${X(-20)}V${Y(24)}H${k.x0}Z`} className="allow" /><path d={a === "U2" ? `M${k.x0} ${Y(24)}H${X(gz)}V${Y(gr)}H${k.x0}Z` : `M${X(-20)} ${k.y1}V${Y(gr)}H${X(gz)}V${k.y1}Z`} className="p-fill-acc" style={{ stroke: "none" }} />
      <T x={a === "U2" ? LUPA.x - 6 : X(gz) + 4} y={a === "U2" ? Y(gr) - 7 : Y(24) + 16} anchor={a === "U2" ? "middle" : "start"} cls="t-mono t-b">{a === "U2" ? "0,25 mm" : "0,1 mm"}</T></>; }}</Lupa>}
  </>,
};
export default zPrzykladem(function Adresy() { return <AdresyCyklu k={KONFIG} />; });
