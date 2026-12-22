"use client";
/*
  Model 3D lekcji 08.07 (raport 01–09, E4b, decyzja Łukasza 2026-12-22: 3D z modeli 04.15 i 04.16):
  nóż zewnętrzny albo wytaczak w bloku i wycinku głowicy, przedmiot z tulei E8. three.js ładuje się po wejściu w widok.
*/
import { useEffect, useRef, useState } from "react";
import { wariantWyt } from "@/lib/mocowanie";
import type { EtykietaM, NarzedzieM, ScenaM, WidokM } from "./scena-mocowanie";

const WIDOKI: { k: WidokM; label: string }[] = [{ k: "izo", label: "Izometria" }, { k: "czolo", label: "Od czoła" }, { k: "gora", label: "Z góry" }];

export default function Mocowanie3D() {
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<ScenaM | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [n, setN] = useState<NarzedzieM>("zew");
  const [p, setP] = useState(0);
  const [widok, setWidok] = useState<WidokM>("izo");
  const [podpisy, setPodpisy] = useState(true);
  const [et, setEt] = useState<EtykietaM[]>([]);
  const biezacy = useRef({ n, p });

  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-mocowanie").then(({ utworzM }) => {
        if (!zywy) return;
        const s = utworzM(el, biezacy.current, () => setEt(s?.etykiety() ?? []));
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, []);
  useEffect(() => { biezacy.current = { n, p }; scena.current?.ustaw({ n, p }); }, [n, p]);

  const v = wariantWyt(p);
  return (
    <figure className="n3d" aria-label={`Model 3D: ${n === "zew" ? "nóż zewnętrzny w bloku głowicy przy planowaniu pręta ⌀40" : `wytaczak ⌀16 w tulei rozciętej, wysięg ${v.L} mm, długość zamocowania ${v.Lz} mm`}`}>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Narzędzie">
          {([["zew", "Nóż zewnętrzny"], ["wyt", "Wytaczak"]] as const).map(([k, l]) => <button key={k} type="button" className="pill-f" aria-pressed={n === k} onClick={() => setN(k)}>{l}</button>)}
        </div>
        {n === "wyt" && <div className="n3d-grp" role="group" aria-label="Wariant zamocowania">
          {([[0, "Wariant A"], [12, "Wariant B"]] as const).map(([k, l]) => <button key={l} type="button" className="pill-f" aria-pressed={p === k} onClick={() => setP(k)}>{l}</button>)}
        </div>}
      </div>
      <div className="n3d-view" ref={box}>
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Zamocowanie pokazują rysunki niżej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
        {stan === "gotowa" && podpisy && <div className="n3d-pmi" aria-hidden>{et.filter((e) => e.widoczna).map((e, i) => <span key={i} style={{ left: e.x, top: e.y }}>{e.tekst}</span>)}</div>}
      </div>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Widok">
          {WIDOKI.map((w) => <button key={w.k} type="button" className="pill-f" aria-pressed={widok === w.k} disabled={stan !== "gotowa"} onClick={() => { setWidok(w.k); scena.current?.widok(w.k); }}>{w.label}</button>)}
        </div>
        <div className="n3d-grp" role="group" aria-label="Pokaż">
          <button type="button" className="pill-f" aria-pressed={podpisy} disabled={stan !== "gotowa"} onClick={() => setPodpisy(!podpisy)}>Podpisy</button>
        </div>
      </div>
      <dl className="n3d-info">
        {n === "zew"
          ? <><div><dt>Narzędzie</dt><dd>CNMG 120408, trzonek 25 × 25</dd></div><div><dt>Przedmiot</dt><dd>pręt ⌀40, wysięg 60 mm, planowanie czoła</dd></div></>
          : <><div><dt>Narzędzie</dt><dd>wytaczak ⌀16, DCMT 070204</dd></div><div><dt>L · Lz</dt><dd>{v.L} mm · {v.Lz} mm (L/D {String(Math.round(v.ld * 100) / 100).replace(".", ",")})</dd></div></>}
      </dl>
      {stan !== "brak" && <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają. Blok, wycinek głowicy, uchwyt i przedmiot są uproszczone; ostrze stoi na wysokości osi.</p>}
    </figure>
  );
}
