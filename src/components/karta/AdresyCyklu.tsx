"use client";

import { Fragment, useMemo, useState, type ReactNode } from "react";
import { Fig, mapper, type Ctx, type LegendItem } from "@/components/fig";
import { Noz, Walek, type Profil } from "@/components/fig-narzedzia";
import { Odtworz, Przywroc, useClock } from "@/components/sterowanie";
import { sciezkaMaterialu, stany, wTrakcie, type Material, type Ruch } from "@/lib/material-toczenia";

/*
  „Co znaczą adresy”: program, w którym każdy adres jest przyciskiem, a obok niego ten sam adres zaznaczony na wałku.
  „Odtwórz” pokazuje cały cykl, ruchy pochodzą z parsera. Wspólne dla kart G71, G72 i G73, dane daje konfiguracja.
*/
export type Slowo = string | [string, string];
export type Mapper = ReturnType<typeof mapper>;
export interface KonfigAdresow {
  id: string; title: string; code: string; h: number; m: Mapper;
  /** program na liście, linie takie jak w programie z `ruchy` */ program: Slowo[][];
  opis: Record<string, { tytul: string; co: string; x: string }>; start: string;
  ruchy: Ruch[]; surowka: Material; gotowy: Profil;
  /** które linie programu są aktywne i co się dzieje */ stan: (r: Ruch) => { linie: number[]; tekst: ReactNode };
  /** napis o położeniu linii dla czytnika ekranu */ blok: (i: number) => string;
  /** przejścia i zaznaczenie wybranego adresu */ rysunek: (a: string, c: Ctx) => ReactNode;
  legenda: [string, string][]; /** napis w legendzie, gdy to nie wałek */ przedmiot?: string; znakOpis: string; predkosc?: number;
}

/* ── powiększenie miejsca na wałku ── */
export interface Cel { z: number; r: number; /** jednostki rysunku na mm */ s: number }
export function Lupa({ m, id, x, y, cel, children }: { m: Mapper; id: string; x: number; y: number; cel: Cel; children: (X: (z: number) => number, Y: (r: number) => number, k: { x0: number; x1: number; y0: number; y1: number }) => ReactNode }) {
  const R = 47, L = R + 4, px = m.X(cel.z), py = m.Y(cel.r), kat = Math.atan2(y - py, x - px);
  return <g>
    <circle cx={px} cy={py} r={9} className="p-dim" fill="none" /><line x1={px + 9 * Math.cos(kat)} y1={py + 9 * Math.sin(kat)} x2={x - R * Math.cos(kat)} y2={y - R * Math.sin(kat)} className="p-dim" />
    <clipPath id={`${id}-lupa`}><circle cx={x} cy={y} r={R} /></clipPath><circle cx={x} cy={y} r={R} style={{ fill: "var(--paper)" }} />
    <g clipPath={`url(#${id}-lupa)`}>{children((z) => x + (z - cel.z) * cel.s, (r) => y - (r - cel.r) * cel.s, { x0: x - L, x1: x + L, y0: y - L, y1: y + L })}</g>
    <circle cx={x} cy={y} r={R} className="p-con" style={{ fill: "none" }} />
  </g>;
}

export function AdresyCyklu({ k }: { k: KonfigAdresow }) {
  const { m } = k, [a, setA] = useState(k.start), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0), o = k.opis[a];
  const S = useMemo(() => stany(k.surowka, k.ruchy), [k]);
  const czasy = useMemo(() => k.ruchy.map((r) => Math.max(0.08, Math.hypot(r.do.z - r.od.z, (r.do.x - r.od.x) / 2) / (r.roboczy ? (k.predkosc ?? 42) : 130))), [k]);
  let s = play ? (t - t0) % (czasy.reduce((x, y) => x + y, 0) + 1.2) : 0, i = 0;
  while (play && i < czasy.length - 1 && s >= czasy[i]) { s -= czasy[i]; i++; }
  const r = k.ruchy[i], u = Math.min(1, s / czasy[i]), stan = play ? k.stan(r) : null, noz = { x: r.od.x + (r.do.x - r.od.x) * u, z: r.od.z + (r.do.z - r.od.z) * u };
  const sc = (x: Material) => sciezkaMaterialu(x, m.X, m.Y);
  return (
    <Fig id={k.id} code={k.code} title={k.title} h={k.h}
      legend={[...(play ? ["rap", "cut", ["allow", "materiał do usunięcia"]] satisfies LegendItem[] : [["acc", "wybrany adres"], ...k.legenda] satisfies LegendItem[]), k.przedmiot ? ["walek", k.przedmiot] : "walek"]}
      znak="uproszczony" znakOpis={k.znakOpis}
      caption={<>Dotknij adresu w programie. Ten sam adres zaznaczy się na rysunku i w każdym bloku, w którym występuje.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <ol className="kg-prog" aria-label={`Program z cyklem ${k.code}`}>
          {k.program.map((b, j) => <li key={j} className={(stan ? stan.linie.includes(j) : b.some((w) => Array.isArray(w) && w[1] === a)) ? "is-on" : undefined}>{b.map((w, n) => <Fragment key={n}>{Array.isArray(w)
            ? <button type="button" aria-pressed={!play && w[1] === a} aria-label={`${w[0]} w bloku ${k.blok(j)}`} onClick={() => { setA(w[1]); setPlay(false); }}>{w[0]}</button>
            : <span>{w}</span>}</Fragment>)}</li>)}
        </ol>
        <div className="ia-akcje"><Odtworz play={play} set={(v) => { if (v) setT0(t); setPlay(v); }} /><Przywroc /></div>
        <p className="t83-dna" aria-live={play ? "off" : "polite"}>{stan ? stan.tekst : <><b>{o.tytul}: {o.co}.</b> {o.x}</>}</p>
      </div>}>
      {(c) => <g ref={ref}>
        <path d={sc(play ? wTrakcie(S[i], r, u) : k.surowka)} className="allow" />
        <Walek m={m} pts={k.gotowy} polowa urwany />
        <line x1={m.X(k.gotowy[k.gotowy.length - 1][0])} x2={352} y1={m.Y(0)} y2={m.Y(0)} className="axis-c" />
        {!play && k.rysunek(a, c)}
        {play && <><line x1={m.X(r.od.z)} y1={m.Y(r.od.x / 2)} x2={m.X(noz.z)} y2={m.Y(noz.x / 2)} className={r.roboczy ? "p-cut" : "p-rap"} /><Noz typ="zgrubny" tip={[m.X(noz.z), m.Y(noz.x / 2)]} s={m.u} dl={9} kraw={r.roboczy ? 1 : 0} /></>}
      </g>}
    </Fig>
  );
}
