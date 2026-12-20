"use client";
/*
  „Miska i kopuła” (2026-12-16): klocek ślizga się po misce (trzeci kąt) albo po kopule (pierwszy kąt), a arkusz pod spodem
  dostaje rzut, który właśnie widać z góry, po tej samej stronie. Przeciąganie klocka albo przyciski; zmiana metody odwraca
  półkulę i przestawia rzuty. three.js po wejściu w widok, zwalniane po wyjściu artykułu.
*/
import { useEffect, useRef, useState } from "react";
import { KLOCEK, miejsce, RZUT_NAZWA, widziane, type Kier, type Metoda, type Strona } from "@/lib/rzuty";
import { Arkusz, SymbolMetody } from "./Arkusz";
import type { ScenaR, WidokR } from "./scena-rzuty";

const KIERUNKI: [Kier, string][] = [["gora", "W górę"], ["lewo", "W lewo"], ["prawo", "W prawo"], ["dol", "W dół"]];
/** Legenda metod: zwyczaj według źródeł artykułu (ISO i Europa — pierwszy kąt, ASME, USA i Kanada — trzeci). */
const METODY: [Metoda, string, string, string][] = [["pierwszy", "Pierwszy kąt", "1st angle", "Europa, ISO"], ["trzeci", "Trzeci kąt", "3rd angle", "USA i Kanada, ASME"]];
const gdzie = (m: Metoda, s: Strona) => { const [c, w] = miejsce(m, s); return w === 1 ? "nad rzutem głównym" : w === -1 ? "pod rzutem głównym" : c === -1 ? "po lewej od rzutu głównego" : "po prawej od rzutu głównego"; };

export default function Rzuty3D() {
  const box = useRef<HTMLDivElement>(null), scena = useRef<ScenaR | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [metoda, setMetoda] = useState<Metoda>("pierwszy");
  const [kier, setKier] = useState<Kier | null>(null);
  const [odkryte, setOdkryte] = useState<Strona[]>(["przod"]);
  const [widok, setWidok] = useState<WidokR>("skos");
  const biez = useRef<Metoda>(metoda);

  const pokaz = (k: Kier | null) => { setKier(k); if (k) { const s = widziane(biez.current, k); setOdkryte((o) => (o.includes(s) ? o : [...o, s])); } };
  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-rzuty").then(({ utworz }) => {
        if (!zywy) return;
        const s = utworz(el, { metoda: biez.current, spokoj: matchMedia("(prefers-reduced-motion: reduce)").matches }, pokaz);
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, []);

  const zmien = (m: Metoda) => { if (m === metoda) return; biez.current = m; setMetoda(m); setKier(null); scena.current?.metoda(m); };
  const przesun = (k: Kier | null) => { if (scena.current) scena.current.przesun(k); else pokaz(k); };
  const s = kier ? widziane(metoda, kier) : "przod";
  const gl = metoda === "trzeci" ? "misce" : "kopule";
  return (
    <figure className="n3d rz" aria-label="Model 3D: klocek na misce i na kopule, pod nim arkusz z rzutami">
      <div className="rz-mety" role="group" aria-label="Metoda rzutowania">
        {METODY.map(([m, pl, en, kto]) => (
          <button key={m} type="button" className="rz-met" aria-pressed={metoda === m} onClick={() => zmien(m)}>
            <svg viewBox="-6 -16 66 32" aria-hidden><SymbolMetody m={m} x={0} y={0} /></svg>
            <span><b>{pl}: {m === "pierwszy" ? "kopuła" : "miska"}</b><small lang="en">{en}</small><small>{kto}</small></span>
          </button>
        ))}
      </div>
      <div className="n3d-view" ref={box}>
        {stan === "brak" && <div className="n3d-msg n3d-brak"><svg viewBox="0 0 300 120" role="img" aria-label={metoda === "pierwszy" ? "Kopuła w przekroju: klocek zsuwa się w dół i na zewnątrz" : "Miska w przekroju: klocek wjeżdża w górę i na zewnątrz"}>
            {metoda === "pierwszy" ? <><path d="M40 108A110 88 0 0 1 260 108" className="p-con thick" fill="none" /><path d="M138 8h24v14h-24z" className="p-acc" fill="none" /><path d="M236 62l20 13-8 12-20-13z" className="p-acc" fill="none" /><path d="M168 20Q206 28 226 54" className="p-cons" fill="none" /></> : <><path d="M40 12A110 88 0 0 0 260 12" className="p-con thick" fill="none" /><path d="M138 84h24v14h-24z" className="p-acc" fill="none" /><path d="M228 46l20-13 8 12-20 13z" className="p-acc" fill="none" /><path d="M168 88Q204 82 224 62" className="p-cons" fill="none" /></>}</svg><span>Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Arkusz pod spodem działa z przyciskami.</span></div>}
        {stan !== "gotowa" && stan !== "brak" && <p className="n3d-msg">Model 3D ładuje się po przewinięciu do niego.</p>}
      </div>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Przesuń klocek">
          {KIERUNKI.map(([k, n]) => <button key={k} type="button" className="pill-f" aria-pressed={kier === k} onClick={() => przesun(k)}>{n}</button>)}
          <button type="button" className="pill-f" disabled={!kier} onClick={() => przesun(null)}>Na środek</button>
        </div>
        <div className="n3d-grp" role="group" aria-label="Kamera">
          <button type="button" className="pill-f" aria-pressed={widok === "gora"} disabled={stan !== "gotowa"} onClick={() => { const w = widok === "gora" ? "skos" : "gora"; setWidok(w); scena.current?.widok(w); }}>Patrz prosto z góry</button>
          <button type="button" className="pill-f" aria-pressed={odkryte.length === 6} onClick={() => setOdkryte(odkryte.length === 6 ? ["przod"] : ["przod", "gora", "dol", "lewo", "prawo", "tyl"])}>Wszystkie rzuty</button>
        </div>
      </div>
      <p className="b3d-opis" aria-live="polite">{kier
        ? <>Klocek zsunął się po {gl}, a z góry widać jego inną ścianę. To <b>{RZUT_NAZWA[s]}</b>, rysowany {gdzie(metoda, s)}.</>
        : <>Klocek leży na {gl} i pokazuje <b>rzut główny</b>. Przeciągnij go w bok albo użyj przycisków.</>}</p>
      <Arkusz b={KLOCEK} m={metoda} widac={(x) => odkryte.includes(x)} on={s} />
      <p className="n3d-help">Symbol przy metodzie to ten sam znak, który stoi w tabliczce rysunku. Kraj i norma mówią tylko o zwyczaju, rozstrzyga symbol. Pomarańczowa ściana to ta, którą widzisz z góry. Linia kreskowa na arkuszu to krawędź niewidoczna z tej strony.</p>
    </figure>
  );
}
