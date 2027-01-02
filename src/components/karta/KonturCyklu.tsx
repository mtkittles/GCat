"use client";

import { useId, useState } from "react";
import { Dim, Fig, Step } from "@/components/fig";
import { Noz, Walek } from "@/components/fig-narzedzia";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock } from "@/components/sterowanie";
import { bloki, naOdcinku, PRET, zarys, zmiana, type Kontur, type Punkt } from "@/lib/kontur-g71";
import { simHref } from "@/lib/simLink";
import type { Mapper } from "./AdresyCyklu";

/* „Kontur blok po bloku”: od punktu na rysunku do zapisu. Wspólne dla G71 (lib/kontur-g71.ts) i G72 (lib/kontur-g72.ts). */
export interface KonfigKonturu { id: string; code: string; m: Mapper; h: number; kontury: Record<string, Kontur>; start: string; program: (k: Kontur) => string; nazwaSim: string; znakOpis: string; /** koniec rysunku od strony uchwytu */ z0: number; /** wymiar Z pod osią, gdy odcinki są krótkie */ zPodOsia?: number }
const pl = (v: number) => String(v).replace(".", ","), f1 = (v: number) => v.toFixed(1), PREDKOSC = 16;
const CO = { X: "tylko X", Z: "tylko Z", "X i Z": "X i Z razem", łuk: "X i Z, łuk R" } as const;
type XZ = { x: number; z: number };

export function KonturCyklu({ g }: { g: KonfigKonturu }) {
  const { m } = g, id = useId(), [kl, setKl] = useState(g.start), [nr, setNr] = useState(1), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const k = g.kontury[kl], b = bloki(k), z = zarys(k), n = k.punkty.length, koniec = z[z.length - 1][0], poprz = (i: number): XZ => (i ? k.punkty[i - 1] : k.start);
  const czasy = k.punkty.map((p, i) => 0.5 + Math.hypot(p.z - poprz(i).z, (p.x - poprz(i).x) / 2) / PREDKOSC), razem = czasy.reduce((a, c) => a + c, 0) + 0.8;
  let s = play ? (t - t0) % razem : 0, i = nr;
  if (play) { i = 0; while (i < n - 1 && s >= czasy[i]) { s -= czasy[i]; i++; } }
  const u = play ? Math.min(1, s / (czasy[i] - 0.5)) : 1, p = k.punkty[i], a = poprz(i), teraz = naOdcinku(a, p, u), zm = zmiana(k, i), wybierz = (v: number) => { setNr(v); setPlay(false); };
  const sciezka = (x: XZ, y: Punkt) => `M${f1(m.X(x.z))} ${f1(m.Y(x.x / 2))}${y.luk ? `A${f1(y.luk.r * m.u)} ${f1(y.luk.r * m.u)} 0 0 ${y.luk.kod === "G02" ? 1 : 0}` : "L"} ${f1(m.X(y.z))} ${f1(m.Y(y.x / 2))}`;
  const q = p.x / 2, obok = p.z > 0 || p.z < koniec + 10, luki = k.punkty.some((x) => x.luk);
  /* numer punktu: obok niego, po stronie usuwanego materiału; po łuku dalej, żeby kółka się nie dotykały */
  const dx = (j: number) => (k.otwor ? 10 : k.poprzeczny ? (k.punkty[j - 1]?.luk && zmiana(k, j) === "Z" ? 17 : 11) : k.punkty[j - 1]?.luk && !k.punkty[j].luk && zmiana(k, j) === "X" ? 22 : 11);
  return (
    <Fig id={g.id} code={g.code} title="Kontur blok po bloku" h={g.h}
      legend={[["acc", "bieżący blok"], "rap", "cut", ...(luki ? (["arc"] as const) : []), k.otwor ? ["stock", "przekrój tulei"] : k.poprzeczny ? ["walek", "kołnierz (widok)"] : "walek"]}
      znak="uproszczony" znakOpis={g.znakOpis}
      caption={<>Każdy punkt konturu to jeden blok. Wymiary na rysunku to te same liczby, które zapisujesz w bloku.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Przykład" radio v={kl} set={(v) => { setKl(v); setNr(1); setPlay(false); }} items={Object.keys(g.kontury).map((x) => [x, g.kontury[x].nazwa] as const)} />
        <div className="ws-rows"><Suwak id={`${id}-b`} n="Blok konturu" min={1} max={n} step={1} v={i + 1} set={(v) => wybierz(v - 1)} txt={`${i + 1} z ${n}`} /></div>
        <ol className="kg-prog is-bloki" aria-label="Bloki konturu">
          {b.map((x, j) => <li key={j} className={j === i ? "is-on" : undefined}><button type="button" aria-pressed={j === i} onClick={() => wybierz(j)}><span className="kg-nr" aria-hidden>{j + 1}</span><code>{x}</code><small>{CO[zmiana(k, j)]}</small></button></li>)}
        </ol>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); else setNr(i); setPlay(v); }} /><Przywroc /><a className="ia-play" href={simHref({ src: g.program(k), mode: "lathe", name: `${g.nazwaSim}: ${k.nazwa.toLowerCase()}` })}>Cały program w symulatorze</a></div>
        <p className="t83-dna" aria-live={play ? "off" : "polite"}><b>Punkt {i + 1}: {zm === "łuk" ? `łuk ${p.luk!.kod} R${p.luk!.r}` : `zmienia się ${zm === "X i Z" ? "X i Z" : CO[zm]}`}.</b> {p.opis}</p>
      </div>}>
      {(c) => <g ref={ref}>
        {k.otwor
          ? <><path d={`M${z.map(([zz, r]) => `${f1(m.X(zz))} ${f1(m.Y(r))}`).join("L")}L${m.X(koniec)} ${m.Y(k.pret / 2)}H${m.X(g.z0 + 5)}V${m.Y(PRET / 2)}H${m.X(0)}Z`} className="p-con" fill={c.hatch} /><path d={`M${m.X(koniec)} ${m.Y(k.pret / 2)}H${m.X(0)}V${m.Y(z[0][1])}`} className="stock-out" /></>
          : <><path d={`M${m.X(g.z0)} ${m.Y(PRET / 2)}H${m.X(0)}V${m.Y(z[0][1])}`} className="stock-out" /><Walek m={m} pts={[...z, [koniec, PRET / 2], [g.z0, PRET / 2]]} polowa urwany krawedzie={k.punkty.slice(k.poprzeczny ? 0 : 1, -1).map((x) => x.z)} /></>}
        <line x1={m.X(g.z0)} x2={352} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {k.punkty.map((x, j) => j > i && <path key={j} d={sciezka(poprz(j), x)} className="p-cons" />)}
        {k.punkty.map((x, j) => j < i && <path key={j} d={sciezka(poprz(j), x)} className={j === 0 ? "p-rap" : x.luk ? "p-arc" : "p-cut"} fill="none" />)}
        {play ? !p.luk && <line x1={m.X(a.z)} y1={m.Y(a.x / 2)} x2={m.X(teraz.z)} y2={m.Y(teraz.x / 2)} className="p-acc thick" /> : <path d={sciezka(a, p)} className="p-acc thick" markerEnd={c.a("acc")} />}
        {!play && p.x !== k.start.x && <Dim x1={m.X(p.z)} y1={m.Y(0)} x2={m.X(p.z)} y2={m.Y(q) + 2} label={`⌀${p.x}`} c={c} cls={`t-mono t-b${zm === "Z" ? "" : " t-acc"}`} lside={obok ? 1 : -1} lpos={0.45} />}
        {!play && p.z < 0 && <Dim x1={m.X(p.z)} y1={m.Y(0)} x2={m.X(0)} y2={m.Y(0)} off={g.zPodOsia ?? -16} label={pl(-p.z)} c={c} cls={`t-mono t-b${zm === "X" ? "" : " t-acc"}`} lside={-1} />}
        {k.punkty.map((x, j) => (!play || j <= i) && <g key={j} opacity={j > i ? 0.55 : 1}><circle cx={m.X(x.z)} cy={m.Y(x.x / 2)} r={2.6} className={j === i ? "pt-acc" : "pt"} /><Step x={m.X(x.z) + dx(j)} y={m.Y(x.x / 2) + (k.otwor ? 10 : -10)} n={j + 1} /></g>)}
        {play && <Noz typ={k.otwor ? "wytaczak" : "wykanczajacy"} tip={[m.X(teraz.z), m.Y(teraz.x / 2)]} s={m.u} dl={k.otwor ? 46 : 9} kraw={i ? 1 : 0} />}
      </g>}
    </Fig>
  );
}
