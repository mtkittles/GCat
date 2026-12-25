"use client";
/*
  Ten sam profil, inne Rmr (2026-12-16): linia odniesienia Cref i głębokość cięcia c według SKF i Trelleborga albo własne.
*/
import { useId, useMemo, useState } from "react";
import { Fig, T } from "@/components/fig";
import { DX, krzywa, NAZWY, parametry, poziom, profil, rmr, type RodzajPow } from "@/lib/chropowatosc";
import { Przyciski, Przywroc, Suwak, zPrzykladem } from "@/components/sterowanie";
import { rysujProfil } from "./rysuj";

const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, d = 1) => v.toFixed(d).replace(".", ",");
const UM: Record<string, [string, number, number]> = { skf: ["SKF", 0, 50], tss: ["Trelleborg, chrom", 5, 25] };
const X0 = 14, W = 262, YG = 46, YD = 176;
export default zPrzykladem(function Umowa() {
  const id = useId(), [pow, setPow] = useState<RodzajPow>("gladzona"), [cref, setCref] = useState(0), [c, setC] = useState(50);
  const o = useMemo(() => { const z = profil(pow), K = krzywa(z), Y = (v: number) => r1(YG + ((K[0] - v) * (YD - YG)) / (K[0] - K[K.length - 1])); return { z, K, Y, Rz: parametry(z, DX).Rz, d: rysujProfil(z, X0, W, Y) }; }, [pow]);
  const { z, K, Y, Rz } = o, n = z.length - 1, licz = (a: number, b: number) => { const h = poziom(K, a / 100) - (b / 100) * Rz; return { h, p: Math.round(100 * rmr(z, h)) }; }, a = licz(cref, c), h0 = poziom(K, cref / 100), um = Object.keys(UM).find((k) => UM[k][1] === cref && UM[k][2] === c) ?? "";
  const s: string[] = []; for (let i = 0, p = -1; i <= n + 1; i++) { const w = i <= n && z[i] >= a.h; if (w && p < 0) p = i; if (!w && p >= 0) { s.push(`M${r1(X0 + (W * p) / n)} ${Y(a.h)}H${r1(X0 + (W * Math.max(p + 1, i - 1)) / n)}`); p = -1; } }
  return (
    <Fig id="cum" title="Ten sam profil, inne Rmr" h={196}
      legend={[["cons", "linia odniesienia Cref"], ["acc", "cięcie na głębokości c"]]}
      caption={<>Profile przykładowe o Ra 0,80 µm; umowy według katalogu uszczelnień SKF i opracowania Trelleborga.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Umowa" v={um} set={(k) => { setCref(UM[k][1]); setC(UM[k][2]); }} items={Object.entries(UM).map(([k, v]) => [k, v[0]])} />
        <Przyciski label="Powierzchnia" v={pow} set={(x) => setPow(x as RodzajPow)} items={(Object.keys(NAZWY) as RodzajPow[]).map((k) => [k, NAZWY[k]])} />
        <div className="ws-rows">
          <Suwak id={`${id}r`} n="Poziom odniesienia" sym="C_ref" min={0} max={10} step={1} v={cref} set={setCref} txt={`${cref}%`} />
          <Suwak id={`${id}c`} n="Głębokość cięcia" sym="c" min={5} max={75} step={5} v={c} set={setC} txt={`${pl(c / 100, 2)} Rz`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <dl className="chr-par" aria-live="polite"><div className="is-on"><dt>Rmr teraz</dt><dd>{a.p}%</dd></div>{Object.entries(UM).map(([k, v]) => <div key={k}><dt>{k === "skf" ? "SKF" : "Trelleborg"}</dt><dd>{licz(v[1], v[2]).p}%</dd></div>)}</dl>
      </div>}>
      {(u) => (
        <g>
          <path d={`${o.d}L${X0 + W} ${YD + 6}H${X0}Z`} className="chr-mat" /><path d={o.d} className="chr-profil" />
          <line x1={X0} y1={Y(h0)} x2={X0 + W + 24} y2={Y(h0)} className="p-cons" /><line x1={X0} y1={Y(a.h)} x2={X0 + W + 24} y2={Y(a.h)} className="p-cons" /><path d={s.join("")} className="chr-ciecie" />
          <path d={`M${X0 + W + 16} ${Y(h0)}V${Y(a.h)}`} className="p-dim" markerStart={u.a("dim")} markerEnd={u.a("dim")} />
          <T x={X0 + W + 28} y={Y(h0) + 1} cls="t-sm">Cref {cref}%</T><T x={X0 + W + 28} y={r1(Math.max(Y(h0) + 15, (Y(h0) + Y(a.h)) / 2 + 4))} cls="t-sm">c = {pl((c / 100) * Rz)} µm</T>
          <T x={X0 + W + 28} y={r1(Math.max(Y(h0) + 31, Y(a.h) + 4))} cls="t-b t-acc">Rmr {a.p}%</T>
        </g>
      )}
    </Fig>
  );
});
