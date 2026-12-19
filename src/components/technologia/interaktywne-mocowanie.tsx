"use client";

import { useId, useState } from "react";
import { Fig, T } from "@/components/fig";
import { SCHUNK, silaOdsrodkowa, silaSkuteczna, UDZIAL_MAX, type Zacisk } from "@/lib/uchwyt";
import { Przyciski, Suwak } from "./interaktywne-obliczenia";

/*
  Dział Mocowanie — rysunki z suwakami. Siła zacisku uchwytu a obroty (raport 08.04): zacisk z zewnątrz i rozprężny,
  rachunek w lib/uchwyt.ts. Wynik modelu nigdy nie jest potwierdzeniem mocowania (próba T15).
*/

const r1 = (x: number) => Math.round(x * 10) / 10;
const tys = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const pl = (x: number, d: number) => x.toFixed(d).replace(/\.?0+$/, "").replace(".", ",");

const NMAX = 3000, X0 = 186, X1 = 342, Y0 = 186, YT = 46;

export function ChuckForce() {
  const id = useId();
  const [z, setZ] = useState<Zacisk>("zew");
  const [f0, setF0] = useState(SCHUNK.f0 / 1000);
  const [m, setM] = useState<number>(SCHUNK.sumaM);
  const [n, setN] = useState<number>(SCHUNK.n);
  const N0 = f0 * 1000, fc = silaOdsrodkowa(m, n), f = silaSkuteczna(N0, m, n, z), udzial = fc / N0;
  const zero = z === "zew" && f <= 0, duzo = udzial > UDZIAL_MAX;
  const X = (v: number) => r1(X0 + (v / NMAX) * (X1 - X0)), Y = (v: number) => r1(Y0 - (v / (2 * N0)) * (Y0 - YT));
  const pts: string[] = [];
  for (let v = 0; v <= NMAX; v += 25) {
    const s = silaSkuteczna(N0, m, v, z);
    if (s > 2 * N0) break;
    pts.push(`${pts.length ? "L" : "M"} ${X(v)} ${Y(s)}`);
    if (z === "zew" && s <= 0) break;
  }
  const cx = 78, cy = 116, R = 62;
  const dl = (v: number) => r1(Math.max(0, Math.min(26, (v / N0) * 20)));
  const aF = dl(f), aC = dl(fc);
  const stan = zero ? "W modelu zacisk spadł do zera. Przedmiot nie jest trzymany."
    : duzo ? "Siła odśrodkowa przekracza 67% siły początkowej, czyli granicę podaną przez SCHUNK za DIN EN 1550."
      : "Wynik modelu nie potwierdza mocowania. Dopuszczalne obroty podaje producent uchwytu.";
  return (
    <Fig id="tuo" title="Siła zacisku a obroty: zmień sposób zacisku" h={214}
      legend={[["dim", "siła zacisku"], ["acc", "siła odśrodkowa szczęk"], "stock"]}
      caption={<>Siła odśrodkowa według instrukcji SCHUNK (VDI 3106), suma dla wszystkich szczęk. Zakres suwaków nie jest zakresem dopuszczalnej pracy.</>}
      notes={<div className="wzor-suwaki fig-ws">
        <Przyciski label="Sposób zacisku" v={z} set={(x) => setZ(x as Zacisk)} items={[["zew", "z zewnątrz"], ["wew", "rozprężnie w otworze"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-f`} sym={<>Fsp0 <span className="sr-only">siła początkowa na postoju</span></>} min={10} max={100} step={1} v={f0} set={setF0} txt={`${pl(f0, 1)} kN`} />
          <Suwak id={`${id}-m`} sym={<>ΣMc <span className="sr-only">suma masa razy promień szczęk</span></>} min={0.1} max={5} step={0.1} v={m} set={setM} txt={`${pl(m, 3)} kg·m`} />
          <Suwak id={`${id}-n`} sym={<>n <span className="sr-only">obroty</span></>} min={0} max={NMAX} step={50} v={n} set={setN} txt={`${n} obr/min`} />
        </div>
        <div className="ia-akcje"><button type="button" className="ia-play" onClick={() => { setZ("zew"); setF0(SCHUNK.f0 / 1000); setM(SCHUNK.sumaM); setN(SCHUNK.n); }}>Wczytaj przykład SCHUNK</button></div>
        <dl className="mht-dl" aria-live="polite">
          <div><dt>Odśrodkowa</dt><dd>{tys(fc)} N, czyli {Math.round(udzial * 100)}% siły początkowej</dd></div>
          <div><dt>Zacisk</dt><dd>{zero ? "0 N" : `${tys(f)} N`} z początkowych {tys(N0)} N</dd></div>
        </dl>
        <p className={`ws-uwaga${zero || duzo ? " zle" : ""}`} role={zero || duzo ? "alert" : undefined}>{stan}</p>
      </div>}>
      {(c) => (
        <g>
          {/* widok od czoła: trzy szczęki co 120° */}
          <T x={cx} y={20} anchor="middle" cls="t-sm t-b">{z === "zew" ? "wałek, zacisk z zewnątrz" : "tuleja, zacisk w otworze"}</T>
          <circle cx={cx} cy={cy} r={R} className="holder" />
          {z === "zew"
            ? <circle cx={cx} cy={cy} r={18} fill={c.hatch} className="p-con" />
            : <path d={`M ${cx - 44} ${cy} a 44 44 0 1 0 88 0 a 44 44 0 1 0 -88 0 M ${cx - 30} ${cy} a 30 30 0 1 0 60 0 a 30 30 0 1 0 -60 0`} fillRule="evenodd" fill={c.hatch} className="p-con" />}
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a} ${cx} ${cy})`}>
              {z === "zew" ? (
                <>
                  <rect x={cx - 9} y={cy - 56} width={18} height={38} rx={1.5} className="cutter" />
                  {aF > 1 && <line x1={cx - 4} y1={cy - 24 - aF} x2={cx - 4} y2={cy - 19} className="p-dim thick" markerEnd={c.a("dim")} />}
                  {aC > 1 && <line x1={cx + 4} y1={cy - 40} x2={cx + 4} y2={cy - 46 - aC} className="p-acc" markerEnd={c.a("acc")} />}
                </>
              ) : (
                <>
                  <rect x={cx - 7} y={cy - 30} width={14} height={21} rx={1.5} className="cutter" />
                  {aF > 1 && <line x1={cx - 4} y1={cy - 12} x2={cx - 4} y2={cy - 18 - aF * 0.8} className="p-dim thick" markerEnd={c.a("dim")} />}
                  {aC > 1 && <line x1={cx + 4} y1={cy - 12} x2={cx + 4} y2={cy - 14 - aC * 0.8} className="p-acc" markerEnd={c.a("acc")} />}
                </>
              )}
            </g>
          ))}
          {/* wykres skutecznej siły zacisku */}
          <line x1={X0} y1={Y0} x2={X1 + 6} y2={Y0} className="p-con" markerEnd={c.a("dim")} />
          <line x1={X0} y1={Y0} x2={X0} y2={YT - 8} className="p-con" markerEnd={c.a("dim")} />
          <T x={X0 + 8} y={YT - 8} cls="t-sm t-mut">siła zacisku</T>
          <T x={X1 + 6} y={Y0 + 24} anchor="end" cls="t-sm t-mut">obroty n [obr/min]</T>
          {[1000, 2000, 3000].map((v) => <g key={v}><line x1={X(v)} y1={Y0} x2={X(v)} y2={Y0 + 4} className="p-con" /><T x={X(v)} y={Y0 + 13} anchor="middle" cls="t-tick">{v}</T></g>)}
          <line x1={X0} y1={Y(N0)} x2={X1} y2={Y(N0)} className="p-cons" />
          <T x={X0 - 4} y={Y(N0) + 4} anchor="end" cls="t-tick">Fsp0</T>
          <T x={X0 - 4} y={Y0 + 4} anchor="end" cls="t-tick">0</T>
          <path d={pts.join(" ")} className="p-dim thick" fill="none" />
          {f <= 2 * N0 && <>
            <line x1={X(n)} y1={Y(N0)} x2={X(n)} y2={Y(f)} className="p-acc" />
            <circle cx={X(n)} cy={Y(f)} r={4.5} className={zero ? "p-fill-bad" : "mht-on"} />
          </>}
        </g>
      )}
    </Fig>
  );
}
