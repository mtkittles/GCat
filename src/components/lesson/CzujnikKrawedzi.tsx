"use client";

import { useId, useState } from "react";
import { Dim, Fig, Pt, T } from "@/components/fig";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { Lapka } from "@/components/technologia/cwiczenie-odczytu";
import { POMIAR, pomiar, type Krawedz } from "@/lib/czujnik-krawedzi";

/* Lekcja F0.3: dosuwanie czujnika do krawędzi z czterech stron i znak promienia. Rachunek: lib/czujnik-krawedzi.ts. */
const MAX = 15, K = 2.5, X0 = 80, Y0 = 192;                              // px na mm, punkt W na rysunku
const X = (x: number) => X0 + x * K, Y = (y: number) => Y0 - y * K;
const pl = (v: number) => String(Math.abs(v)).replace(".", ","), zn = (v: number) => (v < 0 ? "−" : "") + pl(v);
const SKAD: Record<Krawedz, string> = { lewa: "od lewej", prawa: "od prawej", przednia: "od przodu", tylna: "od tyłu" };

function Czujnik() {
  const id = useId(), [k, setK] = useState<Krawedz>("lewa"), [d, setD] = useState(8);
  const p = pomiar(k, d), r = POMIAR.d / 2, styk = d === 0, z = p.znak;
  // oś czujnika w układzie przedmiotu
  const s = p.odczyt - p.w, cx = p.os === "X" ? s : POMIAR.dl / 2, cy = p.os === "X" ? POMIAR.szer / 2 : s;
  const wyb = (q: string) => { setK(q as Krawedz); setD(8); };
  const ogr = (v: number) => setD(Math.min(MAX, Math.max(0, Math.round(v * 2) / 2)));
  return (
    <Fig id="f03edge" code="G54" title="Czujnik krawędziowy przy krawędzi płytki" h={262} legend={["dim", "plyta"]}
      znak="uproszczony" znakOpis="Pomiar ręczny czujnikiem walcowym. Cykl sondy pomiarowej uwzględnia promień końcówki sam."
      caption={<>Odczyt maszynowy dotyczy osi czujnika. Krawędź leży o promień dalej, dlatego przy dotyku od lewej i od przodu promień dodajesz, a od prawej i od tyłu odejmujesz.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Krawędź" v={k} set={wyb} items={[["lewa", "lewa"], ["prawa", "prawa"], ["przednia", "przednia"], ["tylna", "tylna"]]} />
        <div className="ws-rows"><Suwak id={`${id}-d`} n="Odstęp czujnika od krawędzi" min={0} max={MAX} step={0.5} v={d} set={setD} txt={`${pl(d)} mm`} /></div>
        <dl className="mht-dl">
          <div><dt>Odczyt maszynowy</dt><dd>{p.os}{zn(p.odczyt)}</dd></div>
          <div><dt>Krawędź</dt><dd>{styk ? <b>{zn(p.odczyt)} {z > 0 ? "+" : "−"} {r} = {zn(p.krawedz)}</b> : "dosuń czujnik do styku"}</dd></div>
          <div><dt>Do rejestru G54</dt><dd>{!styk ? "po styku" : p.doW ? <b>{zn(p.krawedz)} − {p.doW} = {p.os}{zn(p.w)}</b> : <b>{p.os}{zn(p.w)}</b>}</dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{!styk ? "Czujnik nie dotyka jeszcze krawędzi, więc odczyt nie nadaje się do obliczeń."
          : `Czujnik dotyka krawędzi ${SKAD[k]}. Promień ${r} mm ${z > 0 ? "dodajesz" : "odejmujesz"}.${p.doW ? ` Punkt W leży na przeciwległej krawędzi, więc odejmujesz jeszcze wymiar płytki ${p.doW} mm.` : ""}`}</p>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => <g>
        <rect x={X(0)} y={Y(POMIAR.szer)} width={POMIAR.dl * K} height={POMIAR.szer * K} className="p-con plyta" />
        <T x={X(40)} y={Y(25) + 4} anchor="middle" cls="t-b">płytka {POMIAR.dl} × {POMIAR.szer}</T>
        {/* krawędź, której dotyka czujnik */}
        <line x1={X(p.os === "X" ? p.doW : 0)} x2={X(p.os === "X" ? p.doW : POMIAR.dl)} y1={Y(p.os === "X" ? 0 : p.doW)} y2={Y(p.os === "X" ? POMIAR.szer : p.doW)} className="p-acc thick" />
        <circle cx={X(cx)} cy={Y(cy)} r={r * K} className="probe" style={styk ? { stroke: "var(--accent)", strokeWidth: 2 } : undefined} />
        <circle cx={X(cx)} cy={Y(cy)} r={2.2} className="pt" />
        {p.os === "X"
          ? <Dim c={c} x1={X(cx)} y1={Y(cy)} x2={X(p.doW)} y2={Y(cy)} off={-z * (r * K + 14)} label={styk ? "" : pl(r + d)} lside={z > 0 ? -1 : 1} cls="t-mono t-acc t-b" />
          : <Dim c={c} x1={X(cx)} y1={Y(cy)} x2={X(cx)} y2={Y(p.doW)} off={r * K + 14} label={styk ? "" : pl(r + d)} lside={1} cls="t-mono t-acc t-b" />}
        {styk && (p.os === "X"
          ? <T x={X(cx) - z * 6} y={Y(cy) - r * K - 10} anchor={z > 0 ? "end" : "start"} cls="t-mono t-acc t-b">r = {r}</T>
          : <T x={X(cx) + z * (r * K + 20)} y={Y(cy) - z * 2 + 4} anchor={z > 0 ? "start" : "end"} cls="t-mono t-acc t-b">r = {r}</T>)}
        <Pt x={X(0)} y={Y(0)} label="W" pos="sw" cls="t-acc t-b" dot="pt-acc" />
        <g><line x1={14} y1={250} x2={38} y2={250} className="p-dim" markerEnd={c.a("dim")} /><T x={42} y={254} cls="t-sm t-mono">+X</T>
          <line x1={14} y1={250} x2={14} y2={226} className="p-dim" markerEnd={c.a("dim")} /><T x={20} y={230} cls="t-sm t-mono">+Y</T></g>
        <Lapka x={X(cx) - 26} y={Y(cy) - 26} w={52} h={52} start={d} pion={p.os === "Y"} rusz={(dx, dy, v0) => ogr(v0 - (z * (p.os === "X" ? dx : -dy)) / K)} />
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Czujnik);
