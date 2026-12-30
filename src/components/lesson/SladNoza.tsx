"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { katPomocniczy, OSTRZA, ostrzeNad, powierzchnia, slad, type OstrzeId } from "@/lib/slad-noza";

/* Lekcja T2.3: ślad naroża i krawędzi pomocniczej przy posuwie na obrót. Rachunek: lib/slad-noza.ts. */
const W = 1.2, K = 280, V = K * 8, X0 = 12, Y0 = 186, TOP = 16, DOL = 246, OBR = 2;
const r1 = (x: number) => Math.round(x * 10) / 10, pl = (x: number, n = 1) => x.toFixed(n).replace(".", ",");
const X = (z: number) => r1(X0 + z * K), Y = (h: number) => r1(Math.max(TOP, Y0 - h * V));
const START = 1.1, KONIEC = 0.12;
const XS = Array.from({ length: 301 }, (_, i) => (i * W) / 300);

function Slad() {
  const id = useId(), [noz, setNoz] = useState<OstrzeId>("cnmg"), [re, setRe] = useState("0.8"), [f, setF] = useState(0.3);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const r = Number(re), kp = katPomocniczy(OSTRZA[noz]), s = slad(f, r, kp), um = (mm: number) => `${pl(mm * 1000)} µm`;
  // położenie noża po kolejnych obrotach; bez ruchu: tyle obrotów, żeby po prawej było widać gotową powierzchnię
  const caly = Math.floor((START - KONIEC) / f), stoi = Math.max(1, Math.floor((START - 0.42) / f)), nr = play ? Math.min(caly, Math.floor((t - t0) * OBR) % (caly + 3)) : stoi, p = START - nr * f;
  const poz = Array.from({ length: Math.ceil((W + 0.6 - p) / f) + 1 }, (_, i) => p + i * f), h = XS.map((x) => powierzchnia(x, poz, r, kp));
  const profil = XS.map((x, i) => `${i ? "L" : "M"}${X(x)} ${Y(h[i])}`).join("");
  // zarys ostrza w położeniu p: naroże do kąta krawędzi pomocniczej, dalej prosta
  const hMax = (Y0 - TOP) / V, xs = r * Math.sin((kp * Math.PI) / 180), zar = (a: number, b: number) => Array.from({ length: 41 }, (_, i) => a + ((b - a) * i) / 40).filter((x) => ostrzeNad(x, r, kp) <= hMax + 1e-9).map((x): [number, number] => [X(p + x), Y(ostrzeNad(x, r, kp))]);
  const lewo = -Math.sqrt(Math.max(0, 2 * r * hMax - hMax * hMax)), prawoN = Math.min(xs, -lewo), koniecP = xs + (hMax - ostrzeNad(xs, r, kp)) / Math.tan((kp * Math.PI) / 180);
  const naroze = zar(lewo, prawoN), pomoc = koniecP > xs ? zar(xs, koniecP) : [], d = (q: [number, number][]) => q.map(([a, b], i) => `${i ? "L" : "M"}${a} ${b}`).join("");
  const rtPx = s.rt * V, xR = 344;
  return (
    <Fig id="t23sl" code="Rt" title="Ślad noża po każdym obrocie" h={254} legend={[["acc", "naroże"], ["s2", "krawędź pomocnicza"], "walek", "noz"]}
      znak="uproszczony" znakOpis="Wysokość jest powiększona 8 razy w stosunku do długości, dlatego naroże nie wygląda jak łuk okręgu. Rachunek pomija zużycie, drgania, narost i odkształcenie materiału."
      caption={<>Powierzchnia wałka w dużym powiększeniu. Po każdym obrocie nóż jest o jeden posuw bliżej uchwytu i zostawia następny rowek.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Nóż" v={noz} set={(k) => { setNoz(k as OstrzeId); setT0(t); }} items={[["cnmg", OSTRZA.cnmg.nazwa], ["vbmt", OSTRZA.vbmt.nazwa]]} />
        <Przyciski label="Promień naroża" sym="r_ε" v={re} set={(k) => { setRe(k); setT0(t); }} items={[["0.4", "0,4 mm"], ["0.8", "0,8 mm"], ["1.2", "1,2 mm"]]} />
        <div className="ws-rows"><Suwak id={`${id}-f`} n="Posuw" sym="f" min={0.05} max={0.4} step={0.01} v={f} set={(v) => { setF(v); setT0(t); }} txt={`${pl(f, 2)} mm/obr`} /></div>
        <dl className="mht-dl">
          <div><dt>Rt z kształtu ostrza</dt><dd><b>{um(s.rt)}</b></dd></div>
          <div><dt>Rt ze wzoru</dt><dd>{um(s.wzor)}</dd></div>
          <div><dt>Ra z kształtu ostrza</dt><dd>{um(s.ra)}</dd></div>
          <div><dt>Samo naroże tworzy ślad do</dt><dd>{pl(s.graniczny, 2)} mm/obr</dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{s.pomocnicza ? "Śladu dotyka też krawędź pomocnicza. Ścina część grzbietów, więc nierówności są niższe, niż wynika ze wzoru."
          : "Powierzchnię tworzy samo naroże. Wzór i kształt ostrza dają prawie ten sam wynik."}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`${profil}V${DOL}H${X(0)}Z`} className="walek" />
        <path d={profil} className="p-con" fill="none" />
        <path d={`${d([...naroze, ...pomoc])}Z`} className="noz-pl" style={{ stroke: "none" }} opacity={0.9} />
        <path d={d(naroze)} className="p-acc thick" fill="none" />
        {pomoc.length > 1 && <path d={d(pomoc)} className="p-s2" fill="none" />}
        <T x={X(p)} y={TOP + 22} anchor="middle" cls="t-sm">nóż</T>
        {/* posuw: odległość dna dwóch ostatnich rowków */}
        {p + f <= W && <><line x1={X(p)} x2={X(p)} y1={Y0 + 3} y2={Y0 + 26} className="p-ext" /><line x1={X(p + f)} x2={X(p + f)} y1={Y0 + 3} y2={Y0 + 26} className="p-ext" /><Dim c={c} x1={X(p)} y1={Y0 + 22} x2={X(p + f)} y2={Y0 + 22} label="f" lside={1} /></>}
        {rtPx >= 5 && <><line x1={X(p + f / 2)} x2={xR + 8} y1={Y(s.rt)} y2={Y(s.rt)} className="p-cons" /><line x1={X(p + f)} x2={xR + 8} y1={Y0} y2={Y0} className="p-cons" />
          {rtPx >= 22 ? <Dim c={c} x1={xR} y1={Y0} x2={xR} y2={Y(s.rt)} label="Rt" lside={-1} /> : <T x={xR} y={Y(s.rt) - 5} anchor="middle" cls="t-mono t-sm">Rt</T>}</>}
        <T x={X(0) + 4} y={DOL - 6} cls="t-sm t-mut">w stronę uchwytu</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Slad);
