"use client";
/*
  Filtr Gaussa w ruchu (2026-12-16): okno wag jedzie po profilu i rysuje linię średnią; pod spodem zostaje chropowatość.
  Profil frezowany: ślad co 1 mm, falistość co 6 mm. Rachunki: lib/chropowatosc.ts.
*/
import { useMemo, useState, useId } from "react";
import { Fig, T } from "@/components/fig";
import { FDX, FL, liniaSrednia, parametry, profilFiltr, waga } from "@/lib/chropowatosc";
import { Odtworz, Przyciski, useClock } from "@/components/technologia/interaktywne-obliczenia";

const LC = [0.25, 0.8, 2.5], KROK = 3, r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number) => v.toFixed(2).replace(".", ",");
const X = (i: number) => r1(16 + (328 * i * FDX) / FL);
const OPIS: Record<string, string> = {
  "0.25": "Za krótki filtr. Linia średnia wchodzi w ślady freza, więc większość chropowatości trafia do falistości, a Ra wychodzi za małe.",
  "0.8": "Nadal za krótki dla śladów co 1 mm. Część śladu zostaje w falistości.",
  "2.5": "Ślady co 1 mm zostają w chropowatości, a fala co 6 mm odchodzi. To właściwy filtr dla tej powierzchni.",
};
export default function Filtr() {
  const id = useId(), [lc, setLc] = useState("2.5"), [ref, t, play, setPlay] = useClock(true), L = Number(lc);
  const wy = useMemo(() => Object.fromEntries(LC.map((c) => { const m = liniaSrednia(profilFiltr, FDX, c), z = profilFiltr.map((v, i) => v - m[i]), p = parametry(z, FDX), d = (w: number[], y0: number, k: number) => w.filter((_, i) => i % KROK === 0).map((v, i) => `${i ? "L" : "M"}${X(i * KROK)} ${r1(y0 - v * k)}`); return [String(c), { m, p, dm: d(m, 92, 5.2), dz: d(z, 202, 5.2) }]; })), []);
  const pr = useMemo(() => profilFiltr.filter((_, i) => i % KROK === 0).map((v, i) => `${i ? "L" : "M"}${X(i * KROK)} ${r1(92 - v * 5.2)}`).join(""), []);
  const w = wy[lc], n = profilFiltr.length - 1, u = Math.min(1, (t % 9) / 7.5), i0 = Math.round(u * n), k = Math.max(1, Math.round(i0 / KROK)), x0 = X(i0), szer = (L / FL) * 328, y0 = 92 - w.m[i0] * 5.2;
  const dzwon = Array.from({ length: 41 }, (_, i) => { const q = (i / 20 - 1) * L; return `${i ? "L" : "M"}${r1(x0 + (q / FL) * 328)} ${r1(146 - (waga(q, L) / waga(0, L)) * 20)}`; }).join("");
  return (
    <Fig id="cfi" title="Filtr Gaussa: co jest chropowatością, a co falistością" h={262}
      legend={[["con", "zmierzony profil"], ["acc", "linia średnia z filtru"]]}
      caption={<>Profil frezowany czołowo, ślad co 1 mm i fala co 6 mm, długość 12,5 mm; wysokości powiększone, wartości przykładowe.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Długość fali granicznej" v={lc} set={setLc} items={LC.map((c) => [String(c), `λc ${String(c).replace(".", ",")} mm`])} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Ra</dt><dd>{pl(w.p.Ra)} µm</dd></div><div><dt>Rz</dt><dd>{pl(w.p.Rz)} µm</dd></div><div><dt>Ocena</dt><dd>{OPIS[lc]}</dd></div>
        </dl>
      </div>}>
      {() => (
        <g ref={ref}>
          <T x={16} y={44} cls="t-sm t-b">profil po pomiarze</T>
          <path d={pr} className="chr-profil" /><path d={w.dm.slice(0, k + 1).join("")} className="p-acc" style={{ strokeWidth: 2.4 }} />
          <clipPath id={`${id}w`}><rect x={16} y={40} width={328} height={120} /></clipPath><path clipPath={`url(#${id}w)`} d={`${dzwon}L${r1(x0 + szer)} 146L${r1(x0 - szer)} 146Z`} className="allow" /><line x1={x0} y1={146} x2={x0} y2={r1(y0)} className="p-cons" /><circle cx={x0} cy={r1(y0)} r={4} className="pt-acc" />
          <T x={Math.min(300, Math.max(60, x0))} y={158} anchor="middle" cls="t-sm">okno filtru</T>
          <T x={16} y={174} cls="t-sm t-b">chropowatość = profil − linia średnia</T>
          <line x1={16} y1={202} x2={344} y2={202} className="axis-c" /><path d={w.dz.slice(0, k + 1).join("")} className="chr-profil" />
          <path d="M16 238H344M16 234v8M344 234v8" className="p-dim" /><T x={180} y={252} anchor="middle" cls="t-sm">12,5 mm</T>
        </g>
      )}
    </Fig>
  );
}
