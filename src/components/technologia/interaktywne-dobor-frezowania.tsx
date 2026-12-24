"use client";

import { useEffect, useRef, useState } from "react";
import { Fig, T } from "@/components/fig";
import { DOBOR, nastawy } from "@/lib/dobor-frezowania";
import { Odtworz, Przyciski, useClock } from "./interaktywne-obliczenia";

/*
  Lekcja „Dobór parametrów frezowania”: jeden przełącznik limitu obrotów, przejazd frezu ⌀20 wzdłuż boku i cztery słupki
  względem wartości z rachunku. Ruch przyspieszony czterokrotnie, więc krótszy i dłuższy przejazd da się porównać.
*/
const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");
const r1 = (x: number) => Math.round(x * 10) / 10;
const K = 2.4, X0 = 60, YK = 108, R = (DOBOR.d / 2) * K, LX = DOBOR.l * K, SZYBCIEJ = 4;
const BAZA = nastawy();

export function DoborFrezowania() {
  const [limit, setLimit] = useState(false);
  const [stareF, setStareF] = useState(false);
  const w = limit ? nastawy({ limit: DOBOR.limit, f: stareF ? BAZA.f : undefined }) : BAZA;
  const [ref, t, play, setPlay] = useClock(true);
  // droga i obrót całkowane w czasie, więc przełączenie nie przestawia frezu
  const [ruch, setRuch] = useState({ s: 55, o: 0 });
  const last = useRef(0);
  useEffect(() => { const dt = t - last.current; last.current = t; if (dt > 0) setRuch((m) => ({ s: (m.s + (dt * SZYBCIEJ * w.f) / 60) % (DOBOR.l + 40), o: m.o + (dt * w.s) / 4000 })); }, [t, w.f, w.s]);
  const cx = r1(X0 + LX + 15 * K - ruch.s * K);
  // krawędź materiału przed frezem: łuk obwodu od wykończonej ściany do dawnej krawędzi, przycięty do płytki
  const front = Array.from({ length: 25 }, (_, i) => { const dy = R * (1 - i / 24); return `L${r1(Math.min(X0 + LX, Math.max(X0, cx - Math.sqrt(R * R - dy * dy))))} ${r1(YK - dy)}`; }).join("");
  const gora = Math.min(X0 + LX, Math.max(X0, cx));
  const wiersze: [string, string, number][] = [
    ["n", `${w.s} obr/min`, w.s / BAZA.s], ["Vc", `${pl(w.vc)} m/min`, w.vc / BAZA.vc], ["vf", `${w.f} mm/min`, w.f / BAZA.f], ["fz", `${pl(w.fz, 3)} mm`, w.fz / BAZA.fz],
  ];
  const zdanie = !limit ? "S i F wprost z Vc i fz: wszystkie słupki kończą się na kresce rachunku."
    : stareF ? "Obroty spadły, a posuw minutowy został: na jedno ostrze przypada o 19% większy posuw niż w rachunku."
      : "F przeliczone do nowych obrotów: fz zostaje, a Vc i posuw minutowy maleją. Przejazd trwa dłużej.";
  return (
    <Fig id="tdf" title="Limit obrotów: co zmienia się razem z S" h={272}
      legend={[["acc", "wartość w programie"], ["cons", "wartość z rachunku bez limitu"], "stock"]}
      caption={<>Widok z góry: frez ⌀20 z czterema ostrzami, ae 10 mm, ap 2 mm, 100 mm materiału. Ruch pokazany cztery razy szybciej, obroty zwolnione.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Obroty wrzeciona" radio v={limit ? "l" : "r"} set={(k) => setLimit(k === "l")} items={[["r", `z rachunku: ${BAZA.s} obr/min`], ["l", `limit ${DOBOR.limit} obr/min`]]} />
        {limit && <Przyciski label="Posuw po zmianie obrotów" radio v={stareF ? "s" : "p"} set={(k) => setStareF(k === "s")} items={[["p", "przelicz F"], ["s", `zostaw F${BAZA.f}`]]} />}
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>100 mm w materiale: <b>{pl(w.t, 1)}</b> s</span><span>Q = <b>{pl(w.q, 1)}</b> cm³/min</span><span>objętość = <b>{pl(w.v)}</b> cm³</span>
        </div>
        <p className="t83-dna" aria-live="polite">{zdanie}</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <path d={`M${X0} 30H${X0 + LX}V${YK - R}H${gora}${front}H${X0}Z`} fill={c.hatch} className="p-con" />
          <path d={`M${X0} ${YK - R}H${gora}`} className="p-cons" />
          <g transform={`translate(${cx} ${YK}) rotate(${r1((ruch.o * 360) % 360)})`}>
            <circle r={R} className="cutter" /><circle r={R * 0.5} className="holder" />
            {[0, 90, 180, 270].map((a) => <path key={a} d={`M${R * 0.55} 0L${R + 2} 0L${R - 3} -7`} transform={`rotate(${a})`} className="p-acc thick" fill="none" />)}
          </g>
          <path d="M332 146H296" className="p-dim" markerEnd={c.a("dim")} /><T x={338} y={150} cls="t-sm t-b">vf</T>
          <path d={`M${X0 - 14} ${YK - R}V${YK}`} className="p-dim" markerStart={c.a("dim")} markerEnd={c.a("dim")} /><T x={X0 - 20} y={YK - R / 2 + 4} anchor="end" cls="t-sm t-b">ae</T>
          {wiersze.map(([n, txt, k], i) => { const y = 174 + i * 25; return (
            <g key={n}>
              <T x={34} y={y + 4} anchor="end" cls="t-sm t-b">{n}</T>
              <rect x={44} y={y - 7} width={r1(170 * k)} height={14} rx={2} className="p-fill-acc" /><path d={`M${r1(44 + 170 * k)} ${y - 7}V${y + 7}`} className="p-acc thick" />
              <T x={352} y={y + 4} anchor="end" cls="t-sm t-mono">{txt}</T>
            </g>
          ); })}
          <path d="M214 160V260" className="p-cons" />
        </g>
      )}
    </Fig>
  );
}
