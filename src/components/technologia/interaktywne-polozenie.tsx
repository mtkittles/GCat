"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { bladOsi } from "@/components/tolerancje3d/logika-relacje";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";

/*
  Krótka baza (2026-12-16): oś A wyznaczona z dwóch przekrojów odległych o l. Błąd δ jednego z nich rośnie z odległością jak
  na dźwigni. Baza wspólna A–B bierze przekroje z obu końców wałka. Rachunek: bladOsi (test tests/relacje3d.test.ts).
*/
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ","), r1 = (v: number) => Math.round(v * 10) / 10;
export const ShortDatum = zPrzykladem(function ShortDatum() {
  const id = useId();
  const [l, setL] = useState(20), [d, setD] = useState(150), [de, setDe] = useState(2), [baza, setBaza] = useState("A");
  const [ref, t, play, setPlay] = useClock();
  const kon = 170, dl = baza === "A" ? l : kon, f = Math.cos(t * 1.8); // chwilowy błąd przekroju: od −δ do +δ
  const osiA = bladOsi(de, dl, d), wsp = 2 * osiA;
  const K = 1.72, X0 = 34, X = (x: number) => r1(X0 + x * K), CY = 122, KB = 1.5, Y = (x: number, w = f) => r1(CY - bladOsi(de, dl, x) * w * KB);
  const wach = `M${X(0)} ${CY}L${X(d)} ${Y(d, 1)}V${Y(d, -1)}Z`;
  return (
    <Fig id="kbz" title="Krótka baza działa jak dźwignia" h={226}
      legend={[["acc", "oś bazy w programie CMM"], ["con", "oś wałka"]]}
      caption={<>Wałek jest idealny, a błąd ma jeden zmierzony przekrój bazy. Odchylenie osi powiększone ok. 900 razy względem długości, wartości przyjęte.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Baza" v={baza} set={setBaza} items={[["A", "Baza A"], ["AB", "Baza wspólna A–B"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}l`} n="Długość bazy A" sym="l" min={10} max={60} step={5} v={l} set={setL} txt={`${l} mm`} />
          <Suwak id={`${id}d`} n="Odległość drugiego czopa" sym="d" min={80} max={160} step={10} v={d} set={setD} txt={`${d} mm`} />
          <Suwak id={`${id}e`} n="Błąd jednego przekroju" sym="δ" min={1} max={4} step={1} v={de} set={setDe} txt={`${pl(de / 1000, 3)} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>oś ucieka o <b>{pl(osiA / 1000, 3)}</b> mm</span><span>pozorna współosiowość ⌀<b>{pl(wsp / 1000, 3)}</b> mm</span></div>
      </div>}>
      {(c) => {
        const xa = X(l), xd = X(d), xk = X(kon), x2 = X(dl);
        return (
          <g ref={ref}>
            <path d={`M${X0} ${CY - 34}H${xa + 6}V${CY - 24}H${xk - 26}V${CY - 16}H${xk}V${CY + 16}H${xk - 26}V${CY + 24}H${xa + 6}V${CY + 34}H${X0}Z`} fill={c.hatch} className="p-con" />
            <path d={wach} className="allow" />
            <path d={`M${X0 - 12} ${CY}H${xk + 12}`} className="axis-c" />
            <path d={`M${X(0)} ${CY}L${xk} ${Y(kon)}`} className="p-acc" strokeWidth={2} />
            <circle cx={X(0)} cy={CY} r={4} className="ruby" /><circle cx={x2} cy={Y(dl)} r={4} className="ruby" />
            <T x={X0} y={54} cls="t-sm t-b">czop A</T>{baza === "AB" && <T x={xk} y={54} anchor="end" cls="t-sm t-b">czop B</T>}
            <line x1={xd} y1={CY - 44} x2={xd} y2={CY + 64} className="p-ext" /><circle cx={xd} cy={Y(d)} r={4.5} className="pt-acc" />
            <line x1={X0} y1={CY + 38} x2={X0} y2={CY + 92} className="p-ext" /><line x1={x2} y1={CY + 38} x2={x2} y2={CY + 64} className="p-ext" />
            <path d={`M${X0} ${CY + 58}H${x2}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={(X0 + x2) / 2} y={CY + 52} anchor="middle" cls="t-sm">{baza === "A" ? "l" : "170"}</T>
            <line x1={xd} y1={CY + 64} x2={xd} y2={CY + 92} className="p-ext" /><path d={`M${X0} ${CY + 86}H${xd}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={(X0 + xd) / 2} y={CY + 80} anchor="middle" cls="t-sm">d</T>
          </g>
        );
      }}
    </Fig>
  );
});
