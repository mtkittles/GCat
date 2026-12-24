"use client";

import WzorPrzewijany from "@/components/WzorPrzewijany";
import { useId, useMemo, useState, type CSSProperties } from "react";
import { tex } from "@/components/Wzor";
import { bladSuwakow, formatuj, formatujWynik, licz, parsuj, parsujWarunki, parsujZmienne, poza } from "@/lib/wyrazenie";

/*
  <WzorSuwaki> (V3.3a) — wzór w ramce jak <Wzor>, pod nim suwaki zmiennych i wynik liczony na żywo.
  Atrybuty: f (LaTeX wzoru), wynik (symbol wyniku w LaTeX), jednostka, oblicz (wyrażenie, lib/wyrazenie.ts),
  zmienne (suwaki), cyfry (miejsca po przecinku, domyślnie 2), warunek (granice wzoru, lib/wyrazenie.ts),
  caption (podpis nad wzorem). Poza granicą wzoru wynik znika, a w jego miejscu stoi powód.
  Bez JavaScriptu (pierwsze malowanie) widać wzór i wynik dla wartości startowych.
*/

export interface WzorSuwakiProps { f: string; wynik?: string; jednostka?: string; oblicz: string; zmienne: string; cyfry?: string; warunek?: string; caption?: string }

export default function WzorSuwaki({ f, wynik, jednostka, oblicz, zmienne, cyfry, warunek, caption }: WzorSuwakiProps) {
  const id = useId();
  const blad = bladSuwakow({ oblicz, zmienne, cyfry, warunek });
  const dane = useMemo(() => (blad ? null : { w: parsuj(oblicz), s: parsujZmienne(zmienne), g: parsujWarunki(warunek ?? "") }), [blad, oblicz, zmienne, warunek]);
  const [idx, setIdx] = useState<Record<string, number>>({});
  if (!dane) return <div className="wzor wzor-suwaki"><span className="wzor-err">Błąd bloku „Wzór z suwakami”: {blad}</span></div>;

  const poz = (n: string, start: number, ws: number[]) => idx[n] ?? ws.findIndex((v) => Math.abs(v - start) < 1e-9);
  const env = Object.fromEntries(dane.s.map((x) => [x.nazwa, x.wartosci[poz(x.nazwa, x.start, x.wartosci)]]));
  const d = cyfry ? Number(cyfry) : 2;
  const v = licz(dane.w, env), granica = poza(dane.g, env), bezWyniku = !!granica?.twardy;
  const zmienione = dane.s.some((x) => poz(x.nazwa, x.start, x.wartosci) !== poz("", x.start, x.wartosci));
  const jedn = jednostka ? ` ${jednostka}` : "";

  return (
    <figure className="wzor wzor-suwaki">
      {caption && <figcaption className="wzor-cap">{caption}</figcaption>}
      <WzorPrzewijany html={tex(f, true)} />
      <div className="ws-rows">
        {dane.s.map((x) => {
          const i = poz(x.nazwa, x.start, x.wartosci), val = x.wartosci[i], txt = `${formatuj(val, 4)}${x.jedn && x.jedn !== "–" ? ` ${x.jedn}` : ""}`;
          return (
            <div key={x.nazwa} className="ws-row">
              <label htmlFor={`${id}-${x.nazwa}`} className="ws-sym" dangerouslySetInnerHTML={{ __html: tex(x.sym, false) }} />
              <div className="kn" style={{ "--p": `${(100 * i) / (x.wartosci.length - 1)}%` } as CSSProperties}>
                <input id={`${id}-${x.nazwa}`} type="range" min={0} max={x.wartosci.length - 1} step={1} value={i}
                  aria-label={x.jedn ? `${x.nazwa} [${x.jedn}]` : x.nazwa}
                  aria-valuetext={txt} onChange={(e) => setIdx((o) => ({ ...o, [x.nazwa]: Number(e.target.value) }))} />
              </div>
              <output htmlFor={`${id}-${x.nazwa}`} className="ws-val">{txt}</output>
            </div>
          );
        })}
      </div>
      <div className="ws-wynik" aria-live="polite">
        {wynik && <span dangerouslySetInnerHTML={{ __html: tex(wynik, false) }} />}
        <span className="ws-eq">=</span>
        <b>{bezWyniku ? "—" : `${formatujWynik(v, d)}${jedn}`}</b>
        {granica && <span className={`ws-granica${bezWyniku ? " is-brak" : ""}`}>{granica.tekst}</span>}
      </div>
      {zmienione && <div className="ws-reset"><button type="button" onClick={() => setIdx({})}>Wróć do wartości z przykładu</button></div>}
    </figure>
  );
}
