"use client";
/*
  Skąd się biorą Rk, Rpk i Rvk (2026-12-16): sieczna 40% szuka najłagodniejszego miejsca krzywej, prosta idzie do 0 i 100%,
  nad rdzeniem i pod nim powstają trójkąty o równym polu. Rachunki: lib/chropowatosc.ts (rdzen).
*/
import { useId, useMemo, useState } from "react";
import { Fig, T } from "@/components/fig";
import { krzywa, NAZWY, profil, rdzen, type RodzajPow } from "@/lib/chropowatosc";
import { Odtworz, Przyciski, useClock } from "@/components/technologia/interaktywne-obliczenia";
import { rysujProfil } from "./rysuj";

const r1 = (v: number) => Math.round(v * 10) / 10, pl = (v: number, d = 2) => v.toFixed(d).replace(".", ","), kl = (v: number) => Math.min(1, Math.max(0, v));
const X0 = 12, W = 118, KX = 148, KW = 178, YG = 46, YD = 206, CYKL = 15;
const KROKI = ["Odcinek o szerokości 40% szuka miejsca, w którym krzywa opada najwolniej.", "Przez to miejsce przechodzi prosta, przedłużona do 0% i 100%.", "Różnica wysokości na końcach prostej to Rk, czyli rdzeń.", "Wystające szczyty i rowki zamienia się na trójkąty o tym samym polu. Ich wysokości to Rpk i Rvk."];
export default function Rdzen() {
  const id = useId().replace(/:/g, ""), [pow, setPow] = useState<RodzajPow>("gladzona"), [krok, setKrok] = useState<number | null>(null), [ref, t, play, setPlay] = useClock(true);
  const o = useMemo(() => { const z = profil(pow), K = krzywa(z), R = rdzen(K), hi = Math.max(K[0], R.gora + R.Rpk), lo = Math.min(K[K.length - 1], R.dol - R.Rvk), Y = (v: number) => r1(YG + ((hi - v) * (YD - YG)) / (hi - lo)); return { K, R, Y, d: rysujProfil(z, X0, W, Y, 6), kr: Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${r1(KX + (KW * i) / 200)} ${Y(K[Math.round((i / 200) * (K.length - 1))])}`).join("") }; }, [pow]);
  const { K, R, Y } = o, n = K.length - 1, X = (p: number) => r1(KX + KW * p), f = krok === null ? t % CYKL : [4.4, 6, 7.6, CYKL][krok];
  const faza = f < 4.5 ? 0 : f < 6.1 ? 1 : f < 7.7 ? 2 : 3, szuka = krok === null ? kl(f / 3.4) : 1, b = krok === 0 || f >= 3.6 ? R.okno : szuka * 0.6, dl = kl((f - 4.6) / 1.2), hA = K[Math.round(b * n)], hB = K[Math.round(Math.min(1, b + 0.4) * n)];
  const pr = (p: number) => R.gora + (R.dol - R.gora) * p, pA = R.okno * (1 - dl), pB = R.okno + 0.4 + (0.6 - R.okno) * dl, pokaz = faza >= 2;
  const V: [string, string, boolean][] = [["Rk", `${pl(R.Rk)} µm`, faza >= 2], ["Rpk", `${pl(R.Rpk)} µm`, faza >= 3], ["Rvk", `${pl(R.Rvk)} µm`, faza >= 3], ["Mr1", `${pl(R.Mr1 * 100, 1)}%`, faza >= 2], ["Mr2", `${pl(R.Mr2 * 100, 1)}%`, faza >= 2]];
  return (
    <Fig id="crk" title="Rdzeń, szczyty i rowki: Rk, Rpk, Rvk" h={234}
      legend={[["con", "profil i krzywa"], ["acc", "prosta i trójkąty"]]}
      caption={<>Profile przykładowe o Ra 0,80 µm. Przyrząd przed tym rachunkiem stosuje filtr odporny na głębokie rowki, tu pominięty.</>}
      notes={<div className="mht-panel fig-ws">
        <Przyciski label="Powierzchnia" v={pow} set={(x) => setPow(x as RodzajPow)} items={(Object.keys(NAZWY) as RodzajPow[]).map((k) => [k, NAZWY[k]])} />
        <Przyciski label="Krok" v={String(faza)} set={(x) => { setKrok(Number(x)); setPlay(false); }} items={[["0", "1. Sieczna"], ["1", "2. Prosta"], ["2", "3. Rdzeń"], ["3", "4. Trójkąty"]]} />
        <div className="ia-akcje"><Odtworz play={play && krok === null} set={(v) => { setKrok(v ? null : faza); setPlay(v); }} /></div>
        <p className="chr-opis">{KROKI[faza]}{!R.S && <> <b>Ta krzywa nie ma kształtu litery S. Wynik da się policzyć, ale nic nie mówi o powierzchni.</b></>}</p>
        <dl className="chr-par" aria-live={krok === null ? "off" : "polite"}>{V.map(([k, v, on]) => <div key={k} className={on ? "is-on" : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>}>
      {(u) => (
        <g ref={ref}>
          {pokaz && <><rect x={X0} y={Y(R.gora)} width={W} height={r1(Y(R.dol) - Y(R.gora))} className="chr-rdzen" /><rect x={KX} y={Y(R.gora)} width={KW} height={r1(Y(R.dol) - Y(R.gora))} className="chr-rdzen" /></>}
          <path d={o.d} className="chr-profil" />
          <path d={`M${KX} ${YG - 4}V${YD + 6}H${KX + KW}`} className="chr-os" />
          {[0, 20, 40, 60, 80, 100].map((q) => <g key={q}><line x1={X(q / 100)} y1={YD + 4} x2={X(q / 100)} y2={YD + 8} className="p-ext" /><T x={X(q / 100)} y={YD + 19} anchor="middle" cls="t-sm">{q}{q === 100 ? "%" : ""}</T></g>)}
          {faza === 3 && <g>
            <clipPath id={`${id}g`}><rect x={KX} y={YG - 10} width={KW} height={Math.max(0, r1(Y(R.gora) - YG + 10))} /></clipPath><clipPath id={`${id}d`}><rect x={KX} y={Y(R.dol)} width={KW} height={Math.max(0, r1(YD + 6 - Y(R.dol)))} /></clipPath>
            <path d={`${o.kr}V${Y(R.gora)}H${KX}Z`} clipPath={`url(#${id}g)`} className="chr-pole" /><path d={`${o.kr}V${Y(R.dol)}H${KX}Z`} clipPath={`url(#${id}d)`} className="chr-pole" />
            <path d={`M${X(0)} ${Y(R.gora)}V${Y(R.gora + R.Rpk)}L${X(R.Mr1)} ${Y(R.gora)}Z`} className="p-acc" /><path d={`M${X(1)} ${Y(R.dol)}V${Y(R.dol - R.Rvk)}L${X(R.Mr2)} ${Y(R.dol)}Z`} className="p-acc" />
          </g>}
          <path d={o.kr} className="chr-krz is-ink" />
          {faza === 0 && <><path d={`M${X(b)} ${Y(hA)}L${X(b + 0.4)} ${Y(hB)}`} className="p-acc" style={{ strokeWidth: 2.6 }} /><circle cx={X(b)} cy={Y(hA)} r={3.5} className="pt-acc" /><circle cx={X(b + 0.4)} cy={Y(hB)} r={3.5} className="pt-acc" /><T x={X(b + 0.2)} y={Math.max(YG + 4, Y(hA) - 9)} anchor="middle" cls="t-sm t-b t-acc">40%</T></>}
          {faza >= 1 && <path d={`M${X(pA)} ${Y(pr(pA))}L${X(pB)} ${Y(pr(pB))}`} className="p-acc" />}
          {pokaz && <>
            {[R.gora, R.dol].map((h) => <line key={h} x1={X0} y1={Y(h)} x2={KX + KW} y2={Y(h)} className="p-cons" />)}
            <path d={`M${KX - 9} ${Y(R.gora)}V${Y(R.dol)}`} className="p-dim" markerStart={u.a("dim")} markerEnd={u.a("dim")} />
            {[R.Mr1, R.Mr2].map((m, i) => <g key={i}><line x1={X(m)} y1={Y(i ? R.dol : R.gora)} x2={X(m)} y2={YD + 6} className="p-cons" />{m < 0.97 && <T x={Math.min(KX + KW - 2, X(m) + 3)} y={YD - 1} anchor={m > 0.9 ? "end" : "start"} cls="t-sm">{i ? "Mr2" : "Mr1"}</T>}</g>)}
            <T x={X(0.45)} y={r1((Y(R.gora) + Y(R.dol)) / 2 - 8)} anchor="middle" cls="t-b">Rk</T>
          </>}
          {faza === 3 && <><T x={X(0) + 7} y={r1(Math.max(YG + 2, Y(R.gora + R.Rpk) - 4))} cls="t-b t-acc">Rpk</T><T x={X(1) - 6} y={r1(Math.min(YD - 14, Y(R.dol - R.Rvk) - 14))} anchor="end" cls="t-b t-acc">Rvk</T></>}
        </g>
      )}
    </Fig>
  );
}
