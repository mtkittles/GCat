"use client";
/*
  Bicie w 3D (2026-12-16): wałek obraca się wokół osi A pod stojącym czujnikiem. Wykres rozkłada wskazanie na część z położenia
  osi (mimośród, pochylenie czoła) i część z kształtu. Przełącznik bicie / bicie całkowite. Rachunki: logika-bicie.ts.
*/
import { useCallback, useEffect, useId, useState } from "react";
import { GdtView } from "@/components/rys/symbols";
import { gdtLayout } from "@/lib/rys/symbols";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, Przywroc, Suwak, WidokPoczatkowy } from "@/components/sterowanie";
import { ramka } from "@/components/technologia/interaktywne-pomiar";
import { useModel3D, usePrzejazd } from "./hak-sceny";
import { zgodna } from "./logika";
import { bicie, bicieCalkowite, odchB, skladowe, WMIN, type BladB, type RodzajBicia } from "./logika-bicie";
import { zOpisami } from "@/lib/opisy";

const OBR = 5;
const um = (v: number) => { const r = Math.round(v); return `${(r / 1000 || 0).toFixed(r % 10 ? 3 : 2).replace("-", "−").replace(".", ",")} mm`; };
const START: Record<RodzajBicia, BladB> = { promieniowe: { m: 10, o: 15, z: 0 }, osiowe: { m: 30, o: 10, z: 0 } };

function Zapis({ r, calk, t }: { r: RodzajBicia; calk: boolean; t: string }) {
  const it = ramka(0, 0, calk ? "trun" : "run", t, "A", { size: 12 }), x = 350 - gdtLayout(it).w, pr = r === "promieniowe";
  return (
    <div className="fig t3d-ram"><svg viewBox="0 0 360 118" className="t3d-zapis" role="img" aria-label={`Zapis na rysunku: ramka ze znakiem ${calk ? "bicia całkowitego" : "bicia"}, wartość ${t} mm, baza A, strzałka na ${pr ? "powierzchni walcowej" : "czole"}.`}>
      <path d="M40 48H112V80H40Z" className="rz-wid t3d-cz" /><path d="M112 32H186V96H112Z" className="rz-wid t3d-cz" /><path d="M28 64H200" className="rz-os" />
      <path d="M38 48H14M38 80H14M20 48V80" className="t3d-w" /><path d="M20 48l-3 9h6zM20 80l-3-9h6z" className="t3d-g" />
      <path d="M15 80h10l-5 8z" className="t3d-g" /><path d="M20 88v4" className="t3d-w" /><rect x={12} y={92} width={16} height={15} className="t3d-ram-b" /><text x={20} y={103.5} textAnchor="middle">A</text>
      {pr ? <><path d={`M${x} 18H150V32`} className="t3d-w" /><path d="M150 32l-3-9h6z" className="t3d-g" /></> : <><path d={`M${x} 18H${x - 14}V48H186`} className="t3d-w" /><path d="M186 48l9-3v6z" className="t3d-g" /></>}
      <GdtView it={{ ...it, x, y: 18 }} />
    </svg></div>
  );
}

/** Wskazanie czujnika przy obrocie; cienkie linie — składowe, pas — tolerancja ustawiona pośrodku wskazań. */
function Wykres({ r, b, t, calk, w, s }: { r: RodzajBicia; b: BladB; t: number; calk: boolean; w: number; s: number | null }) {
  const N = 240, p = calk ? bicieCalkowite(r, b) : bicie(r, b, w), Y = (v: number) => Math.round(Math.min(90, Math.max(2, 46 - v * 0.46)) * 10) / 10, X = (i: number) => (10 + (340 * i) / N).toFixed(1);
  const pkt = (i: number): [number, number] => { const q = i / N; return [-q * (calk ? OBR : 1) * 2 * Math.PI, calk ? (r === "promieniowe" ? -0.94 + 1.88 * q : WMIN + (1 - WMIN) * q) : w]; };
  const v = Array.from({ length: N + 1 }, (_, i) => odchB(r, b, ...pkt(i)) - p.mid), k = Math.max(1, Math.round((s ?? 1) * N)), zle = v.slice(0, k + 1).some((y) => Math.abs(y) > t / 2 + 1e-6);
  const sk = (j: 0 | 1) => v.map((_, i) => `${i ? "L" : "M"}${X(i)} ${Y(skladowe(r, b, ...pkt(i))[j])}`).join("");
  return (
    <svg viewBox="0 0 360 104" className="t3d-wyk" role="img" aria-label={`Wskazanie czujnika: różnica ${um(p.w)}, tolerancja ${um(t)}.`}>
      <rect x="10" y={Y(t / 2)} width="340" height={Y(-t / 2) - Y(t / 2)} className="t3d-pas" /><path d={`M10 ${Y(t / 2)}H350M10 ${Y(-t / 2)}H350`} className="t3d-gr" />
      {!calk && <><path d={sk(0)} className="t3d-sk1" /><path d={sk(1)} className="t3d-sk2" /></>}
      <path d={v.slice(0, k + 1).map((y, i) => `${i ? "L" : "M"}${X(i)} ${Y(y)}`).join("")} className={zle ? "t3d-lin is-zle" : "t3d-lin"} /><circle cx={X(k)} cy={Y(v[k])} r="4" className="t3d-pkt" />
      <text x="10" y="101">{calk ? "początek" : "0°"}</text><text x="350" y="101" textAnchor="end">{calk ? `koniec, ${OBR} obrotów` : "360°"}</text>
    </svg>
  );
}

function Bicie3D({ rodzaj: r }: { rodzaj: RodzajBicia }) {
  const id = useId(), pr = r === "promieniowe";
  const [b, setB] = useState<BladB>(START[r]), [t, setT] = useState(50), [calk, setCalk] = useState(false), [w, setW] = useState(pr ? 0 : 0.9);
  const laduj = useCallback((x: HTMLElement, po: () => void) => import("./scena-bicie").then(({ utworz }) => utworz(x, r, po)), [r]);
  const { box, et, scena, stan } = useModel3D(laduj, (t / 1000).toFixed(2).replace(".", ","));
  const { s, mierzy, przelacz } = usePrzejazd(calk ? 12000 : 6000);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ b, t, calk, w, s }); }, [stan, scena, b, t, calk, w, s]);
  const jedno = bicie(r, b, w).w, cale = bicieCalkowite(r, b).w, d = calk ? cale : jedno, ok = zgodna(Math.round(d), t);
  const suw = (k: keyof BladB, n: string, max: number) => <Suwak id={`${id}${k}`} n={n} min={0} max={max} step={5} v={b[k]} set={(x) => setB({ ...b, [k]: x })} txt={um(b[k])} />;
  return (
    <figure className="n3d t3d" aria-label={`Model 3D: bicie ${pr ? "promieniowe" : "osiowe"}`}>
      <PasekRysunku title={`Bicie ${pr ? "promieniowe" : "osiowe"}: pole tolerancji w 3D`} skala={false} />
      <Zapis r={r} calk={calk} t={(t / 1000).toFixed(2).replace(".", ",")} />
      <div className="n3d-view" ref={box}>
        <div className="t3d-ety" ref={et} aria-hidden />
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Suwaki i wykres działają bez niej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
      </div>
      <div className="ster">
        <Przyciski label="Tolerancja" v={calk ? "c" : "b"} set={(x) => setCalk(x === "c")} items={[["b", pr ? "Bicie promieniowe" : "Bicie osiowe"], ["c", "Bicie całkowite"]]} />
      </div>
      <div className="ws-rows">
        {suw("m", pr ? "Mimośród" : "Pochylenie", 50)}
        {suw("o", pr ? "Owal" : "Fala", 50)}
        {suw("z", pr ? "Zbieżność" : "Wklęsłość", 60)}
        {!calk && (pr ? <Suwak id={`${id}w`} n="Położenie przekroju" min={-90} max={90} step={10} v={Math.round(w * 100)} set={(x) => setW(x / 100)} txt={`${Math.round((w + 1) * 50)}%`} />
          : <Suwak id={`${id}w`} n="Promień pomiaru" min={30} max={95} step={5} v={Math.round(w * 100)} set={(x) => setW(x / 100)} txt={`${Math.round(w * 32)} mm`} />)}
        <Suwak id={`${id}t`} n="Tolerancja" sym="t" min={20} max={100} step={10} v={t} set={setT} txt={um(t)} />
      </div>
      <Wykres r={r} b={b} t={t} calk={calk} w={w} s={s} />
      {!calk && <p className="t3d-leg"><span className="is-1">{pr ? "z mimośrodu" : "z pochylenia"}</span><span className="is-2">{pr ? "z owalu" : "z fali"}</span><span className="is-3">wskazanie czujnika</span></p>}
      <div className="ia-akcje">
        <Odtworz play={mierzy} set={przelacz} />
        <Przywroc zmienione={b !== START[r] || t !== 50 || w !== (pr ? 0 : 0.9)} onClick={() => { setB(START[r]); setT(50); setW(pr ? 0 : 0.9); }} />
        <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
      </div>
      <p className="b3d-opis" aria-live="polite">{ok ? <b>Zgodna.</b> : <b className="t-bad">Niezgodna.</b>} {calk ? "Bicie całkowite" : "Bicie"} {um(d)} przy tolerancji {um(t)}. {calk
        ? (pr ? <>Pole to dwa walce współosiowe z osią A. Czujnik przejeżdża całą długość bez zerowania.</> : <>Pole to dwie płaszczyzny prostopadłe do osi A. Czujnik przejeżdża całe czoło bez zerowania.</>)
        : (pr ? <>Pole to pierścień w jednym przekroju, ze środkiem na osi A. Każdy przekrój ocenia się osobno.</> : <>Pole to pasek na jednym promieniu, prostopadły do osi A. Każdy promień ocenia się osobno.</>)}</p>
      <dl className="t3d-trzy">
        <div className={calk ? undefined : "is-on"}><dt>{pr ? "W tym przekroju" : "Na tym promieniu"}</dt><dd>{um(jedno)}</dd></div>
        <div className={calk ? "is-on" : undefined}><dt>Całkowite</dt><dd>{um(cale)}</dd></div>
      </dl>
      <p className="n3d-help">Przeciągnij model w bok, żeby go obrócić. Błąd i pole są powiększone 200 razy względem części, wartości przyjęte do rachunku.</p>
    </figure>
  );
}

export default zOpisami((p) => `bicie-3d-${p.rodzaj}`, Bicie3D);
