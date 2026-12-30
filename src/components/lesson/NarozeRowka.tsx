"use client";

import { useId, useState } from "react";
import { Dim, Fig, mapper, Pt, T } from "@/components/fig";
import { Noz, Walek } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { PODCIECIE, poprawneZ, rowek, wciecie, type NarozeNoza } from "@/lib/rowek-naroze";

/* Lekcja T6.1: naroże, na którym zmierzono nóż do rowków, a miejsce rowka. Rachunek: lib/rowek-naroze.ts. */
const m = mapper([-27, -8, 6, 19], [10, 6, 340, 226]), CZAS = 1.4;
const { zl, zp, dno, czop, stopien, krok } = PODCIECIE;
const z0 = (v: number) => `Z${v}`.replace("-", "−");

function Naroze() {
  const id = useId(), [n, setN] = useState<NarozeNoza>("lewe"), [z1, setZ1] = useState<number>(PODCIECIE.z1);
  const [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), od0 = () => setT0(t);
  const w = rowek(z1, n), dobrze = w.skutek === "dobrze", ile = Math.abs(w.przesuniecie);
  // zarys wałka z rowkiem w miejscu wynikającym z pomiaru; czoło stopnia leży na zl
  const STOPIEN: [number, number][] = [[zl, czop], [zl, stopien]], za = w.do <= zl, zarys: [number, number][] = [[-8, czop], ...(za ? STOPIEN : []), [w.do, za ? stopien : czop], [w.do, dno], [w.od, dno], ...(w.od > zl ? [[w.od, czop] as [number, number], ...STOPIEN] : [[w.od, stopien] as [number, number]]), [-27, stopien]];
  // ruch: pierwsze wcięcie, wyjście, przesunięcie o krok, drugie wcięcie; bez ruchu nóż stoi w pierwszym wcięciu
  const u = play ? ((t - t0) / CZAS) % 2.6 : 0.5, drugie = u >= 1, f = Math.min(1, u % 1), gl = u >= 2 ? 0 : 1 - Math.abs(2 * f - 1);
  const [a] = wciecie(drugie ? z1 - krok : z1, n), G = 17.2, x = G - (G - dno) * (play ? gl : 1);
  return (
    <Fig id="t61na" code="Z" title="Gdzie powstanie rowek po pomiarze noża" h={240} legend={["walek", "noz", ["bad", "poza rowkiem z rysunku"], ["cons", "rowek z rysunku"]]}
      znak="uproszczony" znakOpis="Nóż ma szerokość 3 mm. Rysunek pomija promienie naroży i nie pokazuje sił ani ugięcia noża."
      caption={<>Górna połowa wałka przy stopniu ⌀30. Punkt P to naroże, na którym zmierzono nóż i którego położenie podaje Z.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Nóż zmierzony na narożu" v={n} set={(v) => { setN(v as NarozeNoza); od0(); }} items={[["lewe", "lewym"], ["prawe", "prawym"]]} />
        <div className="ws-rows"><Suwak id={`${id}-z`} n="Pierwsze wcięcie" sym="Z" min={-22} max={-14} step={1} v={z1} set={(v) => { setZ1(v); od0(); }} txt={z0(z1)} /></div>
        <dl className="mht-dl">
          <div><dt>Bloki</dt><dd><code>{`G00 X22. Z${z1}.`}</code> <code>{`G75 X17. Z${z1 - krok}. P1500 Q1000 F0.05`}</code></dd></div>
          <div><dt>Rowek na przedmiocie</dt><dd className={dobrze ? undefined : "t-bad"}><b>od {z0(w.od)} do {z0(w.do)}</b></dd></div>
          <div><dt>Rowek na rysunku</dt><dd>od {z0(zl)} do {z0(zp)}</dd></div>
        </dl>
        <p className={`t83-dna${dobrze ? "" : " t-bad"}`} aria-live="polite">{dobrze ? "Rowek zgadza się z rysunkiem. Zmień naroże pomiaru i sprawdź, co się stanie z tym samym programem."
          : w.skutek === "stopien" ? `Rowek jest przesunięty o ${ile} mm w stronę uchwytu. Nóż wcina się w stopień ⌀30.` : `Rowek jest przesunięty o ${ile} mm w stronę czoła. Przy stopniu zostaje materiał, a czop pod gwint jest krótszy.`}
          {!dobrze && ` Przy tym pomiarze pierwsze wcięcie powinno być na ${z0(poprawneZ(n))}.`}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) od0(); setPlay(v); }} /><Przywroc /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <Walek m={m} pts={zarys} polowa od={6} urwany />
        {w.od < zl && <rect x={m.X(w.od)} y={m.Y(stopien)} width={(Math.min(zl, w.do) - w.od) * m.u} height={(stopien - dno) * m.u} className="p-fill-bad" />}
        {w.od > zl && <rect x={m.X(zl)} y={m.Y(czop)} width={(w.od - zl) * m.u} height={(czop - dno) * m.u} className="p-fill-bad" />}
        <path d={`M${m.X(zl)} ${m.Y(stopien + 1.6)}V${m.Y(dno)}H${m.X(zp)}V${m.Y(czop + 1.6)}`} className="p-cons" />
        <Noz typ="rowek" tip={[m.X(a), m.Y(x)]} s={m.u} dl={12} />
        <Pt x={m.X(n === "lewe" ? a : a + PODCIECIE.noz)} y={m.Y(x)} label="P" pos={n === "lewe" ? "sw" : "se"} cls="t-acc t-b" dot="pt-acc" />
        <Dim x1={m.X(w.od)} y1={m.Y(7.4)} x2={m.X(w.do)} y2={m.Y(7.4)} label="4" c={c} cls="t-mono" lside={1} />
        <T x={m.X(-26.6)} y={m.Y(stopien) + 16} cls="t-mut t-sm">⌀30</T><T x={m.X(-9)} y={m.Y(czop) + 16} anchor="end" cls="t-mut t-sm">⌀20</T>
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Naroze);
