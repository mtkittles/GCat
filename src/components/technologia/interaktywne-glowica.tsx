"use client";

import { useId, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Dim, Fig, Pt, T } from "@/components/fig";
import { WiertloPion } from "@/components/fig-narzedzia";
import { polozenieGlowicy, wyjscieWiertla } from "@/lib/obrobka-geometria";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { chwyt } from "@/lib/ui/chwyt";

/* Paczka C2b: położenie głowicy względem płyty (04.05) i wyjście wiertła z płyty (06.07). */

const pl = (x: number, d = 0) => x.toFixed(d).replace(".", ",");
const r1 = (x: number) => Math.round(x * 10) / 10;

/* ================= głowica: oś Y, pokrycie płyty i grubość wióra na wejściu i wyjściu ================= */
interface Polozenie { fig: string; tytul: string; d: number; b: number; z: number; start: number; zakres: [number, number]; presety: [string, string][]; k: number; przedmiot: string; podpis: ReactNode; znakOpis?: string }
function PolozenieOsi({ fig, tytul, d: DC, b: B, z: ZEBY, start, zakres, presety, k, przedmiot, podpis, znakOpis }: Polozenie) {
  const id = useId();
  const [y, setY] = useState(start);
  const [drag, setDrag] = useState(false);
  const [ref, t, play, setPlay] = useClock();
  const yb = 186, Y = (mm: number) => yb - mm * k;       // Y programu rośnie w górę
  const xL = 46, xR = 306, R = (DC / 2) * k;
  const cx = 168 + ((t * 10) % 70), cy = Y(y);
  const w = polozenieGlowicy(DC, y, B);
  const gora = Math.min(B, y + DC / 2), dol = Math.max(0, y - DC / 2);
  const at = (fi: number, rr: number): [number, number] => [r1(cx + Math.cos(fi) * rr), r1(cy - Math.sin(fi) * rr)];
  // warstwa skrawana: grubość proporcjonalna do cos φ, powiększona
  const N = 40, zew: string[] = [], wew: string[] = [];
  for (let i = 0; i <= N; i++) {
    const fi = w.fiWej - ((w.fiWej + w.fiWyj) * i) / N;
    zew.push(at(fi, R).join(" ")); wew.push(at(fi, R - 14 * Math.max(0, Math.cos(fi))).join(" "));
  }
  const pWej = at(w.fiWej, R), pWyj = at(-w.fiWyj, R);
  const setFrom = (e: RPointerEvent<SVGElement>) => {
    const svg = ref.current?.ownerSVGElement; if (!svg) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.getScreenCTM(); if (!m) return;
    setY(Math.max(zakres[0], Math.min(zakres[1], Math.round((yb - pt.matrixTransform(m.inverse()).y) / k))));
  };
  const pas = w.pas > 0 ? ` Zostaje nieobrobiony pas ${pl(w.pas, w.pas % 1 ? 1 : 0)} mm.` : "";
  const opis = y >= B ? "Oś leży na krawędzi: ostrze wchodzi w materiał od razu z największą grubością wióra."
    : y === B / 2 ? "Wiór na wyjściu ostrza jest tak samo gruby jak na wejściu."
    : y > B / 2 ? "Oś jest przesunięta w stronę wejścia: ostrze wychodzi z cieńszym wiórem."
    : "Oś jest przesunięta w stronę wyjścia: ostrze wychodzi z grubszym wiórem.";
  return (
    <Fig id={fig} code="ae" title={tytul} h={258} znak={znakOpis ? "uproszczony" : undefined} znakOpis={znakOpis}
      legend={[["acc", "warstwa skrawana"], ["s2", "wejście i wyjście ostrza"], ["bad", "nieobrobiony pas"], ["cons", `oś ${przedmiot} Y${B / 2}`]]}
      caption={podpis}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Położenie osi" v={String(y)} set={(x) => setY(Number(x))} items={presety} />
        <div className="ws-rows">
          <Suwak id={`${id}-y`} n="Położenie osi głowicy" sym="Y" min={zakres[0]} max={zakres[1]} step={1} v={y} set={setY} txt={`${y} mm`} />
        </div>
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>wiór na wejściu <b>{Math.round(w.hWej * 100)}</b>%</span><span>na wyjściu <b>{Math.round(w.hWyj * 100)}</b>%</span>
        </div>
        <p className="t83-dna">{opis}{pas} Głowica obejmuje Y od {String(y - DC / 2).replace("-", "−").replace(".", ",")} do {String(y + DC / 2).replace(".", ",")} mm.</p>
      </div>}>
      {(c) => (
        <g ref={ref}>
          <rect x={xL} y={Y(B)} width={xR - xL} height={B * k} className="p-con plyta" />
          <rect x={xL} y={Y(gora)} width={r1(cx - xL)} height={r1((gora - dol) * k)} className="matryca" />
          {gora < B && <rect x={xL} y={Y(B)} width={r1(cx - xL)} height={r1((B - gora) * k)} className="p-fill-bad" />}
          {dol > 0 && <rect x={xL} y={Y(dol)} width={r1(cx - xL)} height={r1(dol * k)} className="p-fill-bad" />}
          <line x1={xL - 12} y1={Y(B / 2)} x2={xR + 12} y2={Y(B / 2)} className="p-cons" />
          <T x={xL + 6} y={Y(B / 2) - 6} cls="t-sm t-mut">obrobione</T>
          <circle cx={r1(cx)} cy={r1(cy)} r={R} className="nt-korpus nt-sam" opacity={0.9} />
          <path d={`M ${zew.join(" L ")} L ${wew.reverse().join(" L ")} Z`} className="mht-on" />
          {Array.from({ length: ZEBY }, (_, i) => { const fi = (i * 2 * Math.PI) / ZEBY - t * 1.6, p = at(fi, R - 5); return <rect key={i} x={p[0] - 4} y={p[1] - 4} width={8} height={8} rx={1} className="nt-plytka" transform={`rotate(${r1((-fi * 180) / Math.PI)} ${p[0]} ${p[1]})`} />; })}
          <path d={`M ${at(2.5, R - 18).join(" ")} A ${R - 18} ${R - 18} 0 0 1 ${at(1.5, R - 18).join(" ")}`} className="rot" markerEnd={c.a("dim")} />
          <Pt x={pWej[0]} y={pWej[1]} dot="pt-s2" />
          <Pt x={pWyj[0]} y={pWyj[1]} dot="pt-s2" />
          <T x={pWej[0] + 8} y={pWej[1] - 6} cls="t-sm">wejście</T>
          <T x={pWyj[0] + 8} y={pWyj[1] + 14} cls="t-sm">wyjście</T>
          <circle cx={r1(cx)} cy={r1(cy)} r={3} className="pt" />
          <T x={r1(cx)} y={r1(cy + 16)} anchor="middle" cls="t-sm t-mono t-b">Y{y}</T>
          <Dim c={c} x1={26} y1={Y(B)} x2={26} y2={Y(0)} label="ae" lside={1} />
          <T x={xR + 8} y={Y(B) + 4} cls="t-sm t-mono t-mut">Y{B}</T>
          <T x={xR + 8} y={Y(0) + 4} cls="t-sm t-mono t-mut">Y0</T>
          <line x1={xL} y1={248} x2={xL + 46} y2={248} className="p-cut" markerEnd={c.a("cut")} />
          <T x={xL + 54} y={252} cls="t-sm">posuw X+</T>
          <circle cx={r1(cx)} cy={r1(cy)} r={R} fill="transparent" ref={chwyt} style={{ cursor: "ns-resize" }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); setDrag(true); setFrom(e); }}
            onPointerMove={(e) => { if (drag) setFrom(e); }} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)} />
        </g>
      )}
    </Fig>
  );
}
/** 04.05: głowica ⌀80, płyta 60 mm. */
export const FaceMillPosition = zPrzykladem(function FaceMillPosition() {
  return <PolozenieOsi fig="tkp" tytul="Położenie głowicy: przesuń oś" d={80} b={60} z={6} start={35} zakres={[10, 50]} k={1.5} przedmiot="płyty"
    presety={[["35", "Y35 z programu"], ["30", "Y30 w osi"], ["20", "Y20"], ["45", "Y45"]]}
    podpis={<>Widok z góry, posuw w kierunku X+ i obroty M03, jak w programie: płyta 60 mm, głowica ⌀80 mm. Grubość wióra podana względem największej, powiększona na rysunku.</>} />;
});
/** Lekcja F6.1: głowica ⌀63, płytka z kursu 50 mm. */
export const OsGlowicy = zPrzykladem(function OsGlowicy() {
  return <PolozenieOsi fig="f61os" tytul="Gdzie ustawić oś głowicy" d={63} b={50} z={5} start={28} zakres={[10, 50]} k={1.8} przedmiot="płytki"
    presety={[["28", "Y28 z programu"], ["25", "Y25 w osi"], ["20", "Y20"], ["50", "Y50 na krawędzi"]]}
    znakOpis="Grubość wióra podano względem największej i powiększono na rysunku."
    podpis={<>Widok z góry, posuw w kierunku X+ i obroty w prawo (M03). Porównaj grubość warstwy skrawanej tam, gdzie ostrze wchodzi w materiał, i tam, gdzie z niego wychodzi.</>} />;
});

/* ================= wiercenie przelotowe: czy pełna średnica wyszła z płyty ================= */
export const DrillExit = zPrzykladem(function DrillExit() {
  const id = useId();
  const [z, setZ] = useState(-34);
  const [phi, setPhi] = useState(140);
  const k = 3.6, yT = 66, xH = 130, D = 12, t = 30, stol = 10;
  const Y = (q: number) => yT - q * k, d = D * k, w = wyjscieWiertla(z, t, D, phi), tip = Y(z);
  const zle = w.pelna < 0, kolizja = w.wierzcholek >= stol;
  const z2 = (q: number) => pl(q, Number.isInteger(q) ? 0 : 1).replace("-", "−");
  return (
    <Fig id="t84" title="Wyjście wiertła z płyty" h={250}
      legend={["stock", ["bad", "niepełna średnica albo kolizja"], "dim"]}
      caption={<>Wiertło ⌀12 mm i płyta 30 mm na podkładkach 10 mm, wartości przyjęte do rachunku. Stożek liczony jako symetryczny, bez zaokrągleń ostrza.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Kąt wierzchołkowy" v={String(phi)} set={(x) => setPhi(Number(x))} items={[["140", "140°"], ["118", "118°"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-z`} n="Położenie wierzchołka wiertła" sym="Z" min={-41} max={-29} step={0.5} v={z} set={setZ} txt={`Z${z2(z)}`} />
        </div>
        <div className="ia-akcje"><Przywroc /></div>
        <div className="ws-wynik" aria-live="polite">
          <span>stożek <b>{pl(w.stozek, 2)}</b> mm</span><span>pełna średnica pod płytą <b>{pl(w.pelna, 2).replace("-", "−")}</b> mm</span>
        </div>
        <p className={`ws-uwaga${zle || kolizja ? " zle" : ""}`}>{kolizja ? "Wierzchołek dochodzi do stołu. Zmniejsz głębokość albo podłóż wyższe podkładki." : zle ? "Otwór nie ma jeszcze pełnej średnicy na całej grubości płyty." : `Otwór ma pełną średnicę. Wierzchołek wystaje ${pl(w.wierzcholek, 1)} mm pod płytę, do stołu zostaje ${pl(stol - w.wierzcholek, 1)} mm.`}</p>
      </div>}>
      {(c) => (
        <g>
          <path d={`M 30 ${Y(0)} H ${xH - d / 2} V ${Y(-t)} H 30 Z M ${xH + d / 2} ${Y(0)} H 236 V ${Y(-t)} H ${xH + d / 2} Z`} className="p-con" fill={c.hatch} />
          {zle && <path d={`M ${xH - d / 2} ${r1(tip - w.stozek * k)} L ${xH} ${r1(Math.min(tip, Y(-t)))} L ${xH + d / 2} ${r1(tip - w.stozek * k)} V ${Y(-t)} H ${xH - d / 2} Z`} className="p-fill-bad" />}
          <rect x={30} y={Y(-t)} width={34} height={stol * k} className="holder" />
          <rect x={202} y={Y(-t)} width={34} height={stol * k} className="holder" />
          <rect x={20} y={Y(-t - stol)} width={226} height={14} className="holder" />
          <T x={xH} y={Y(-t - stol) + 30} anchor="middle" cls="t-sm t-mut">stół</T>
          <WiertloPion x={xH} yTip={r1(tip)} d={d} lc={245} phi={phi} />
          <line x1={240} y1={Y(0)} x2={262} y2={Y(0)} className="p-ext" /><T x={266} y={Y(0) + 4} cls="t-sm t-mono">Z0</T>
          <line x1={240} y1={Y(-t)} x2={262} y2={Y(-t)} className="p-ext" /><T x={266} y={Y(-t) + 2} cls="t-sm t-mono">Z−30</T>
          <line x1={xH} y1={r1(tip)} x2={262} y2={r1(tip)} className={kolizja ? "p-bad" : "p-cons"} /><T x={266} y={r1(Math.max(tip + 4, Y(-t) + 16))} cls="t-sm t-mono t-b">Z{z2(z)}</T>
        </g>
      )}
    </Fig>
  );
});
