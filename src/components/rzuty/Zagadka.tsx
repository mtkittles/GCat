"use client";
import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { miejsce, RZUT_NAZWA, ZAGADKI, type Metoda, type Strona } from "@/lib/rzuty";
import { Izo, RzutSvg, SymbolMetody } from "./Arkusz";

/* Zagadka „jaką metodą to narysowano?”: rzut główny i dwa rzuty ułożone według jednej z metod, bez symbolu. Kolejność stała (bez losowania przy renderze). */
const RUNDY: { c: number; m: Metoda; boczny: "lewo" | "prawo" }[] = [
  { c: 0, m: "trzeci", boczny: "prawo" }, { c: 1, m: "pierwszy", boczny: "lewo" }, { c: 2, m: "pierwszy", boczny: "prawo" },
  { c: 1, m: "trzeci", boczny: "lewo" }, { c: 2, m: "trzeci", boczny: "prawo" }, { c: 0, m: "pierwszy", boczny: "prawo" },
];
export default function Zagadka() {
  const [i, setI] = useState(0), [odp, setOdp] = useState<Metoda | null>(null), [pkt, setPkt] = useState(0);
  const r = RUNDY[i % RUNDY.length], b = ZAGADKI[r.c].b, k = 1.75, g = 24, [W, H, D] = b.w.map((v) => v * k);
  const x0 = 180 - W / 2, gr = (D + g) / 2, y0 = 112 - H / 2 + (r.m === "trzeci" ? gr : -gr);
  const xy = (s: Strona): [number, number] => { const [c, w] = miejsce(r.m, s); return [c === 0 ? x0 : c < 0 ? x0 - g - D : x0 + W + g, w === 0 ? y0 : w > 0 ? y0 - g - D : y0 + H + g]; };
  const ok = odp === r.m, [bc] = miejsce(r.m, r.boczny), strona = bc < 0 ? "lewej" : "prawej";
  const wybierz = (m: Metoda) => { if (odp) return; setOdp(m); if (m === r.m) setPkt(pkt + 1); };
  return (
    <Fig id="prz" title="Jaką metodą narysowano tę część?" h={odp ? 306 : 220}
      caption={<>Rzut główny jest w środku; linia kreskowa to krawędź niewidoczna. Rzuty policzone z modelu części, wymiary poglądowe.</>}
      notes={<div className="mht-panel fig-ws">
        <div className="ia-akcje" role="group" aria-label="Odpowiedź">
          {(["pierwszy", "trzeci"] as const).map((m) => <button key={m} type="button" className="ia-play" aria-pressed={odp === m} disabled={!!odp && odp !== m} onClick={() => wybierz(m)}>{m === "pierwszy" ? "Pierwszy kąt" : "Trzeci kąt"}</button>)}
          {odp && <button type="button" className="ia-play" onClick={() => { setI(i + 1); setOdp(null); }}>Następna część</button>}
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Wynik</dt><dd>{odp ? <>{ok ? <b>Dobrze.</b> : <b className="t-bad">Nie tym razem.</b>} Z {strona} strony leży {RZUT_NAZWA[r.boczny]}, więc to metoda {r.m === "pierwszy" ? "pierwszego" : "trzeciego"} kąta.</> : "Porównaj rzut boczny z rzutem głównym: które krawędzie widać, a które są kreskowe?"}</dd></div>
          <div><dt>Punkty</dt><dd>{pkt} z {i + (odp ? 1 : 0)}</dd></div>
        </dl>
      </div>}>
      {() => (
        <g>
          {(["przod", r.boczny, "gora"] as Strona[]).map((s) => { const [x, y] = xy(s); return <g key={s} transform={`translate(${Math.round(x)} ${Math.round(y)})`}><RzutSvg b={b} s={s} k={k} /></g>; })}
          {odp && <g><line x1={20} y1={220} x2={340} y2={220} className="p-ext" /><Izo b={b} x={100} y={264} k={0.82} /><SymbolMetody m={r.m} x={200} y={254} k={1.1} /><T x={196} y={286} cls="t-sm t-b">{r.m === "pierwszy" ? "pierwszy kąt" : "trzeci kąt"}</T></g>}
        </g>
      )}
    </Fig>
  );
}
