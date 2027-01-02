"use client";

import { Fragment, useState, type ReactNode } from "react";
import { Dim, Fig, mapper, T, type Ctx } from "@/components/fig";
import { Noz, Walek, type Profil } from "@/components/fig-narzedzia";
import { Odtworz, Przywroc, useClock, zPrzykladem } from "@/components/sterowanie";
import { bloki, blokiG71, KONTURY, przebieg, warstwy, type Ruch } from "@/lib/kontur-g71";

/* Karta G71 G70: co znaczą P, Q, dwa adresy U, R i W. Dotknięty adres zaznacza się w programie i na rysunku. Dane: lib/kontur-g71.ts. */
type Adr = "P" | "Q" | "U1" | "R" | "U2" | "W";
const K = KONTURY.stopnie, W = warstwy(K), RUCHY = przebieg(K), N = K.punkty.map((p) => ({ x: p.x + K.cykl.naddX, z: p.z + K.cykl.naddZ }));
const m = mapper([-50, 12, -2, 33], [8, 8, 344, 194]), pl = (v: number) => String(v).replace(".", ","), xy = (p: { x: number; z: number }) => `${m.X(p.z).toFixed(1)},${m.Y(p.x / 2).toFixed(1)}`;
const PROFIL: Profil = [[0, 15], [-20, 15], [-20, 24], [-40, 24], [-40, 30], [-50, 30]];
const OPIS: Record<Adr, { tytul: string; co: string; x: string }> = {
  P: { tytul: "P100 w drugim bloku", co: "numer pierwszego bloku konturu", x: "P nie jest wymiarem ani liczbą przejść. To numer bloku: kontur zaczyna się w bloku N100. Możesz wybrać inną liczbę, na przykład 10, ale wtedy blok musi mieć numer N10." },
  Q: { tytul: "Q200 w drugim bloku", co: "numer ostatniego bloku konturu", x: "Kontur kończy się w bloku N200. Bloki od N100 do N200 opisują kształt, a te w środku nie potrzebują numerów." },
  U1: { tytul: "U2. w pierwszym bloku", co: "głębokość jednej warstwy, na stronę", x: "W bloku bez P i Q adres U to głębokość skrawania. 2 mm na stronę to 4 mm na średnicy, dlatego kolejne przejścia mają X58, X54, X50 i tak dalej." },
  R: { tytul: "R1. w pierwszym bloku", co: "wycofanie po każdym przejściu", x: "Na końcu warstwy nóż odsuwa się o 1 mm od powierzchni i dopiero wtedy wraca ruchem szybkim przed czoło." },
  U2: { tytul: "U0.5 w drugim bloku", co: "naddatek na wykończenie w osi X, na średnicy", x: "W bloku z P i Q adres U to naddatek. 0,5 mm na średnicy to 0,25 mm na stronę. Po cyklu G71 wałek ma więc ⌀30,5 zamiast ⌀30, a resztę usuwa G70." },
  W: { tytul: "W0.1 w drugim bloku", co: "naddatek na wykończenie w osi Z", x: "Czoło każdego stopnia zostaje o 0,1 mm bliżej początku wałka. Tę warstwę także usuwa G70." },
};
type Slowo = string | [string, Adr];
const [g1, g2] = blokiG71(K).map((b) => b.split(" ")), kont = bloki(K).map((b) => b.split(" "));
const PROGRAM: Slowo[][] = [
  [g1[0], [g1[1], "U1"], [g1[2], "R"]],
  [g2[0], [g2[1], "P"], [g2[2], "Q"], [g2[3], "U2"], [g2[4], "W"], g2[5]],
  ...kont.map((b, i): Slowo[] => (i === 0 ? [[b[0], "P"], ...b.slice(1)] : i === kont.length - 1 ? [[b[0], "Q"], ...b.slice(1)] : b)),
  ["G70", ["P100", "P"], ["Q200", "Q"]],
];

/* ── ruch: czas każdego odcinka i położenie noża ── */
const CZASY = RUCHY.map((r) => Math.max(0.08, Math.hypot(r.do.z - r.od.z, (r.do.x - r.od.x) / 2) / (r.roboczy ? (r.faza === "wykonczenie" ? 22 : 45) : 130)));
const RAZEM = CZASY.reduce((a, b) => a + b, 0) + 1.2;
function gdzie(t: number): { r: Ruch; k: number } {
  let s = t % RAZEM;
  for (let i = 0; i < RUCHY.length; i++) { if (s < CZASY[i]) return { r: RUCHY[i], k: s / CZASY[i] }; s -= CZASY[i]; }
  return { r: RUCHY[RUCHY.length - 1], k: 1 };
}
/** pole nad konturem od czoła do z: tyle materiału usunęło przejście po konturze */
function nad(pts: readonly { x: number; z: number }[], z: number): string {
  const d = [{ x: pts[0].x, z: 3 }, ...pts.slice(1)], w: { x: number; z: number }[] = [];
  for (const p of d) { if (p.z < z) { w.push({ x: w[w.length - 1].x, z }); break; } w.push(p); }
  return [...w, { x: 66, z: w[w.length - 1].z }, { x: 66, z: 3 }].map(xy).join(" ");
}

/* ── lupa: środek w (z, promień) i skala w jednostkach na mm ── */
const LUPA = { x: m.X(-34), y: m.Y(10.4), r: 47 };
const CEL: Record<"U1" | "R" | "U2" | "W", [number, number, number]> = { U1: [-36, 28, 15], R: [-38.1, 27.3, 21], U2: [-20.05, 24, 84], W: [-19.79, 24, 84] };
function Lupa({ a, c }: { a: "U1" | "R" | "U2" | "W"; c: Ctx }) {
  const [z0, r0, s] = CEL[a], X = (z: number) => LUPA.x + (z - z0) * s, Y = (r: number) => LUPA.y - (r - r0) * s, L = LUPA.r + 4, x0 = LUPA.x - L, x1 = LUPA.x + L, y1 = LUPA.y + L;
  const pas = (rg: number, rd: number, cls: string, z = z0 - L / s) => <rect x={X(z)} y={Y(rg)} width={x1 - X(z)} height={(rg - rd) * s} className={cls} />;
  let w: ReactNode;
  if (a === "U1") w = <>{pas(30, 29, "allow")}{pas(29, 27, "allow")}{pas(27, 25, "allow")}<line x1={x0} x2={x1} y1={Y(29)} y2={Y(29)} className="p-cut" /><line x1={x0} x2={x1} y1={Y(27)} y2={Y(27)} className="p-cut" />
    <Dim x1={X(-37.6)} y1={Y(27)} x2={X(-37.6)} y2={Y(29)} label="2 mm" c={c} cls="t-mono t-b" lside={1} /></>;
  else if (a === "R") w = <><path d={`M${x0} ${Y(24)}H${X(-39.9)}V${Y(33)}`} className="p-con" />{pas(27, 20, "allow", -39.9)}
    <path d={`M${x1} ${Y(27)}H${X(-39.9)}`} className="p-cut" /><path d={`M${X(-39.9)} ${Y(27)}L${X(-38.9)} ${Y(28)}`} className="p-acc thick" /><path d={`M${X(-38.9)} ${Y(28)}H${x1}`} className="p-rap" markerEnd={c.a("rap")} />
    <T x={X(-38.5)} y={Y(28) - 8} cls="t-mono t-b">1 mm</T></>;
  else {
    const gr = 24.25, gz = -19.9, pole = a === "U2" ? `M${x0} ${Y(24)}H${X(gz)}V${Y(gr)}H${x0}Z` : `M${X(-20)} ${y1}V${Y(gr)}H${X(gz)}V${y1}Z`;
    w = <><path d={`M${x0} ${Y(24)}H${X(-20)}V${y1}H${x0}Z`} className="walek" /><path d={`M${x0} ${Y(24)}H${X(-20)}V${y1}`} className="p-con" />
      <path d={`M${x0} ${Y(gr)}H${X(gz)}V${y1}H${X(-20)}V${Y(24)}H${x0}Z`} className="allow" /><path d={pole} className="p-fill-acc" style={{ stroke: "none" }} />
      <T x={a === "U2" ? LUPA.x - 6 : X(gz) + 4} y={a === "U2" ? Y(gr) - 7 : Y(24) + 16} anchor={a === "U2" ? "middle" : "start"} cls="t-mono t-b">{a === "U2" ? "0,25 mm" : "0,1 mm"}</T></>;
  }
  const px = m.X(z0), py = m.Y(r0), kat = Math.atan2(LUPA.y - py, LUPA.x - px);
  return <g>
    <circle cx={px} cy={py} r={9} className="p-dim" fill="none" /><line x1={px + 9 * Math.cos(kat)} y1={py + 9 * Math.sin(kat)} x2={LUPA.x - LUPA.r * Math.cos(kat)} y2={LUPA.y - LUPA.r * Math.sin(kat)} className="p-dim" />
    <clipPath id="g71ad-lupa"><circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r} /></clipPath>
    <circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r} style={{ fill: "var(--paper)" }} /><g clipPath="url(#g71ad-lupa)">{w}</g><circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r} className="p-con" style={{ fill: "none" }} />
  </g>;
}

function Adresy() {
  const [a, setA] = useState<Adr>("P"), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), { r, k } = gdzie(t - t0), o = OPIS[a];
  const noz = { x: r.od.x + (r.do.x - r.od.x) * k, z: r.od.z + (r.do.z - r.od.z) * k }, zgr = play && r.faza === "zgrubne";
  const linia = (i: number) => (play ? (r.faza === "wykonczenie" ? i === PROGRAM.length - 1 || (r.roboczy && i >= 2 && kont[i - 2] !== undefined && N[i - 2].z - K.cykl.naddZ === r.do.z && N[i - 2].x - K.cykl.naddX === r.do.x) : i < 2) : PROGRAM[i].some((s) => Array.isArray(s) && s[1] === a));
  const kontur = K.punkty.map(xy), ile = play ? (zgr ? r.nr : W.length) : W.length;
  return (
    <Fig id="g71ad" code="G71" title="Co znaczą adresy w blokach G71" h={208}
      legend={play ? ["rap", "cut", ["allow", "materiał do usunięcia"], "walek"] : [["acc", "wybrany adres"], ["cut", "przejście"], ["allow", "materiał do usunięcia"], "walek"]}
      znak="uproszczony" znakOpis="Górna połowa wałka. Linie przejść pomijają dojazdy i powroty, widać je po włączeniu ruchu. Kółko z lewej strony to powiększenie miejsca zaznaczonego na wałku."
      caption={<>Dotknij adresu w programie. Ten sam adres zaznaczy się na rysunku i w każdym bloku, w którym występuje.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <ol className="kg-prog" aria-label="Program z cyklami G71 i G70">
          {PROGRAM.map((b, i) => <li key={i} className={linia(i) ? "is-on" : undefined}>{b.map((s, j) => <Fragment key={j}>{Array.isArray(s)
            ? <button type="button" aria-pressed={!play && s[1] === a} aria-label={`${s[0]} w bloku ${i < 2 ? (i ? "drugim G71" : "pierwszym G71") : i === PROGRAM.length - 1 ? "G70" : "konturu"}`} onClick={() => { setA(s[1]); setPlay(false); }}>{s[0]}</button>
            : <span>{s}</span>}</Fragment>)}</li>)}
        </ol>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
        <p className="t83-dna" aria-live={play ? "off" : "polite"}>{play
          ? r.faza === "zgrubne" ? <><b>G71, przejście {r.nr + 1} z {W.length}.</b> Sterowanie samo obliczyło średnicę {W[r.nr].x} mm i koniec przejścia. Nóż nie wykonuje jeszcze bloków konturu.</>
            : r.faza === "kontur" ? <><b>G71, ostatnie przejście.</b> Nóż przechodzi raz po konturze, ale z naddatkiem {pl(K.cykl.naddX)} mm na średnicy i {pl(K.cykl.naddZ)} mm w osi Z.</>
              : <><b>G70 P100 Q200.</b> Dopiero teraz nóż wykonuje bloki od N100 do N200, na wymiar z rysunku.</>
          : <><b>{o.tytul}: {o.co}.</b> {o.x}</>}</p>
      </div>}>
      {(c) => <g ref={ref}>
        <Walek m={m} pts={PROFIL} polowa urwany />
        <polygon points={[...[[0, 15], [-20, 15], [-20, 24], [-40, 24], [-40, 30], [0, 30]].map(([z, q]) => `${m.X(z)},${m.Y(q)}`)].join(" ")} className="allow" />
        {play && W.map((w, i) => i <= ile && (i < ile || (zgr && r.roboczy) || (zgr && !r.roboczy && r.do.z === K.start.z && r.od.z < 0)) && <rect key={i} x={m.X(i < ile || !(r.do.z === w.z) ? w.z : Math.max(w.z, noz.z))} y={m.Y(33)} width={m.X(3) - m.X(i < ile || !(r.do.z === w.z) ? w.z : Math.max(w.z, noz.z))} height={m.Y(w.x / 2) - m.Y(33)} style={{ fill: "var(--paper)" }} />)}
        {play && r.faza !== "zgrubne" && <polygon points={nad(N, r.faza === "kontur" ? (r.roboczy ? noz.z : r.do.z === K.start.z && r.od.z < 0 ? -39.9 : 3) : -39.9)} style={{ fill: "var(--paper)" }} />}
        {play && r.faza === "wykonczenie" && <polygon points={nad(K.punkty, r.roboczy ? noz.z : r.do.z === K.start.z && r.od.z < 0 ? -40 : 3)} style={{ fill: "var(--paper)" }} />}
        {play && <Walek m={m} pts={PROFIL} polowa urwany />}
        <line x1={m.X(-50)} x2={m.X(12)} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {!play && W.map((w, i) => <line key={i} x1={m.X(2)} x2={m.X(w.z)} y1={m.Y(w.x / 2)} y2={m.Y(w.x / 2)} className="p-cut" opacity={a === "U1" ? 1 : 0.55} />)}
        {!play && <polyline points={kontur.slice(1, 4).join(" ")} className="p-con thick" style={{ fill: "none" }} />}
        {!play && a === "P" && <><line x1={m.X(2)} x2={m.X(2)} y1={m.Y(31)} y2={m.Y(15) - 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(2) + 7} y={m.Y(23) + 4} cls="t-mono t-b t-acc">N100</T></>}
        {!play && a === "Q" && <><line x1={m.X(-40)} x2={m.X(-40)} y1={m.Y(24)} y2={m.Y(31) + 2} className="p-acc thick" markerEnd={c.a("acc")} /><T x={m.X(-40) - 6} y={m.Y(24) + 15} anchor="end" cls="t-mono t-b t-acc">N200</T></>}
        {!play && (a === "P" || a === "Q") && <T x={m.X(-10)} y={m.Y(7)} anchor="middle" cls="t-mut">gotowy kształt</T>}
        {!play && a !== "P" && a !== "Q" && <Lupa a={a} c={c} />}
        {play && <Noz typ="zgrubny" tip={[m.X(noz.z), m.Y(noz.x / 2)]} s={m.u} dl={9} kraw={r.roboczy ? 1 : 0} />}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Adresy);
