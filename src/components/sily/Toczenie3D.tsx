"use client";
/* „Siły przy toczeniu wzdłużnym” (raport 01–09, 07.L03): składowe na nożu albo na przedmiocie, wypadkowa, rachunek kontrolny 300, 400, 0 N. */
import { useEffect, useState, type RefObject } from "react";
import { useModel3D } from "@/components/tolerancje3d/hak-sceny";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przelaczniki, Przyciski, useClock, WidokPoczatkowy } from "@/components/sterowanie";
import { PROP_4140, wypadkowa } from "@/lib/sily";
import SchematToczenia from "./SchematToczenia";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-toczenie").then(({ utworz }) => utworz(w, po));
const ZEST = { pomiar: PROP_4140, rachunek: { fc: 400 / 500, ff: 300 / 500, fp: 0 } } as const;
const proc = (x: number) => `${Math.round(x * 100)}%`;

function Toczenie3D() {
  const [na, setNa] = useState("noz"), [dane, setDane] = useState<"pomiar" | "rachunek">("pomiar"), [wyp, setWyp] = useState(true);
  const [ref, czas, play, setPlay] = useClock();
  const { box, et, scena, stan } = useModel3D(laduj, "");
  const s = ZEST[dane], przedmiot = na === "przedmiot", p = przedmiot ? "′" : "";
  useEffect(() => { scena.current?.ustaw({ kat: czas * 1.6, ...s, przedmiot, wypadkowa: wyp, nazwy: [`Fc${p}`, `Ff${p}`, `Fp${p}`, `F${p}`] }); }, [scena, stan, czas, s, przedmiot, wyp, p]);
  const F = wypadkowa(s.fc, s.ff, s.fp);
  return (
    <figure className="n3d t3d si" aria-label="Model 3D: siły przy toczeniu wzdłużnym" ref={ref as unknown as RefObject<HTMLElement | null>}>
      <PasekRysunku title="Siły przy toczeniu wzdłużnym" skala={false} />
      <div className="si-uklad">
        <div className="si-mod">
          <p className="si-konw" aria-live="polite">{przedmiot ? "Siły działające na przedmiot" : "Siły działające na narzędzie"}<small>{przedmiot ? "siły na narzędzie mają przeciwne zwroty" : "siły na przedmiot mają przeciwne zwroty"}</small></p>
          <div className="n3d-view" ref={box}><div className="t3d-ety" ref={et} aria-hidden />{stan === "brak" && <SchematToczenia s={s} przedmiot={przedmiot} wyp={wyp} />}</div>
          <p className="wa-pod">{stan === "brak" ? "Rysunek zastępczy: ta przeglądarka nie pokazuje 3D." : "Przeciągnij w bok, żeby obrócić."} Nóż od strony operatora, posuw w lewo, do uchwytu. Składowe są do siebie prostopadłe w przestrzeni.</p>
        </div>
        <div className="si-panel fig-ws">
          <Przyciski radio label="Na co działają siły" v={na} set={setNa} items={[["noz", "na nóż"], ["przedmiot", "na przedmiot"]]} />
          <Przyciski radio label="Dane" v={dane} set={(v) => setDane(v as "pomiar" | "rachunek")} items={[["pomiar", "proporcje z pomiaru"], ["rachunek", "rachunek 300 i 400 N"]]} />
          <Przelaczniki label="Pokaż" items={[{ n: "Wypadkowa", on: wyp, set: setWyp }]} />
          <dl className="si-dl" aria-live="polite">
            <div className="sf-c"><dt>Fc{p}</dt><dd>{dane === "pomiar" ? "100%" : "400 N"}<small>stycznie, {przedmiot ? "przeciw obrotowi" : "zgodnie z ruchem powierzchni wałka"}</small></dd></div>
            <div className="sf-f"><dt>Ff{p}</dt><dd>{dane === "pomiar" ? proc(s.ff) : "300 N"}<small>wzdłuż osi, {przedmiot ? "w stronę uchwytu" : "przeciw posuwowi, od uchwytu"}</small></dd></div>
            <div className="sf-p"><dt>Fp{p}</dt><dd>{dane === "pomiar" ? proc(s.fp) : "0 N"}<small>promieniowo, {przedmiot ? "do osi wałka" : "od osi wałka, do operatora"}</small></dd></div>
            <div className="sf-r"><dt>F{p}</dt><dd>{dane === "pomiar" ? `ok. ${proc(F)}` : "500 N"}<small>wypadkowa</small></dd></div>
          </dl>
          <div className="ia-akcje">
            <Odtworz play={play} set={setPlay} />
            <WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} />
          </div>
        </div>
      </div>
      <p className="n3d-cap">{dane === "pomiar" ? "Proporcje z jednego pomiaru: stal 4140, obróbka zgrubna, płytka CNMG (E. Isakov, Cutting Tool Engineering). Długości strzałek nie oznaczają niutonów." : "Dane przyjęte do sprawdzenia rachunku, nie pomiar."}</p>
    </figure>
  );
}

export default zOpisami("sily-toczenie-3d", Toczenie3D);
