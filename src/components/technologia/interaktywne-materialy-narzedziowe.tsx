"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { Odtworz, Przyciski, useClock } from "@/components/sterowanie";
import { Pytanie } from "./interaktywne-przedmiot";

/*
  Dział Materiały, karta 09.03 (raport 01–09, E5): przekrój płytki, temperatura krawędzi gatunku HH (Vornberger i in.),
  wałek gładki i z rowkiem wpustowym (skrawanie ciągłe a przerywane) z pytaniami o zapis w katalogu.
*/

type Pt = [number, number];
const P = (pts: Pt[], z = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + (z ? " Z" : "");
const r1 = (x: number) => Math.round(x * 10) / 10;

/* ================= przekrój płytki: podłoże, powłoka, metoda, gatunek ================= */
type Warstwa = "podloze" | "powloka" | "metoda" | "gatunek";
const WARSTWY: [Warstwa, string][] = [["podloze", "Podłoże"], ["powloka", "Powłoka"], ["metoda", "Metoda nanoszenia"], ["gatunek", "Gatunek"]];
const OPIS: Record<Warstwa, string> = {
  podloze: "Podłoże z węglika spiekanego WC–Co tworzy korpus płytki: ziarna węglika wolframu połączone kobaltem.",
  powloka: "TiN to przykład materiału powłoki. Powłoka jest cienka; na rysunku jej grubość powiększono.",
  metoda: "PVD to metoda nanoszenia powłoki, nie jej materiał. Tę samą metodą nanosi się różne materiały.",
  gatunek: "Symbol gatunku handlowego identyfikuje konkretny wariant w katalogu producenta: podłoże, powłokę i zastosowanie razem.",
};

export function PrzekrojPlytki() {
  const [w, setW] = useState<Warstwa>("podloze");
  const on = (k: Warstwa) => (w === k ? "p-fill-acc" : "holder");
  return (
    <Fig id="tpp" title="Przekrój płytki: co oznacza który zapis?" h={190}
      legend={[["acc", "wybrany element"], ["stock", "pozostałe"]]}
      caption={<>Schemat, grubość powłoki powiększona. Rodzaje i mechanizmy powłok opisuje artykuł Gatunki i powłoki.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Element" radio v={w} set={(v) => setW(v as Warstwa)} items={WARSTWY} />
        <p className="t83-dna" aria-live="polite">{OPIS[w]}</p>
      </div>}>
      {(c) => (
        <g>
          {/* podłoże: płytka w przekroju z krawędzią skrawającą po lewej */}
          <path d={P([[40, 150], [40, 74], [60, 62], [300, 62], [300, 150]])} className={on("podloze")} />
          {Array.from({ length: 34 }, (_, i) => { const x = 58 + (i % 17) * 14, y = 84 + Math.floor(i / 17) * 30 + (i % 2) * 8; return <path key={i} d={P([[x, y], [x + 7, y - 4], [x + 10, y + 3], [x + 3, y + 7]])} className="p-con" fill="none" opacity={0.6} />; })}
          {/* powłoka */}
          <path d={P([[34, 152], [34, 72], [58, 56], [306, 56], [306, 62], [60, 62], [40, 74], [40, 152]])} className={on("powloka")} />
          <path d={P([[34, 152], [34, 72], [58, 56], [306, 56]], false)} className={w === "powloka" ? "p-acc thick" : "p-con"} fill="none" />
          {/* metoda nanoszenia: strzałki strumienia na powierzchnię */}
          {[110, 160, 210, 260].map((x) => <line key={x} x1={x} y1={20} x2={x} y2={50} className={w === "metoda" ? "p-acc" : "p-ext"} markerEnd={c.a(w === "metoda" ? "acc" : "dim")} />)}
          <T x={100} y={34} anchor="end" cls={w === "metoda" ? "t-sm t-acc" : "t-sm t-mut"}>PVD</T>
          {/* gatunek: etykieta katalogowa */}
          <rect x={180} y={164} width={126} height={20} rx={4} className={on("gatunek")} />
          <T x={243} y={178} anchor="middle" cls="t-sm t-b">symbol gatunku</T>
          <T x={28} y={66} anchor="end" cls={w === "powloka" ? "t-sm t-acc" : "t-sm t-mut"}>TiN</T>
          <T x={170} y={112} anchor="middle" cls={w === "podloze" ? "t-sm t-acc t-b" : "t-sm t-mut"}>podłoże WC–Co</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= temperatura krawędzi gatunku HH: dwa punkty (Vornberger i in. 2020) ================= */
export function TemperaturaHH() {
  const x0 = 60, x1 = 330, y0 = 170, y1 = 50;
  const X = (v: number) => x0 + ((v - 100) / 100) * (x1 - x0);
  const Y = (t: number) => y0 - ((t - 650) / 80) * (y0 - y1);
  const pk: [number, number][] = [[120, 671], [180, 715]];
  return (
    <Fig id="thh2" title="Gatunek HH: prędkość a temperatura krawędzi" h={210}
      legend={[["acc", "obliczona temperatura maksymalna krawędzi"]]}
      caption={<>Jedno badanie, skrawanie ciągłe, temperatura obliczona z uwzględnieniem geometrii krawędzi (Vornberger i in. 2020, rys. 6). Nie łącz tych punktów z temperaturami pracy innych materiałów.</>}>
      {(c) => (
        <g>
          <line x1={x0} y1={y0} x2={x1} y2={y0} className="ax" markerEnd={c.a("dim")} />
          <line x1={x0} y1={y0} x2={x0} y2={y1 - 14} className="ax" markerEnd={c.a("dim")} />
          {[100, 120, 150, 180, 200].map((v) => <T key={v} x={X(v)} y={y0 + 16} anchor="middle" cls="t-tick">{v}</T>)}
          {[650, 670, 690, 710, 730].map((t) => <g key={t}><line x1={x0} y1={Y(t)} x2={x1} y2={Y(t)} className="gr-min" /><T x={x0 - 6} y={Y(t) + 4} anchor="end" cls="t-tick">{t}</T></g>)}
          <T x={x1} y={y0 + 32} anchor="end" cls="t-ax">vc [m/min]</T>
          <T x={x0 + 6} y={y1 - 16} cls="t-ax">°C</T>
          <line x1={X(120)} y1={Y(671)} x2={X(180)} y2={Y(715)} className="p-acc" strokeDasharray="4 3" />
          {pk.map(([v, t]) => <g key={v}><circle cx={X(v)} cy={Y(t)} r={5} className="mz-on" /><T x={X(v) + (v === 180 ? 14 : 8)} y={Y(t) + (v === 180 ? -10 : 20)} anchor={v === 180 ? "end" : undefined} cls="t-sm t-mono t-b">{v} m/min · {t} °C</T></g>)}
          <T x={X(150)} y={Y(693) + 26} anchor="middle" cls="t-sm t-mut">+44 °C</T>
        </g>
      )}
    </Fig>
  );
}

/* ================= wałek gładki i z rowkiem: ostrze wychodzi z materiału i wraca ================= */
type Walek = "gladki" | "rowek";
export function WalekRowek() {
  const [k, setK] = useState<Walek>("rowek");
  const [ref, t, play, setPlay] = useClock();
  const cx = 110, cy = 104, R = 62, kat = (t * 1.4) % (2 * Math.PI);
  // rowek wpustowy: szerokość 22, głębokość 14 (poglądowo)
  const b = 11, g = 14;
  const rowekPts: Pt[] = [[-b, -R - 2], [-b, -R + g], [b, -R + g], [b, -R - 2]];
  const rot = (p: Pt): Pt => { const c = Math.cos(kat), s = Math.sin(kat); return [r1(cx + p[0] * c - p[1] * s), r1(cy + p[0] * s + p[1] * c)]; };
  // ostrze po prawej, na wysokości osi: rowek przechodzi pod ostrzem, gdy kąt rowka ≈ 90°
  const katRowka = ((kat + Math.PI / 2) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const wRowku = k === "rowek" && Math.abs(katRowka - Math.PI) < Math.atan(b / R);
  return (
    <Fig id="twr-rowek" title="Wałek 50 HRC gładki i z rowkiem wpustowym" h={210}
      legend={[["acc", "ostrze w materiale"], ["stock", "przekrój wałka"]]}
      caption={<>Przekrój poprzeczny, proporcje poglądowe. Przy wałku z rowkiem ostrze przy każdym obrocie wychodzi z materiału i ponownie w niego wchodzi.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Wałek" radio v={k} set={(v) => setK(v as Walek)} items={[["gladki", "Gładki"], ["rowek", "Z rowkiem wpustowym"]]} />
        <div className="ia-akcje"><Odtworz play={play} set={setPlay} /></div>
        <Pytanie q="Toczenie: jakiego zapisu szukasz w katalogu dla wałka z rowkiem?" dobra={1}
          odp={["Samej twardości 50 HRC", "Zakresu twardości stali, dopuszczalnego stopnia przerwania skrawania i przygotowania krawędzi", "Najtwardszego materiału ostrza"]}
          wyj={(i) => i === 1 ? <>Przy skrawaniu przerywanym sprawdź odporność krawędzi na wykruszenia i zalecany zakres zastosowań gatunku. Sandvik Coromant przewiduje do średnich i ciężkich przerw gatunki CB7125 i CB7135, Sumitomo opisuje BN350 do ciężkiego skrawania przerywanego. To przykłady katalogowe, nie zalecenie dla tego wałka.</>
            : <>Twardość to tylko jeden warunek. Przy rowku ostrze dostaje uderzenie przy każdym wejściu, więc liczy się też zakres przerwania skrawania i przygotowanie krawędzi.</>} />
        <Pytanie q="Frezowanie: czy ograniczenie z tabeli płytek tokarskich przeniesiesz na frez monolityczny?" dobra={1}
          odp={["Tak, materiał ostrza jest ten sam", "Nie, sprawdź dane konkretnej serii frezów"]}
          wyj={(i) => i === 1 ? <>Zakres dotyczy serii i operacji. OSG opisuje na przykład frezy węglikowe EXOCARB WXS do frezowania stali hartowanej do 65 HRC; to dane tej serii.</>
            : <>Tabela płytek tokarskich opisuje inną operację i inne narzędzia. Sprawdź dane konkretnej serii frezów.</>} />
      </div>}>
      {(c) => (
        <g ref={ref}>
          <circle cx={cx} cy={cy} r={R} fill={c.hatch} className="p-con" />
          {k === "rowek" && <path d={P(rowekPts.map(rot))} style={{ fill: "var(--surface)" }} />}
          {k === "rowek" && <path d={P(rowekPts.map(rot), false)} className="p-con" fill="none" />}
          <circle cx={cx} cy={cy} r={3} className="p-con" />
          <path d={`M ${cx + 30} ${cy - 30} A 42 42 0 0 1 ${cx + 30} ${cy + 30}`} className="p-ext" fill="none" markerEnd={c.a("dim")} />
          {/* ostrze */}
          <path d={P([[cx + R - 1, cy], [cx + R + 40, cy - 16], [cx + R + 60, cy - 16], [cx + R + 60, cy + 10], [cx + R + 20, cy + 10]])} className={wRowku ? "cutter" : "mz-on"} />
          <T x={236} y={cy - 30} cls="t-sm t-b">{wRowku ? "ostrze poza materiałem" : "ostrze w materiale"}</T>
          <T x={236} y={cy + 40} cls="t-sm t-mut">{k === "rowek" ? "skrawanie przerywane" : "skrawanie ciągłe"}</T>
        </g>
      )}
    </Fig>
  );
}
