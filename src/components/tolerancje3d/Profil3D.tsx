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
import { zBoku, zgodna } from "./logika";
import WykresBok from "./WykresBok";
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
  // wykres odchylenia wzdłuż zarysu: jeden przekrój albo (powierzchnia) pięć przejazdów nałożonych na siebie, w położeniach jak kulka na modelu
  const wy = useMemo(() => {
    const P = (q: number): [number, number] => { const i = lin ? 0 : Math.min(4, Math.floor(q * 5 + 1e-9)), f = lin ? q : q * 5 - i, u = (i % 2 ? 1 - 2 * f : 2 * f - 1) * 0.96, z = lin ? v : -0.9 + 0.45 * i; return [u, odchP(b, u, z) - o.ruch(u, z)]; };
    return zBoku(lin ? [[0, 1]] : [0, 1, 2, 3, 4].map((i): [number, number] => [i / 5, (i + 1) / 5 - 1e-6]), P, s);
  }, [b, o, lin, v, s]);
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
      <WykresBok w={wy} t={t} k={0.5} zero opis="odchylenie od środka pola" podpis={lin ? undefined : "pięć przejazdów"} label={`Odchylenia od środka pola${lin ? "" : " w pięciu przejazdach"}: rozstęp ${um(o.rozstep)}, profil ${um(o.profil)}.`} />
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
