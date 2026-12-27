"use client";

import { useId, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { Fig, T } from "@/components/fig";
import { Wiertlo, Noz } from "@/components/fig-narzedzia";
import { dnaWejsc, ruchyCyklu } from "@/lib/cykl-g83";
import { KC_STAL_MIEKKA, N_BAZOWE, WRZECIONO, mocZMomentu, momentDostepny, normaCzasu, punktToczenia } from "@/lib/naped";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { chwyt, chwytPoziomy } from "@/lib/ui/chwyt";

/*
  Grafiki interaktywne paczki Obliczenia cz. 2 (czas maszynowy, wydajność, moc i moment, dobór toczenia
  i wiercenia). Czasy liczone ze wzorów artykułów; ruch na rysunku w przyspieszonym tempie, stoper
  pokazuje czas rzeczywisty. Wartości maszyny (posuw szybki, wrzeciono) przyjęte do rachunku.
*/

type Pt = [number, number];
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");
const r1 = (x: number) => Math.round(x * 10) / 10;
const V_RAP = 10000;                         // posuw szybki [mm/min] — przyjęty do rachunku
const V_RAP_TOK = 20000;                     // stoper toczenia: jak domyślny ruch szybki symulatora (segSeconds)

/** Odcinek ruchu: rodzaj, początek i koniec w px, czas rzeczywisty w s. */
type Seg = { k: "cut" | "rap"; a: Pt; b: Pt; s: number; tag?: number };
function where(segs: Seg[], tReal: number) {
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    if (tReal <= acc + g.s) { const u = g.s ? (tReal - acc) / g.s : 1; return { i, u, p: [g.a[0] + (g.b[0] - g.a[0]) * u, g.a[1] + (g.b[1] - g.a[1]) * u] as Pt }; }
    acc += g.s;
  }
  const g = segs[segs.length - 1];
  return { i: segs.length - 1, u: 1, p: g.b };
}
const sum = (segs: Seg[], k?: "cut" | "rap") => segs.reduce((a, g) => a + (!k || g.k === k ? g.s : 0), 0);
const fmtS = (s: number) => (s < 60 ? `${pl(s, 1)} s` : `${Math.floor(s / 60)} min ${pl(s % 60, 0)} s`);

function Paski({ x, y, w, cut, rap }: { x: number; y: number; w: number; cut: number; rap: number }) {
  const tot = cut + rap || 1;
  return (
    <g>
      <rect x={x} y={y} width={r1((w * cut) / tot)} height={10} rx={3} className="p-fill-cut" />
      <rect x={r1(x + (w * cut) / tot)} y={y} width={r1((w * rap) / tot)} height={10} rx={3} className="p-fill-rap" />
    </g>
  );
}

/* ================= czas maszynowy: toczenie wzdłużne w kilku przejściach ================= */
export const TurningTimer = zPrzykladem(function TurningTimer() {
  const id = useId();
  const [l, setL] = useState(60);
  const [f, setF] = useState(0.25);
  const [n, setN] = useState(1200);
  const [iP, setIP] = useState(2);
  const [ref, t, play, setPlay] = useClock();
  const ld = 2;                                       // dobieg [mm]
  const xF = 300, sx = 220 / 150, xE = xF - l * sx, xS = xF + ld * sx;
  const y0 = 76, step = 12, yAx = 156;
  const vf = f * n;
  const segs: Seg[] = [];
  for (let k = 0; k < iP; k++) {
    const y = y0 + (k + 1) * step;
    if (k > 0) segs.push({ k: "rap", a: [xS, y - step - 6], b: [xS, y], s: ((step / sx) / V_RAP_TOK) * 60 });
    segs.push({ k: "cut", a: [xS, y], b: [xE, y], s: ((l + ld) / vf) * 60, tag: k });
    segs.push({ k: "rap", a: [xE, y], b: [xE, y - 6], s: (1 / V_RAP_TOK) * 60 });
    segs.push({ k: "rap", a: [xE, y - 6], b: [xS, y - 6], s: ((l + ld) / V_RAP_TOK) * 60 });
  }
  const cut = sum(segs, "cut"), rap = sum(segs, "rap"), tot = cut + rap;
  const speed = tot / 7;                              // cały cykl w ok. 7 s animacji
  const tr = (t * speed) % (tot * 1.15);
  const w = where(segs, Math.min(tr, tot));
  const done = Math.min(tr, tot);
  const cutDone = segs.slice(0, w.i).reduce((a, g) => a + (g.k === "cut" ? g.s : 0), 0) + (segs[w.i].k === "cut" ? segs[w.i].s * w.u : 0);
  // profil materiału: ukończone przejścia na całej długości, bieżące od czoła do noża
  const curPass = segs[w.i].tag ?? -1;
  const passesDone = segs.slice(0, w.i).filter((g) => g.k === "cut").length;
  const topAt = (x: number) => {
    let k = passesDone;
    if (curPass >= 0 && x >= w.p[0]) k = curPass + 1;
    return y0 + k * step;
  };
  const xs: number[] = [xE, ...(curPass >= 0 ? [w.p[0]] : []), xF];
  const prof: Pt[] = [[40, y0]];
  prof.push([xE, y0]);
  for (let j = 0; j < xs.length - 1; j++) { const xm = (xs[j] + xs[j + 1]) / 2, y = topAt(xm); prof.push([xs[j], y], [xs[j + 1], y]); }
  prof.push([xF, yAx], [40, yAx]);
  const tip = w.p;
  return (
    <Fig id="tsc" title="Stoper toczenia: posuw roboczy i powroty" h={256}
      legend={[["cut", "posuw roboczy"], ["rap", "powrót ruchem szybkim"], "walek", "noz"]}
      caption={<>Każde przejście ma 2 mm dobiegu, a po każdym nóż wraca na Z2. Ruch szybki 20 m/min przyjęty do rachunku, bez rozpędzania osi; animacja przyspieszona.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Liczba przejść" v={String(iP)} set={(k) => setIP(Number(k))} items={[["1", "1 przejście"], ["2", "2 przejścia"], ["3", "3 przejścia"], ["4", "4 przejścia"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-l`} n="Długość toczenia" sym="l" min={20} max={150} step={5} v={l} set={setL} txt={`${l} mm`} />
          <Suwak id={`${id}-f`} n="Posuw na obrót" sym="f_n" min={0.1} max={0.5} step={0.01} v={f} set={setF} txt={`${pl(f, 2)} mm/obr`} />
          <Suwak id={`${id}-n`} n="Obroty" sym="n" min={300} max={3000} step={50} v={n} set={setN} txt={`${n} obr/min`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>posuw roboczy <b>{fmtS(cut)}</b></span><span>powroty <b>{fmtS(rap)}</b></span>
        </div>
        <p className="t83-dna">W materiale {fmtS((iP * l * 60) / vf)}, dobieg {fmtS((iP * ld * 60) / vf)}. {iP === 1 ? "Jeden powrót to odjazd po przejściu." : `Powroty: ${iP === 2 ? "jeden" : iP - 1} między przejściami i jeden na końcu.`}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={20} y={48} cls="t-sm t-b">wałek w widoku z boku, nóż jedzie od czoła w lewo</T>
          <rect x={14} y={y0 - 14} width={26} height={yAx - y0 + 28} className="holder" />
          <path d={prof.map(([x, y], i) => `${i ? "L" : "M"} ${r1(x)} ${r1(y)}`).join(" ") + " Z"} className="p-con walek-kon" />
          <line x1={14} y1={yAx} x2={340} y2={yAx} className="axis-c" />
          {segs.map((g, i) => <line key={i} x1={r1(g.a[0])} y1={r1(g.a[1])} x2={r1(g.b[0])} y2={r1(g.b[1])} className={g.k === "cut" ? "p-cut" : "p-rap"} opacity={0.35} />)}
          <Noz typ="zgrubny" tip={[r1(tip[0]), r1(tip[1])]} s={1.7} dl={16} />
          <T x={xE} y={yAx + 16} anchor="middle" cls="t-sm t-mono">l = {l} mm</T>
          <line x1={xE} y1={yAx + 4} x2={xF} y2={yAx + 4} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
          <T x={20} y={210} cls="t-sm t-mono"><tspan className="t-b t-acc">stoper {fmtS(done)}</tspan> · posuw {fmtS(cutDone)}</T>
          <Paski x={20} y={220} w={320} cut={cut} rap={rap} />
          <T x={20} y={246} cls="t-sm t-mono">razem {fmtS(tot)} · vf = {Math.round(vf)} mm/min</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= wydajność: frezowanie, objętość materiału w menzurce ================= */
/** Gotowe zestawy: dwa przekroje 200 mm² przy tym samym vf oraz warianty A i B z artykułu. */
const ZESTAWY: Record<string, [ap: number, ae: number, vf: number]> = { "5 × 40": [5, 40, 600], "20 × 10": [20, 10, 600], "wariant A": [3, 30, 800], "wariant B": [12, 6, 2000] };
export const ChipVolume = zPrzykladem(function ChipVolume() {
  const id = useId();
  const [ap, setAp] = useState(5);
  const [ae, setAe] = useState(40);
  const [vf, setVf] = useState(600);
  const [ref, t, play, setPlay] = useClock(true, 5);
  const Q = (ap * ae * vf) / 1000;                    // cm³/min
  const Pc = (Q * 2000) / 60000;                      // kW przy kc = 2000 N/mm² (przyjęte)
  const tReal = (t * 6) % 66;                          // 1 s animacji = 6 s; pełna minuta i chwila przerwy
  const tm = Math.min(tReal, 60);
  const V = (Q * tm) / 60;
  // widok z góry: przedmiot 200 × 100 mm w skali 1 px/mm, frez jedzie wzdłuż
  const x0 = 20, y0 = 70, L = 200, B = 100, sc = 1;
  const xC = x0 + ((vf * tm) / 60) % L;
  const r = Math.max(ae, 10) / 2 * sc * 1.15;
  const yC = y0 + B - ae / 2;
  // wspólna skala dla wszystkich zestawów: dopiero Q ponad 300 przełącza menzurkę na większą
  const cap = [300, 1000, 3000, 6000].find((k) => Q <= k) ?? 6000;
  const mx = 262, my = 64, mw = 56, mh = 150, lvl = (mh * Math.min(V, cap)) / cap;
  const zestaw = Object.keys(ZESTAWY).find((k) => ZESTAWY[k][0] === ap && ZESTAWY[k][1] === ae && ZESTAWY[k][2] === vf) ?? "";
  return (
    <Fig id="tow" title="Wydajność: ile materiału w minutę" h={250}
      legend={[["s2", "pas zebranego materiału"], ["acc", "objętość litego materiału"], "plyta"]}
      caption={<>Objętość rośnie z Q = ap · ae · vf / 1000. Przedmiot ma 200 × 100 mm, animacja jest przyspieszona sześć razy, a moc liczona dla stałego kc = 2000 N/mm² przyjętego do rachunku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Gotowe zestawy ap × ae" v={zestaw} set={(k) => { const [a, e, f] = ZESTAWY[k]; setAp(a); setAe(e); setVf(f); }} items={Object.keys(ZESTAWY).map((k) => [k, k])} />
        <div className="ws-rows">
          <Suwak id={`${id}-ap`} n="Głębokość skrawania" sym="a_p" min={0.5} max={20} step={0.5} v={ap} set={setAp} txt={`${pl(ap, 1)} mm`} />
          <Suwak id={`${id}-ae`} n="Szerokość skrawania" sym="a_e" min={5} max={100} step={1} v={ae} set={setAe} txt={`${ae} mm`} />
          <Suwak id={`${id}-vf`} n="Posuw minutowy" sym="v_f" min={100} max={3000} step={10} v={vf} set={setVf} txt={`${vf} mm/min`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>Q = <b>{pl(Q, 1)}</b> cm³/min</span><span>Pc ≈ <b>{pl(Pc, 2)}</b> kW</span>
        </div>
        <p className="t83-dna">Przekrój ap · ae = {pl(ap * ae, 1)} mm². Pełna menzurka to {cap} cm³.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={x0} y={48} cls="t-sm t-b">widok z góry</T>
          <rect x={x0} y={y0} width={L} height={B} className="p-con plyta" />
          <rect x={x0} y={y0 + B - ae} width={Math.max(0, xC - x0)} height={ae} className="matryca" />
          <line x1={x0} y1={y0 + B - ae} x2={xC} y2={y0 + B - ae} className="p-s2 thick" />
          <circle cx={r1(xC)} cy={r1(yC)} r={r1(r)} className="tool" />
          <circle cx={r1(xC)} cy={r1(yC)} r={2.5} className="pt" />
          <T x={x0} y={y0 + B + 24} cls="t-sm t-mono">ap = {pl(ap, 1)} mm, ae = {ae} mm</T>
          <T x={x0} y={y0 + B + 42} cls="t-sm t-mono t-mut">czas {pl(tm, 1)} s z 60 s</T>
          <T x={x0} y={y0 + B + 60} cls="t-sm t-mono t-mut">droga {Math.round((vf * tm) / 60)} mm</T>
          {/* menzurka */}
          <path d={`M ${mx} ${my} V ${my + mh} H ${mx + mw} V ${my}`} className="p-con" fill="none" />
          <rect x={mx + 1} y={r1(my + mh - lvl)} width={mw - 2} height={r1(lvl)} className="mht-on" />
          {[0, 1 / 3, 2 / 3, 1].map((q) => <g key={q}>
            <line x1={mx} y1={r1(my + mh - q * mh)} x2={mx + 8} y2={r1(my + mh - q * mh)} className="p-con" />
            <T x={mx - 4} y={r1(my + mh - q * mh + 4)} anchor="end" cls="t-tick">{Math.round(q * cap)}</T>
          </g>)}
          <T x={mx + mw / 2} y={my - 8} anchor="middle" cls="t-sm t-mut">cm³</T>
          <T x={mx + mw / 2} y={my + mh + 18} anchor="middle" cls="t-sm t-mono t-b t-acc">{pl(V, 1)}</T>
        </g>
      )}
    </Fig>
  );
});

/* ================= moc i moment: punkt pracy na wykresie wrzeciona ================= */
export const SpindleLimits = zPrzykladem(function SpindleLimits() {
  const id = useId();
  const [D, setD] = useState(200);
  const [vc, setVc] = useState(120);
  const [ap, setAp] = useState(3);
  const [f, setF] = useState(0.2);
  const svgRef = useRef<SVGGElement>(null);
  const [drag, setDrag] = useState(false);
  const kc = KC_STAL_MIEKKA.find(([x]) => x === f)![1];
  const w = punktToczenia(D, vc, ap, f, kc);
  const zakres = w.mDost !== null, zle = !zakres || w.obc! > 1;
  const opis = !zakres ? `Obroty poza zakresem wrzeciona (do ${WRZECIONO.nMax} obr/min). Zmniejsz vc albo weź większą średnicę.`
    : w.obc! > 1 ? `Za duże obciążenie. ${w.n <= N_BAZOWE ? "Przy tych obrotach ogranicza moment 70 Nm." : "Przy tych obrotach ogranicza moc 11 kW."} Graniczne ap to ok. ${pl(Math.floor(w.apMax! * 10) / 10, 1)} mm, bez zapasu.`
    : "Punkt leży pod krzywą. Zapas na wahania siły i stępienie ostrza oceniasz osobno.";
  // wykresy
  const NX = 5000, x0 = 46, x1 = 330, X = (nn: number) => x0 + (Math.min(nn, NX) / NX) * (x1 - x0);
  const PX = 12, yP0 = 120, yP1 = 54, YP = (p: number) => yP0 - (Math.min(p, PX) / PX) * (yP0 - yP1);
  const MX = 200, yM0 = 220, yM1 = 150, YM = (m: number) => yM0 - (Math.min(m, MX) / MX) * (yM0 - yM1);
  const pts: string[] = [], mts: string[] = [];
  for (let nn = 0; nn <= WRZECIONO.nMax; nn += 50) { const m = momentDostepny(nn)!; pts.push(`${pts.length ? "L" : "M"} ${r1(X(nn))} ${r1(YP(mocZMomentu(m, nn)))}`); mts.push(`${mts.length ? "L" : "M"} ${r1(X(nn))} ${r1(YM(m))}`); }
  const setFromX = (e: RPointerEvent<SVGRectElement>) => {
    const g = svgRef.current, svg = g?.ownerSVGElement;
    if (!svg) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.getScreenCTM(); if (!m) return;
    const p = pt.matrixTransform(m.inverse());
    const nn = Math.max(100, Math.min(WRZECIONO.nMax, ((p.x - x0) / (x1 - x0)) * NX));
    setD(Math.max(10, Math.min(300, Math.ceil((1000 * vc) / (Math.PI * nn)))));
  };
  const cls = zle ? "p-fill-bad" : "p-fill-s2";
  const lewo = X(w.n) > 220, tx = r1(X(w.n) + (lewo ? -10 : 10)), kotw = lewo ? "end" as const : "start" as const;
  const punkt = (y: number, ya: number, poza: boolean, txt: string, yt: number) => (
    <g>
      <line x1={r1(X(w.n))} y1={r1(y)} x2={r1(X(w.n))} y2={r1(ya)} className={zle ? "p-bad" : "p-s2"} />
      <circle cx={r1(X(w.n))} cy={r1(ya)} r={4} className="p-acc" fill="none" />
      {poza ? <path d={`M ${r1(X(w.n) - 6)} ${r1(y + 5)} L ${r1(X(w.n))} ${r1(y - 5)} L ${r1(X(w.n) + 6)} ${r1(y + 5)} Z`} className={cls} /> : <circle cx={r1(X(w.n))} cy={r1(y)} r={drag ? 6 : 5} className={cls} />}
      <T x={tx} y={r1(yt)} anchor={kotw} cls={`t-sm t-mono t-b ${zle ? "t-bad" : "t-s2"}`}>{txt}</T>
    </g>
  );
  return (
    <Fig id="twm" title="Moc i moment: przeciągnij punkt pracy" h={256}
      legend={[["acc", "możliwości wrzeciona"], ["s2", "potrzeba skrawania"], ["bad", "przekroczenie"]]}
      caption={<>Toczenie stali miękkiej, kc z tabeli Mitsubishi Materials dla wybranego posuwu. Charakterystyka na wyjściu wrzeciona przyjęta do rachunku: 70 Nm, a od ok. 1500 obr/min 11 kW.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Średnica wałka" v={String(D)} set={(k) => setD(Number(k))} items={[["200", "⌀200"], ["60", "⌀60"]]} />
        <Przyciski label="Posuw na obrót" v={String(f)} set={(k) => setF(Number(k))} items={KC_STAL_MIEKKA.map(([x]) => [String(x), `fn ${pl(x, 1)}`])} />
        <div className="ws-rows">
          <Suwak id={`${id}-d`} n="Średnica" sym="D" min={10} max={300} step={1} v={D} set={setD} txt={`${D} mm`} />
          <Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={50} max={300} step={5} v={vc} set={setVc} txt={`${vc} m/min`} />
          <Suwak id={`${id}-a`} n="Głębokość skrawania" sym="a_p" min={0.5} max={6} step={0.5} v={ap} set={setAp} txt={`${pl(ap, 1)} mm`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>n ≈ <b>{Math.round(w.n)}</b></span>
          <span>moment <b>{pl(w.moment, 1)}</b>{zakres && <> z {pl(w.mDost!, w.mDost === WRZECIONO.mMax ? 0 : 1)}</>} Nm</span>
          <span>moc <b>{pl(w.moc, 2)}</b>{zakres && <> z {pl(w.pDost!, 2)}</>} kW</span>
        </div>
        <p className="t83-dna">kc = {kc} N/mm², Fc = {Math.round(w.fc)} N{zakres && <>, obciążenie {Math.round(w.obc! * 100)}%</>}. {opis}</p>
      </div>}>
      {(c) => (
        <g ref={svgRef}>
          <T x={x0} y={46} cls="t-sm t-b">moc P [kW]</T>
          <T x={x0} y={142} cls="t-sm t-b">moment M [Nm]</T>
          {[yP0, yM0].map((y) => <line key={y} x1={x0} y1={y} x2={x1 + 6} y2={y} className="ax" markerEnd={c.a("dim")} />)}
          {[0, 1500, 3000, 4500].map((nn) => <g key={nn}>
            <line x1={X(nn)} y1={yP1} x2={X(nn)} y2={yM0} className="gr-min" />
            <T x={X(nn)} y={yM0 + 14} anchor="middle" cls="t-tick">{nn}</T>
          </g>)}
          <T x={x1} y={yM0 + 30} anchor="end" cls="t-ax">n [obr/min]</T>
          {[0, 5, 10].map((p) => <T key={p} x={x0 - 5} y={r1(YP(p) + 4)} anchor="end" cls="t-tick">{p}</T>)}
          {[0, 70, 140].map((m) => <T key={m} x={x0 - 5} y={r1(YM(m) + 4)} anchor="end" cls="t-tick">{m}</T>)}
          <path d={pts.join(" ")} className="p-acc thick" fill="none" />
          <path d={mts.join(" ")} className="p-acc thick" fill="none" />
          {zakres ? <>
            {punkt(YP(w.moc), YP(w.pDost!), w.moc > PX, `${pl(w.moc, 2)} kW`, w.n <= N_BAZOWE ? Math.min(yP0 - 4, Math.max(YP(w.moc), YP(w.pDost!)) + 13) : YP(w.moc) + (zle ? -8 : 16))}
            {punkt(YM(w.moment), YM(w.mDost!), w.moment > MX, `${pl(w.moment, 0)} Nm`, zle && w.obc! > 1.3 ? YM(w.moment) + 4 : zle ? YM(w.moment) - 6 : Math.min(yM0 - 4, YM(w.moment) + 13))}
          </> : <T x={x1} y={yP0 - 22} anchor="end" cls="t-sm t-b t-bad">n ≈ {Math.round(w.n)}: poza zakresem</T>}
          <rect x={x0} y={yP1 - 10} width={x1 - x0} height={yM0 - yP1 + 10} fill="transparent" ref={chwytPoziomy} style={{ cursor: "ew-resize" }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); setFromX(e); }}
            onPointerMove={(e) => { if (drag) setFromX(e); }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)} />
        </g>
      )}
    </Fig>
  );
});

/* ================= norma czasu: ile z czasu na sztukę to skrawanie ================= */
export const TimeNorm = zPrzykladem(function TimeNorm() {
  const id = useId();
  const [N, setN] = useState(50);
  const [tg, setTg] = useState(0.5);
  const tp = 0.3, ku = 0.12, tpz = 30;
  const w = normaCzasu({ tg, tp, ku, tpz, N });
  const x0 = 20, W = 320, sk = W / Math.max(1.6, w.tk);
  const czesci: [string, number, string, string][] = [["tg", tg, "mht-on", "główny"], ["tp", tp, "p-fill-s2", "pomocniczy"], ["tu", w.tu, "p-fill-s3", "uzupełniający"], ["tpz/N", w.ust, "p-fill-con", "ustawienie na sztukę"]];
  return (
    <Fig id="tst-sztuka" title="Z czego składa się czas na sztukę" h={212}
      legend={[["acc", "tg: skrawanie"], ["s2", "tp: mocowanie, zdejmowanie"], ["s3", "tu: obsługa, potrzeby fizjologiczne"], ["con", "tpz/N: ustawienie"]]}
      caption={<>Składniki według Politechniki Rzeszowskiej. Przyjęto tp 0,3 min, tu 12% czasu wykonania, ustawienie tpz 30 min i brak przerw technologicznych.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Wielkość partii N" v={String(N)} set={(k) => setN(Number(k))} items={[["10", "10 szt."], ["50", "50 szt."], ["100", "100 szt."], ["500", "500 szt."]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-n`} n="Wielkość partii" sym="N" min={10} max={500} step={10} v={N} set={setN} txt={`${N} szt.`} />
          <Suwak id={`${id}-g`} n="Czas główny" sym="t_g" min={0.1} max={1.5} step={0.05} v={tg} set={(x) => setTg(Math.round(x * 100) / 100)} txt={`${pl(tg, 2)} min`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>tj ≈ <b>{pl(w.tj, 3)}</b> min</span><span>tk ≈ <b>{pl(w.tk, 3)}</b> min</span><span>skrawanie <b>{pl((100 * tg) / w.tk)}</b>%</span>
        </div>
      </div>}>
      {(c) => {
        let x = x0;
        const pas = czesci.map(([k, v, cls]) => { const a = x; x += v * sk; return { k, a, b: x, cls }; });
        const xj = pas[2].b, xk = pas[3].b;
        return (
          <g>
            <T x={x0} y={48} cls="t-sm t-b">czas na sztukę, minuty</T>
            {pas.map((p) => <g key={p.k}>
              <rect x={r1(p.a)} y={88} width={r1(Math.max(1, p.b - p.a))} height={34} className={p.cls} />
              {p.b - p.a > 22 && <T x={r1((p.a + p.b) / 2)} y={109} anchor="middle" cls="t-sm t-mono t-b">{p.k}</T>}
            </g>)}
            <line x1={x0} y1={74} x2={r1(xk)} y2={74} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
            <T x={r1((x0 + xk) / 2)} y={68} anchor="middle" cls="t-sm t-mono">tk = {pl(w.tk, 2)}</T>
            <line x1={x0} y1={136} x2={r1(xj)} y2={136} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} />
            <T x={r1((x0 + xj) / 2)} y={152} anchor="middle" cls="t-sm t-mono">tj = {pl(w.tj, 2)}</T>
            <line x1={x0} y1={172} x2={x0 + W} y2={172} className="ax" />
            {Array.from({ length: 1 + Math.floor(W / sk / (W / sk > 3 ? 1 : 0.5)) }, (_, i) => i * (W / sk > 3 ? 1 : 0.5)).map((v) => <g key={v}>
              <line x1={r1(x0 + v * sk)} y1={169} x2={r1(x0 + v * sk)} y2={176} className="ax" />
              <T x={r1(x0 + v * sk)} y={190} anchor="middle" cls="t-tick">{pl(v, 1)}</T>
            </g>)}
          </g>
        );
      }}
    </Fig>
  );
});

/* ================= dobór toczenia: okno pracy łamacza i postać wióra ================= */
type Stan = "dlugi" | "dobry" | "krotki" | "ap";
const OPIS: Record<Stan, [string, string]> = {
  dlugi: ["splątany (typ A) albo długi, regularny (typ B)", "Za mały posuw lub głębokość dla tej geometrii. Zwiększ posuw, jeśli pozwala powierzchnia, albo weź łamacz wykańczający."],
  dobry: ["wiór w kształcie przecinka lub krótkiej spirali (typ C–D)", "Geometria pracuje w swoim obszarze."],
  krotki: ["bardzo krótkie, rozpryskujące się odcinki (typ E)", "Za duży posuw dla tej geometrii: uderzenia wióra, krótsza trwałość, ryzyko pęknięcia płytki."],
  ap: ["szeroki przekrój, duża siła", "Rośnie pole przekroju warstwy, a wraz z nim siła i moc. Zmniejsz ap albo weź mocniejszą geometrię."],
};
export function ChipWindow() {
  const [p, setP] = useState<Pt>([0.45, 0.4]);       // posuw i głębokość jako ułamek osi
  const [drag, setDrag] = useState(false);
  const gRef = useRef<SVGGElement>(null);
  const x0 = 44, y0 = 196, w = 196, h = 140;
  const area = { fx: 0.2, fy: 0.16, fw: 0.48, fh: 0.5 };
  const stan: Stan = p[0] > area.fx + area.fw ? "krotki" : p[1] > area.fy + area.fh ? "ap" : p[0] < area.fx || p[1] < area.fy ? "dlugi" : "dobry";
  const X = (u: number) => x0 + u * w, Y = (v: number) => y0 - v * h;
  const setFrom = (e: RPointerEvent<SVGRectElement>) => {
    const svg = gRef.current?.ownerSVGElement; if (!svg) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.getScreenCTM(); if (!m) return;
    const q = pt.matrixTransform(m.inverse());
    setP([Math.max(0.02, Math.min(0.98, (q.x - x0) / w)), Math.max(0.02, Math.min(0.98, (y0 - q.y) / h))]);
  };
  const cx = 296, cy = 122;
  const chip = () => {
    if (stan === "dlugi") {
      const d: string[] = [];
      for (let i = 0; i <= 120; i++) { const a = i * 0.32, rr = 10 + 22 * Math.abs(Math.sin(i * 0.05)); d.push(`${i ? "L" : "M"} ${r1(cx - 40 + i * 0.66 + Math.cos(a) * rr * 0.5)} ${r1(cy + Math.sin(a) * rr)}`); }
      return <path d={d.join(" ")} className="p-acc" fill="none" />;
    }
    if (stan === "dobry") return <g>{[[-22, -18], [14, -24], [-10, 16], [20, 14]].map(([dx, dy], i) => <path key={i} d={`M ${cx + dx} ${cy + dy} a 9 9 0 1 1 8 10`} className="p-acc thick" fill="none" transform={`rotate(${i * 70} ${cx + dx} ${cy + dy})`} />)}</g>;
    if (stan === "krotki") return <g>{Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, rr = 8 + (i % 4) * 7; const x = r1(cx + Math.cos(a) * rr), y = r1(cy + Math.sin(a) * rr); return <path key={i} d={`M ${x} ${y} l 4 -3 l 3 4 z`} className="chip" />; })}</g>;
    return <path d={`M ${cx - 30} ${cy + 10} q 30 -50 60 0 q -30 20 -60 0 z`} className="chip" />;
  };
  return (
    <Fig id="tok" title="Obszar pracy łamacza: przeciągnij punkt" h={246}
      legend={[["acc", "obszar dobrego łamania wióra (geometria średnia)"], ["s2", "punkt pracy"]]}
      caption={<>Schemat bez skali: granice dla konkretnej płytki i materiału podaje katalog. Postacie wióra A–E według Mitsubishi Materials, skutki według Sandvik Coromant.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Przykładowy punkt" v={stan} set={(k) => setP(k === "dlugi" ? [0.1, 0.1] : k === "krotki" ? [0.85, 0.4] : k === "ap" ? [0.45, 0.85] : [0.45, 0.4])}
          items={[["dlugi", "za mały posuw"], ["dobry", "w obszarze"], ["krotki", "za duży posuw"], ["ap", "za duża głębokość"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Wiór</dt><dd>{OPIS[stan][0]}</dd></div>
          <div><dt>Co zrobić</dt><dd>{OPIS[stan][1]}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={gRef}>
          <line x1={x0} y1={y0} x2={x0 + w + 6} y2={y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={x0} y1={y0} x2={x0} y2={y0 - h - 8} className="ax" markerEnd={c.a("dim")} />
          <T x={x0 + w} y={y0 + 18} anchor="end" cls="t-ax">posuw fn</T>
          <T x={x0 + 6} y={y0 - h - 12} cls="t-ax">głębokość ap</T>
          <rect x={X(area.fx)} y={Y(area.fy + area.fh)} width={area.fw * w} height={area.fh * h} rx={10} className="allow" />
          <T x={X(area.fx) + 6} y={Y(area.fy + area.fh) + 14} cls="t-sm t-acc">obszar łamacza</T>
          <circle cx={r1(X(p[0]))} cy={r1(Y(p[1]))} r={drag ? 8 : 7} className={stan === "dobry" ? "p-fill-s2" : "p-fill-bad"} />
          <rect x={x0} y={y0 - h} width={w} height={h} fill="transparent" ref={chwyt} style={{ cursor: "move" }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); setFrom(e); }}
            onPointerMove={(e) => { if (drag) setFrom(e); }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)} />
          <rect x={250} y={62} width={92} height={120} rx={8} className="panel-bg" />
          <T x={296} y={54} anchor="middle" cls="t-sm t-b">wiór</T>
          {chip()}
        </g>
      )}
    </Fig>
  );
}

/* ================= dobór wiercenia: cykl G83 z wycofaniem, stoper ================= */
const VF83 = 477, START83 = 10, R_PL = 2, DNO83 = -34, D_LUZ = 1;   // posuw z przykładu, Z startu, płaszczyzna R, dno, luz d (parametr 5115) — przyjęte
export const PeckDrilling = zPrzykladem(function PeckDrilling() {
  const id = useId();
  const [cyc, setCyc] = useState<"g83" | "g81">("g83");
  const [Q, setQ] = useState(10);
  const [ref, t, play, setPlay] = useClock();
  const k = 3.6, yTop = 86, xH = 150;                 // px na mm
  const Y = (z: number) => yTop - z * k;             // z: 0 = górna powierzchnia, w dół ujemne
  const ruchy = ruchyCyklu({ kod: cyc === "g81" ? 81 : 83, start: START83, R: R_PL, Z: DNO83, Q, d: D_LUZ });
  const dna = dnaWejsc(ruchy);
  const segs: Seg[] = ruchy.map((m) => ({ k: m.k, a: [xH, Y(m.z0)], b: [xH, Y(m.z1)], s: (Math.abs(m.z1 - m.z0) / (m.k === "cut" ? VF83 : V_RAP)) * 60 }));
  const cut = sum(segs, "cut"), rap = sum(segs, "rap"), tot = cut + rap;
  const speed = tot / 8;
  const tr = (t * speed) % (tot * 1.15);
  const wq = where(segs, Math.min(tr, tot));
  const tipY = wq.p[1];
  const deepest = Math.max(...segs.slice(0, wq.i + 1).map((g, i) => (i === wq.i && g.k === "cut" ? tipY : g.k === "cut" ? g.b[1] : yTop)));
  const holeY = Math.max(yTop, deepest);
  const wejscie = segs.slice(0, wq.i + 1).filter((g) => g.k === "cut").length;
  const z2 = (z: number) => String(z).replace("-", "−");
  const d = 12 * k;                                    // ⌀12 mm
  return (
    <Fig id="t83" title="Cykl G83: wiercenie z wycofaniem" h={256}
      legend={[["cut", "posuw roboczy"], ["rap", "ruch szybki"], "stock"]}
      caption={<>Wiertło ⌀12 mm, płytka 30 mm, posuw 477 mm/min z przykładu; ruch szybki 10 m/min i luz d = 1 mm przyjęte do rachunku. Czas liczony od Z10 do powrotu na R2, animacja przyspieszona.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cykl" v={cyc} set={(x) => setCyc(x as "g83" | "g81")} items={[["g83", "G83 z wycofaniem"], ["g81", "G81 bez wycofania"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-q`} n="Krok wiercenia" sym="Q" min={3} max={36} step={1} v={Q} set={setQ} txt={`${Q} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>wejścia <b>{dna.length}</b></span><span>ruch z posuwem F <b>{fmtS(cut)}</b></span><span>razem <b>{fmtS(tot)}</b></span>
        </div>
        <p className="t83-dna">Dna wejść: {dna.map((z, i) => <span key={i}>{i > 0 && ", "}{i === wejscie - 1 ? <b>Z{z2(z)}</b> : `Z${z2(z)}`}</span>)}{cyc === "g83" && `. Krok Q liczy się od R${R_PL}`}{dna.length > 1 && dna[dna.length - 2] - dna[dna.length - 1] < Q ? `, ostatnie wejście ma ${dna[dna.length - 2] - dna[dna.length - 1]} mm` : ""}. Posuwem w powietrzu: 2 mm nad płytą{dna.length > 1 && ` i po ${D_LUZ} mm luzu d przed ${dna.length === 2 ? "drugim wejściem" : `${dna.length - 1} kolejnymi wejściami`}`}.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <T x={20} y={44} cls="t-sm t-b">Z−34. R2.{cyc === "g83" ? ` Q${Q}.` : ""}</T>
          <rect x={40} y={yTop} width={r1(xH - d / 2 - 40)} height={30 * k} className="p-con" fill={c.hatch} />
          <rect x={xH + d / 2} y={yTop} width={260 - xH - d / 2} height={30 * k} className="p-con" fill={c.hatch} />
          {holeY < Y(-30) && <rect x={xH - d / 2} y={r1(holeY)} width={d} height={r1(Y(-30) - holeY)} className="p-con" fill={c.hatch} />}
          <line x1={30} y1={Y(R_PL)} x2={270} y2={Y(R_PL)} className="p-cons" />
          <T x={272} y={Y(R_PL)} cls="t-sm t-mono">R2</T>
          <T x={272} y={Y(0) + 11} cls="t-sm t-mono">Z0</T>
          <T x={272} y={Y(-30) + 1} cls="t-sm t-mono">Z−30</T>
          <line x1={30} y1={Y(DNO83)} x2={270} y2={Y(DNO83)} className="p-cons" />
          <T x={272} y={Y(DNO83) + 8} cls="t-sm t-mono">Z−34</T>
          {cyc === "g83" && dna.slice(0, -1).map((z) => <line key={z} x1={xH + d / 2 + 3} y1={r1(Y(z))} x2={xH + d / 2 + 13} y2={r1(Y(z))} className="p-acc" />)}
          <g transform={`rotate(90 ${xH} ${r1(tipY)})`}>
            <Wiertlo id="t83w" x0={xH - 150} xTip={xH} y={r1(tipY)} d={d} lc={130} phi={140} />
          </g>
          <T x={330} y={70} anchor="end" cls="t-sm t-mut">stoper</T>
          <T x={330} y={88} anchor="end" cls="t-mono t-b t-acc">{fmtS(Math.min(tr, tot))}</T>
          <Paski x={20} y={232} w={320} cut={cut} rap={rap} />
        </g>
      )}
    </Fig>
  );
});
