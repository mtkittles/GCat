"use client";
import { useId, useRef, useState } from "react";
import { SKALE, useLepkiRysunek, useOknoRysunku } from "@/components/okno-rysunku";
import { EdytujOpisy } from "@/components/edycja/EditMode";
import { zglosUwage } from "@/lib/uwagi";

/*
  Pasek z tytułem i przyciskami: jeden dla rysunków, grafik ze sterowaniem i modeli 3D (audyt, paczka 2).
  „Powiększ” otwiera na cały ekran rysunek razem ze sterowaniem. Rysunek płaski ma wtedy skalę 1×–3×,
  model 3D przybliża się kółkiem albo dwoma palcami (`skala={false}`).
  Znacznik „przykład”, „bez skali” albo „uproszczony” zastępuje zastrzeżenia w podpisach (paczka 8): po dotknięciu
  mówi pod paskiem, które wartości są przyjęte albo co jest uproszczone.
*/
export type ZnakRysunku = "przykład" | "bez skali" | "uproszczony";

export default function PasekRysunku({ code, title, skala = true, znak, znakOpis }: { code?: string; title: string; skala?: boolean; znak?: ZnakRysunku; znakOpis?: string }) {
  const [opis, setOpis] = useState(false), idOpisu = useId();
  const ref = useRef<HTMLDivElement>(null);
  const o = useOknoRysunku(ref);
  useLepkiRysunek(ref);
  return (<>
    <div className="fig-head" ref={ref}>
      {code && <span className="fig-code">{code}</span>}<span className="fig-tyt"><span>{title}</span>{znak && znakOpis && <>{" "}<button type="button" className="fig-znak" aria-expanded={opis} aria-controls={idOpisu} onClick={() => setOpis(!opis)}>{znak}</button></>}</span>
      <div className="fig-narz">
        {o.pelny && skala && <>
          <button type="button" className="fig-nb" aria-label="Pomniejsz" aria-disabled={o.k === 0} onClick={() => o.skala(o.k - 1)}>−</button>
          <span className="fig-skala" aria-live="polite">{String(SKALE[o.k]).replace(".", ",")}×</span>
          <button type="button" className="fig-nb" aria-label="Powiększ bardziej" aria-disabled={o.k === SKALE.length - 1} onClick={() => o.skala(o.k + 1)}>+</button>
        </>}
        <button type="button" data-pow="" className={o.pelny ? "fig-nb is-zamknij" : "fig-nb"} aria-label={o.pelny ? undefined : `Powiększ rysunek: ${title}`} title={o.pelny ? undefined : "Powiększ rysunek"} onClick={o.przelacz}>
          {o.pelny ? "Zamknij" : <svg viewBox="0 0 16 16" aria-hidden><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" /></svg>}
        </button>
        <EdytujOpisy pasek={ref} />
        <button type="button" className="fig-nb is-uwaga" aria-label={`Zgłoś uwagę do rysunku: ${title}`} title="Zgłoś uwagę do tego rysunku" onClick={() => zglosUwage({ element: `rysunek: ${title}`, typ: "rysunek" })}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M8 4.5v4M8 11v.5" /><path d="M2.5 13.5V3.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5z" /></svg>
        </button>
      </div>
    </div>
    {znak && znakOpis && <p id={idOpisu} className="fig-znak-x" hidden={!opis}>{znakOpis}</p>}
  </>);
}
