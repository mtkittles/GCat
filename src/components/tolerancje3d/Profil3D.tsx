"use client";
/*
  Profil linii i powierzchni w 3D (2026-12-16): pole równo odległe od zarysu z modelu CAD, z bazami albo bez. Dwa wyniki obok
  siebie: rozstęp odchyleń i profil (2 × największe odchylenie), bo raporty CMM podają jedno albo drugie. Rachunki: logika-profil.ts.
*/
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { GdtView } from "@/components/rys/symbols";
import { gdtLayout } from "@/lib/rys/symbols";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, Przywroc, Suwak, WidokPoczatkowy } from "@/components/sterowanie";
import { ramka } from "@/components/technologia/interaktywne-pomiar";
import { useModel3D, usePrzejazd } from "./hak-sceny";
import { zgodna } from "./logika";
import { normalna, ocenaP, odchP, zarysY, type BladP, type RodzajP } from "./logika-profil";
import { zOpisami } from "@/lib/opisy";

const um = (v: number) => { const r = Math.round(v); return `${(r / 1000 || 0).toFixed(r % 10 ? 3 : 2).replace("-", "−").replace(".", ",")} mm`; };
const START: Record<RodzajP, BladP> = { linia: { n: 0, w: 20, p: 10, s: 0 }, powierzchnia: { n: 15, w: 10, p: 0, s: 0 } };
const ZARYS = Array.from({ length: 61 }, (_, i) => { const u = -1 + i / 30; return `${(116 + u * 80).toFixed(1)} ${(46 - zarysY(u) * 0.95).toFixed(1)}`; }).join("L");

function Zapis({ r, t, bazy }: { r: RodzajP; t: string; bazy: boolean }) {
  const it = ramka(0, 0, r === "linia" ? "pline" : "psurf", t, bazy ? "A|B" : "", { size: 12 }), x = 350 - gdtLayout(it).w, u = 0.5, px = Math.round(116 + u * 80), py = Math.round(46 - zarysY(u) * 0.95), [nx, ny] = normalna(u);
  const qx = Math.round(px + nx * 14), qy = Math.round(py - ny * 14);
  return (
    <div className="fig t3d-ram"><svg viewBox="0 0 360 126" className="t3d-zapis" role="img" aria-label={`Zapis na rysunku: ramka ze znakiem profilu ${r === "linia" ? "linii" : "powierzchni"}, wartość ${t} mm, ${bazy ? "bazy A i B" : "bez bazy"}.`}>
      <path d={`M36 92L${ZARYS}L196 92Z`} className="rz-wid t3d-cz" /><path d={`M${x} 16H${qx}V${qy}L${px} ${py}`} className="t3d-w" /><circle cx={px} cy={py} r="2.6" className="t3d-g" />
      {bazy && <><path d="M145 92h10l-5 8z" className="t3d-g" /><path d="M150 100v3" className="t3d-w" /><rect x={142} y={103} width={16} height={15} className="t3d-ram-b" /><text x={150} y={114.5} textAnchor="middle">A</text>
        <path d="M36 75v10l-8-5z" className="t3d-g" /><path d="M28 80h-3" className="t3d-w" /><rect x={9} y={72.5} width={16} height={15} className="t3d-ram-b" /><text x={17} y={84} textAnchor="middle">B</text></>}
      <text x="216" y="66">zarys z modelu CAD</text><GdtView it={{ ...it, x, y: 16 }} />
    </svg></div>
  );
}

function Profil3D({ rodzaj: r }: { rodzaj: RodzajP }) {
  const id = useId(), lin = r === "linia";
  const [b, setB] = useState<BladP>(START[r]), [t, setT] = useState(50), [bazy, setBazy] = useState(true), [v, setV] = useState(0.6);
  const laduj = useCallback((x: HTMLElement, po: () => void) => import("./scena-profil").then(({ utworz }) => utworz(x, r, po)), [r]);
  const { box, et, scena, stan } = useModel3D(laduj, (t / 1000).toFixed(2).replace(".", ","));
  const { s, mierzy, przelacz } = usePrzejazd(lin ? 6000 : 12000);
  useEffect(() => { if (stan === "gotowa") scena.current?.ustaw({ b, t, bazy, v, s }); }, [stan, scena, b, t, bazy, v, s]);
  const o = useMemo(() => ocenaP(r, b, bazy, v), [r, b, bazy, v]), ok = zgodna(Math.round(o.profil), t);
  const suw = (k: keyof BladP, n: string, min: number, max: number) => <Suwak id={`${id}${k}`} n={n} min={min} max={max} step={5} v={b[k]} set={(x) => setB({ ...b, [k]: x })} txt={um(b[k])} />;
  // wykres odchylenia wzdłuż zarysu w przekroju v (dla powierzchni: pięć przekrojów jeden po drugim)
  const N = 240, wy = useMemo(() => { const P = Array.from({ length: N + 1 }, (_, i): [number, number, boolean] => { const q = i / N; if (lin) return [2 * q - 1, v, i === 0]; const k = Math.min(4, Math.floor(q * 5)), f = q * 5 - k; return [k % 2 ? 1 - 2 * f : 2 * f - 1, -1 + k / 2, i === 0 || (i % (N / 5) === 0 && k < 5)]; }); return P.map(([u, q, m]): [number, boolean] => [odchP(b, u, q) - o.ruch(u, q), m]); }, [b, o, lin, v]);
  const Y = (y: number) => Math.round(Math.min(90, Math.max(2, 46 - y * 0.5)) * 10) / 10, X = (i: number) => (10 + (340 * i) / N).toFixed(1), k = Math.max(1, Math.round((s ?? 1) * N)), zle = wy.slice(0, k + 1).some(([y]) => Math.abs(y) > t / 2 + 0.5);
  return (
    <figure className="n3d t3d" aria-label={`Model 3D: profil ${lin ? "linii" : "powierzchni"}`}>
      <PasekRysunku title={`Profil ${lin ? "linii" : "powierzchni"}: pole tolerancji w 3D`} skala={false} />
      <Zapis r={r} t={(t / 1000).toFixed(2).replace(".", ",")} bazy={bazy} />
      <div className="n3d-view" ref={box}>
        <div className="t3d-ety" ref={et} aria-hidden />
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Suwaki i wykres działają bez niej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
      </div>
      <div className="ster">
        <Przyciski label="Bazy" v={bazy ? "z" : "bez"} set={(x) => setBazy(x === "z")} items={[["z", "Z bazami A i B"], ["bez", "Bez bazy"]]} />
      </div>
      <div className="ws-rows">
        {suw("n", "Naddatek", -40, 40)}
        {suw("p", "Przesunięcie", -40, 40)}
        {suw("w", "Falistość", 0, 60)}
        {suw("s", "Skręcenie", 0, 60)}
        {lin && <Suwak id={`${id}v`} n="Położenie przekroju" min={-100} max={100} step={10} v={Math.round(v * 100)} set={(x) => setV(x / 100)} txt={`${Math.round((v + 1) * 50)}%`} />}
        <Suwak id={`${id}t`} n="Tolerancja" sym="t" min={20} max={100} step={10} v={t} set={setT} txt={um(t)} />
      </div>
      <svg viewBox="0 0 360 92" className="t3d-wyk" role="img" aria-label={`Odchylenia od środka pola: rozstęp ${um(o.rozstep)}, profil ${um(o.profil)}.`}>
        <rect x="10" y={Y(t / 2)} width="340" height={Y(-t / 2) - Y(t / 2)} className="t3d-pas" /><path d={`M10 ${Y(t / 2)}H350M10 ${Y(-t / 2)}H350`} className="t3d-gr" /><path d="M10 46H350" className="t3d-zero" />
        <path d={wy.slice(0, k + 1).map(([y, m], i) => `${m ? "M" : "L"}${X(i)} ${Y(y)}`).join("")} className={zle ? "t3d-lin is-zle" : "t3d-lin"} /><circle cx={X(k)} cy={Y(wy[k][0])} r="4" className="t3d-pkt" />
      </svg>
      <div className="ia-akcje">
        <Odtworz play={mierzy} set={przelacz} />
        <Przywroc zmienione={b !== START[r] || t !== 50 || v !== 0.6} onClick={() => { setB(START[r]); setT(50); setV(0.6); }} />
        <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
      </div>
      <p className="b3d-opis" aria-live="polite">{ok ? <b>Zgodna.</b> : <b className="t-bad">Niezgodna.</b>} Profil {um(o.profil)} przy tolerancji {um(t)}. {bazy ? <>Pole stoi na zarysie z modelu, ustawionym od baz A i B.</> : lin ? <>Bez bazy pole w tym przekroju wolno przesunąć i obrócić.</> : <>Bez bazy całe pole wolno przesunąć i obrócić jak sztywną bryłę.</>}</p>
      <dl className="t3d-trzy">
        <div><dt>Rozstęp odchyleń</dt><dd>{um(o.rozstep)}</dd></div>
        <div className="is-on"><dt>Profil: 2 × największe</dt><dd>{um(o.profil)}</dd></div>
      </dl>
      <p className="n3d-help">{lin ? "Fioletowa kula ma średnicę równą tolerancji, pole to ślad jej przejazdu w tym przekroju." : "Fioletowa kula ma średnicę równą tolerancji, pole to przestrzeń, którą obejmuje jej przejazd."} Błąd i pole są powiększone 200 razy względem części, wartości przyjęte do rachunku.</p>
    </figure>
  );
}

export default zOpisami((p) => `profil-3d-${p.rodzaj}`, Profil3D);
