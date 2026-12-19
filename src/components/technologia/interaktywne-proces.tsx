"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Dim, Fig, T } from "@/components/fig";
import { add, Chip, chipGeo, dp, mul, Noz, nozGeo, type Pt } from "./fig-skrawanie";

/*
  Rysunki z suwakami (standard paczek od 2026-12-15: 1–2 elementy interaktywne na paczkę).
  Geometria z tych samych funkcji co rysunki statyczne (fig-skrawanie.tsx).
*/

function Suwak({ id, sym, min, max, step, v, set, txt }: { id: string; sym: ReactNode; min: number; max: number; step: number; v: number; set: (x: number) => void; txt: string }) {
  return (
    <div className="ws-row">
      <label htmlFor={id} className="ws-sym">{sym}</label>
      <div className="kn" style={{ "--p": `${(100 * (v - min)) / (max - min)}%` } as CSSProperties}>
        <input id={id} type="range" min={min} max={max} step={step} value={v} aria-valuetext={txt} onChange={(e) => set(Number(e.target.value))} />
      </div>
      <output htmlFor={id} className="ws-val">{txt}</output>
    </div>
  );
}

const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",");

/* ================= wiór: kąt natarcia i współczynnik grubości wióra ================= */
export function ChipSliders() {
  const id = useId();
  const [gamma, setGamma] = useState(10);
  const [r, setR] = useState(0.4);
  const h = 14;
  const g = gamma * Math.PI / 180;
  const phi = Math.atan((r * Math.cos(g)) / (1 - r * Math.sin(g))) * 180 / Math.PI;
  const geo = nozGeo(214, 168, 0.95, gamma, gamma + 6);
  const ch = chipGeo({ tip: geo.tip, d: geo.d, n: geo.n, h, phi, lc: Math.max(30, (h / r) * 1.3), r0: 44, sweep: 200 });
  const m = ch.mid(Math.max(16, ch.hch * 0.8));
  const ci = add(m.c, mul(m.nn, -ch.hch / 2)), co = add(m.c, mul(m.nn, ch.hch / 2));
  const S: Pt = ch.S;
  return (
    <Fig id="wsi" title="Wiór: przesuń suwaki" h={236}
      legend={[["acc", "wiór"], ["cons", "płaszczyzna ścinania"], "stock"]}
      caption={<>Kąt ścinania liczony ze wzoru tg φ = r·cos γ / (1 − r·sin γ) (Michigan State University); grubość warstwy i szerokość stałe, geometria poglądowa.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-g`} sym={<>γ <span className="sr-only">kąt natarcia</span></>} min={-8} max={20} step={1} v={gamma} set={setGamma} txt={`${gamma}°`} />
          <Suwak id={`${id}-r`} sym={<>r <span className="sr-only">współczynnik grubości wióra</span></>} min={0.25} max={0.7} step={0.01} v={r} set={setR} txt={pl(r)} />
        </div>
        <div className="ws-wynik" aria-live="polite">
          <span>φ ≈ <b>{pl(phi, 0)}°</b></span><span>Λh = 1/r ≈ <b>{pl(1 / r, 1)}</b></span>
        </div>
        {(phi < 10 || phi > 35) && <p className="ws-uwaga">Poza przedziałem orientacyjnym 10–35° podanym w źródle.</p>}
        <div className="ia-akcje"><button type="button" className="ia-play" disabled={gamma === 10 && r === 0.4} onClick={() => { setGamma(10); setR(0.4); }}>Wróć do przykładu</button></div>
      </div>}>
      {(c) => (
        <g>
          <path d={dp([[8, S[1]], S, geo.tip, [352, geo.tip[1]], [352, 226], [8, 226]])} fill={c.hatch} className="p-con" />
          <Chip g={ch} />
          <Noz g={geo} an={gamma + 6} groove={false} />
          <line x1={geo.tip[0]} y1={geo.tip[1]} x2={S[0]} y2={S[1]} className="p-cons thick" />
          <Dim c={c} x1={24} y1={S[1]} x2={24} y2={geo.tip[1]} label="h" cls="t-mono t-b" lside={1} />
          <Dim c={c} x1={ci[0]} y1={ci[1]} x2={co[0]} y2={co[1]} label="hch" cls="t-mono t-b" lside={-1} />
          <T x={S[0] - 6} y={S[1] + 22} anchor="end" cls="t-sm t-mono t-acc">φ ≈ {pl(phi, 0)}°</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wykres stabilności: obroty i głębokość ================= */
const X0 = 44, Y0 = 200, X1 = 340, YT = 44;
const CS = [58, 90, 130, 184, 250, 330, 420];
/** granica stabilności (w pikselach nad osią) dla położenia x — ta sama funkcja co rysunek dpl */
export function lobeAp(x: number): number {
  let ap = 999;
  CS.forEach((cx, j) => {
    const w = (CS[Math.min(j + 1, CS.length - 1)] - CS[Math.max(j - 1, 0)]) / 4;
    ap = Math.min(ap, 40 + (40 + j * 8) * ((x - cx) / w) ** 2);
  });
  const pd = x < 72 ? (72 - x) * 3.2 : 0;
  return Math.min(Y0 - 6 - (YT + 8), ap + pd);
}

export function StabilitySliders() {
  const id = useId();
  const [n, setN] = useState(60);
  const [a, setA] = useState(40);
  const x = X0 + 4 + (n / 100) * (X1 - 14 - X0);
  const lim = lobeAp(x);
  const apPx = 6 + (a / 100) * (Y0 - 6 - YT - 14);
  const stab = apPx < lim;
  const pts: Pt[] = [];
  for (let xx = X0 + 4; xx <= X1 - 10; xx += 2) pts.push([xx, Y0 - 6 - lobeAp(xx)]);
  const amp = stab ? 0.6 : Math.min(7, 1.5 + (apPx - lim) / 8);
  const wave = Array.from({ length: 80 }, (_, i) => { const xx = 196 + i * 1.9; return [xx, 226 + amp * Math.sin(i * 0.9)] as Pt; });
  return (
    <Fig id="dsi" title="Wykres stabilności: przesuń suwaki" h={250}
      legend={[["cut", "skrawanie stabilne"], ["acc", "granica stabilności"], ["bad", "drgania"]]}
      caption={<>Schemat bez wartości liczbowych: granicę dla konkretnego narzędzia daje pomiar testem młotkowym (Altintas i współautorzy, MMS).</>}
      notes={<div className="wzor-suwaki fig-ws">
        <div className="ws-rows">
          <Suwak id={`${id}-n`} sym="n" min={0} max={100} step={1} v={n} set={setN} txt={`${n}%`} />
          <Suwak id={`${id}-a`} sym="ap" min={0} max={100} step={1} v={a} set={setA} txt={`${a}%`} />
        </div>
        <div className="ws-wynik" aria-live="polite"><b>{stab ? "skrawanie stabilne" : "drgania"}</b></div>
      </div>}>
      {(c) => (
        <g>
          <line x1={X0} y1={Y0} x2={X1} y2={Y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={X0} y1={Y0} x2={X0} y2={YT} className="ax" markerEnd={c.a("dim")} />
          <T x={X1} y={Y0 + 16} anchor="end" cls="t-ax">obroty n</T>
          <T x={X0 + 8} y={YT + 4} cls="t-ax">ap graniczne</T>
          <path d={`${dp(pts, false)} L ${X1 - 10} ${Y0} L ${X0 + 4} ${Y0} Z`} className="p-fill-cut" opacity={0.6} />
          <path d={dp(pts, false)} className="p-acc thick" fill="none" />
          <line x1={x} y1={Y0} x2={x} y2={Y0 - 6 - apPx} className="p-cons" />
          <circle cx={x} cy={Y0 - 6 - apPx} r={6} className={stab ? "p-fill-cut" : "p-fill-bad"} />
          <T x={54} y={YT + 24} cls="t-sm t-mut">tłumienie</T>
          <T x={54} y={YT + 38} cls="t-sm t-mut">procesowe</T>
          <T x={190} y={230} anchor="end" cls="t-sm t-mut">powierzchnia:</T>
          <path d={dp(wave, false)} className={stab ? "p-cut" : "crack"} fill="none" />
        </g>
      )}
    </Fig>
  );
}
