"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";

/*
  Mapa twardość–ciągliwość materiałów narzędziowych (paczka Materiały, 2026-12-15).
  Oś pionowa: zakres twardości HV grupy (Mitsubishi Materials, skala logarytmiczna).
  Oś pozioma: kolejność ciągliwości — porządek jakościowy, nie wartości liczbowe.
  Dane w opisach: Zaleski i Matuszak (rozdz. 3.3), Mitsubishi, Sandvik, NTK, BIG DAISHOWA.
*/

type Mat = {
  k: string; n: string; hv: [number, number]; x: number;
  tw: string; temp: string; do: string; nie: string;
};

const MATS: Mat[] = [
  { k: "pcd", n: "PCD", hv: [8000, 12000], x: 0.08,
    tw: "8000–12 000 HV", temp: "diament: do ok. 700 °C",
    do: "aluminium i inne metale nieżelazne, tworzywa wzmacniane włóknem",
    nie: "stal, żeliwo, stopy niklu — węgiel diamentu reaguje z żelazem" },
  { k: "cbn", n: "CBN", hv: [2000, 5000], x: 0.22,
    tw: "2000–5000 HV", temp: "twardość zachowuje powyżej 1000 °C",
    do: "stal hartowana (do ok. 68 HRC), żeliwo, spieki",
    nie: "zgrubnej obróbki miękkiej stali; CBN stosuje się zwykle wykańczająco" },
  { k: "cer", n: "ceramika", hv: [1000, 4000], x: 0.36,
    tw: "1000–4000 HV (tlenkowa 1650–2400 HV)", temp: "pracuje do ok. 1200 °C",
    do: "żeliwo, stopy żaroodporne, materiały hartowane",
    nie: "uderzeń i niestabilnego mocowania — materiał kruchy" },
  { k: "cmt", n: "cermetal", hv: [500, 3000], x: 0.52,
    tw: "500–3000 HV", temp: "przewodzi ciepło ok. 4 razy słabiej niż węglik",
    do: "obróbka wykańczająca: duża prędkość, mały przekrój warstwy",
    nie: "obróbki zgrubnej z dużym przekrojem warstwy" },
  { k: "wc", n: "węglik", hv: [500, 3000], x: 0.68,
    tw: "500–3000 HV (gatunki WC-Co 1290–1700 HV30)", temp: "pracuje do ok. 900 °C",
    do: "płytki (80–90% to węglik powlekany), frezy i wiertła monolityczne",
    nie: "uderzeń przy małej zawartości kobaltu — gatunek twardy jest kruchy" },
  { k: "hss", n: "HSS", hv: [200, 1200], x: 0.88,
    tw: "200–1200 HV (62–66 HRC po hartowaniu)", temp: "pracuje do ok. 550–600 °C",
    do: "tanie narzędzia monolityczne, gdy liczy się ciągliwość",
    nie: "materiałów hartowanych" },
];

const X0 = 52, X1 = 344, Y0 = 214, Y1 = 46;
const LO = Math.log10(150), HI = Math.log10(14000);
const Y = (hv: number) => Y0 - ((Math.log10(hv) - LO) / (HI - LO)) * (Y0 - Y1);
const X = (t: number) => X0 + t * (X1 - X0);

export function HardnessToughnessMap() {
  const [sel, setSel] = useState("wc");
  const m = MATS.find((q) => q.k === sel) ?? MATS[0];
  return (
    <Fig id="mht" title="Twardość i ciągliwość: dotknij materiału" h={246}
      legend={[["acc", "wybrany materiał"], ["allow", "zakres twardości grupy"]]}
      caption={<>Twardość według tabeli Mitsubishi Materials w skali logarytmicznej; położenie w poziomie to kolejność ciągliwości, nie wartość liczbowa.</>}
      notes={<div className="mht-panel">
        <div className="mht-chips" role="group" aria-label="Materiał ostrza">
          {MATS.map((q) => <button key={q.k} type="button" aria-pressed={q.k === sel} onClick={() => setSel(q.k)}>{q.n}</button>)}
        </div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Twardość</dt><dd>{m.tw}</dd></div>
          <div><dt>Ciepło</dt><dd>{m.temp}</dd></div>
          <div><dt>Do czego</dt><dd>{m.do}</dd></div>
          <div><dt>Unikaj</dt><dd>{m.nie}</dd></div>
        </dl>
      </div>}>
      {(c) => (
        <g>
          <line x1={X0} y1={Y0} x2={X1} y2={Y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 6} className="ax" markerEnd={c.a("dim")} />
          {[200, 500, 1000, 2000, 5000, 10000].map((v) => (
            <g key={v}>
              <line x1={X0} y1={Y(v)} x2={X1 - 8} y2={Y(v)} className="gr-min" />
              <T x={X0 - 5} y={Y(v) + 4} anchor="end" cls="t-tick">{v >= 1000 ? `${v / 1000}k` : v}</T>
            </g>
          ))}
          <T x={X0 + 6} y={Y1 - 6} cls="t-ax">HV</T>
          <T x={X1} y={Y0 + 18} anchor="end" cls="t-ax">większa ciągliwość →</T>
          {MATS.map((q) => {
            const on = q.k === sel, x = X(q.x), ya = Y(q.hv[1]), yb = Y(q.hv[0]);
            const w = 40;
            return (
              /* klik na wykresie to skrót dla myszy i dotyku; klawiatura i czytnik ekranu używają przycisków pod wykresem */
              <g key={q.k} className="mht-blob" onClick={() => setSel(q.k)}>
                <rect x={x - w / 2} y={ya} width={w} height={yb - ya} rx={w / 2 - 2} className={on ? "mht-on" : "allow"} />
                <g transform={yb - ya < 30 ? undefined : `rotate(-90 ${x} ${(ya + yb) / 2})`}>
                  <T x={x} y={(ya + yb) / 2 + 4} anchor="middle" cls={on ? "t-sm t-b t-acc" : "t-sm t-b"}>{q.n}</T>
                </g>
              </g>
            );
          })}
        </g>
      )}
    </Fig>
  );
}
