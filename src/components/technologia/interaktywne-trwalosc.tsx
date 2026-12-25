"use client";

import { useId, useState } from "react";
import { type Ctx, Fig, T } from "@/components/fig";
import { KOSZTY, type Koszty, KRAWEDZIE, ksztalt, limitCzesci, naCzesc, optimum, pelne, type Proba, PROBY, type Stale, STALE, trwalosc, wZakresie } from "@/lib/trwalosc";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/* Trwałość ostrza (raport 01–09, 07.L08): części na krawędź, wykres Taylora z zakresem prób, koszt i czas w dwóch panelach, rozrzut krawędzi. Rachunki: lib/trwalosc.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 1) => x.toFixed(d).replace(".", ",").replace("-", "−");

/* ================= pełne części na krawędź ================= */
export const PartsPerEdge = zPrzykladem(function PartsPerEdge() {
  const id = useId(), [ts0, setTs] = useState(1.5), [stoj, setStoj] = useState(21), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(), czas = play ? Math.min(21, ((t - t0) * 3) % 25) : stoj;
  const X = (v: number) => r1(16 + v * 15.2), w = PROBY.map((p) => { const ts = (ts0 * 200) / p.v; return { ...p, ts, n: pelne(p.T, ts) }; });
  return (
    <Fig id="rcz" title="Ile pełnych części zrobi krawędź" h={236}
      legend={[["acc", "pełne części"], ["bad", "część ponad trwałość"], ["cons", "koniec trwałości"]]}
      caption={<>Przykład z dwóch prób tej samej płytki. Oś pokazuje czas skrawania krawędzi, a nie czas cyklu maszyny.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-t`} n="Czas skrawania jednej części" min={0.5} max={6} step={0.1} v={ts0} set={setTs} txt={`${pl(ts0)} min`} /></div>
        <p className="t83-dna">To czas skrawania jednej części przy 200 m/min. Przy 250 m/min skraca się do {pl((ts0 * 200) / 250, 2)} min.</p>
        <dl className="mht-dl" aria-live={play ? "off" : "polite"}>{w.map((x) => <div key={x.v}><dt>{x.v} m/min</dt><dd><b>{x.n} {x.n === 1 ? "pełna część" : x.n % 10 > 1 && x.n % 10 < 5 && (x.n < 10 || x.n > 20) ? "pełne części" : "pełnych części"}</b>, razem {pl(x.n * x.ts)} z {x.T} min</dd></div>)}</dl>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) { setT0(czas < 21 ? t - czas / 3 : t); setPlay(true); } else { setStoj(czas); setPlay(false); } }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {w.map((x, i) => { const y = 58 + i * 74; return <g key={x.v}>
          <T x={16} y={y - 8} cls="t-sm t-b">{x.v} m/min, krawędź na {x.T} min</T>
          {Array.from({ length: x.n + 1 }, (_, j) => { const a = j * x.ts, b = a + x.ts, gotowa = b <= czas + 1e-9, pelna = j < x.n; return a < 21.6 && <g key={j}>
            <rect x={X(a)} y={y} width={r1(Math.min(b, 21.8) * 15.2 - a * 15.2)} height={30} className={pelna ? (gotowa ? "rtp" : "rtc") : "rtn"} />
            {x.ts * 15.2 > 13 && pelna && <T x={r1((X(a) + X(b)) / 2)} y={y + 20} anchor="middle" cls="t-mono t-sm">{j + 1}</T>}</g>; })}
          <line x1={X(x.T)} x2={X(x.T)} y1={y - 6} y2={y + 38} className="p-cons" strokeWidth={2} />
        </g>; })}
        <line x1={16} x2={350} y1={196} y2={196} className="ax" markerEnd={c.a("dim")} />{[0, 5, 10, 15, 20].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={196} y2={200} className="ax" /><T x={X(v)} y={212} anchor="middle" cls="t-tick">{v}</T></g>)}<T x={350} y={229} anchor="end" cls="t-ax">czas skrawania krawędzi, min</T>
        {czas < 21 && <line x1={X(czas)} x2={X(czas)} y1={48} y2={196} className="p-con" strokeDasharray="2 4" />}
      </g>}
    </Fig>
  );
});

/* ================= trzy krzywe i wykres Taylora ================= */
export const TaylorLab = zPrzykladem(function TaylorLab() {
  const id = useId(), [v0, setV] = useState(225), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(), v = play ? Math.round(225 + 85 * Math.sin((t - t0) * 0.9)) : v0;
  const Tv = trwalosc(STALE, v), w = wZakresie(v, ...PROBY), X = (x: number) => r1(44 + x * 11.6), Y = (x: number) => r1(166 - x * 330), LX = (x: number) => r1(52 + Math.log10(x) * 143), LY = (x: number) => r1(388 - (Math.log10(x) - 2) * 232);
  const krz = (T0: number) => Array.from({ length: 121 }, (_, i) => (i / 120) * 1.08).filter((u) => u * T0 <= 25).map((u, i) => `${i ? "L" : "M"}${X(u * T0)} ${Y(0.3 * ksztalt(u))}`).join("");
  const pr = (a: number, b: number) => `M${LX(trwalosc(STALE, a))} ${LY(a)}L${LX(trwalosc(STALE, b))} ${LY(b)}`;
  return (
    <Fig id="rty" title="Od prób do równania Taylora" h={424}
      legend={[["s2", "dwie próby"], ["acc", "model"], ["cons", "kryterium, zakres prób"]]}
      caption={<>U góry krzywe zużycia o poglądowym kształcie, na dole te same wyniki w skali logarytmicznej. Model wyznaczono tylko z dwóch punktów.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={140} max={320} step={1} v={v} set={(x) => { setPlay(false); setV(x); }} txt={`${v} m/min`} /></div>
        <div className="ws-wynik" aria-live={play ? "off" : "polite"}><span>model: T ≈ <b>{pl(Tv)} min</b></span></div>
        <p className="t83-dna">{w ? "Prędkość leży między próbami. Model tylko przybliża wynik." : <><b>Ekstrapolacja.</b> Prób nie robiono przy tej prędkości. Wynik trzeba sprawdzić osobną próbą.</>}</p>
        <dl className="mht-dl"><div><dt>Nachylenie</dt><dd>−m = −{pl(STALE.m, 3)}, prosta opada</dd></div><div><dt>Stała C</dt><dd>{pl(STALE.C)} m/min, odczyt przy T = 1 min</dd></div></dl>
        <div className="ia-akcje"><Odtworz play={play} set={(x) => { if (x) setT0(t); else setV(v); setPlay(x); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <line x1={44} x2={348} y1={166} y2={166} className="ax" markerEnd={c.a("dim")} /><line x1={44} x2={44} y1={166} y2={40} className="ax" markerEnd={c.a("dim")} /><T x={52} y={44} cls="t-ax">VBB, mm</T><T x={348} y={196} anchor="end" cls="t-ax">czas skrawania, min</T>
        {[0, 5, 10, 15, 20, 25].map((x) => <T key={x} x={X(x)} y={180} anchor="middle" cls="t-tick">{x}</T>)}<T x={39} y={Y(0.3) + 4} anchor="end" cls="t-tick">0,30</T>
        <line x1={44} x2={340} y1={Y(0.3)} y2={Y(0.3)} className="p-cons" />
        {PROBY.map((p) => <g key={p.v}><path d={krz(p.T)} className="p-s2" strokeWidth={2} fill="none" /><circle cx={X(p.T)} cy={Y(0.3)} r={4.5} className="rtm" /><T x={X(p.T) - 5} y={Y(0.3) - 8} anchor="end" cls="t-sm">{p.v}</T></g>)}
        <path d={krz(Tv)} className="p-acc" strokeWidth={2} strokeDasharray={w ? undefined : "6 5"} fill="none" />{Tv <= 25 && <circle cx={X(Tv)} cy={Y(0.3)} r={4.5} className="cpo-v" />}

        <rect x={52} y={LY(250)} width={292} height={r1(LY(200) - LY(250))} className="rtz" /><T x={340} y={r1((LY(200) + LY(250)) / 2) + 4} anchor="end" cls="t-sm">zakres prób</T>
        <line x1={52} x2={350} y1={388} y2={388} className="ax" markerEnd={c.a("dim")} /><line x1={52} x2={52} y1={388} y2={218} className="ax" markerEnd={c.a("dim")} /><T x={60} y={222} cls="t-ax">vc, m/min</T><T x={350} y={417} anchor="end" cls="t-ax">trwałość T, min</T>
        {[1, 2, 5, 10, 20, 50, 100].map((x) => <g key={x}><line x1={LX(x)} x2={LX(x)} y1={388} y2={392} className="ax" /><T x={LX(x)} y={403} anchor="middle" cls="t-tick">{x}</T></g>)}{[100, 150, 200, 250, 300, 400].map((x) => <T key={x} x={47} y={LY(x) + 4} anchor="end" cls="t-tick">{x}</T>)}
        <path d={pr(200, 250)} className="p-acc" strokeWidth={2.4} /><path d={pr(140, 200) + pr(250, STALE.C)} className="p-acc" strokeDasharray="6 5" />
        {PROBY.map((p) => <circle key={p.v} cx={LX(p.T)} cy={LY(p.v)} r={4.5} className="rtm" />)}
        <circle cx={LX(1)} cy={LY(STALE.C)} r={4} className="cpo-v" /><T x={66} y={LY(STALE.C) - 7} cls="t-sm">C przy T = 1</T>
        <path d={`M${LX(Tv)} 388V${LY(v)}H52`} className="p-ext" fill="none" /><circle cx={LX(Tv)} cy={LY(v)} r={5} className="cpo-v" />
      </g>}
    </Fig>
  );
});

/** Okrągły koniec osi, np. 2,54 → 3. */
const ladna = (x: number) => { const p = 10 ** Math.floor(Math.log10(x)); return ([1, 1.5, 2, 3, 4, 5, 6, 8].find((q) => q * p >= x) ?? 10) * p; };
/* ================= koszt i czas: dwa panele z jedną osią prędkości ================= */
export function Panele({ c, s, k, v, proby }: { c: Ctx; s: Stale; k: Koszty; v?: number; proby?: [Proba, Proba] | null }) {
  const o = optimum(s, k), pv = proby ? [Math.min(proby[0].v, proby[1].v), Math.max(proby[0].v, proby[1].v)] : null, a = Math.max(1, Math.min(o.ve, pv?.[0] ?? o.ve, v ?? o.ve) * 0.7), b = Math.max(o.vw, pv?.[1] ?? o.vw, v ?? o.vw) * 1.15;
  const X = (x: number) => r1(48 + ((x - a) / (b - a)) * 292), xs = Array.from({ length: 141 }, (_, i) => a + ((b - a) * i) / 140), pkt = xs.map((x) => naCzesc(s, k, x)), kMin = naCzesc(s, k, o.ve).koszt, tMin = naCzesc(s, k, o.vw).czas;
  const krok = [10, 20, 25, 50, 100, 200, 500].find((q) => (b - a) / q <= 6) ?? 1000, dzial = Array.from({ length: 12 }, (_, i) => Math.ceil(a / krok) * krok + i * krok).filter((x) => x <= b);
  const panel = (y0: number, tyt: string, gora: number, f: ((p: (typeof pkt)[0]) => number)[]) => { const Y = (q: number) => r1(y0 - (Math.min(q, gora * 1.2) / gora) * 118), sc = (g: (p: (typeof pkt)[0]) => number, w?: boolean) => { let d = "", pen = false; xs.forEach((x, i) => { const ok = g(pkt[i]) <= gora && (w === undefined || !pv || (x >= pv[0] && x <= pv[1]) === w); if (ok) d += `${pen ? "L" : "M"}${X(x)} ${Y(g(pkt[i]))}`; pen = ok; }); return d; };
    return <g><line x1={48} x2={348} y1={y0} y2={y0} className="ax" markerEnd={c.a("dim")} /><line x1={48} x2={48} y1={y0} y2={y0 - 128} className="ax" markerEnd={c.a("dim")} /><T x={56} y={y0 - 122} cls="t-ax">{tyt}</T>
      {[0.5, 1].map((u) => <T key={u} x={43} y={Y(gora * u) + 4} anchor="end" cls="t-tick">{pl(gora * u, gora < 3 ? 2 : 1)}</T>)}
      <path d={sc(f[1])} className="p-s2" fill="none" /><path d={sc(f[2])} className="p-bad" fill="none" />{pv ? <><path d={sc(f[0], true)} className="p-acc" strokeWidth={3} fill="none" /><path d={sc(f[0], false)} className="p-acc" strokeDasharray="6 5" fill="none" /></> : <path d={sc(f[0])} className="p-acc" strokeWidth={2.4} fill="none" />}
      {v !== undefined && f[0](naCzesc(s, k, v)) <= gora && <circle cx={X(v)} cy={Y(f[0](naCzesc(s, k, v)))} r={5} className="zpt" />}</g>; };
  return <g>
    {pv && <rect x={X(pv[0])} y={44} width={r1(X(pv[1]) - X(pv[0]))} height={296} className="rtz" />}
    {panel(172, "koszt części, zł", ladna(kMin * 1.7), [(p) => p.koszt, (p) => p.kMasz, (p) => p.kOst])}
    {panel(340, "czas na część, min", ladna(tMin * 1.7), [(p) => p.czas, (p) => p.ts, (p) => p.wym])}
    {([["ve", o.ve, 172, X(o.ve) > 280 ? "end" : "start"], ["vw", o.vw, 340, X(o.vw) > 280 ? "end" : "start"]] as const).map(([n, x, y, an]) => <g key={n}><line x1={X(x)} x2={X(x)} y1={y} y2={y - 108} className="p-cons" /><T x={X(x) + (an === "end" ? -4 : 4)} y={y - 99} anchor={an} cls="t-sm t-b">{n} {Math.round(x)}</T></g>)}
    {v !== undefined && <line x1={X(v)} x2={X(v)} y1={60} y2={340} className="p-ext" />}
    {dzial.map((x) => <T key={x} x={X(x)} y={355} anchor="middle" cls="t-tick">{x}</T>)}<T x={348} y={371} anchor="end" cls="t-ax">prędkość skrawania, m/min</T>
  </g>;
}
export const LEG_KOSZT: ["acc" | "s2" | "bad", string][] = [["acc", "razem"], ["s2", "praca maszyny, skrawanie"], ["bad", "krawędź, wymiana"]];
export const CostPanels = zPrzykladem(function CostPanels() {
  const id = useId(), [v, setV] = useState(225), [Kn, setKn] = useState(KOSZTY.Kn), [st, setSt] = useState(KOSZTY.stawka), k = { ...KOSZTY, Kn, stawka: st }, o = optimum(STALE, k), p = naCzesc(STALE, k, v), w = wZakresie(v, ...PROBY);
  return (
    <Fig id="rko" title="Koszt i czas jednej części" h={378} legend={LEG_KOSZT}
      caption={<>Pas to zakres prób 200–250 m/min, poza nim linia jest przerywana. Przykład nie określa dopuszczalnej nastawy obrabiarki.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-v`} n="Prędkość skrawania" sym="v_c" min={150} max={300} step={1} v={v} set={setV} txt={`${v} m/min`} /><Suwak id={`${id}-k`} n="Koszt krawędzi" min={2} max={40} step={1} v={Kn} set={setKn} txt={`${Kn} zł`} /><Suwak id={`${id}-s`} n="Stawka maszyny" min={60} max={360} step={10} v={st} set={setSt} txt={`${st} zł/h`} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl" aria-live="polite"><div><dt>Przy {v} m/min</dt><dd><b>{pl(p.koszt, 2)} zł</b> i <b>{pl(p.czas, 2)} min</b> na część</dd></div><div><dt>Najtaniej</dt><dd>ok. {Math.round(o.ve)} m/min, T ≈ {pl(o.Te)} min</dd></div><div><dt>Najszybciej</dt><dd>ok. {Math.round(o.vw)} m/min, T ≈ {pl(o.Tw)} min{!wZakresie(o.vw, ...PROBY) && ", poza zakresem prób"}</dd></div></dl>
        <p className="t83-dna">{w ? "Prędkość leży w zakresie prób." : <><b>Ekstrapolacja.</b> Tej prędkości nie sprawdzono w próbach.</>} Stawka {st} zł/h to {pl(st / 60, 2)} zł/min.</p>
      </div>}>
      {(c) => <Panele c={c} s={STALE} k={k} v={v} proby={PROBY} />}
    </Fig>
  );
});

/* ================= rozrzut krawędzi ================= */
export const EdgeScatter = zPrzykladem(function EdgeScatter() {
  const id = useId(), [lim, setLim] = useState(12), ts = KOSZTY.ts0, w = limitCzesci(lim, ts), sr = KRAWEDZIE.reduce((a, b) => a + b, 0) / KRAWEDZIE.length, X = (v: number) => r1(40 + v * 12.6);
  return (
    <Fig id="rro" title="Osiem krawędzi i jeden limit" h={268}
      legend={[["acc", "czas do kryterium"], ["bad", "praca po kryterium"], ["cons", "wymiana po limicie"]]}
      caption={<>Dane przykładowe dla ośmiu krawędzi tej samej partii, część trwa 1,5 min skrawania. Średnia to {pl(sr)} min.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows"><Suwak id={`${id}-l`} n="Limit części na krawędź" min={8} max={15} step={1} v={lim} set={setLim} txt={`${lim} części`} /></div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>po kryterium pracuje <b>{w.po} z 8</b> krawędzi</span></div>
        <p className="t83-dna">{w.po === 0 ? `W tej próbie żadna krawędź nie przekracza kryterium, ale następna może być słabsza. Potrzebny jest margines i dalsza kontrola. Niewykorzystane zostaje ok. ${Math.round(w.niewykorzystane * 100)}% czasu.` : lim * ts <= sr ? "Limit wygląda dobrze przy średniej, ale słabsze krawędzie już go nie wytrzymują." : "Limit jest wyższy od średniej trwałości. Większość krawędzi kończy pracę po kryterium."}</p>
        <Przyciski label="Przykładowe limity" v={String(lim)} set={(x) => setLim(Number(x))} items={[["12", "ze średniej: 12"], ["10", "najsłabsza z ośmiu: 10"]]} />
      </div>}>
      {(c) => <g>
        {KRAWEDZIE.map((T0, i) => { const y = 46 + i * 22; return <g key={i}><T x={34} y={y + 12} anchor="end" cls="t-tick">{i + 1}</T><rect x={X(0)} y={y} width={r1(T0 * 12.6)} height={15} className="rtp" /><T x={X(0) + 6} y={y + 12} cls="t-mono t-sm">{pl(T0)}</T>{w.t > T0 && <rect x={X(T0)} y={y} width={r1((w.t - T0) * 12.6)} height={15} className="rtn" />}</g>; })}
        <line x1={X(w.t)} x2={X(w.t)} y1={40} y2={224} className="p-cons" strokeWidth={2} />
        <line x1={40} x2={350} y1={224} y2={224} className="ax" markerEnd={c.a("dim")} />{[0, 5, 10, 15, 20].map((v) => <T key={v} x={X(v)} y={240} anchor="middle" cls="t-tick">{v}</T>)}<T x={350} y={258} anchor="end" cls="t-ax">czas skrawania, min</T>
      </g>}
    </Fig>
  );
});
