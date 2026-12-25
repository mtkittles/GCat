"use client";

import { useId, useState } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { Odtworz, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Podstawy (raport 01–09, F2a, lekcja 1.1): wałek ⌀30 z pręta ⌀32. Widok wzdłużny z ruchem noża
  i widok czołowy z głębokością skrawania między okręgami. Model zakłada współosiowość i jedno przejście.
*/

const pl = (x: number, d = 2) => x.toLocaleString("pl-PL", { maximumFractionDigits: d });

/** głębokość skrawania przy toczeniu zewnętrznym w jednym przejściu; null, gdy średnica nie maleje */
export function glebokosc(D: number, d: number): number | null {
  return d < D ? (D - d) / 2 : null;
}

export const ToczenieWalka = zPrzykladem(function ToczenieWalka() {
  const id = useId();
  const [D, setD] = useState(32);
  const [d, setd] = useState(30);
  const [ref, t, play, setPlay] = useClock();
  const ap = glebokosc(D, d);
  // widok wzdłużny: 3 px/mm, uchwyt po lewej, nóż jedzie od wolnego końca w stronę uchwytu
  const s = 3, ax = 82, x0 = 40, xk = 340, dl = 40;
  const r0 = (D / 2) * s, r1 = (Math.min(d, D) / 2) * s;
  const f = !play && t === 0 ? 1 : Math.min(1, (t % 7) / 5.5);
  const xt = ap === null ? xk + 8 : xk + 8 - (dl * s + 8) * f;
  const xc = Math.max(xt, xk - dl * s);                       // początek obrobionego odcinka
  const kat = (t * 3) % 1;                                    // znaczniki obrotu na pręcie
  // widok czołowy: 4 px/mm
  const k = 4, cx = 100, cy = 250;
  const komunikat = ap === null
    ? d === D ? "Brak naddatku: średnica się nie zmienia, więc ostrze nie skrawa." : "Toczeniem zewnętrznym nie zwiększysz średnicy. Średnica po obróbce musi być mniejsza od średnicy pręta."
    : `aₚ = (${pl(D)} − ${pl(d)}) / 2 = ${pl(ap)} mm w jednym przejściu.`;
  return (
    <Fig id="tpw" title="Wałek z pręta: ile materiału usuwa nóż?" h={358}
      legend={[["acc", "ostrze i warstwa skrawana"], "dim", "stock"]}
      caption={<>U góry widok wzdłużny: pręt się obraca, nóż przesuwa się wzdłuż osi. Na dole widok od czoła z obiema średnicami; model zakłada współosiowość i jedno przejście.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-D`} n="Średnica pręta" sym="D" min={20} max={40} step={0.5} v={D} set={setD} txt={`${pl(D)} mm`} />
          <Suwak id={`${id}-d`} n="Średnica po toczeniu" sym="d" min={20} max={40} step={0.5} v={d} set={setd} txt={`${pl(d)} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite"><span>aₚ = <b>{ap === null ? "—" : pl(ap)}</b> mm</span></div>
        <p className="t83-dna">{komunikat} Liczbę przejść w rzeczywistym procesie dobiera się do warunków obróbki.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          {/* uchwyt i pręt */}
          <rect x={14} y={ax - r0 - 10} width={x0 - 14} height={2 * r0 + 20} className="holder" />
          <path d={`M ${x0} ${ax - r0} H ${xc} V ${ax - r1} H ${xk} V ${ax + r1} H ${xc} V ${ax + r0} H ${x0} Z`} fill={c.hatch} className="p-con" />
          {xc < xk && <path d={`M ${xc} ${ax - r0} H ${xk} M ${xc} ${ax + r0} H ${xk}`} className="p-cons" />}
          {[0, 1, 2, 3].map((i) => { const u = ((i + kat) % 4) / 4, y = ax - r0 * Math.cos(u * Math.PI); return u < 0.98 && u > 0.02 ? <line key={i} x1={x0 + 6} y1={y} x2={xc - 6} y2={y} className="p-cons" opacity={0.6} /> : null; })}
          <line x1={8} y1={ax} x2={xk + 22} y2={ax} className="axis-c" />
          {/* nóż nad prętem, wiór z powierzchni natarcia */}
          {ap !== null && <g>
            <path d={`M ${xt} ${ax - r1} L ${xt + 14} ${ax - r1 - 30} L ${xt + 34} ${ax - r1 - 30} L ${xt + 8} ${ax - r1} Z`} className="cutter" />
            <path d={`M ${xt} ${ax - r1} L ${xt + 8} ${ax - r1}`} className="p-acc thick" />
            {xt < xk && <path d={`M ${xt + 2} ${ax - r1 - 3} q -8 -10 -2 -18 q 6 -6 10 2`} className="p-acc" fill="none" />}
            <line x1={xt + 40} y1={ax - r1 - 18} x2={xt + 22} y2={ax - r1 - 18} className="p-acc" markerEnd={c.a("acc")} />
            <T x={Math.min(xt + 44, 330)} y={ax - r1 - 14} cls="t-sm">posuw</T>
          </g>}
          <T x={x0 + 4} y={ax + r0 + 14} cls="t-sm t-mut">obraca się pręt</T>
          {xc < xk - 30 && <T x={(xc + xk) / 2} y={ax + r1 + 14} anchor="middle" cls="t-sm t-mut">po obróbce</T>}
          {/* widok od czoła */}
          <circle cx={cx} cy={cy} r={(D / 2) * k} fill={c.hatch} className="p-con" />
          <circle cx={cx} cy={cy} r={(Math.min(d, D) / 2) * k} className={ap === null ? "p-con" : "p-acc"} fill="none" />
          <line x1={cx} y1={cy} x2={cx + (D / 2) * k + 10} y2={cy} className="axis-c" />
          <Dim c={c} x1={cx - (D / 2) * k} y1={cy + (D / 2) * k + 10} x2={cx + (D / 2) * k} y2={cy + (D / 2) * k + 10} label={`⌀${pl(D)}`} lside={1} />
          {ap !== null && <g>
            <line x1={cx + (d / 2) * k} y1={cy - 6} x2={cx + (d / 2) * k} y2={cy - 30} className="p-ext" />
            <line x1={cx + (D / 2) * k} y1={cy - 6} x2={cx + (D / 2) * k} y2={cy - 30} className="p-ext" />
            <line x1={cx + (d / 2) * k + 30} y1={cy - 26} x2={cx + (D / 2) * k} y2={cy - 26} className="p-dim" markerEnd={c.a("dim")} />
            <T x={cx + (D / 2) * k + 6} y={cy - 30} cls="t-sm t-mono">aₚ = {pl(ap)}</T>
            <T x={cx + 20} y={cy + 14} cls="t-sm t-mono">⌀{pl(d)}</T>
          </g>}
          <T x={cx + (D / 2) * k + 28} y={cy + 34} cls="t-sm t-mut">widok od czoła</T>
        </g>
      )}
    </Fig>
  );
});

export function SprawdzPodstawy() {
  return (
    <div className="wzor-suwaki fig-ws od-sprawdz">
      <Pytanie q="Po toczeniu średnica zmalała z 40 do 37 mm w jednym przejściu. Jaka była głębokość skrawania?" dobra={1}
        odp={["3 mm", "1,5 mm", "0,75 mm"]}
        wyj={() => <>Głębokość liczysz na promieniu: (40 − 37) / 2 = 1,5 mm.</>} />
      <Pytanie q="Czy brak widocznych gołym okiem wiórów wystarcza, żeby wykluczyć skrawanie?" dobra={1}
        odp={["Tak", "Nie"]}
        wyj={() => <>Podczas szlifowania ziarna ścierne mogą oddzielać mikroskopijne wióry.</>} />
    </div>
  );
}
