"use client";
/*
  „Atlas wiórów” (raport 01–09, 07.L02): filtry operacji, materiału i postaci, karty z rysunkiem, jedna otwarta karta z modelem 3D.
  Zdjęcia próbek dojdą później (decyzja 2026-12-19): pole `zdjecie` wymaga skali, materiału i warunków obróbki.
*/
import PasekRysunku from "@/components/PasekRysunku";
import { useEffect, useId, useState } from "react";
import { useModel3D } from "@/components/tolerancje3d/hak-sceny";
import { ATLAS, filtruj, OCENA, POSTAC, type FiltrW, type GrupaW, type Oper, type Postac } from "@/lib/wiory";
import RysWiora from "./RysWiora";
import { zOpisami } from "@/lib/opisy";

const laduj = (w: HTMLElement, po: () => void) => import("./scena-wiory").then(({ utworz }) => utworz(w, po));
const OPER: Oper[] = ["toczenie", "frezowanie", "wiercenie"], GRUPY: [GrupaW, string][] = [["P", "stale"], ["M", "nierdzewne"], ["K", "żeliwa"], ["N", "nieżelazne"], ["S", "nadstopy, tytan"], ["H", "hartowane"]];
const PUSTY: FiltrW = { oper: null, grupa: null, postac: null };

function Atlas() {
  const id = useId(), [f, setF] = useState<FiltrW>(PUSTY), [wyb, setWyb] = useState("a");
  const lista = filtruj(f), w = lista.find((x) => x.id === wyb) ?? lista[0] ?? null, ksztalt = w?.ksztalt;
  const { box, et, scena, stan } = useModel3D(laduj, "");
  useEffect(() => { if (stan === "gotowa" && ksztalt) scena.current?.ustaw(ksztalt); }, [stan, scena, ksztalt]);
  const bezPrzykladu = !!f.grupa && !lista.some((x) => x.grupy.includes(f.grupa!));
  return (
    <figure className="n3d t3d wa" aria-label="Atlas wiórów: filtry, karty i model 3D">
      <PasekRysunku title="Atlas wiórów" skala={false} />
      <div className="tech-filters" role="group" aria-label="Filtry atlasu">
        <label className="tech-sel"><span>Obróbka</span>
          <select value={f.oper ?? ""} onChange={(e) => setF({ ...f, oper: (e.target.value || null) as Oper | null })}><option value="">każda</option>{OPER.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="tech-sel"><span>Materiał</span>
          <select value={f.grupa ?? ""} onChange={(e) => setF({ ...f, grupa: (e.target.value || null) as GrupaW | null })}><option value="">każdy</option>{GRUPY.map(([g, n]) => <option key={g} value={g}>{g}: {n}</option>)}</select></label>
        <label className="tech-sel"><span>Postać</span>
          <select value={f.postac ?? ""} onChange={(e) => setF({ ...f, postac: (e.target.value || null) as Postac | null })}><option value="">każda</option>{(Object.keys(POSTAC) as Postac[]).map((p) => <option key={p} value={p}>{POSTAC[p]}</option>)}</select></label>
        {(f.oper || f.grupa || f.postac) && <button type="button" className="tech-sel-clear" onClick={() => setF(PUSTY)}>Wyczyść</button>}
        <p className="tech-ile" role="status">Wyświetlono {lista.length} z {ATLAS.length}{bezPrzykladu && lista.length ? `. Dla grupy ${f.grupa} nie ma jeszcze osobnego przykładu. Te postacie źródła opisują bez podziału na materiały.` : ""}</p>
      </div>
      {w ? (
        <div className="wa-uklad">
          <ul className="wa-lista">
            {lista.map((x) => (
              <li key={x.id}><button type="button" className="wa-karta" aria-pressed={x.id === w.id} aria-controls={`${id}-opis`} onClick={() => setWyb(x.id)}>
                <RysWiora k={x.ksztalt} /><span>{x.nazwa}</span><small>{x.oper}</small>
              </button></li>
            ))}
          </ul>
          <div className="wa-opis" id={`${id}-opis`} aria-live="polite">
            <div className="wa-mod"><div className="n3d-view wa-view" ref={box}>
              <div className="t3d-ety" ref={et} aria-hidden />
              {stan !== "gotowa" && <div className="wa-zast"><RysWiora k={w.ksztalt} w={300} h={180} /></div>}
            </div>
            <p className="wa-pod">Schemat 3D, bez skali.{stan === "gotowa" ? " Przeciągnij w bok, żeby obrócić." : ""}</p></div>
            <div className="wa-tr">
            <p className="wa-tyt">{w.nazwa}</p>
            <p className={`wa-ocena is-${w.ocena}`}>{w.oper}, postać {POSTAC[w.postac]}: {OCENA[w.ocena]}</p>
            <dl className="mht-dl">
              <div><dt>Co widać</dt><dd>{w.widac}</dd></div>
              <div><dt>Sprawdź</dt><dd>{w.sprawdz}</dd></div>
              <div><dt>Materiał</dt><dd>{w.grupy.length ? `opisany przykład dla grupy ${w.grupy.join(" i ")}` : "źródło nie wiąże tej postaci z grupą"}</dd></div>
              <div><dt>Źródło</dt><dd>{w.zrodlo}</dd></div>
            </dl></div>
          </div>
        </div>
      ) : <p className="wa-brak">Żaden wpis nie pasuje do tych filtrów. Zmień postać albo obróbkę.</p>}
    </figure>
  );
}

export default zOpisami("wiory-atlas", Atlas);
