"use client";

import { Dim, mapper, T } from "@/components/fig";
import { zPrzykladem } from "@/components/sterowanie";
import { bloki, blokiG71, G70, KONTURY, program, warstwy } from "@/lib/kontur-g71";
import { nowyMaterial, ruchy, type Ruch } from "@/lib/material-toczenia";
import { AdresyCyklu, Lupa, type KonfigAdresow, type Slowo } from "./AdresyCyklu";

/* Karta G71 G70 i lekcja T5.1: co znaczą P, Q, dwa adresy U, R i W. Dane: lib/kontur-g71.ts, rysowanie i ruch: AdresyCyklu.tsx. */
const K = KONTURY.stopnie, W = warstwy(K), pl = (v: number) => String(v).replace(".", ",");
const m = mapper([-50, 12, -2, 33], [8, 8, 344, 194]);
const [g1, g2] = blokiG71(K), g = [g1, g2].map((b) => b.split(" ")), kont = bloki(K), LINIE = [g1, g2, ...kont, G70];
const PROGRAM: Slowo[][] = [
  [g[0][0], [g[0][1], "U1"], [g[0][2], "R"]],
  [g[1][0], [g[1][1], "P"], [g[1][2], "Q"], [g[1][3], "U2"], [g[1][4], "W"], g[1][5]],
  ...kont.map((b) => b.split(" ")).map((b, i): Slowo[] => (i === 0 ? [[b[0], "P"], ...b.slice(1)] : i === kont.length - 1 ? [[b[0], "Q"], ...b.slice(1)] : b)),
  ["G70", ["P100", "P"], ["Q200", "Q"]],
];
const LUPA = { x: m.X(-34), y: m.Y(10.4) };
const CEL = { U1: { z: -36, r: 28, s: 15 }, R: { z: -38.1, r: 27.3, s: 21 }, U2: { z: -20.05, r: 24, s: 84 }, W: { z: -19.79, r: 24, s: 84 } };

function stan(r: Ruch) {
  if (r.linia === g2 && r.nr < 4 * W.length) { const n = Math.floor(r.nr / 4); return { linie: [0, 1], tekst: <><b>G71, przejście {n + 1} z {W.length}.</b> Sterowanie samo obliczyło średnicę {W[n].x} mm i koniec przejścia. Nóż nie wykonuje jeszcze bloków konturu.</> }; }
  if (r.linia === g2) return { linie: [0, 1], tekst: <><b>G71, ostatnie przejście.</b> Nóż przechodzi raz po konturze, ale z naddatkiem {pl(K.cykl.naddX)} mm na średnicy i {pl(K.cykl.naddZ)} mm w osi Z.</> };
  return { linie: [LINIE.length - 1, LINIE.indexOf(r.linia)], tekst: <><b>G70 P100 Q200.</b> Dopiero teraz nóż wykonuje bloki od N100 do N200, na wymiar z rysunku.</> };
}

const KONFIG: KonfigAdresow = {
  id: "g71ad", code: "G71", title: "Co znaczą adresy w blokach G71", h: 208, m, start: "P", program: PROGRAM, stan,
  ruchy: ruchy(program(K), g2, G70), surowka: nowyMaterial(-50, 2, (z) => (z > 0 ? 0 : 30)), gotowy: [[0, 15], [-20, 15], [-20, 24], [-40, 24], [-40, 30], [-50, 30]],
  blok: (i) => (i < 2 ? (i ? "drugim G71" : "pierwszym G71") : i === PROGRAM.length - 1 ? "G70" : "konturu"),
  legenda: [["cut", "przejście"], ["allow", "materiał do usunięcia"]],
  znakOpis: "Górna połowa wałka. Linie przejść pomijają dojazdy i powroty, widać je po włączeniu ruchu. Kółko z lewej strony to powiększenie miejsca zaznaczonego na wałku.",
  opis: {
    P: { tytul: "P100 w drugim bloku", co: "numer pierwszego bloku konturu", x: "P nie jest wymiarem ani liczbą przejść. To numer bloku: kontur zaczyna się w bloku N100. Możesz wybrać inną liczbę, na przykład 10, ale wtedy blok musi mieć numer N10." },
    Q: { tytul: "Q200 w drugim bloku", co: "numer ostatniego bloku konturu", x: "Kontur kończy się w bloku N200. Bloki od N100 do N200 opisują kształt, a te w środku nie potrzebują numerów." },
    U1: { tytul: "U2. w pierwszym bloku", co: "głębokość jednej warstwy, na stronę", x: "W bloku bez P i Q adres U to głębokość skrawania. 2 mm na stronę to 4 mm na średnicy, dlatego kolejne przejścia mają X58, X54, X50 i tak dalej." },
    R: { tytul: "R1. w pierwszym bloku", co: "wycofanie po każdym przejściu", x: "Na końcu warstwy nóż odsuwa się o 1 mm od powierzchni i dopiero wtedy wraca ruchem szybkim przed czoło." },
    U2: { tytul: "U0.5 w drugim bloku", co: "naddatek na wykończenie w osi X, na średnicy", x: "W bloku z P i Q adres U to naddatek. 0,5 mm na średnicy to 0,25 mm na stronę. Po cyklu G71 wałek ma więc ⌀30,5 zamiast ⌀30, a resztę usuwa G70." },
    W: { tytul: "W0.1 w drugim bloku", co: "naddatek na wykończenie w osi Z", x: "Czoło każdego stopnia zostaje o 0,1 mm bliżej początku wałka. Tę warstwę także usuwa G70." },
  },
  rysunek: (a, c) => <>
    {W.map((w, i) => <line key={i} x1={m.X(2)} x2={m.X(w.z)} y1={m.Y(w.x / 2)} y2={m.Y(w.x / 2)} className="p-cut" opacity={a === "U1" ? 1 : 0.55} />)}
    <polyline points={[[-20, 15], [-20, 24], [-40, 24]].reduce((s, [z, r]) => `${s} ${m.X(z).toFixed(1)},${m.Y(r).toFixed(1)}`, "")} className="p-con thick" style={{ fill: "none" }} />
    {a === "P" && <><line x1={m.X(2)} x2={m.X(2)} y1={m.Y(31)} y2={m.Y(15) - 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(2) + 7} y={m.Y(23) + 4} cls="t-mono t-b t-acc">N100</T></>}
    {a === "Q" && <><line x1={m.X(-40)} x2={m.X(-40)} y1={m.Y(24)} y2={m.Y(31) + 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(-40) - 6} y={m.Y(24) + 15} anchor="end" cls="t-mono t-b t-acc">N200</T></>}
    {(a === "P" || a === "Q") && <T x={m.X(-10)} y={m.Y(7)} anchor="middle" cls="t-mut">gotowy kształt</T>}
    {a === "U1" && <Lupa m={m} id="g71ad" {...LUPA} cel={CEL.U1}>{(X, Y, k) => <><rect x={k.x0} y={Y(30)} width={k.x1 - k.x0} height={Y(25) - Y(30)} className="allow" />{[29, 27].map((r) => <line key={r} x1={k.x0} x2={k.x1} y1={Y(r)} y2={Y(r)} className="p-cut" />)}
      <Dim x1={X(-37.6)} y1={Y(27)} x2={X(-37.6)} y2={Y(29)} label="2 mm" c={c} cls="t-mono t-b" lside={1} /></>}</Lupa>}
    {a === "R" && <Lupa m={m} id="g71ad" {...LUPA} cel={CEL.R}>{(X, Y, k) => <><path d={`M${k.x0} ${Y(24)}H${X(-39.9)}V${Y(33)}`} className="p-con" /><rect x={X(-39.9)} y={Y(27)} width={k.x1 - X(-39.9)} height={Y(20) - Y(27)} className="allow" />
      <path d={`M${k.x1} ${Y(27)}H${X(-39.9)}`} className="p-cut" /><path d={`M${X(-39.9)} ${Y(27)}L${X(-38.9)} ${Y(28)}`} className="p-acc thick" /><path d={`M${X(-38.9)} ${Y(28)}H${k.x1}`} className="p-rap" markerEnd={c.a("rap")} /><T x={X(-38.5)} y={Y(28) - 8} cls="t-mono t-b">1 mm</T></>}</Lupa>}
    {(a === "U2" || a === "W") && <Lupa m={m} id="g71ad" {...LUPA} cel={CEL[a]}>{(X, Y, k) => { const gr = 24.25, gz = -19.9; return <><path d={`M${k.x0} ${Y(24)}H${X(-20)}V${k.y1}H${k.x0}Z`} className="walek" /><path d={`M${k.x0} ${Y(24)}H${X(-20)}V${k.y1}`} className="p-con" />
      <path d={`M${k.x0} ${Y(gr)}H${X(gz)}V${k.y1}H${X(-20)}V${Y(24)}H${k.x0}Z`} className="allow" /><path d={a === "U2" ? `M${k.x0} ${Y(24)}H${X(gz)}V${Y(gr)}H${k.x0}Z` : `M${X(-20)} ${k.y1}V${Y(gr)}H${X(gz)}V${k.y1}Z`} className="p-fill-acc" style={{ stroke: "none" }} />
      <T x={a === "U2" ? LUPA.x - 6 : X(gz) + 4} y={a === "U2" ? Y(gr) - 7 : Y(24) + 16} anchor={a === "U2" ? "middle" : "start"} cls="t-mono t-b">{a === "U2" ? "0,25 mm" : "0,1 mm"}</T></>; }}</Lupa>}
  </>,
};
export default zPrzykladem(function Adresy() { return <AdresyCyklu k={KONFIG} />; });
