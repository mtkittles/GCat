"use client";
/* „Siły przy frezowaniu” (raport 01–09, 07.L03): obrót, siły jednego zęba i suma, wykres Fx, Fy, Fz zsynchronizowany z kątem. */
import { useEffect, useId, useMemo, useState, type RefObject } from "react";
import { useModel3D } from "@/components/tolerancje3d/hak-sceny";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, Przywroc, Suwak, useClock, WidokPoczatkowy } from "@/components/sterowanie";
import { katyPracy, przebieg, silyFrezu, type UstFrez } from "@/lib/sily";
import WidokFrezu from "./WidokFrezu";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-frezowanie").then(({ utworz }) => utworz(w, po));
const r1 = (x: number) => Math.round(x * 10) / 10, N = (x: number) => `${Math.round(x)}`.replace("-", "−");
const KAN = [["x", "Fx"], ["y", "Fy"], ["z", "Fz"]] as const;

function Frezowanie3D() {
  const id = useId(), [z, setZ] = useState("2"), [ae, setAe] = useState(4), [ap, setAp] = useState(2), [wsp, setWsp] = useState("wsp"), [co, setCo] = useState("zab"), [na, setNa] = useState("noz");
  const [ust, setUst] = useState(140), [t0, setT0] = useState(0);
  const [ref, czas, play, setPlay] = useClock();
  const { box, et, scena, stan } = useModel3D(laduj, "");
  const u = useMemo<UstFrez>(() => ({ z: Number(z), ae, ap, fz: 0.1, wsp: wsp === "wsp" }), [z, ae, ap, wsp]);
  const kat = r1((((ust + (czas - t0) * 40) % 360) + 360) % 360), suma = co === "suma", przedmiot = na === "przedmiot", q = przedmiot ? -1 : 1;
  useEffect(() => { scena.current?.ustaw({ ...u, kat, suma, przedmiot }); }, [scena, stan, u, kat, suma, przedmiot]);
  const pr = useMemo(() => przebieg(u, 120), [u]), max = Math.max(60, ...pr.flat().map(Math.abs)), skala = Math.ceil(max / 50) * 50;
  const X = (a: number) => r1(34 + (a / 360) * 278), Y = (f: number) => r1(64 - (f * q * 50) / skala), F = silyFrezu(u, kat), [a, b] = katyPracy(u), pracuje = F.zeby.filter((x) => x.ft > 0).length;
  const naKat = (k: number) => { setPlay(false); setUst(k); setT0(czas); };
  return (
    <figure className="n3d t3d si" aria-label="Model 3D: siły przy frezowaniu" ref={ref as unknown as RefObject<HTMLElement | null>}>
      <PasekRysunku title="Siły przy frezowaniu" skala={false} />
      <div className="si-uklad is-dwa">
        <div className="si-mod">
          <p className="si-konw" aria-live="polite">{przedmiot ? "Siły działające na przedmiot" : "Siły działające na frez"}<small>{przedmiot ? "siły na frez mają przeciwne zwroty" : "siły na przedmiot mają przeciwne zwroty"}</small></p>
          <div className="n3d-view" ref={box}><div className="t3d-ety" ref={et} aria-hidden />{stan === "brak" && <div className="si-zast"><WidokFrezu u={u} kat={kat} suma={suma} przedmiot={przedmiot} /></div>}</div>
          <p className="wa-pod">{stan === "brak" ? "Rysunek zastępczy: ta przeglądarka nie pokazuje 3D." : "Przeciągnij w bok, żeby obrócić."}</p>
        </div>
        <div className="si-mod">
          {stan !== "brak" && <WidokFrezu u={u} kat={kat} suma={suma} przedmiot={przedmiot} />}
          <svg viewBox="0 0 320 134" className="si-wyk" role="img" aria-label={`Suma sił w układzie obrabiarki przy obrocie ${Math.round(kat)}°: Fx ${N(F.suma[0] * q)} N, Fy ${N(F.suma[1] * q)} N, Fz ${N(F.suma[2] * q)} N`}>
            <path d="M34 8V120M34 64H312" className="si-os" /><text x={30} y={17} textAnchor="end" className="si-op">{skala}</text><text x={30} y={68} textAnchor="end" className="si-op">0</text><text x={30} y={118} textAnchor="end" className="si-op">−{skala}</text><text x={6} y={42} className="si-op">N</text>
            {[90, 180, 270, 360].map((k) => <g key={k}><line x1={X(k)} x2={X(k)} y1={61} y2={67} className="si-os" /><text x={X(k)} y={131} textAnchor={k === 360 ? "end" : "middle"} className="si-op">{k}°</text></g>)}
            {KAN.map(([k], i) => <path key={k} d={pr.map((f, j) => `${j ? "L" : "M"}${X(j * 3)} ${Y(f[i])}`).join("")} className={`si-k si-k${k}`} />)}
            <line x1={X(kat)} x2={X(kat)} y1={8} y2={120} className="si-kur" />
            {KAN.map(([k], i) => <circle key={k} cx={X(kat)} cy={Y(F.suma[i])} r={3.2} className={`si-p si-k${k}`} />)}
          </svg>
          <p className="si-leg">{KAN.map(([k, n], i) => <span key={k}><i className={`si-l${k}`} />{n}{przedmiot ? "′" : ""} <b>{N(F.suma[i] * q)} N</b></span>)}</p>
        </div>
      </div>
      <div className="fig-ws si-ster">
        <Przyciski radio label="Strzałki" v={co} set={setCo} items={[["zab", "siły zębów"], ["suma", "suma"]]} />
        <Przyciski radio label="Na co działają siły" v={na} set={setNa} items={[["noz", "na frez"], ["przedmiot", "na przedmiot"]]} />
        <Przyciski radio label="Kierunek frezowania" v={wsp} set={setWsp} items={[["wsp", "współbieżne"], ["prz", "przeciwbieżne"]]} />
        <Przyciski radio label="Liczba ostrzy" v={z} set={setZ} items={[["2", "2 ostrza"], ["4", "4 ostrza"]]} />
        <div className="ws-rows">
          <Suwak id={`${id}-k`} n="Kąt obrotu freza" sym="φ" min={0} max={359} step={1} v={Math.round(kat)} set={naKat} txt={`${Math.round(kat)}°`} />
          <Suwak id={`${id}-e`} n="Szerokość skrawania" sym="a_e" min={1} max={6} step={0.5} v={ae} set={setAe} txt={`${String(ae).replace(".", ",")} mm`} />
          <Suwak id={`${id}-p`} n="Głębokość skrawania" sym="a_p" min={1} max={4} step={0.5} v={ap} set={setAp} txt={`${String(ap).replace(".", ",")} mm`} />
        </div>
        <div className="ia-akcje">
          <Odtworz play={play} set={(v) => { if (v) { setUst(kat); setT0(czas); } setPlay(v); }} />
          <button type="button" className="ia-play" onClick={() => naKat(Math.round(a + 10))}>Wejście zęba</button>
          <button type="button" className="ia-play" onClick={() => naKat(Math.round(b - 10))}>Wyjście zęba</button>
          <Przywroc zmienione={ust !== 140 || ae !== 4 || ap !== 2 || z !== "2" || wsp !== "wsp"} onClick={() => { setAe(4); setAp(2); setZ("2"); setWsp("wsp"); naKat(140); }} />
          <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
        </div>
        <p className="si-stan" aria-live={play ? "off" : "polite"}>Ostrza w materiale: {pracuje} z {z}.</p>
      </div>
      <p className="n3d-cap">Wynik modelu, nie pomiar: aluminium AlMgSi0,5, frez ⌀8 z helisą 45°, fz 0,1 mm, współczynniki Gradišek i in. (2004), zmierzone przy ap 2 mm. Zwrot Fa dotyczy frezowania obwodowego frezem prawotnącym z prawą helisą. Frez bez bicia i ugięcia. Ft i Fr to siły jednego zęba, a wykres pokazuje sumę w osiach obrabiarki.</p>
    </figure>
  );
}

export default zOpisami("sily-frezowanie-3d", Frezowanie3D);
