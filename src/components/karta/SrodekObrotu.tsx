"use client";

import { useId, useState } from "react";
import { Fig, Grid, mapper, Pt, T } from "@/components/fig";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { LapkaXY } from "@/components/technologia/cwiczenie-odczytu";
import { blokG68, OBROT_G68, obroc, ROWEK_G68, srodekG68, ZAKRES_G68, type XY } from "@/lib/obrot-g68";

/* Karta G68 G69: środek i kąt obrotu, skutek pominięcia X i Y. Rachunek: lib/obrot-g68.ts. */
const Z: [number, number, number, number] = [-36, 66, -36, 66], m = mapper(Z, [8, 6, 344, 300]), RUCH = 1.8;
const pl = (v: number) => String(Math.round(v * 10) / 10 || 0).replace(".", ",").replace("-", "−");
const pts = (a: readonly XY[]) => a.map(([x, y]) => `${m.X(x).toFixed(1)},${m.Y(y).toFixed(1)}`).join(" ");
const wZakresie = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, Math.round(v)));

function Srodek() {
  const id = useId(), [o, setO] = useState(OBROT_G68), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const s = srodekG68(o), ustaw = (p: XY) => setO((q) => (q.jawny ? { ...q, srodek: p } : { ...q, narz: p }));
  // ruch: układ obraca się od 0 do R; bez ruchu widać położenie końcowe
  const kat = play ? o.R * Math.min(1, ((t - t0) % (RUCH + 1)) / RUCH) : o.R;
  const rowek = ROWEK_G68.map((p) => obroc(p, s, kat)), pocz = obroc(ROWEK_G68[0], s, o.R);
  const przyW = Math.abs(s[0]) < 12 && s[1] > -4 && s[1] < 12;   // napis pod punktem zasłoniłby literę W
  const naKole = (r: number, a: number): XY => [s[0] + r * Math.cos((a * Math.PI) / 180), s[1] + r * Math.sin((a * Math.PI) / 180)];
  const [lx, ly] = [m.X(naKole(11, 0)[0]), m.Y(naKole(11, 0)[1])], [kx, ky] = [m.X(naKole(11, kat)[0]), m.Y(naKole(11, kat)[1])];
  return (
    <Fig id="g68s" code="G68" title="Środek obrotu układu" h={312}
      legend={[["cut", "rowek po obrocie"], ["cons", "rowek bez obrotu"], ["acc", "środek i kąt obrotu"]]}
      znak="przykład" znakOpis="Rowek z programu karty (X15.–X35.) z dodanym odcinkiem w Y. Widok z góry, płaszczyzna G17, układ G54."
      caption={<>Przeciągnij środek obrotu. Bloki rowka w programie się nie zmieniają, a jego położenie na przedmiocie tak.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Zapis w bloku G68" radio v={o.jawny ? "xy" : "bez"} set={(k) => setO((q) => ({ ...q, jawny: k === "xy" }))} items={[["xy", "z X i Y"], ["bez", "bez X i Y"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-r`} n="Kąt obrotu" sym="R" min={ZAKRES_G68.R[0]} max={ZAKRES_G68.R[1]} step={5} v={o.R} set={(R) => setO((q) => ({ ...q, R }))} txt={`${o.R}°`} />
          <Suwak id={`${id}-x`} n={o.jawny ? "Środek obrotu" : "Położenie narzędzia"} sym="X" min={ZAKRES_G68.x[0]} max={ZAKRES_G68.x[1]} step={1} v={s[0]} set={(x) => ustaw([x, s[1]])} txt={`${pl(s[0])} mm`} />
          <Suwak id={`${id}-y`} n={o.jawny ? "Środek obrotu" : "Położenie narzędzia"} sym="Y" min={ZAKRES_G68.y[0]} max={ZAKRES_G68.y[1]} step={1} v={s[1]} set={(y) => ustaw([s[0], y])} txt={`${pl(s[1])} mm`} />
        </div>
        <dl className="mht-dl">
          <div><dt>Blok</dt><dd><code>{blokG68(o)}</code></dd></div>
          <div><dt>Początek rowka</dt><dd><code>X15. Y0.</code> w programie, <b>{`X${pl(pocz[0])} Y${pl(pocz[1])}`}</b> w układzie G54</dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{o.R === 0 ? "Przy kącie 0° położenie środka nie ma znaczenia."
          : o.jawny ? "Środek obrotu podaje blok G68. Położenie narzędzia przed tym blokiem nie ma znaczenia."
          : "Blok nie podaje środka, więc sterowanie Fanuc przyjmuje bieżącą pozycję narzędzia. Inny dojazd przed G68 daje rowek w innym miejscu."}</p>
        <div className="ia-akcje"><Odtworz play={play} disabled={o.R === 0} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <Grid m={m} range={Z} c={c} minor={10} major={20} />
        <polyline points={pts(ROWEK_G68)} className="p-cons thick" fill="none" />
        <line x1={m.X(s[0])} y1={m.Y(s[1])} x2={m.X(naKole(20, 0)[0])} y2={m.Y(s[1])} className="p-cons" />
        <line x1={m.X(s[0])} y1={m.Y(s[1])} x2={m.X(naKole(20, kat)[0])} y2={m.Y(naKole(20, kat)[1])} className="p-cons" />
        {kat > 4 && <path d={`M${lx.toFixed(1)} ${ly.toFixed(1)}A${(11 * m.u).toFixed(1)} ${(11 * m.u).toFixed(1)} 0 0 0 ${kx.toFixed(1)} ${ky.toFixed(1)}`} className="p-acc" fill="none" markerEnd={c.a("acc")} />}
        <polyline points={pts(rowek)} className="p-cut thick" fill="none" markerEnd={c.a("cut")} />
        <Pt x={m.X(0)} y={m.Y(0)} label="W" pos="sw" cls="t-b" />
        {!o.jawny && <circle cx={m.X(s[0])} cy={m.Y(s[1])} r={3 * m.u} className="tool" />}
        <circle cx={m.X(s[0])} cy={m.Y(s[1])} r={5} className="pt-acc" />
        <T x={m.X(s[0]) - (przyW ? 9 : 0)} y={m.Y(s[1]) + (przyW ? -10 : o.jawny ? 24 : 26)} anchor={przyW ? "end" : "middle"} cls="t-acc t-b">{o.jawny ? "środek" : "narzędzie"}</T>
        <LapkaXY x={m.X(s[0]) - 24} y={m.Y(s[1]) - 24} w={48} h={48} start={s} rusz={(dx, dy, [x0, y0]) => ustaw([wZakresie(x0 + dx / m.u, ZAKRES_G68.x), wZakresie(y0 - dy / m.u, ZAKRES_G68.y)])} />
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Srodek);
