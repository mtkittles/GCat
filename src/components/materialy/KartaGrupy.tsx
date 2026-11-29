"use client";
/*
  Karta grupy ISO 513: nagłówek (nazwa, zakres, kc1, Vc toczenia), zakładki Opis · Narzędzie · Parametry · Problemy,
  „Więcej w Technologii” i źródła z numerami. Pełny przewodnik podaje `onTab` (pasek zakładek, strzałki);
  fragment w innym artykule pokazuje jedną zakładkę bez paska i z odnośnikiem do przewodnika.
  Identyfikatory z useId — pełny przewodnik i fragmenty mogą stać na jednej stronie.
*/
import Link from "next/link";
import { useId, useMemo } from "react";
import { GRUPY_OPIS, ZAKLADKI, przewodnikHref, zrodlaGrupy, type Grupa, type Zakladka } from "@/lib/materialy";
import TabNarzedzie from "./TabNarzedzie";
import TabOpis from "./TabOpis";
import TabParametry from "./TabParametry";
import TabProblemy from "./TabProblemy";
import { Dot, Wiecej, ZrodlaGrupy, kcGrupy, przypisy, vtGrupy, zakres, type Zrodla } from "./wspolne";

interface Props {
  g: Grupa;
  tab: Zakladka;
  /** zmiana zakładki — bez niej karta pokazuje jedną zakładkę (fragment) */
  onTab?: (t: Zakladka) => void;
  mid: string;
  onPick: (id: string) => void;
  zrodla: Zrodla;
}

export default function KartaGrupy({ g, tab, onTab, mid, onPick, zrodla }: Props) {
  const uid = useId();
  const o = GRUPY_OPIS[g];
  const ids = useMemo(() => zrodlaGrupy(g), [g]);
  const refs = przypisy(ids);
  const tabId = (k: Zakladka) => `${uid}-tab-${k}`;
  const panelId = `${uid}-panel`;
  const label = ZAKLADKI.find((t) => t.k === tab)!.label;

  const panel = (
    <>
      {tab === "opis" && <TabOpis g={g} refs={refs} />}
      {tab === "narzedzie" && <TabNarzedzie g={g} refs={refs} />}
      {tab === "parametry" && <TabParametry g={g} mid={mid} onPick={onPick} refs={refs} />}
      {tab === "problemy" && <TabProblemy g={g} refs={refs} />}
      <Wiecej tab={tab} />
    </>
  );

  return (
    <article className="mt-card" aria-labelledby={`${uid}-h`}>
      <header className="mt-card-head">
        <span className="mt-chip"><Dot g={g} />Grupa {g}{onTab ? null : <> · {label}</>}</span>
        <h3 id={`${uid}-h`}>{o.nazwa}</h3>
        <p className="mt-meta">{o.zakres.t}{refs(o.zakres.src)}</p>
        <div className="mt-stats">
          <span><small>kc1</small><b>{zakres(kcGrupy(g))}</b> N/mm²</span>
          <span><small>Vc toczenia</small><b>{zakres(vtGrupy(g))}</b> m/min</span>
        </div>
      </header>

      {onTab ? (
        <>
          <div className="mt-tabs" role="tablist" aria-label={`Grupa ${g}`}>
            {ZAKLADKI.map((t) => (
              <button key={t.k} type="button" role="tab" id={tabId(t.k)} aria-controls={panelId} aria-selected={tab === t.k} tabIndex={tab === t.k ? 0 : -1} onClick={() => onTab(t.k)}
                onKeyDown={(e) => {
                  const i = ZAKLADKI.findIndex((x) => x.k === tab);
                  const n = e.key === "ArrowRight" ? (i + 1) % ZAKLADKI.length : e.key === "ArrowLeft" ? (i + ZAKLADKI.length - 1) % ZAKLADKI.length : -1;
                  if (n >= 0) { e.preventDefault(); onTab(ZAKLADKI[n].k); document.getElementById(tabId(ZAKLADKI[n].k))?.focus(); }
                }}>{t.label}</button>
            ))}
          </div>
          <div className="mt-panel" id={panelId} role="tabpanel" aria-labelledby={tabId(tab)}>{panel}</div>
        </>
      ) : (
        <div className="mt-panel">
          {panel}
          <p className="mt-full"><Link href={przewodnikHref(g, tab)}>Cała grupa {g} w przewodniku po materiałach →</Link></p>
        </div>
      )}

      <ZrodlaGrupy g={g} ids={ids} zrodla={zrodla} />
    </article>
  );
}
