"use client";

import { useId, useState } from "react";
import { Fig, mapper, Pt, T } from "@/components/fig";
import { Odtworz, Przelaczniki, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { LapkaXY } from "@/components/technologia/cwiczenie-odczytu";
import { adres } from "@/lib/obrot-g68";
import { G52_START, maszyna, PRZEDMIOT, REJESTR, ROWEK_O1001, ZAKRES_G52, type Uklad, type XY } from "@/lib/uklad-lokalny";

/* Karta G52 G53: jedno przesunięcie lokalne w układach G54 i G55. Rachunek: lib/uklad-lokalny.ts. */
const m = mapper([-328, -177, -222, -158], [8, 8, 344, 160]), UKLADY: Uklad[] = ["G54", "G55"], FREZ = 1.2, PRZEJAZD = 0.7;
const pl = (v: number) => String(v).replace("-", "−"), znak = (v: number) => (v < 0 ? `− ${-v}` : `+ ${v}`);
const pts = (a: readonly XY[]) => a.map(([x, y]) => `${m.X(x).toFixed(1)},${m.Y(y).toFixed(1)}`).join(" ");
const wZakresie = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, Math.round(v)));
/** punkt na torze rowka, k od 0 do 1 (20 mm w X, potem 10 mm w Y) */
const naRowku = (k: number): XY => (k * 30 <= 20 ? [k * 30, 0] : [20, k * 30 - 20]);

function Lokalny() {
  const id = useId(), [u, setU] = useState<Uklad>("G55"), [wl, setWl] = useState(true), [p, setP] = useState<XY>(G52_START);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), g52: XY = wl ? p : [0, 0];
  // ruch: rowek w G54, przejazd, rowek w G55 bez nowego G52
  const q = play ? (t - t0) % (2 * FREZ + PRZEJAZD + 1) : 0, konA = maszyna("G54", g52, [20, 10]), poczB = maszyna("G55", g52, [0, 0]), k2 = Math.min(1, Math.max(0, (q - FREZ) / PRZEJAZD));
  const narz: XY = q < FREZ ? maszyna("G54", g52, naRowku(q / FREZ)) : q < FREZ + PRZEJAZD ? [konA[0] + (poczB[0] - konA[0]) * k2, konA[1] + (poczB[1] - konA[1]) * k2] : maszyna("G55", g52, naRowku(Math.min(1, (q - FREZ - PRZEJAZD) / FREZ)));
  const [mx, my] = maszyna(u, g52, [0, 0]), [rx, ry] = REJESTR[u];
  return (
    <Fig id="g52u" code="G52" title="Jedno przesunięcie w dwóch układach" h={178}
      legend={[["cut", "rowek z podprogramu O1001"], ["acc", "przesunięcie G52"], "plyta"]}
      znak="przykład" znakOpis="Położenia punktów W w układzie maszyny przyjęto do rysunku. Widok z góry, dwa jednakowe przedmioty."
      caption={<>Przeciągnij zero lokalne na jednym przedmiocie. Na drugim przesunie się tak samo, chociaż G52 zapisano tylko raz.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-x`} n="Przesunięcie G52" sym="X" min={ZAKRES_G52.x[0]} max={ZAKRES_G52.x[1]} step={1} v={p[0]} set={(x) => { setP([x, p[1]]); setWl(true); }} txt={`${p[0]} mm`} />
          <Suwak id={`${id}-y`} n="Przesunięcie G52" sym="Y" min={ZAKRES_G52.y[0]} max={ZAKRES_G52.y[1]} step={1} v={p[1]} set={(y) => { setP([p[0], y]); setWl(true); }} txt={`${p[1]} mm`} />
        </div>
        <Przelaczniki label="Układ lokalny" items={[{ n: wl ? "G52 włączone" : "G52 X0. Y0.", opis: "Przesunięcie G52", on: wl, set: setWl }]} />
        <Przyciski label="Początek rowka w układzie maszyny dla" radio v={u} set={(k) => setU(k as Uklad)} items={UKLADY.map((k) => [k, k] as const)} />
        <dl className="mht-dl">
          <div><dt>X: rejestr, G52, program</dt><dd>{`${pl(rx)} ${znak(g52[0])} + 0 = `}<b>{`${pl(mx)} mm`}</b></dd></div>
          <div><dt>Y: rejestr, G52, program</dt><dd>{`${pl(ry)} ${znak(g52[1])} + 0 = `}<b>{`${pl(my)} mm`}</b></dd></div>
          <div><dt>Bloki dla G54</dt><dd><code>G54</code> <code>{`G52 X${adres(g52[0])} Y${adres(g52[1])}`}</code> <code>M98 P1001</code></dd></div>
          <div><dt>Bloki dla G55</dt><dd><code>G55</code> <code>M98 P1001</code></dd></div>
        </dl>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        {UKLADY.map((k) => {
          const [wx, wy] = REJESTR[k], l = maszyna(k, g52, [0, 0]), dl = Math.hypot(g52[0], g52[1]) * m.u, f = dl ? 1 - 7 / dl : 0;
          return <g key={k}>
            <rect x={m.X(wx)} y={m.Y(wy + PRZEDMIOT.y)} width={PRZEDMIOT.x * m.u} height={PRZEDMIOT.y * m.u} className="p-con plyta" />
            <polyline points={pts(ROWEK_O1001.map((r) => maszyna(k, g52, r)))} className="p-cut thick" fill="none" markerEnd={c.a("cut")} />
            {dl > 16 && <line x1={m.X(wx)} y1={m.Y(wy)} x2={m.X(wx + g52[0] * f)} y2={m.Y(wy + g52[1] * f)} className="p-acc" markerEnd={c.a("acc")} />}
            <Pt x={m.X(wx)} y={m.Y(wy)} />
            <T x={m.X(wx) - 2} y={m.Y(wy) + 18} cls={k === u ? "t-b" : "t-mut"}>{`W, ${k}`}</T>
            {wl && <circle cx={m.X(l[0])} cy={m.Y(l[1])} r={4.5} className="pt-acc" />}
            {wl && <LapkaXY x={m.X(l[0]) - 22} y={m.Y(l[1]) - 22} w={44} h={44} start={p} rusz={(dx, dy, [x0, y0]) => setP([wZakresie(x0 + dx / m.u, ZAKRES_G52.x), wZakresie(y0 - dy / m.u, ZAKRES_G52.y)])} />}
          </g>;
        })}
        {play && <circle cx={m.X(narz[0])} cy={m.Y(narz[1])} r={3 * m.u} className="tool" />}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Lokalny);
