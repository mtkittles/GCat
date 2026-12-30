"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Gwintownik } from "@/components/fig-narzedzia";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { glebokosci, GWINT_M6, PRZYKLAD_M6 } from "@/lib/glebokosc-gwintu";

/* Lekcja F5.3: głębokości G84 i G83 z pełnego gwintu, nakroju, zapasu i stożka wiertła. Rachunek: lib/glebokosc-gwintu.ts. */
const S = 8.6, CX = 92, Z0 = 58, r1 = (x: number) => Math.round(x * 10) / 10, X = (x: number) => r1(CX + x * S), Y = (z: number) => r1(Z0 - z * S);
const pl = (x: number, n = 1) => x.toFixed(n).replace(/\.0$/, "").replace(".", ",").replace("-", "−"), kod = (x: number) => `${x.toFixed(1).replace(/\.0$/, "")}${Number.isInteger(x) ? "." : ""}`;
const zwoje = (n: number) => (!Number.isInteger(n) ? "zwoju" : n < 5 ? "zwoje" : "zwojów");

function Glebokosc() {
  const id = useId(), [gwint, setG] = useState<number>(PRZYKLAD_M6.gwint), [nakroj, setN] = useState<number>(PRZYKLAD_M6.nakroj), [zapas, setZ] = useState<number>(PRZYKLAD_M6.zapas), [kat, setK] = useState(String(PRZYKLAD_M6.kat));
  const w = glebokosci({ gwint, nakroj, zapas, kat: Number(kat) }), g = GWINT_M6.grubosc, przebicie = w.zostaje <= 0, rO = GWINT_M6.wiertlo / 2, rG = GWINT_M6.d / 2;
  const zd = Math.max(-g, w.zPelna), zw = Math.max(-g, w.zWierzch), rw = w.zPelna <= -g ? rO : rO * Math.min(1, (w.zWierzch - zw) / (w.zWierzch - w.zPelna));
  const zab = (s: 1 | -1) => { let d = `M${X(s * rO)} ${Y(0)}`; for (let i = 0; i < gwint; i++) d += `L${X(s * rG)} ${Y(-i - 0.5)}L${X(s * rO)} ${Y(-i - 1)}`; return d; };
  // opisy poziomów po prawej: co najmniej 15 jednostek odstępu
  const poz = [{ z: -gwint, t: `Z${pl(-gwint)}`, o: "pełny gwint", k: "t-acc t-b" }, { z: w.zGwintownik, t: `Z${pl(w.zGwintownik)}`, o: "koniec gwintownika", k: "t-s2 t-b" }, { z: w.zPelna, t: `Z${pl(w.zPelna)}`, o: "pełna średnica", k: "" }, { z: w.zWierzch, t: `Z${pl(w.zWierzch)}`, o: "wierzchołek wiertła", k: "" }];
  const ys = poz.reduce<number[]>((a, p) => [...a, Math.max(Y(p.z) + 4, a.length ? a[a.length - 1] + 15 : -99)], []);
  return (
    <Fig id="f53kal" code="G84" title="Jak głęboki otwór pod gwint M6 × 1" h={262} legend={[["acc", "pełny gwint"], ["s2", "koniec gwintownika"], "stock"]}
      znak="uproszczony" znakOpis="Rysunek pomija fazkę z nawiercania. Skok gwintu wynosi 1 mm, więc jeden zwój nakroju to 1 mm. Jego długość i kąt wiertła weź z katalogu narzędzi, a zapas dobierz do maszyny i ilości wiórów."
      caption={<>Przekrój płytki o grubości {g} mm. Z0 leży na jej górnej powierzchni.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-g`} n="Pełny gwint" min={6} max={16} step={1} v={gwint} set={setG} txt={`${gwint} mm`} />
          <Suwak id={`${id}-n`} n="Nakrój gwintownika" min={1.5} max={5} step={0.5} v={nakroj} set={setN} txt={`${pl(nakroj)} ${zwoje(nakroj)}`} />
          <Suwak id={`${id}-z`} n="Zapas pod gwintownikiem" min={0.5} max={4} step={0.5} v={zapas} set={setZ} txt={`${pl(zapas)} mm`} />
        </div>
        <Przyciski label="Kąt wierzchołkowy wiertła ⌀5" v={kat} set={setK} items={[["118", "118°"], ["135", "135°"], ["140", "140°"]]} />
        <dl className="mht-dl">
          <div><dt>Gwintowanie</dt><dd><code>G84 … Z{kod(w.zGwintownik)} R5. F500</code></dd></div>
          <div><dt>Wiercenie</dt><dd><code>G83 … Z{kod(w.zWierzch)} R2. Q4. F90</code></dd></div>
          <div><dt>Stożek wiertła</dt><dd>{pl(w.stozek)} mm</dd></div>
          <div><dt>Pod wiertłem</dt><dd className={przebicie ? "t-bad" : undefined}><b>{przebicie ? "przebicie płytki" : `${pl(w.zostaje)} mm materiału`}</b></dd></div>
        </dl>
        <p className="t83-dna" aria-live="polite">{przebicie ? "Wierzchołek wiertła przechodzi przez spód płytki. Otwór nie będzie nieprzelotowy, więc potrzebny jest krótszy gwint albo gwintownik z krótszym nakrojem."
          : `Od R2 do Z${pl(w.zWierzch)} cykl G83 z Q4 wykona ${w.wejscia} ${w.wejscia < 5 ? "zagłębienia" : "zagłębień"}.`}</p>
        <div className="ia-akcje"><Przywroc /></div>
      </div>}>
      {(c) => <g>
        <rect x={16} y={Y(0)} width={170} height={r1(g * S)} fill={c.hatch} className="p-con" />
        <path d={`M${X(-rO)} ${Y(0)}V${Y(zd)}${zw < zd ? `L${X(-rw)} ${Y(zw)}H${X(rw)}L${X(rO)} ${Y(zd)}` : `H${X(rO)}`}V${Y(0)}`} className="panel-bg" />
        <path d={`M${X(-rO)} ${Y(-gwint)}V${Y(zd)}${zw < zd ? `L${X(-rw)} ${Y(zw)}H${X(rw)}L${X(rO)} ${Y(zd)}` : zd <= -g ? `M${X(rO)} ${Y(zd)}` : `H${X(rO)}`}V${Y(-gwint)}`} className="p-ext" fill="none" />
        <path d={zab(-1)} className="p-acc" fill="none" /><path d={zab(1)} className="p-acc" fill="none" />
        <Gwintownik id={`${id}-g`} x={CX} yTip={Y(w.zGwintownik)} d={2 * rG * S} p={GWINT_M6.P * S} gw={19 * S} nakroj={nakroj * S} l={r1(Y(w.zGwintownik) - 4)} rowki="srubowe" />
        <T x={20} y={Y(0) - 6} cls="t-mono t-sm">Z0</T>
        {poz.map((p, i) => <g key={p.o}>
          <path d={`M${X(rG) + 2} ${Y(p.z)}H190L202 ${r1(ys[i] - 4)}`} className={i === 1 ? "p-s2" : "p-cons"} fill="none" />
          <T x={205} y={r1(ys[i])} cls={`t-sm ${p.k}`}>{p.t} {p.o}</T>
        </g>)}
        <Dim c={c} x1={46} y1={Y(0)} x2={46} y2={Y(-gwint)} label={`${gwint}`} lside={1} />
        <Dim c={c} x1={46} y1={Y(-gwint)} x2={46} y2={Y(w.zGwintownik)} label={pl(nakroj)} lside={1} />
        <Dim c={c} x1={46} y1={Y(w.zGwintownik)} x2={46} y2={Y(w.zPelna)} label={pl(zapas)} lside={1} />
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Glebokosc);
