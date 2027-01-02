"use client";

import { useId, useState } from "react";
import { Dim, Fig, mapper, Step } from "@/components/fig";
import { Noz, Walek, type Profil } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { bloki, KONTURY, PRET, program, zmiana, type KluczKonturu, type Kontur, type Punkt } from "@/lib/kontur-g71";
import { simHref } from "@/lib/simLink";

/* Karta G71 G70 i lekcja T5.1: kontur blok po bloku, od punktu na rysunku do zapisu. Dane i bloki: lib/kontur-g71.ts. */
const m = mapper([-50, 12, -6, 34], [8, 8, 344, 212]), pl = (v: number) => String(v).replace(".", ","), f1 = (v: number) => v.toFixed(1);
const KLUCZE = Object.keys(KONTURY) as KluczKonturu[], PREDKOSC = 16;
const CO = { X: "tylko X", Z: "tylko Z", "X i Z": "X i Z razem", łuk: "X i Z, łuk R" } as const;
type XZ = { x: number; z: number };

/** środek łuku: G02 w narożu wewnętrznym, G03 na krawędzi zewnętrznej (toczenie w stronę uchwytu) */
const srodek = (a: XZ, b: Punkt) => (b.luk!.kod === "G02" ? { z: a.z, q: b.x / 2 } : { z: b.z, q: a.x / 2 });
function naOdcinku(a: XZ, b: Punkt, k: number): XZ {
  if (!b.luk) return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k };
  const s = srodek(a, b), w = (Math.PI / 2) * k, r = b.luk.r;
  return b.luk.kod === "G02" ? { z: s.z - r * Math.sin(w), x: 2 * (s.q - r * Math.cos(w)) } : { z: s.z + r * Math.cos(w), x: 2 * (s.q + r * Math.sin(w)) };
}
const sciezka = (a: XZ, b: Punkt) => `M${f1(m.X(a.z))} ${f1(m.Y(a.x / 2))}${b.luk ? `A${f1(b.luk.r * m.u)} ${f1(b.luk.r * m.u)} 0 0 ${b.luk.kod === "G02" ? 1 : 0}` : "L"} ${f1(m.X(b.z))} ${f1(m.Y(b.x / 2))}`;
/** zarys gotowej części od czoła (Z0) do końca konturu, łuki zastąpione odcinkami */
function zarys(k: Kontur): Profil {
  const w: Profil = [];
  k.punkty.slice(0, -1).forEach((p, i) => {
    if (!i) return;
    const a = k.punkty[i - 1];
    if (!w.length) { const t = a.z / (a.z - p.z); w.push([0, (a.x + (p.x - a.x) * t) / 2]); }
    for (let j = 1, n = p.luk ? 8 : 1; j <= n; j++) { const q = naOdcinku(a, p, j / n); w.push([q.z, q.x / 2]); }
  });
  return w;
}

function Budowa() {
  const id = useId(), [kl, setKl] = useState<KluczKonturu>("stopnie"), [nr, setNr] = useState(1), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const k = KONTURY[kl], b = bloki(k), z = zarys(k), n = k.punkty.length, poprz = (i: number): XZ => (i ? k.punkty[i - 1] : k.start);
  const czasy = k.punkty.map((p, i) => 0.5 + Math.hypot(p.z - poprz(i).z, (p.x - poprz(i).x) / 2) / PREDKOSC), razem = czasy.reduce((a, c) => a + c, 0) + 0.8;
  let s = play ? (t - t0) % razem : 0, i = nr;
  if (play) { i = 0; while (i < n - 1 && s >= czasy[i]) { s -= czasy[i]; i++; } }
  const u = play ? Math.min(1, s / (czasy[i] - 0.5)) : 1, p = k.punkty[i], a = poprz(i), teraz = naOdcinku(a, p, u), zm = zmiana(k, i), wybierz = (v: number) => { setNr(v); setPlay(false); };
  const q = p.x / 2, obok = p.z > 0 || p.z < -30;
  return (
    <Fig id="g71ko" code="G71" title="Kontur blok po bloku" h={228}
      legend={[["acc", "bieżący blok"], "rap", "cut", ...(kl === "promienie" ? (["arc"] as const) : []), k.otwor ? ["stock", "przekrój tulei"] : "walek"]}
      znak="uproszczony" znakOpis="Górna połowa przedmiotu. Widać sam kontur, czyli to, co wykonuje cykl G70. Przejścia zgrubne cyklu G71 pokazuje poprzedni rysunek i symulator."
      caption={<>Każdy punkt konturu to jeden blok. Wymiary na rysunku to te same liczby, które zapisujesz w bloku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Przykład" radio v={kl} set={(v) => { setKl(v as KluczKonturu); setNr(1); setPlay(false); }} items={KLUCZE.map((x) => [x, KONTURY[x].nazwa] as const)} />
        <div className="ws-rows"><Suwak id={`${id}-b`} n="Blok konturu" min={1} max={n} step={1} v={i + 1} set={(v) => wybierz(v - 1)} txt={`${i + 1} z ${n}`} /></div>
        <ol className="kg-prog is-bloki" aria-label="Bloki konturu">
          {b.map((x, j) => <li key={j} className={j === i ? "is-on" : undefined}><button type="button" aria-pressed={j === i} onClick={() => wybierz(j)}><span className="kg-nr" aria-hidden>{j + 1}</span><code>{x}</code><small>{CO[zmiana(k, j)]}</small></button></li>)}
        </ol>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setNr(i); setPlay(v); }} /><Przywroc /><a className="ia-play" href={simHref({ src: program(k), mode: "lathe", name: `G71 i G70: ${k.nazwa.toLowerCase()}` })}>Cały program w symulatorze</a></div>
        <p className="t83-dna" aria-live={play ? "off" : "polite"}><b>Punkt {i + 1}: {zm === "łuk" ? `łuk ${p.luk!.kod} R${p.luk!.r}` : `zmienia się ${zm === "X i Z" ? "X i Z" : CO[zm]}`}.</b> {p.opis}</p>
      </div>}>
      {(c) => <g ref={ref}>
        {k.otwor
          ? <><path d={`M${z.map(([zz, r]) => `${f1(m.X(zz))} ${f1(m.Y(r))}`).join("L")}L${m.X(-35)} ${m.Y(k.pret / 2)}H${m.X(-45)}V${m.Y(PRET / 2)}H${m.X(0)}Z`} className="p-con" fill={c.hatch} /><path d={`M${m.X(-35)} ${m.Y(k.pret / 2)}H${m.X(0)}V${m.Y(z[0][1])}`} className="stock-out" /></>
          : <><path d={`M${m.X(-50)} ${m.Y(PRET / 2)}H${m.X(0)}V${m.Y(z[0][1])}`} className="stock-out" /><Walek m={m} pts={[...z, [-40, PRET / 2], [-50, PRET / 2]]} polowa urwany krawedzie={k.punkty.slice(1, -1).map((x) => x.z)} /></>}
        <line x1={m.X(-50)} x2={m.X(12)} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {k.punkty.map((x, j) => j > i && <path key={j} d={sciezka(poprz(j), x)} className="p-cons" />)}
        {k.punkty.map((x, j) => j < i && <path key={j} d={sciezka(poprz(j), x)} className={j === 0 ? "p-rap" : x.luk ? "p-arc" : "p-cut"} fill="none" />)}
        {play ? !p.luk && <line x1={m.X(a.z)} y1={m.Y(a.x / 2)} x2={m.X(teraz.z)} y2={m.Y(teraz.x / 2)} className="p-acc thick" /> : <path d={sciezka(a, p)} className="p-acc thick" markerEnd={c.a("acc")} />}
        {!play && q * 2 !== k.start.x && <Dim x1={m.X(p.z)} y1={m.Y(0)} x2={m.X(p.z)} y2={m.Y(q) + 2} label={`⌀${p.x}`} c={c} cls={`t-mono t-b${zm === "Z" ? "" : " t-acc"}`} lside={obok && p.z > 0 ? 1 : obok ? 1 : -1} lpos={0.45} />}
        {!play && p.z < 0 && <Dim x1={m.X(p.z)} y1={m.Y(0)} x2={m.X(0)} y2={m.Y(0)} off={-16} label={pl(-p.z)} c={c} cls={`t-mono t-b${zm === "X" ? "" : " t-acc"}`} lside={-1} />}
        {k.punkty.map((x, j) => (!play || j <= i) && <g key={j} opacity={j > i ? 0.55 : 1}><circle cx={m.X(x.z)} cy={m.Y(x.x / 2)} r={2.6} className={j === i ? "pt-acc" : "pt"} /><Step x={m.X(x.z) + (k.otwor ? 10 : k.punkty[j - 1]?.luk && !x.luk && zmiana(k, j) === "X" ? 22 : 11)} y={m.Y(x.x / 2) + (k.otwor ? 10 : -10)} n={j + 1} /></g>)}
        {play && <Noz typ={k.otwor ? "wytaczak" : "wykanczajacy"} tip={[m.X(teraz.z), m.Y(teraz.x / 2)]} s={m.u} dl={k.otwor ? 46 : 9} kraw={i ? 1 : 0} />}
      </g>}
    </Fig>
  );
}
export default zPrzykladem(Budowa);
