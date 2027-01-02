"use client";

import { useId, useMemo, useState } from "react";
import { Fig, mapper } from "@/components/fig";
import { Walek } from "@/components/fig-narzedzia";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { drogaPosuwu, nowyMaterial, ruchy, sciezkaMaterialu } from "@/lib/material-toczenia";
import { blokiG73, podzial, programG71, programG73, promienOdkuwki, type Odkuwka } from "@/lib/powtarzanie-g73";

/* Karta G73 (tokarka): skąd U, W i R oraz ile drogi nóż przechodzi bez skrawania w G73 i w G71 na tej samej odkuwce. */
const m = mapper([-50, 12, -2, 37], [8, 8, 344, 208]), pl = (v: number, n = 2) => String(+v.toFixed(n)).replace(".", ","), xy = (p: { x: number; z: number }) => `${m.X(p.z).toFixed(1)},${m.Y(p.x / 2).toFixed(1)}`;
function droga(cykl: "G71" | "G73", o: Odkuwka, n: number) {
  const src = cykl === "G73" ? programG73(o, n) : programG71(o, n), blok = src.split("\n").find((l) => l.startsWith(`${cykl} P`))!;
  return drogaPosuwu(nowyMaterial(-50, 1, promienOdkuwki(o)), ruchy(src, blok, blok));
}
function Dobor() {
  const id = useId(), [cykl, setCykl] = useState<"G71" | "G73">("G73"), [x, setX] = useState(6), [n, setN] = useState(3);
  const o = { x, z: x / 2 }, d = podzial(o, n), w = useMemo(() => ({ G71: droga("G71", { x, z: x / 2 }, n), G73: droga("G73", { x, z: x / 2 }, n) }), [x, n]), t = w[cykl];
  const proc = (k: "G71" | "G73") => `${pl(w[k].razem, 0)} mm, bez skrawania ${pl((100 * w[k].powietrze) / w[k].razem, 0)}%`;
  return (
    <Fig id="g73do" code="G73" title="Podział naddatku odkuwki na przejścia" h={222} legend={[["cut", "posuw ze skrawaniem"], ["cons", "posuw bez skrawania"], ["allow", "naddatek odkuwki"], "walek"]}
      znak="uproszczony" znakOpis="Górna połowa wałka z odkuwki. Naddatek na czołach stopni jest tu równy połowie naddatku na średnicach. Droga obejmuje ruchy z posuwem w obróbce zgrubnej, bez ruchów szybkich i bez G70."
      caption={<>Zmień naddatek i liczbę przejść, a potem porównaj G73 z G71 na tej samej odkuwce.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Cykl" radio v={cykl} set={(v) => setCykl(v as "G71" | "G73")} items={[["G73", "G73, powtarzanie konturu"], ["G71", "G71, warstwy"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-x`} n="Naddatek odkuwki na stronę" min={2} max={8} step={1} v={x} set={setX} txt={`${x} mm`} />
          <Suwak id={`${id}-n`} n="Liczba przejść" min={2} max={5} step={1} v={n} set={setN} txt={String(n)} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="mht-dl">
          <div><dt>Jedno przejście</dt><dd>{x} : {n} = <b>{pl(x / n)} mm na stronę</b></dd></div>
          <div><dt>Zostaje po pierwszym</dt><dd>{x} − {pl(x / n)} = <b>{pl(d.U)} mm</b>, to jest U</dd></div>
          <div><dt>Pierwszy blok</dt><dd><code>{blokiG73(o, n)[0]}</code></dd></div>
          <div><dt>Droga w G73</dt><dd>{proc("G73")}</dd></div>
          <div><dt>Droga w G71</dt><dd>{proc("G71")}</dd></div>
        </dl>
      </div>}>
      {() => <g>
        <path d={sciezkaMaterialu(nowyMaterial(-50, 1, promienOdkuwki(o)), m.X, m.Y)} className="allow" />
        <Walek m={m} pts={[[0, 15], [-20, 15], [-20, 24], [-40, 24], [-40, 30], [-50, 30]]} polowa urwany />
        <line x1={m.X(-50)} x2={352} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {t.odcinki.map((s, i) => <polyline key={i} points={`${xy(s.od)} ${xy(s.do)}`} className={s.wMateriale ? "p-cut" : "p-cons"} />)}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Dobor);
