"use client";
/* „Skąd podać ciecz przy toczeniu” (raport 01–09, 07.L06A): zalewanie, strumień nad płytką, pod płytką i oba naraz. Bez WebGL: schemat tech-chlodziwo-dysze. */
import { useEffect, useState, type RefObject } from "react";
import { useModel3D } from "@/components/tolerancje3d/hak-sceny";
import PasekRysunku from "@/components/PasekRysunku";
import { Odtworz, Przyciski, useClock, WidokPoczatkowy } from "@/components/sterowanie";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-chlodzenie").then(({ utworz }) => utworz(w, po));
const TRYB: Record<string, { n: string; u: { nad: boolean; pod: boolean; zalew: boolean }; cel: string; kier: string; cis: string; uw: string }> = {
  zalew: { n: "zalewanie", u: { nad: false, pod: false, zalew: true }, cel: "Chłodzi przedmiot i narzędzie, spłukuje krótkie wióry.", kier: "Z przewodu z góry, szerokim strumieniem.", cis: "Niskie. Taki wylot nie jest przeznaczony do wysokiego ciśnienia.", uw: "Wiór zasłania styk, więc w samą strefę skrawania trafia niewiele." },
  nad: { n: "nad płytką", u: { nad: true, pod: false, zalew: false }, cel: "Chłodzi od strony natarcia i pomaga kontrolować wiór.", kier: "Z dyszy w oprawce, między wiór a płytkę.", cis: "Przy wyższym ciśnieniu pomaga łamać wiór. Wartość podaje producent narzędzia.", uw: "Dysza musi być drożna i ustawiona na ostrze." },
  pod: { n: "pod płytką", u: { nad: false, pod: true, zalew: false }, cel: "Chłodzi powierzchnię przyłożenia.", kier: "Z dołu, w szczelinę między płytkę a przedmiot.", cis: "Działa już przy niskim ciśnieniu, wyższe daje większy efekt.", uw: "Sam nie odprowadza wióra." },
  oba: { n: "oba strumienie", u: { nad: true, pod: true, zalew: false }, cel: "Kontrola wióra i chłodzenie przyłożenia naraz.", kier: "Z dwóch dysz w oprawce.", cis: "Wspólna pompa zasila obie dysze, ale niekoniecznie po równo. Otwarcie drugiej może zmienić ciśnienie i cały przepływ.", uw: "Wymaga oprawki z dwoma kanałami." },
};
function ChlodzenieToczenie({ zastepczy }: { zastepczy: React.ReactNode }) {
  const [k, setK] = useState("nad"), [ref, czas, play, setPlay] = useClock(), { box, et, scena, stan } = useModel3D(laduj, ""), T = TRYB[k];
  useEffect(() => { scena.current?.ustaw({ t: czas, ...T.u }); }, [scena, stan, czas, T]);
  return (
    <figure className="n3d t3d si" aria-label="Model 3D: doprowadzenie cieczy przy toczeniu" ref={ref as unknown as RefObject<HTMLElement | null>}>
      <PasekRysunku title="Skąd podać ciecz przy toczeniu" skala={false} />
      <div className="si-uklad">
        {stan === "brak" ? <div className="si-mod">{zastepczy}<p className="wa-pod">Rysunek zastępczy: ta przeglądarka nie pokazuje 3D.</p></div>
          : <div className="si-mod"><div className="n3d-view" ref={box}><div className="t3d-ety" ref={et} aria-hidden /></div><p className="wa-pod">Przeciągnij w bok, żeby obrócić.</p></div>}
        <div className="si-panel fig-ws">
          <Przyciski radio label="Sposób podania cieczy" v={k} set={setK} items={Object.entries(TRYB).map(([a, b]) => [a, b.n])} />
          <dl className="mht-dl" aria-live="polite"><div><dt>Cel</dt><dd>{T.cel}</dd></div><div><dt>Kierunek</dt><dd>{T.kier}</dd></div><div><dt>Ciśnienie i przepływ</dt><dd>{T.cis}</dd></div><div><dt>Pamiętaj</dt><dd>{T.uw}</dd></div></dl>
          <div className="ia-akcje"><Odtworz play={play} set={setPlay} /><WidokPoczatkowy disabled={stan !== "gotowa"} onClick={() => scena.current?.reset()} /></div>
        </div>
      </div>
      <p className="n3d-cap">Model poglądowy. Wielkość dysz i strumieni nie odpowiada konkretnej oprawce.</p>
    </figure>
  );
}

export default zOpisami("ciecz-toczenie-3d", ChlodzenieToczenie);
