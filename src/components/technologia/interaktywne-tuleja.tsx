"use client";

import { useState } from "react";
import { Fig, T } from "@/components/fig";
import { KONTUR, PRZEJSCIA, poziomyG71, przeswit, tabelaWytaczania, wiertlo } from "@/lib/tuleja";
import { Odtworz, Przyciski, useClock } from "./interaktywne-obliczenia";

/* Tuleja z pręta ⌀40 (raport 01–09, E8): tor noża zewnętrznego i przekrój otworu z wytaczakiem. Rachunki: lib/tuleja.ts. */
const r1 = (x: number) => Math.round(x * 10) / 10;
const pl = (x: number, d = 2) => x.toFixed(d).replace(".", ",").replace("-", "−");
type Pkt = [number, number]; // [X średnicowo, Z]
interface Ruch { a: Pkt; b: Pkt; typ: "rap" | "cut"; g42?: boolean }

/** Ruchy etapu toru noża zewnętrznego (punkt P, X w średnicy) */
function ruchyEtapu(etap: string): Ruch[] {
  if (etap === "1") return [{ a: [44, 4], b: [44, 0], typ: "rap" }, { a: [44, 0], b: [-1.6, 0], typ: "cut" }];
  if (etap === "2") {
    const out: Ruch[] = []; let p: Pkt = [42, 2];
    for (const { r, z } of poziomyG71()) {
      const x = 2 * r; out.push({ a: p, b: [x, 2], typ: "rap" }, { a: [x, 2], b: [x, z], typ: "cut" }, { a: [x, z], b: [x + 1, z + 0.5], typ: "cut" }, { a: [x + 1, z + 0.5], b: [x + 1, 2], typ: "rap" });
      p = [x + 1, 2];
    }
    out.push({ a: p, b: [42, 2], typ: "rap" }); return out;
  }
  if (etap === "3") return [{ a: [42, 2], b: [50, 5], typ: "rap" }, { a: [50, 5], b: [42, 2], typ: "rap", g42: true }];
  const out: Ruch[] = [{ a: [42, 2], b: KONTUR[0], typ: "rap", g42: true }];
  for (let i = 0; i < KONTUR.length - 1; i++) out.push({ a: KONTUR[i], b: KONTUR[i + 1], typ: "cut", g42: true });
  out.push({ a: KONTUR.at(-1)!, b: [42, 2], typ: "rap", g42: true });
  return out;
}
const dlug = (m: Ruch) => Math.hypot((m.b[0] - m.a[0]) / 2, m.b[1] - m.a[1]);

/* ================= 04.15: tor noża zewnętrznego — planowanie z pytaniem, G71, najazd z G42, G70 ================= */
const PYTANIE: [string, string][] = [["0", "na osi"], ["0.8", "0,8 mm za osią"], ["1.6", "1,6 mm za osią"]];
export function TorZewnetrzny() {
  const [etap, setEtap] = useState("1"), [odp, setOdp] = useState<string | null>(null), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(true, false);
  const ruchy = ruchyEtapu(etap), czasy = ruchy.map((m) => (m.typ === "rap" ? 0.25 + dlug(m) / 40 : 0.4 + dlug(m) / 12)), suma = czasy.reduce((a, x) => a + x, 0);
  const jednoraz = etap === "1";
  let u = play ? (jednoraz ? Math.min(t - t0, suma) : (t - t0) % (suma + 0.8)) : suma, i = 0;
  while (i < ruchy.length - 1 && u > czasy[i]) { u -= czasy[i]; i++; }
  const m = ruchy[i], f = Math.min(1, u / czasy[i]), x = m.a[0] + (m.b[0] - m.a[0]) * f, z = m.a[1] + (m.b[1] - m.a[1]) * f;
  const zoom = etap !== "1", r0 = zoom ? 13.5 : -1, kY = zoom ? 18.5 : 7.4;
  const Z = (zz: number) => r1(334 + zz * 6), Y = (r: number) => r1(210 - (r - r0) * kY), rE = 0.8, koniec = !play || (jednoraz && t - t0 >= suma);
  const g42 = !!m.g42 && !(etap === "3" && i === 1 && f < 1);
  const dz = m.b[1] - m.a[1], dr = (m.b[0] - m.a[0]) / 2, ln = Math.hypot(dz, dr) || 1;
  const cz = z + (rE * dr) / ln, cr = x / 2 - (rE * dz) / ln;     // środek naroża po prawej stronie toru (G42)
  const czolo = etap === "1" && !koniec ? 1 : 0;
  const zmien = (v: string) => { setEtap(v); setOdp(null); setT0(t); };
  return (
    <Fig id="tzt" code="G71 G70 G42" title="Tor noża zewnętrznego: planowanie, G71, najazd z G42, G70" h={232}
      legend={[["cut", "posuw"], ["rap", "szybko"], ["con", "kontur N10–N20"], ["acc", "naroże rε 0,8"], "allow", "stock"]}
      caption={<>Punkt P noża, X w średnicy, połowa przekroju nad osią. Poziomy G71 poglądowe; skala osiowa i promieniowa różne.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Etap" radio v={etap} set={zmien} items={[["1", "1. Planowanie"], ["2", "2. G71"], ["3", "3. Najazd G42"], ["4", "4. G70"]]} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>X</dt><dd>⌀{pl(x)} · R {pl(x / 2)}</dd></div>
          <div><dt>Z</dt><dd>{pl(z)}</dd></div>
          <div><dt>Korekcja</dt><dd>{g42 ? "G42, środek naroża o rε od konturu" : "G40"}</dd></div>
        </dl>
        {etap === "1" && <div className="tz-pyt" role="group" aria-label="Pytanie o koniec planowania">
          <p className="t83-dna">{koniec ? "Nóż stoi na Z0, X−1,6. Gdzie jest teoretyczny wierzchołek P?" : "Nóż planuje czoło…"}</p>
          {koniec && <div className="ia-akcje">{PYTANIE.map(([k, s]) => <button key={k} type="button" className="pill-f" aria-pressed={odp === k} onClick={() => setOdp(k)}>{s}</button>)}</div>}
          {odp && <p className="t83-dna" aria-live="polite">{odp === "0.8" ? "Tak. X podaje średnicę, więc X−1,6 to 0,8 mm za osią, czyli o promień naroża. Czy nóż może przejechać za oś, zależy od narzędzia." : "Nie. X w programie tokarskim to średnica: X−1,6 oznacza 0,8 mm za osią, o promień naroża."}</p>}
        </div>}
        {etap === "2" && <p className="t83-dna">Poziomy co 2 mm na stronę od X42. Drugi poziom przechodzi w powietrzu przed czołem: cykl zna kontur, nie zna półfabrykatu. Zostaje 0,2 mm na stronę i 0,1 mm w Z.</p>}
        {etap === "3" && <p className="t83-dna">Po G71 nóż stoi w X42 Z2. Ruch G42 o zerowej długości nie włączyłby korekcji, dlatego nóż odjeżdża do X50 Z5 i wraca z G42. Kierunek ostrza i rε siedzą w korektorze 01.</p>}
        {etap === "4" && <p className="t83-dna">G70 prowadzi naroże po konturze z F0,15. Faza: początek X30 Z2 leży na jej przedłużeniu, na materiale 1 mm promieniowo i 1 mm osiowo, czyli 45°.</p>}
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) { setT0(t); setOdp(null); } setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <defs><clipPath id="tzt-okno"><rect x={0} y={14} width={360} height={204} /></clipPath></defs>
        <g clipPath="url(#tzt-okno)">
        {!zoom && <line x1={10} x2={352} y1={Y(0)} y2={Y(0)} className="axis-c" />}
        <rect x={Z(-48)} y={Y(20)} width={Z(czolo) - Z(-48)} height={Y(Math.max(r0, 0)) - Y(20)} fill={c.hatch} className="p-con" />
        {etap !== "1" && <path d={`M${Z(-48)} ${Y(20)}L${Z(0)} ${Y(20)}L${Z(0)} ${Y(17)}L${Z(-0.9)} ${Y(18.2)}L${Z(-23.1)} ${Y(18.2)}L${Z(-24.1)} ${Y(19.2)}L${Z(-48)} ${Y(19.2)}Z`} className="allow" />}
        <path d={KONTUR.map(([xx, zz], k) => `${k ? "L" : "M"}${Z(zz)} ${Y(xx / 2)}`).join("")} fill="none" className="p-con thick" />
        {ruchy.map((r, k) => <line key={k} x1={Z(r.a[1])} y1={Y(r.a[0] / 2)} x2={Z(r.b[1])} y2={Y(r.b[0] / 2)} className={`${r.typ === "cut" ? "p-cut" : "p-rap"}${k === i && play ? " thick" : ""}`} opacity={k <= i ? 1 : 0.35} />)}
        {g42 && <ellipse cx={Z(cz)} cy={Y(cr)} rx={r1(rE * 6)} ry={r1(rE * kY)} className="p-acc" fill="none" />}
        <path d={`M${Z(z)} ${Y(x / 2)}l4 -14h22v-6h-26z`} className="cutter" />
        <circle cx={Z(z)} cy={Y(x / 2)} r={2.4} className="pt-acc" />
        </g>
        <T x={Z(0) + 3} y={226} cls="t-sm t-mono">Z0</T>
        <T x={Z(-45)} y={226} anchor="middle" cls="t-sm t-mono">Z−45</T>
        <T x={14} y={zoom ? 208 : Y(0) - 4} cls="t-sm t-dim">{zoom ? "powiększenie: R 13,5–22, oś niżej" : "oś"}</T>
      </g>}
    </Fig>
  );
}

/* ================= 04.16: otwór ⌀20 → ⌀26 i wytaczak A16R-SDUCR 07 w przekroju ================= */
export function PrzekrojOtworu() {
  const [kat, setKat] = useState("140"), [pr, setPr] = useState("0"), [t0, setT0] = useState(0), [ref, t, play, setPlay] = useClock(true, false);
  const w = wiertlo(20, Number(kat), -35), p = PRZEJSCIA[Number(pr)], tab = tabelaWytaczania()[Number(pr)], dPrev = pr === "0" ? 20 : PRZEJSCIA[Number(pr) - 1].x;
  const Z = (zz: number) => r1(304 + zz * 6.6), Y = (r: number) => r1(122 - r * 5.6);
  const etapy = [{ z0: 4, z1: 2, x0: p.x, x1: p.x, d: 0.4 }, { z0: 2, z1: -30, x0: p.x, x1: p.x, d: 2.6 }, { z0: -30, z1: -30, x0: p.x, x1: p.xo, d: 0.8 }], suma = etapy.reduce((a, e) => a + e.d, 0);
  let u = play ? Math.min(t - t0, suma) : suma, i = 0;
  while (i < etapy.length - 1 && u > etapy[i].d) { u -= etapy[i].d; i++; }
  const e = etapy[i], f = Math.min(1, u / e.d), z = e.z0 + (e.z1 - e.z0) * f, x = e.x0 + (e.x1 - e.x0) * f;
  const ps = przeswit(x, dPrev), os = ps.os, zakonczony = !play || t - t0 >= suma;
  const rLok = w.srednicaNa(-30) / 2, apLok = Math.round((p.x / 2 - (pr === "0" ? rLok : dPrev / 2)) * 100) / 100;
  const wall = (sg: 1 | -1) => {
    const pts: [number, number][] = [[0, 19], [0, dPrev / 2]];
    const rr = (r: number) => Y(sg * r);
    if (pr !== "0") pts.push([-30, dPrev / 2]);
    if (w.pelnaDo <= -30) { if (pr !== "0") pts.push([-30, 10]); pts.push([w.pelnaDo, 10], [-35, 0]); }
    else if (pr === "0") pts.push([w.pelnaDo, 10], [-35, 0]);
    else pts.push([-30, rLok], [-35, 0]);
    pts.push([-40, 0], [-40, 19]);
    return <path d={pts.map(([zz, r], k) => `${k ? "L" : "M"}${Z(zz)} ${rr(r)}`).join("") + "Z"} />;
  };
  return (
    <Fig id="tpo" code="wytaczak" title="Otwór ⌀20 → ⌀26: dno, Dmin i prześwit trzonka" h={250}
      legend={[["cut", "posuw"], ["acc", "ostrze"], ["arc", "prześwit"], "allow", "stock"]}
      caption={<>Przekrój przez oś. Wytaczak A16R-SDUCR 07: trzonek ⌀16, ostrze 11 mm od osi trzonka (WF), Dmin 20. Idealny stożek wiertła; skala osiowa i promieniowa różne.</>}
      notes={<div className="wzor-suwaki fig-ws fig-obok">
        <Przyciski label="Wiertło ⌀20" radio v={kat} set={(v) => { setKat(v); setT0(t); }} items={[["140", "140°"], ["118", "118°"]]} />
        <Przyciski label="Przejście" radio v={pr} set={(v) => { setPr(v); setT0(t); }} items={PRZEJSCIA.map((q, k) => [String(k), `⌀${pl(q.x, q.x % 1 ? 1 : 0)}`])} />
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Pełne ⌀20 do</dt><dd>Z{pl(w.pelnaDo)}</dd></div>
          <div><dt>ap na stronę</dt><dd>{pl(tab.ap)} mm{pr === "0" && kat === "118" ? <>; na Z−30 <b className="t-bad">{pl(apLok)} mm</b></> : ""}</dd></div>
          <div><dt>Prześwit trzonka</dt><dd>{pl(ps.przeciwna)} mm po przeciwnej stronie</dd></div>
          <div><dt>Odsunięcie</dt><dd>X{pl(p.x, 1)} → X{pl(p.xo, 1)}: 0,5 mm na stronę</dd></div>
        </dl>
        <p className="t83-dna">{zakonczony ? "Tor zatrzymany przed G00 Z2: nóż odsunął się o 0,5 mm w stronę osi. Na Z−30 ten ruch może obrabiać dno stopnia." : "Wytaczak toczy przejście do Z−30…"}</p>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /></div>
      </div>}>
      {(c) => <g ref={ref}>
        <g fill={c.hatch} className="p-con">{wall(1)}{wall(-1)}</g>
        <rect x={Z(-30)} y={Y(p.x / 2)} width={Math.max(0, Z(Math.min(z, 0)) - Z(-30))} height={r1(Y(dPrev / 2) - Y(p.x / 2))} className="allow" />
        <line x1={10} x2={352} y1={Y(0)} y2={Y(0)} className="axis-c" />
        <rect x={Z(z) + 4} y={Y(os + 8)} width={Z(5) - Z(z) - 4} height={r1(Y(os - 8) - Y(os + 8))} className="holder" />
        <rect x={Z(5)} y={Y(os + 14)} width={22} height={r1(Y(os - 14) - Y(os + 14))} className="holder" />
        <path d={`M${Z(z)} ${Y(x / 2)}l12 0l0 ${r1(5.6 * 3.2)}l-10 2z`} className="cutter" />
        <circle cx={Z(z)} cy={Y(x / 2)} r={2.4} className="pt-acc" />
        <line x1={Z(z) + 30} x2={Z(z) + 30} y1={Y(os - 8)} y2={Y(-dPrev / 2)} className="p-arc thick" />
        <T x={Z(z) + 34} y={r1((Y(os - 8) + Y(-dPrev / 2)) / 2) + 4} cls="t-sm">{pl(ps.przeciwna, 1)}</T>
        {[[0, "Z0"], [-30, "Z−30"], [-35, "Z−35"]].map(([zz, s]) => <T key={s} x={Z(Number(zz))} y={244} anchor="middle" cls="t-sm t-mono">{s}</T>)}
        <T x={Z(5) + 11} y={Y(os + 14) - 4} anchor="middle" cls="t-sm">tuleja</T>
      </g>}
    </Fig>
  );
}

/* ================= wspólny detal: tuleja z pręta ⌀40 ================= */
export function RysunekTulei() {
  const Z = (zz: number) => r1(300 + zz * 6.2), Y = (r: number) => r1(122 - r * 5), stz = 10 / Math.tan((70 * Math.PI) / 180);
  const zew: [number, number][] = [[0, 17], [-1, 18], [-20, 18], [-20, 16.5], [-23, 16.5], [-23, 18], [-24, 19], [-40, 19]];
  const wew: [number, number][] = [[0, 13], [-30, 13], [-30, 10], [-35 + stz, 10], [-35, 0]];
  const pol = (sg: 1 | -1) => [...zew, [-40, 0] as [number, number], ...[...wew].reverse()].map(([zz, r], k) => `${k ? "L" : "M"}${Z(zz)} ${Y(sg * r)}`).join("") + "Z";
  return (
    <Fig id="ttu" code="tuleja" title="Wspólny przykład: tuleja z pręta ⌀40" h={258}
      legend={["stock", "dim"]}
      caption={<>Przekrój osiowy. Gwint M36 × 1,5 od Z0 do Z−20, rowek wybiegowy 3 mm, otwór ⌀20 wiercony do Z−35 (140°) i wytaczany na ⌀26 do Z−30, przecięcie na długości 40 mm.</>}>
      {(c) => <g>
        <g fill={c.hatch} className="p-con"><path d={pol(1)} /><path d={pol(-1)} /></g>
        <line x1={20} x2={340} y1={Y(0)} y2={Y(0)} className="axis-c" />
        <path d={`M${Z(-1)} ${Y(18)}L${Z(-20)} ${Y(18)}`} className="p-acc" strokeDasharray="2 3" />
        <T x={Z(-10)} y={Y(18) - 5} anchor="middle" cls="t-sm">M36 × 1,5</T>
        <T x={Z(-32)} y={Y(19) - 5} anchor="middle" cls="t-sm">⌀38</T>
        <T x={Z(-15)} y={Y(13) + 14} anchor="middle" cls="t-sm">⌀26</T>
        <T x={Z(-31)} y={Y(10) + 14} anchor="middle" cls="t-sm">⌀20</T>
        <T x={Z(-21.5)} y={Y(16.5) + 14} anchor="middle" cls="t-sm">rowek</T>
        <T x={Z(0) + 4} y={Y(17) - 6} cls="t-sm">1 × 45°</T>
        {[[0, "Z0"], [-20, "−20"], [-30, "−30"], [-40, "−40"]].map(([zz, s]) => <g key={s}><line x1={Z(Number(zz))} x2={Z(Number(zz))} y1={Y(-19) + 4} y2={Y(-19) + 14} className="p-ext" /><T x={Z(Number(zz))} y={Y(-19) + 26} anchor="middle" cls="t-sm t-mono">{s}</T></g>)}
      </g>}
    </Fig>
  );
}
