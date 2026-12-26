"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { doKoncowki, Zegarowy } from "@/components/fig-czujniki";
import { Mikrometr } from "@/components/fig-przyrzady";
import { mikrometr, naStole, wPryzmie, zarys } from "@/components/tolerancje3d/logika";
import { Odtworz, Przyciski, useClock } from "@/components/sterowanie";

/*
  Okrągłość trzema metodami (2026-12-16): ta sama część obraca się w mikrometrze, w pryzmie 60° i na stole obrotowym.
  Rachunek z funkcji podparcia: tolerancje3d/logika.ts (test tests/tolerancje3d.test.ts). Zarys powiększony, wskazania dla R = 10 mm.
*/
const R = 52, AP = 5, RM = 10, AM = 0.025, T2 = Math.PI * 2, CX = 130;
/* mikrometr leży poziomo (fig-przyrzady.tsx): 4 jednostki na mm, zarys części w tej samej skali; rachunek dolnego i górnego punktu styku bez zmian */
const MS = 4, MK = (RM * MS) / R, MX = 58, MY = 56;
const r1 = (v: number) => Math.round(v * 10) / 10;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const um = (v: number) => `${(Math.round(v * 100) / 100 || 0).toFixed(2).replace("-", "−").replace(".", ",")} mm`;
type Met = "mikro" | "pryzma" | "stol";
const METODY: [Met, string][] = [["mikro", "Mikrometr"], ["pryzma", "Pryzma 60°"], ["stol", "Stół obrotowy"]];
const wsk = (m: Met, n: number, f: number) => (m === "mikro" ? mikrometr(RM, AM, n, f) - 2 * RM : m === "pryzma" ? wPryzmie(RM, AM, n, f).top - 3 * RM : naStole(RM, AM, n, f) - RM);

export function RoundnessTrap() {
  const [m, setM] = useState<Met>("mikro"), [n, setN] = useState("3");
  const [ref, t, play, setPlay] = useClock(true, 8.9);
  const k = Number(n), obr = (t / 9) % 1, fi = obr * T2;
  const w = Array.from({ length: 181 }, (_, i) => wsk(m, k, (i / 180) * T2)), roz = Math.max(...w) - Math.min(...w);
  const teraz = wsk(m, k, fi);
  // środek części na rysunku; oś y w dół
  const dol = 168, h0 = R + AP * Math.cos(k * (-Math.PI / 2 - fi));
  const pr = wPryzmie(R, AP, k, fi), cx = m === "pryzma" ? CX + pr.x : CX, cy = m === "mikro" ? dol - h0 : m === "pryzma" ? 206 - pr.y : 116;
  const gora = cy - (R + AP * Math.cos(k * (Math.PI / 2 - fi)));
  // oś tarczy stoi, trzpień idzie za zarysem: najwyższe położenie górnego punktu w całym obrocie
  const gora0 = m === "stol" ? 116 - R - AP : Math.min(...Array.from({ length: 72 }, (_, i) => { const f = (i / 72) * T2; return 206 - wPryzmie(R, AP, k, f).y - (R + AP * Math.cos(k * (Math.PI / 2 - f))); }));
  const z = "M" + Array.from({ length: 120 }, (_, i) => { const [x, y] = zarys(R, AP, k, (i / 120) * T2), c = Math.cos(fi), s = Math.sin(fi); return `${r1(cx + x * c - y * s)} ${r1(cy - (x * s + y * c))}`; }).join("L") + "Z";
  const zn: [number, number] = [r1(cx + (R - 14) * Math.cos(fi + Math.PI / 2)), r1(cy - (R - 14) * Math.sin(fi + Math.PI / 2))];
  const X = (u: number) => 16 + 328 * u, Y = (v: number) => 268 - v * 300;
  const linia = (do_: number) => w.slice(0, do_ + 1).map((v, i) => `${i ? "L" : "M"}${r1(X(i / 180))} ${r1(Y(v))}`).join("");
  return (
    <Fig id="kst" title="Ta sama część, trzy pomiary" h={m === "mikro" ? 306 : 340}
      legend={[["acc", "wskazanie przy obrocie"]]}
      caption={<>Zarys części powiększony, wskazania policzone dla wałka o promieniu 10 mm i odchyłce okrągłości 0,05 mm (wartości przyjęte).</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Przyrząd" v={m} set={(x) => setM(x as Met)} items={METODY} />
        <Przyciski label="Zarys części" v={n} set={setN} items={[["3", "Trzy łuki"], ["2", "Owal"]]} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <dl className="mht-dl">
          <div><dt>Wskazanie zmienia się o</dt><dd>{roz < 0.001 ? <b className="t-bad">0,00 mm, błędu nie widać</b> : um(roz)}</dd></div>
          <div><dt>Okrągłość części</dt><dd>0,05 mm w każdym przypadku</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g ref={ref} transform={m === "mikro" ? undefined : "translate(0 34)"}>
          {m === "mikro" && <Mikrometr x={MX} y={MY} s={MS} v={((dol - gora) * MK) / MS} kreski={false} />}
          {m === "pryzma" && <g><path d={`M${CX} 206L${r1(CX - 78)} ${r1(206 - 78 * Math.sqrt(3))}H${CX - 100}V214H${CX + 100}V${r1(206 - 78 * Math.sqrt(3))}H${r1(CX + 78)}Z`} className="clamp" /></g>}
          {m === "stol" && <g><path d={`M${CX - 74} 184h148v12h-148z`} className="clamp" /><path d={`M${CX} 50V200`} className="axis-c" /></g>}
          <g transform={m === "mikro" ? `translate(${MX} ${MY}) rotate(90) scale(${r3(MK)}) translate(${-CX} ${-dol})` : undefined}><path d={z} fill={c.hatch} className="p-con" /><circle cx={zn[0]} cy={zn[1]} r={4} className="pt-acc" /></g>
          {m !== "mikro" && <Zegarowy x={r1(cx)} y={r1(gora0 - doKoncowki(1) * 0.6)} s={0.6} v={teraz} yk={r1(gora)} />}
          <T x={252} y={m === "mikro" ? 128 : 64} cls="t-sm">{m === "mikro" ? "dwa punkty" : m === "pryzma" ? "trzy punkty" : "oś obrotu"}</T>
          <T x={252} y={m === "mikro" ? 152 : 88} cls="t-mono t-b">{teraz >= 0.005 ? "+" : ""}{um(teraz)}</T>
          <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0)} className="axis-c" />
          <path d={linia(180)} className="p-dim" opacity={0.5} /><path d={linia(Math.round(obr * 180))} className="p-acc" strokeWidth={2} /><circle cx={r1(X(obr))} cy={r1(Y(teraz))} r={4} className="pt-acc" />
          <T x={X(0)} y={301} cls="t-sm">0°</T><T x={X(1)} y={301} anchor="end" cls="t-sm">pełny obrót</T>
        </g>
      )}
    </Fig>
  );
}
