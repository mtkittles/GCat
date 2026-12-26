"use client";

import { useId, useState, type ReactNode } from "react";
import { Fig, T, type Ctx } from "@/components/fig";
import { Pierscien, StronaSzczek, StronaTloczka } from "@/components/fig-czujniki";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, zPrzykladem } from "@/components/sterowanie";
import { decyzja, losujZadanie, M10, OTWOR, sciezkaGwintu, SPRAWDZIAN, szczekowy, tloczkowy, WALEK, wynikStron, type Co, type Decyzja } from "@/lib/sprawdziany";
import { Lapka } from "./cwiczenie-odczytu";

/*
  Dział Przyrządy pomiarowe (audyt, paczka 5b, 2026-12-26): obie strony sprawdzianu na części i decyzja.
  Rachunki w lib/sprawdziany.ts, rysunek sprawdzianów w fig-czujniki.tsx. Gwint sprawdzany względem samych granic średnicy podziałowej.
*/
const pl = (v: number, d: number) => v.toFixed(d).replace(".", ",").replace("-", "−");
const r1 = (v: number) => Math.round(v * 10) / 10;
const lim = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const CZESC: Record<Co, { n: string; suwak: string; sym: string; min: number; max: number; step: number; start: number; d: number; ok: readonly [number, number]; pole: string }> = {
  otwor: { n: "otwór ⌀26 H7", suwak: "Średnica otworu", sym: "D", min: 25.99, max: 26.035, step: 0.001, start: 26.012, d: 3, ok: [OTWOR.min, OTWOR.max], pole: "H7" },
  walek: { n: "wałek ⌀26 h7", suwak: "Średnica wałka", sym: "d", min: 25.965, max: 26.01, step: 0.001, start: 25.99, d: 3, ok: [WALEK.min, WALEK.max], pole: "h7" },
  gwintW: { n: "gwint M10 6H", suwak: "Średnica podziałowa", sym: "D2", min: 8.96, max: 9.27, step: 0.01, start: 9.11, d: 2, ok: M10.D2, pole: "6H" },
  gwintZ: { n: "śruba M10 6g", suwak: "Średnica podziałowa", sym: "d2", min: 8.8, max: 9.06, step: 0.01, start: 8.93, d: 2, ok: M10.d2, pole: "6g" },
};
const wynik = (co: Co, v: number) => {
  if (co === "otwor") return wynikStron("otwor", v, tloczkowy(OTWOR));
  if (co === "walek") return wynikStron("walek", v, szczekowy(WALEK));
  return co === "gwintW" ? wynikStron("otwor", v, { go: M10.D2[0], no: M10.D2[1] }) : wynikStron("walek", v, { go: M10.d2[1], no: M10.d2[0] });
};
const NAZWA: Record<Decyzja, string> = { dobra: "Dobra", poprawka: "Do poprawki", brak: "Brak" };
const POWOD: Record<Co, Record<Decyzja, string>> = {
  otwor: { dobra: "Przechodnia weszła, nieprzechodnia nie. Otwór leży między granicami.", poprawka: "Przechodnia nie wchodzi, więc otwór jest za mały. Materiał da się jeszcze zebrać.", brak: "Nieprzechodnia weszła, więc otwór jest za duży. Materiału nie da się dodać." },
  walek: { dobra: "Przechodnia weszła, nieprzechodnia nie. Wałek leży między granicami.", poprawka: "Przechodnia nie wchodzi, więc wałek jest za gruby. Materiał da się jeszcze zebrać.", brak: "Nieprzechodnia weszła, więc wałek jest za cienki. Materiału nie da się dodać." },
  gwintW: { dobra: "Przechodnia wkręciła się na całą długość, nieprzechodnia stanęła po jednym obrocie.", poprawka: "Przechodnia nie wchodzi, więc gwint jest za ciasny. Materiał da się jeszcze zebrać.", brak: "Nieprzechodnia wkręciła się na całą długość, więc gwint jest za luźny." },
  gwintZ: { dobra: "Przechodni pierścień wkręcił się na całą długość, nieprzechodni stanął po jednym obrocie.", poprawka: "Przechodni pierścień nie wchodzi, więc gwint śruby jest za gruby. Materiał da się jeszcze zebrać.", brak: "Nieprzechodni pierścień wkręcił się na całą długość, więc gwint śruby jest za cienki." },
};

/* geometria scen: s — jednostki na mm, `droga(no)`: pełne wsunięcie, `stop(no)`: gdzie staje strona, która nie wchodzi */
const GR = 28, BL = 12, SO = 2.2, SW = 1.9, SG = 4.2, YF = 172, Pj = M10.P * SG;
const SC: Record<Co, { droga: (no: boolean) => number; stop: (no: boolean) => number }> = {
  otwor: { droga: (no) => (no ? SPRAWDZIAN.no * SO + 8 : GR * SO + 12), stop: () => 8 },
  walek: { droga: () => (13 + 8) * SW + 8, stop: () => 13 * SW + 8 },
  gwintW: { droga: (no) => (no ? 5 : 11) * Pj, stop: (no) => (no ? 2 : 1) * Pj },
  gwintZ: { droga: (no) => (no ? 6 : 11) * Pj, stop: (no) => (no ? 2 : 1) * Pj },
};
function Scena({ c, co, no, cx, y }: { c: Ctx; co: Co; no: boolean; cx: number; y: number }): ReactNode {
  if (co === "otwor") { const R = 13 * SO, h = GR * SO; return <g>
    <path d={`M${cx - R} ${YF}H${cx + R}M${cx - R} ${YF + h}H${cx + R}`} className="p-ext" />
    <rect x={cx - 74} y={YF} width={r1(74 - R)} height={r1(h)} fill={c.hatch} className="p-con" /><rect x={r1(cx + R)} y={YF} width={r1(74 - R)} height={r1(h)} fill={c.hatch} className="p-con" />
    <StronaTloczka x={cx} y={r1(YF - 8 + y)} s={SO} d={26} no={no} kat={-90} uchwyt={26} /></g>; }
  if (co === "walek") { const cy = YF, R = 13 * SW; return <g>
    <circle cx={cx} cy={cy} r={r1(R)} className="p-con walek-kon" /><path d={`M${cx - R - 8} ${cy}H${cx + R + 8}M${cx} ${cy - R - 8}V${cy + R + 8}`} className="axis-c" />
    <StronaSzczek x={cx} y={r1(cy - R - 8 + y)} s={SW} d={26} no={no} /></g>; }
  const k = Math.round(y / Pj) * Pj;
  if (co === "gwintW") { const X = (z: 1 | -1) => (a: number) => r1(cx + z * a * SG), Y = (b: number) => r1(YF + (BL + b) * SG); return <g>
    <rect x={cx - 5 * SG} y={YF} width={10 * SG} height={BL * SG} className="p-ext" style={{ fill: "none" }} />
    {([1, -1] as const).map((z) => <path key={z} d={sciezkaGwintu({ d: 10, P: M10.P, L: BL, sc: 0, X: X(z), Y, pierscien: { R: 17, zn: z } })} fill={c.hatch} className="p-con" />)}
    <StronaTloczka x={cx} y={r1(YF - Pj + k)} s={SG} d={10} P={M10.P} no={no} kat={-90} uchwyt={13} /></g>; }
  return <g>
    <Pierscien x={cx} y={r1(136 - Pj + k)} s={SG} d={10} P={M10.P} no={no} hatch={c.hatch} />
    <g transform={`rotate(90 ${cx} 136)`} className="prz"><path d={sciezkaGwintu({ d: 10, P: M10.P, L: 24, sc: 0, X: (a) => r1(cx + a * SG), Y: (b) => r1(136 + b * SG) })} className="p-con walek-kon" /></g></g>;
}

type Cw = { co: Co; go: boolean; no: boolean; odp: Decyzja | null; dobrze: number; razem: number };
export const SprawdzianDecyzja = zPrzykladem(function SprawdzianDecyzja() {
  const id = useId(), [co0, setCo] = useState<Co>("otwor"), [w, setW] = useState<Record<Co, number>>({ otwor: 26.012, walek: 25.99, gwintW: 9.11, gwintZ: 8.93 });
  const [poz, setPoz] = useState<[number, number]>([0, 0]), [cw, setCw] = useState<Cw | null>(null), [ref, t, play, setPlay] = useClock(), [t0, setT0] = useState(0);
  const co = cw?.co ?? co0, v = w[co], z = CZESC[co], st = cw ?? wynik(co, v), dec = decyzja(st.go, st.no), S = SC[co];
  const u = ((t - t0) / 7) % 1, f = play ? [lim(u / 0.32, 0, 1), lim((u - 0.42) / 0.32, 0, 1)] : null;
  const y = ([false, true] as const).map((no, i) => Math.min(f ? f[i] * S.droga(no) : poz[i], (no ? st.no : st.go) ? S.droga(no) : S.stop(no)));
  const wsun = (i: number, d: number) => { setPlay(false); setPoz((p) => (i ? [p[0], lim(d, 0, S.droga(true))] : [lim(d, 0, S.droga(false)), p[1]])); };
  const nowe = (c: Cw | null) => { setCw({ ...losujZadanie(c), odp: null, dobrze: c?.dobrze ?? 0, razem: c ? c.razem + 1 : 0 }); setPoz([0, 0]); setPlay(false); };
  const wPolu = v >= z.ok[0] - 1e-9 && v <= z.ok[1] + 1e-9, gwint = co === "gwintW" || co === "gwintZ";
  const slowo = (wch: boolean, no: boolean) => (wch ? "wchodzi" : gwint && no ? "staje po jednym obrocie" : "nie wchodzi");
  return (
    <Fig id="sdt" title="Obie strony sprawdzianu na jednej części" h={240}
      legend={[...(co === "walek" ? [] : ["stock" as const]), ["bad", "oznaczenie strony nieprzechodniej"]]}
      caption={<>Przeciągnij sprawdzian w dół. Różnice wymiarów to tysięczne albo setne milimetra i na rysunku ich nie widać, widać tylko wynik.</>}
      notes={<div className="wzor-suwaki fig-ws">
        {!cw ? <>
          <Przyciski radio label="Część" v={co0} set={(k) => { setCo(k as Co); setPoz([0, 0]); }} items={(Object.keys(CZESC) as Co[]).map((k) => [k, CZESC[k].n] as const)} />
          <div className="ws-rows"><Suwak id={`${id}d`} n={z.suwak} sym={z.sym} min={z.min} max={z.max} step={z.step} v={v} set={(x) => setW({ ...w, [co]: Number(x.toFixed(3)) })} txt={`${pl(v, z.d)} mm`} /></div>
          <dl className="mht-dl" aria-live="polite">
            <div><dt>Przechodnia (GO)</dt><dd>{slowo(st.go, false)}</dd></div>
            <div><dt>Nieprzechodnia (NO-GO)</dt><dd>{slowo(st.no, true)}</dd></div>
            <div><dt>Decyzja</dt><dd><b>{NAZWA[dec]}</b>{wPolu && dec !== "dobra" ? `, choć wymiar mieści się w ${z.pole}: strona przechodnia ma zapas na zużycie` : ""}</dd></div>
          </dl>
          <div className="ia-akcje"><Odtworz play={play} set={(x) => { if (x) setT0(t); setPlay(x); }} /><button type="button" className="ia-play" onClick={() => nowe(null)}>Ćwicz decyzję</button><Przywroc /></div>
        </> : <div className="mz-pyt">
          <p className="mz-q">Część: {z.n}. Wsuń obie strony i oceń.</p>
          <div className="wq-odp" role="group" aria-label="Decyzja">
            {(["dobra", "poprawka", "brak"] as const).map((k) => <button key={k} type="button" aria-pressed={cw.odp === k} className={cw.odp === k ? (k === dec ? "is-ok" : "is-zle") : undefined}
              onClick={() => { if (cw.odp !== dec) setCw({ ...cw, odp: k, dobrze: cw.dobrze + (k === dec && cw.odp === null ? 1 : 0) }); }}>{NAZWA[k]}</button>)}
          </div>
          <p className="mz-wyj" aria-live="polite">{cw.odp === null ? "" : cw.odp === dec ? <><b>Dobrze. </b>{POWOD[co][dec]}</> : <><b>Jeszcze nie. </b>{dec === "brak" ? "Sprawdź stronę z czerwonym oznaczeniem." : dec === "poprawka" ? "Sprawdź stronę przechodnią." : "Porównaj obie strony: jedna powinna wejść, druga nie."}</>}</p>
          <div className="ia-akcje">
            {cw.odp === dec ? <button key="n" type="button" className="ia-play" onClick={() => nowe(cw)}>Następna część</button> : <Odtworz play={play} set={(x) => { if (x) setT0(t); setPlay(x); }} />}
            <button key="k" type="button" className="ia-play" onClick={() => { setCw(null); setPoz([0, 0]); setPlay(false); }}>Zakończ ćwiczenie</button>
          </div>
          {cw.razem > 0 && <p className="rz-pomoc">Dobre za pierwszym razem: {cw.dobrze} z {cw.razem + (cw.odp === dec ? 1 : 0)}</p>}
        </div>}
      </div>}>
      {(c) => (
        <g ref={ref}>
          {([false, true] as const).map((no, i) => { const cx = no ? 270 : 90, stoi = !(no ? st.no : st.go) && y[i] >= S.stop(no) - 0.5; return <g key={i}>
            <Scena c={c} co={co} no={no} cx={cx} y={y[i]} />
            <T x={cx - 84} y={15} cls="t-b">{no ? "NO-GO" : "GO"}</T>
            {stoi && <T x={cx + 84} y={15} anchor="end" cls="t-sm t-b">opór</T>}
            <Lapka pion x={cx - 86} y={20} w={172} h={216} start={y[i]} rusz={(_dx, dy, v0) => wsun(i, v0 + dy)} /></g>; })}
          <line x1={180} x2={180} y1={8} y2={232} className="p-ext" />
        </g>
      )}
    </Fig>
  );
});
