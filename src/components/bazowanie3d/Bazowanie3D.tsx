"use client";
/*
  Model 3D ustalania przedmiotu (paczka po #268, decyzje Łukasza 2026-12-15): obracanie i widoki,
  zasada 3-2-1 krok po kroku z licznikiem stopni swobody, ruchy swobodne (animacja), błędy ustalenia
  (przestalenie, oparcia za blisko). three.js ładuje się dynamicznie po wejściu modelu w widok.
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DOF, DOF_OPIS, opis, przestalone, zablokowane, type Dof, type Tryb } from "./logika";
import type { EtykietaB, ScenaB, WidokB } from "./scena-bazowanie";

const TRYBY: { k: Tryb; label: string }[] = [
  { k: "321", label: "Zasada 3-2-1" },
  { k: "przestalenie", label: "Nadmiarowe ustalenie" },
  { k: "blisko", label: "Oparcia za blisko" },
];
const WIDOKI: { k: WidokB; label: string }[] = [
  { k: "izo", label: "Izometria" }, { k: "gora", label: "Z góry" }, { k: "przod", label: "Z przodu" }, { k: "bok", label: "Z boku" },
];

export default function Bazowanie3D({ children }: { children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<ScenaB | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [tryb, setTryb] = useState<Tryb>("321");
  const [krok, setKrok] = useState(0);
  const [ruch, setRuch] = useState(true);
  const [widok, setWidok] = useState<WidokB>("izo");
  const [etykiety, setEtykiety] = useState<EtykietaB[]>([]);
  const [aktywny, setAktywny] = useState<Dof | null>(null);
  const biezacy = useRef({ tryb, krok, ruch });

  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-bazowanie").then(({ utworz }) => {
        if (!zywy) return;
        const s = utworz(el, biezacy.current, () => { setEtykiety(s?.etykiety() ?? []); setAktywny(s?.aktywny() ?? null); });
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, []);

  useEffect(() => { biezacy.current = { tryb, krok, ruch }; scena.current?.ustaw({ tryb, krok, ruch }); }, [tryb, krok, ruch]);

  const z = zablokowane(tryb, krok), prz = przestalone(tryb, krok);
  const max = tryb === "321" ? 6 : 0;
  const zmienTryb = (t: Tryb) => { setTryb(t); setKrok(t === "321" ? 0 : 6); };
  const pokaz = (w: WidokB) => { setWidok(w); scena.current?.widok(w); };

  return (
    <figure className="n3d b3d" aria-label="Model 3D: ustalanie kostki z rowkiem w przyrządzie, zasada 3-2-1">
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Tryb">
          {TRYBY.map((t) => <button key={t.k} type="button" className="pill-f" aria-pressed={tryb === t.k} onClick={() => zmienTryb(t.k)}>{t.label}</button>)}
        </div>
      </div>

      <div className="n3d-view" ref={box}>
        {stan !== "gotowa" && (
          <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Zasadę 3-2-1 pokazuje rysunek w artykule." : "Model 3D ładuje się po przewinięciu do niego."}</p>
        )}
        {stan === "gotowa" && (
          <div className="n3d-pmi b3d-et" aria-hidden>
            {etykiety.filter((e) => e.widoczna).map((e, i) => <span key={i} className={`b3d-e-${e.rodzaj}${e.rodzaj === "dof" && e.tekst === aktywny ? " is-on" : ""}`} style={{ left: e.x, top: e.y }}>{e.tekst}</span>)}
          </div>
        )}
      </div>

      {tryb === "321" && (
        <div className="n3d-bar">
          <div className="n3d-grp" role="group" aria-label="Podpory">
            <span className="n3d-l" aria-hidden>Podpory {krok}/6</span>
            <button type="button" className="pill-f" disabled={krok <= 0} onClick={() => setKrok(krok - 1)}>Wstecz</button>
            <button type="button" className="pill-f" disabled={krok >= max} onClick={() => setKrok(krok + 1)}>Dalej</button>
            <button type="button" className="pill-f" disabled={krok === 0} onClick={() => setKrok(0)}>Od nowa</button>
          </div>
        </div>
      )}

      <p className="b3d-licznik">Pozostałe stopnie swobody przy zachowaniu kontaktu: <b>{DOF.length - z.size}</b></p>
      <ul className="b3d-dof" aria-label="Stopnie swobody">
        {DOF.map((d) => {
          const st = prz.has(d) ? "prz" : z.has(d) ? "zab" : "wol";
          return (
            <li key={d} className={`b3d-chip is-${st}${d === aktywny ? " is-on" : ""}`} title={DOF_OPIS[d]}>
              <b>{d}</b><span>{st === "prz" ? "podwójnie" : st === "zab" ? "odebrany" : "swobodny"}</span>
            </li>
          );
        })}
      </ul>
      <p className="b3d-opis" aria-live="polite">{opis(tryb, krok)}</p>

      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Widok">
          {WIDOKI.map((w) => <button key={w.k} type="button" className="pill-f" aria-pressed={widok === w.k} disabled={stan !== "gotowa"} onClick={() => pokaz(w.k)}>{w.label}</button>)}
        </div>
        <div className="n3d-grp" role="group" aria-label="Pokaż">
          <button type="button" className="pill-f" aria-pressed={ruch} disabled={stan !== "gotowa"} onClick={() => setRuch(!ruch)}>Ruchy</button>
        </div>
      </div>
      <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają. Strzałki w kolorach osi (X czerwona, Y zielona, Z niebieska) to ruchy, które kostka jeszcze może wykonać; przycisk „Ruchy” pokazuje je po kolei.</p>
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}
