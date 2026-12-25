"use client";
/*
  Model 3D ustalania przedmiotu (paczka po #268, decyzje Łukasza 2026-12-15): obracanie i widoki,
  zasada 3-2-1 krok po kroku z licznikiem stopni swobody, ruchy swobodne (animacja), błędy ustalenia
  (przestalenie, oparcia za blisko). three.js ładuje się dynamicznie po wejściu modelu w widok.
*/
import PasekRysunku from "@/components/PasekRysunku";
import { Przyciski, Przelaczniki, Suwak } from "@/components/sterowanie";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { DOF, DOF_OPIS, opis, przestalone, zablokowane, type Dof, type Tryb } from "./logika";
import type { EtykietaB, ScenaB, WidokB } from "./scena-bazowanie";
import { zOpisami } from "@/lib/opisy";

const TRYBY: { k: Tryb; label: string }[] = [
  { k: "321", label: "Zasada 3-2-1" },
  { k: "przestalenie", label: "Nadmiarowe ustalenie" },
  { k: "blisko", label: "Oparcia za blisko" },
];
const WIDOKI: { k: WidokB; label: string }[] = [
  { k: "izo", label: "Izometria" }, { k: "gora", label: "Z góry" }, { k: "przod", label: "Z przodu" }, { k: "bok", label: "Z boku" },
];

function Bazowanie3D({ children }: { children?: ReactNode }) {
  const id = useId();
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
      <PasekRysunku title="Ustalanie kostki: zasada 3-2-1" skala={false} />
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

      <div className="ster">
        <Przyciski label="Ustalenie" v={tryb} set={(k) => zmienTryb(k as Tryb)} items={TRYBY.map((t) => [t.k, t.label])} />
        <Przyciski label="Widok" v={widok} disabled={stan !== "gotowa"} set={(k) => pokaz(k as WidokB)} items={WIDOKI.map((w) => [w.k, w.label])} />
        <Przelaczniki label="Pokaż" items={[{ n: "Ruchy", on: ruch, set: setRuch, disabled: stan !== "gotowa" }]} />
      </div>
      {tryb === "321" && <div className="ws-rows"><Suwak id={`${id}k`} n="Podpory" min={0} max={max} step={1} v={krok} set={setKrok} txt={`${krok} z 6`} /></div>}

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

      <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają. Strzałki w kolorach osi (X czerwona, Y zielona, Z niebieska) to ruchy, które kostka jeszcze może wykonać; przycisk „Ruchy” pokazuje je po kolei.</p>
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}

export default zOpisami("bazowanie-3d", Bazowanie3D);
