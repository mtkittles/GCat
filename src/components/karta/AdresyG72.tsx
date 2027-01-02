"use client";

import { Dim, mapper, T } from "@/components/fig";
import { zPrzykladem } from "@/components/sterowanie";
import { bloki } from "@/lib/kontur-g71";
import { blokiG72, KONTURY_G72, programG72, warstwyG72 } from "@/lib/kontur-g72";
import { nowyMaterial, ruchy, type Ruch } from "@/lib/material-toczenia";
import { AdresyCyklu, Lupa, type KonfigAdresow, type Slowo } from "./AdresyCyklu";

/* Karta G72: co znaczą P, Q, dwa adresy W, R i U. Dane: lib/kontur-g72.ts, rysowanie i ruch: AdresyCyklu.tsx. */
const K = KONTURY_G72.kolnierz, W = warstwyG72(K), pl = (v: number) => String(v).replace(".", ","), zm = (v: number) => pl(v).replace("-", "−");
const m = mapper([-30, 30, -2, 35], [8, 8, 344, 204]);
const [g1, g2] = blokiG72(K), g = [g1, g2].map((b) => b.split(" ")), kont = bloki(K), G70 = "G70 P100 Q200", LINIE = [g1, g2, ...kont, G70];
const PROGRAM: Slowo[][] = [
  [g[0][0], [g[0][1], "W1"], [g[0][2], "R"]],
  [g[1][0], [g[1][1], "P"], [g[1][2], "Q"], [g[1][3], "U"], [g[1][4], "W2"], g[1][5]],
  ...kont.map((b) => b.split(" ")).map((b, i): Slowo[] => (i === 0 ? [[b[0], "P"], ...b.slice(1)] : i === kont.length - 1 ? [[b[0], "Q"], ...b.slice(1)] : b)),
  ["G70", ["P100", "P"], ["Q200", "Q"]],
];
const LUPA = { x: m.X(19), y: m.Y(13) };
const koniec = (z: number) => (z > -8 + K.cykl.naddZ ? 12 : 20) + K.cykl.naddX / 2;

function stan(r: Ruch) {
  if (r.linia === g2 && r.nr < 4 * W.length) { const n = Math.floor(r.nr / 4); return { linie: [0, 1], tekst: <><b>G72, przejście {n + 1} z {W.length}.</b> Nóż skrawa w stronę osi na Z{zm(W[n])}. Koniec przejścia obliczyło sterowanie. Bloków konturu nóż jeszcze nie wykonuje.</> }; }
  if (r.linia === g2) return { linie: [0, 1], tekst: <><b>G72, ostatnie przejście.</b> Nóż przechodzi raz po konturze z naddatkiem {pl(K.cykl.naddX)} mm na średnicy i {pl(K.cykl.naddZ)} mm w osi Z.</> };
  return { linie: [LINIE.length - 1, LINIE.indexOf(r.linia)], tekst: <><b>G70 P100 Q200.</b> Nóż wykonuje bloki od N100 do N200, od kołnierza w stronę czoła, na wymiar z rysunku.</> };
}

const KONFIG: KonfigAdresow = {
  id: "g72ad", code: "G72", title: "Co znaczą adresy w blokach G72", h: 218, m, start: "W1", program: PROGRAM, stan,
  ruchy: ruchy(programG72(K), g2, G70), surowka: nowyMaterial(-30, 1, (z) => (z > 0 ? 0 : 30)), gotowy: [[0, 12], [-8, 12], [-8, 20], [-16, 20], [-16, 30], [-30, 30]],
  blok: (i) => (i < 2 ? (i ? "drugim G72" : "pierwszym G72") : i === PROGRAM.length - 1 ? "G70" : "konturu"),
  przedmiot: "kołnierz (widok)", legenda: [["cut", "przejście"], ["allow", "materiał do usunięcia"]],
  znakOpis: "Górna połowa kołnierza. Linie przejść pomijają dojazdy i powroty, widać je po włączeniu ruchu. Kółko z prawej strony to powiększenie miejsca zaznaczonego na przedmiocie.",
  opis: {
    W1: { tytul: "W2. w pierwszym bloku", co: "głębokość jednej warstwy w osi Z", x: "W bloku bez P i Q adres W to głębokość skrawania. Cykl odlicza ją od punktu początkowego Z1, więc przejścia leżą na Z−1, Z−3, Z−5 i tak dalej." },
    R: { tytul: "R1. w pierwszym bloku", co: "wycofanie po każdym przejściu", x: "Na końcu warstwy nóż odsuwa się o 1 mm od powierzchni i dopiero wtedy wraca ruchem szybkim nad pręt." },
    P: { tytul: "P100 w drugim bloku", co: "numer pierwszego bloku konturu", x: "Kontur zaczyna się w bloku N100. W G72 ten blok ma tylko Z, a nie X jak w G71." },
    Q: { tytul: "Q200 w drugim bloku", co: "numer ostatniego bloku konturu", x: "Kontur kończy się w bloku N200, przed czołem przedmiotu." },
    U: { tytul: "U0.5 w drugim bloku", co: "naddatek na wykończenie w osi X, na średnicy", x: "0,5 mm na średnicy to 0,25 mm na stronę. Po cyklu G72 piasta ma ⌀24,5, a resztę usuwa G70." },
    W2: { tytul: "W0.1 w drugim bloku", co: "naddatek na wykończenie w osi Z", x: "W bloku z P i Q adres W to naddatek. Czoło każdego stopnia zostaje o 0,1 mm bliżej początku przedmiotu." },
  },
  rysunek: (a, c) => <>
    {W.map((z) => <line key={z} x1={m.X(z)} x2={m.X(z)} y1={m.Y(32)} y2={m.Y(koniec(z))} className="p-cut" opacity={a === "W1" ? 1 : 0.55} />)}
    <polyline points={[[-8, 12], [-8, 20], [-16, 20], [-16, 30]].map(([z, r]) => `${m.X(z).toFixed(1)},${m.Y(r).toFixed(1)}`).join(" ")} className="p-con thick" style={{ fill: "none" }} />
    {a === "P" && <><line x1={m.X(1)} x2={m.X(-16) + 2} y1={m.Y(32)} y2={m.Y(32)} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(1) + 7} y={m.Y(32) + 4} cls="t-mono t-b t-acc">N100</T></>}
    {a === "Q" && <><line x1={m.X(-8)} x2={m.X(1) + 2} y1={m.Y(12)} y2={m.Y(12)} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(1) + 9} y={m.Y(12) + 4} cls="t-mono t-b t-acc">N200</T></>}
    {(a === "P" || a === "Q") && <><T x={m.X(-23)} y={m.Y(14)} anchor="middle" cls="t-mut">gotowy</T><T x={m.X(-23)} y={m.Y(14) + 14} anchor="middle" cls="t-mut">kształt</T></>}
    {a === "W1" && <Lupa m={m} id="g72ad" {...LUPA} cel={{ z: -2, r: 28, s: 16 }}>{(X, Y, k) => <><path d={`M${X(0)} ${k.y1}V${Y(30)}H${k.x0}V${k.y1}Z`} className="allow" />{[-1, -3].map((z) => <line key={z} x1={X(z)} x2={X(z)} y1={k.y0} y2={k.y1} className="p-cut" />)}
      <Dim x1={X(-3)} y1={Y(27.6)} x2={X(-1)} y2={Y(27.6)} label="2 mm" c={c} cls="t-mono t-b" /></>}</Lupa>}
    {a === "R" && <Lupa m={m} id="g72ad" {...LUPA} cel={{ z: -2.1, r: 12.9, s: 21 }}>{(X, Y, k) => <><path d={`M${X(-3)} ${k.y0}V${Y(12.25)}H${k.x0}V${k.y0}Z`} className="allow" /><path d={`M${k.x0} ${Y(12)}H${k.x1}`} className="p-con" />
      <path d={`M${X(-3)} ${k.y0}V${Y(12.25)}`} className="p-cut" /><path d={`M${X(-3)} ${Y(12.25)}L${X(-2)} ${Y(13.25)}`} className="p-acc thick" /><path d={`M${X(-2)} ${Y(13.25)}V${k.y0}`} className="p-rap" /><T x={X(-2) + 5} y={Y(13.1)} cls="t-mono t-b">1 mm</T></>}</Lupa>}
    {(a === "U" || a === "W2") && <Lupa m={m} id="g72ad" {...LUPA} cel={{ z: a === "U" ? -8.05 : -7.79, r: 20, s: 84 }}>{(X, Y, k) => { const gr = 20.25, gz = -7.9; return <><path d={`M${k.x0} ${Y(20)}H${X(-8)}V${k.y1}H${k.x0}Z`} className="walek" /><path d={`M${k.x0} ${Y(20)}H${X(-8)}V${k.y1}`} className="p-con" />
      <path d={`M${k.x0} ${Y(gr)}H${X(gz)}V${k.y1}H${X(-8)}V${Y(20)}H${k.x0}Z`} className="allow" /><path d={a === "U" ? `M${k.x0} ${Y(20)}H${X(gz)}V${Y(gr)}H${k.x0}Z` : `M${X(-8)} ${k.y1}V${Y(gr)}H${X(gz)}V${k.y1}Z`} className="p-fill-acc" style={{ stroke: "none" }} />
      <T x={a === "U" ? LUPA.x - 6 : X(gz) + 4} y={a === "U" ? Y(gr) - 7 : Y(20) + 16} anchor={a === "U" ? "middle" : "start"} cls="t-mono t-b">{a === "U" ? "0,25 mm" : "0,1 mm"}</T></>; }}</Lupa>}
  </>,
};
export default zPrzykladem(function Adresy() { return <AdresyCyklu k={KONFIG} />; });
