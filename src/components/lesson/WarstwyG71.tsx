"use client";

import { useId, useState } from "react";
import { Fig, mapper, Pt, T } from "@/components/fig";
import { Noz, Walek } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { KONTUR, ocena, WALEK, warstwy } from "@/lib/warstwy-g71";

/* Lekcja T5.1: głębokość U i punkt początkowy cyklu a pierwsza warstwa. Rachunek: lib/warstwy-g71.ts. */
const m = mapper([-60, 13, -1, 25], [10, 6, 340, 132]);
const pl = (x: number, n = 1) => x.toFixed(n).replace(".", ","), CZAS = 1.5;
const adres = (v: number) => (Number.isInteger(v) ? `${v}.` : String(v));
const UWAGA = {
  zadana: "Punkt początkowy leży na powierzchni pręta. Pierwsza warstwa ma głębokość z programu, ale nóż dojeżdża bez odstępu od pręta.",
  mniejsza: "Punkt początkowy leży nad prętem, więc pierwsza warstwa jest cieńsza niż U. Następne mają głębokość z programu.",
  powietrze: "Pierwsze przejście przebiega poza materiałem. Program działa, ale cykl trwa dłużej.",
  przeciazona: "Punkt początkowy leży poniżej powierzchni pręta. Pierwsza warstwa jest grubsza niż U i przeciąża ostrze.",
} as const;

function Warstwy() {
  const id = useId(), [U, setU] = useState(2), [x, setX] = useState("42"), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), od0 = () => setT0(t);
  const X = Number(x), w = warstwy(U, X), o = ocena(U, X), zle = o.ocena === "przeciazona", u = play ? ((t - t0) / CZAS) % (w.length + 1) : w.length, nr = Math.floor(u), k = u - nr;
  const teraz = play ? w[nr] : undefined, z = teraz ? WALEK.zStart + (teraz.z - WALEK.zStart) * k : 0;
  return (
    <Fig id="t51wa" code="G71 U" title="Pierwsza warstwa zależy od punktu początkowego" h={146}
      legend={[["cut", "przejście"], ["allow", "warstwa"], ["bad", "warstwa grubsza niż U"], "walek"]}
      znak="uproszczony" znakOpis="Rysunek pokazuje same przejścia zgrubne wałka z kursu. Pomija wycofanie o 0,5 mm, powroty ruchem szybkim i ostatnie przejście po konturze z naddatkiem."
      caption={<>Górna połowa wałka. Cykl odlicza warstwy od punktu A, a nie od powierzchni pręta ⌀40.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Punkt początkowy A" v={x} set={(v) => { setX(v); od0(); }} items={["38", "40", "42", "44"].map((v) => [v, `X${v}`])} />
        <div className="ws-rows"><Suwak id={`${id}-u`} n="Głębokość w pierwszym bloku" sym="U" min={1} max={3} step={0.5} v={U} set={(v) => { setU(v); od0(); }} txt={`${pl(U)} mm`} /></div>
        <dl className="mht-dl">
          <div><dt>Bloki</dt><dd><code>{`G00 X${X}. Z2.`}</code> <code>{`G71 U${adres(U)} R0.5`}</code></dd></div>
          <div><dt>Pierwsze przejście</dt><dd>⌀{pl(w[0].r * 2, 0)}</dd></div>
          <div><dt>Materiał w pierwszej warstwie</dt><dd className={zle ? "t-bad" : undefined}><b>{pl(o.ap)} mm na stronę</b></dd></div>
          <div><dt>Przejścia zgrubne</dt><dd>{w.length}</dd></div>
        </dl>
        <p className={`t83-dna${zle ? " t-bad" : ""}`} aria-live="polite">{UWAGA[o.ocena]}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) od0(); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={`M${m.X(-60)} ${m.Y(20)}H${m.X(0)}V${m.Y(0)}`} className="stock-out" />
        <Walek m={m} pts={[[0, 9], ...KONTUR.slice(1, 10), [-60, 18]]} polowa urwany />
        {w.map((q, i) => { const g = i ? Math.min(WALEK.pret, w[i - 1].r) : WALEK.pret; return q.ap > 0 && q.z < 0 && i <= nr && <rect key={i} x={m.X(q.z)} y={m.Y(g)} width={(0 - q.z) * m.u} height={q.ap * m.u} className={zle && i === 0 ? "p-fill-bad" : "allow"} opacity={i % 2 ? 0.45 : 0.85} />; })}
        <line x1={m.X(-60)} x2={m.X(12)} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {w.map((q, i) => i <= nr && <line key={i} x1={m.X(WALEK.zStart)} x2={m.X(teraz === q ? z : q.z)} y1={m.Y(q.r)} y2={m.Y(q.r)} className={zle && i === 0 ? "p-bad thick" : "p-cut"} markerEnd={i === 0 && !teraz ? c.a(zle ? "bad" : "cut") : undefined} />)}
        {teraz && <Noz typ="zgrubny" tip={[m.X(z), m.Y(teraz.r)]} s={m.u} dl={9} kraw={0} />}
        <Pt x={m.X(WALEK.zStart)} y={m.Y(X / 2)} label={`A X${X}`} pos="e" cls="t-mono t-sm t-b" dot="pt-acc" />
        <T x={m.X(-58)} y={m.Y(20) - 5} cls="t-mut t-sm">pręt ⌀40</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Warstwy);
