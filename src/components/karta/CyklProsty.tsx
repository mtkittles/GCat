"use client";

import { useMemo, useState } from "react";
import { Fig, mapper, Step } from "@/components/fig";
import { Noz } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, useClock, zPrzykladem } from "@/components/sterowanie";
import { PROSTE, programProsty, startProsty, type KluczProsty } from "@/lib/cykle-proste";
import { nowyMaterial, ruchy, sciezkaMaterialu, stany, wTrakcie, type Ruch } from "@/lib/material-toczenia";
import { simHref } from "@/lib/simLink";

/* Karta G90 G92 G94 (tokarka): jeden blok to cztery ruchy. Ruchy z parsera, programy w lib/cykle-proste.ts. */
const m = mapper([-46, 12, -2, 34], [8, 8, 344, 212]), zn = (v: number) => String(+v.toFixed(2)).replace(".", ",").replace("-", "−");
/** pręt, a przy gwincie pręt z rowkiem wybiegowym ⌀26 od Z−20 do Z−25 */
const surowka = (pret: number, rowek: boolean) => (z: number) => (z > 0 ? 0 : rowek && z < -20 && z > -25 ? 13 : pret / 2);
function dane(k: KluczProsty) {
  const p = PROSTE[k], r = ruchy(programProsty(p), p.bloki[0], p.bloki[p.bloki.length - 1]), s = nowyMaterial(-46, 2, surowka(p.pret, k === "gwint"));
  return { p, r, s: k === "gwint" ? r.map(() => s).concat(s) : stany(s, r) };
}
function opis(k: KluczProsty, r: Ruch[]): [string, string][] {
  const [a, b, c, d] = r;
  if (k === "czolo") return [["szybki dojazd", `na Z${zn(a.do.z)}`], ["skrawanie", `do X${zn(b.do.x)}`], ["wyjście z posuwem", `na Z${zn(c.do.z)}`], ["szybki powrót", `na X${zn(d.do.x)}`]];
  return [["szybki dojazd", `na X${zn(a.do.x)}`], [k === "gwint" ? "przejście gwintu" : "skrawanie", `do Z${zn(b.do.z)}${b.od.x !== b.do.x ? `, X rośnie do ${zn(b.do.x)}` : ""}`], [k === "gwint" ? "szybkie wyjście" : "wyjście z posuwem", `na X${zn(c.do.x)}`], ["szybki powrót", `na Z${zn(d.do.z)}`]];
}
function Cykl() {
  const [kl, setKl] = useState<KluczProsty>("wzdluz"), [nr, setNr] = useState(0), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const { p, r, s } = useMemo(() => dane(kl), [kl]), czasy = r.map((x) => Math.max(0.35, Math.hypot(x.do.z - x.od.z, (x.do.x - x.od.x) / 2) / (x.roboczy ? 20 : 45)));
  let u = play ? (t - t0) % (czasy.reduce((a, b) => a + b, 0) + 1) : 0, i = 0;
  while (play && i < r.length - 1 && u >= czasy[i]) { u -= czasy[i]; i++; }
  const blok = play ? Math.floor(i / 4) : nr, cztery = r.slice(blok * 4, blok * 4 + 4), f = Math.min(1, u / czasy[i]), noz = { x: r[i].od.x + (r[i].do.x - r[i].od.x) * f, z: r[i].od.z + (r[i].do.z - r[i].od.z) * f };
  const mat = play ? (kl === "gwint" ? s[0] : wTrakcie(s[i], r[i], f)) : s[blok * 4], ruch = opis(kl, cztery);
  return (
    <Fig id="g90cy" code="G90" title="Jeden blok, cztery ruchy" h={226} legend={[["rap", "ruch szybki"], ["cut", "ruch z posuwem"], "walek"]}
      znak="uproszczony" znakOpis="Górna połowa przedmiotu, przed wykonaniem wybranego bloku. Przy gwincie widać tylko tor noża, bez zarysu zwojów. Średnice i liczba przejść są przykładem."
      caption={<>Wybierz cykl, a potem blok. Numery na rysunku to kolejne ruchy noża w jednym bloku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cykl" radio v={kl} set={(v) => { setKl(v as KluczProsty); setNr(0); setPlay(false); }} items={(Object.keys(PROSTE) as KluczProsty[]).map((x) => [x, PROSTE[x].nazwa] as const)} />
        <ol className="kg-prog is-bloki" aria-label="Bloki cyklu">
          <li className="kg-start"><span className="kg-nr" aria-hidden>A</span><code>{startProsty(p)}</code><small>punkt początkowy</small></li>
          {p.bloki.map((b, j) => <li key={b} className={j === blok ? "is-on" : undefined}><button type="button" aria-pressed={j === blok} onClick={() => { setNr(j); setPlay(false); }}><span className="kg-nr" aria-hidden>{j + 1}</span><code>{b}</code><small>przejście {j + 1}</small></button></li>)}
        </ol>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setNr(blok); setPlay(v); }} /><Przywroc /><a className="ia-play" href={simHref({ src: programProsty(p), mode: "lathe", name: p.nazwa })}>Cały program w symulatorze</a></div>
        <dl className="mht-dl">{ruch.map(([n, x], j) => <div key={j}><dt>{j + 1}. {n}</dt><dd>{play && i % 4 === j ? <b>{x}</b> : x}</dd></div>)}</dl>
        <p className="t83-dna" aria-live={play ? "off" : "polite"}>{p.modalne}</p>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={sciezkaMaterialu(mat, m.X, m.Y)} className="walek" /><path d={sciezkaMaterialu(mat, m.X, m.Y)} className="p-con" style={{ fill: "none" }} />
        <line x1={m.X(-46)} x2={352} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {cztery.map((x, j) => (!play || blok * 4 + j <= i) && <line key={j} x1={m.X(x.od.z)} y1={m.Y(x.od.x / 2)} x2={m.X(play && blok * 4 + j === i ? noz.z : x.do.z)} y2={m.Y((play && blok * 4 + j === i ? noz.x : x.do.x) / 2)} className={x.roboczy ? "p-cut" : "p-rap"} markerEnd={play ? undefined : c.a(x.roboczy ? "cut" : "rap")} />)}
        {!play && cztery.map((x, j) => { const zx = (x.od.z + x.do.z) / 2, q = (x.od.x + x.do.x) / 4, pion = Math.abs(x.od.z - x.do.z) < 0.01; return <Step key={j} x={m.X(zx) + (pion ? (x.od.z > -1 ? 12 : -12) : 0)} y={m.Y(q) + (pion ? 0 : j === 1 ? 12 : -11)} n={j + 1} />; })}
        {play && <Noz typ={kl === "gwint" ? "gwint" : "zgrubny"} tip={[m.X(noz.z), m.Y(noz.x / 2)]} s={m.u} dl={9} kraw={r[i].roboczy ? 1 : 0} />}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Cykl);
