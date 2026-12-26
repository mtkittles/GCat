"use client";
/* Rysunek kalkulatora czasu: oś cyklu z zabiegami po kolei i składniki czasu na sztukę. */
import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { Odtworz, Suwak, useClock } from "@/components/sterowanie";
import { czas, type Plan, type Suma } from "@/lib/czas-cyklu";

const r1 = (x: number) => Math.round(x * 10) / 10;
const X0 = 14, SZER = 332, PARTIE = [1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000];
type Czesc = { od: number; t: number; i: number; k: "wym" | "g" | "s" | "i" };
const CO: Record<Czesc["k"], string> = { wym: "wymiana narzędzia", g: "skrawanie", s: "ruch szybki", i: "czynność bez posuwu" };
const KLASA: Record<Czesc["k"], string> = { wym: "holder", g: "p-fill-cut", s: "p-fill-rap", i: "p-fill-s2" };

export default function OsCzasu({ s, plan, nazwa, setN }: { s: Suma; plan: Plan; nazwa: (i: number) => string; setN: (n: number) => void }) {
  const id = useId(), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const cz = s.zab.flatMap(({ w, tw }, i) => ([["wym", tw], ["g", w.tg], ["s", w.ts], ["i", w.ti]] as [Czesc["k"], number][]).filter(([, d]) => d > 0).map(([k, d]) => ({ k, t: d, i }))).reduce<Czesc[]>((a, x) => [...a, { ...x, od: a.length ? a[a.length - 1].od + a[a.length - 1].t : 0 }], []);
  const X = (v: number) => r1(X0 + (s.cykl ? v / s.cykl : 0) * SZER), teraz = play ? (((t - t0) / 10) % 1) * s.cykl : 0, akt = play ? cz.find((c) => teraz < c.od + c.t) ?? cz[cz.length - 1] : null;
  const N = plan.sztuka.N, n = s.norma, wier: [string, number, string][] = [["skrawanie", s.tg, "p-fill-cut"], ["reszta cyklu", s.cykl - s.tg, "p-fill-rap"], ["mocowanie", plan.sztuka.tm, "holder"], ["uzupełniający", n.tu * 60, "p-fill-s2"], ["ustawienie", n.ust * 60, "p-fill-s3"]], top = Math.max(...wier.map((w) => w[1]), 1e-9);
  const iN = PARTIE.reduce((b, v, i) => (Math.abs(Math.log(v / N)) < Math.abs(Math.log(PARTIE[b] / N)) ? i : b), 0);
  return (
    <Fig bezOpisow id="kco" title="Z czego składa się czas sztuki" h={262} legend={[["cut", "ruch z posuwem, skrawanie"], ["rap", "ruch szybki i reszta cyklu"], ["s2", "czas uzupełniający"], ["s3", "ustawienie na sztukę"]]}
      caption={<>Górny pas to jeden cykl, zabiegi po kolei. Szare odcinki to wymiany narzędzi. Niżej składniki czasu na sztukę.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-n`} n="Sztuk w partii" min={0} max={PARTIE.length - 1} step={1} v={iN} set={(i) => setN(PARTIE[i])} txt={`${N} szt.`} /></div>
        <div className="ia-akcje"><Odtworz play={play} disabled={!s.cykl} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {() => <g ref={ref}>
        <T x={X0} y={20} cls="t-sm t-b">{akt ? `${akt.i + 1}. ${nazwa(akt.i).length > 26 ? `${nazwa(akt.i).slice(0, 25)}…` : nazwa(akt.i)}` : "cykl"}</T><T x={X0 + SZER} y={20} anchor="end" cls="t-sm t-mut">{akt ? CO[akt.k] : czas(s.cykl)}</T>
        <rect x={X0} y={44} width={SZER} height={30} className="panel-bg" />
        {cz.map((c, j) => <rect key={j} x={X(c.od)} y={44} width={Math.max(0.6, r1((c.t / s.cykl) * SZER))} height={30} className={KLASA[c.k]} strokeWidth={0.6} />)}
        {s.zab.map(({ t: d }, i) => { const od = s.zab.slice(0, i).reduce((a, x) => a + x.t, 0), w = (d / s.cykl) * SZER; return <g key={i}><line x1={X(od)} x2={X(od)} y1={40} y2={78} className="p-ext" />{w >= (i < 9 ? 10 : 16) && <T x={X(od + d / 2)} y={38} anchor="middle" cls="t-sm t-mono">{i + 1}</T>}</g>; })}
        {play && <line x1={X(teraz)} x2={X(teraz)} y1={40} y2={82} className="p-acc" strokeWidth={2.4} />}
        <T x={X0} y={108} cls="t-sm t-b">czas na sztukę</T><T x={X0 + SZER} y={108} anchor="end" cls="t-sm t-b">{czas(n.tk * 60)}</T>
        {wier.map(([l, v, k], i) => <g key={l}><T x={X0} y={r1(134 + i * 27)} cls="t-sm">{l}</T><rect x={112} y={r1(121 + i * 27)} width={r1((v / top) * 158)} height={17} className={k} strokeWidth={0.8} /><line x1={112} x2={112} y1={r1(119 + i * 27)} y2={r1(140 + i * 27)} className="ax" /><T x={X0 + SZER} y={r1(134 + i * 27)} anchor="end" cls="t-sm t-mono">{czas(v)}</T></g>)}
      </g>}
    </Fig>
  );
}
