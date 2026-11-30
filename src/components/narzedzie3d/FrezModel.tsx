"use client";
/*
  Model 3D freza trzpieniowego w artykule (S2): <Narzedzie3D id="frez-trzpieniowy-walcowy" | "frez-kulisty" />.
  Parametry (decyzja Łukasza 2026-11-30): średnica i liczba ostrzy, kąt linii śrubowej, rodzaj czoła. Bryła ta sama co w symulatorze.
  Długości (robocza 2·D, szyjka 0,5·D, chwyt 2,5·D) i promień naroża 0,1·D są poglądowe.
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import { skok, type Czolo, type FrezParam } from "./geometria-frez";
import type { KotwicaF, ScenaFrez, WidokFrez } from "./scena-frez";

const SREDNICE = [6, 10, 16, 20];
const OSTRZA = [2, 3, 4];
const KATY = [30, 45];
const CZOLA: { k: Czolo; label: string }[] = [{ k: "plaskie", label: "płaskie" }, { k: "kuliste", label: "kuliste" }, { k: "naroze", label: "z narożem" }];
const WIDOKI: { k: WidokFrez; label: string }[] = [{ k: "izo", label: "Izometria" }, { k: "bok", label: "Z boku" }, { k: "czolo", label: "Od czoła" }];
/** numery części — jak w liście oznaczeń artykułu o frezie walcowym */
export const CZESCI_FREZA = ["Chwyt", "Szyjka", "Część robocza", "Ostrze obwodowe", "Ostrze czołowe", "Rowki wiórowe", "Kąt pochylenia linii śrubowej"];
const fmt = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");

export function parametryFreza(d: number, z: number, beta: number, czolo: Czolo): FrezParam {
  return { d, z, beta, czolo, re: Math.max(0.5, Math.round(d * 0.1 * 2) / 2), lc: 2 * d, szyjka: 0.5 * d, chwyt: 2.5 * d };
}

export default function FrezModel({ czoloStart, numeryStart, children }: { czoloStart: Czolo; numeryStart: boolean; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<ScenaFrez | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [d, setD] = useState(10);
  const [z, setZ] = useState(3);
  const [beta, setBeta] = useState(30);
  const [czolo, setCzolo] = useState<Czolo>(czoloStart);
  const [widok, setWidok] = useState<WidokFrez>("izo");
  const [numery, setNumery] = useState(numeryStart);
  const [kotwice, setKotwice] = useState<KotwicaF[]>([]);
  const p = parametryFreza(d, z, beta, czolo);
  const biezacy = useRef(p);

  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-frez").then(({ utworzFrez }) => {
        if (!zywy) return;
        const s = utworzFrez(el, biezacy.current, () => setKotwice(s?.kotwice() ?? []));
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, []);
  useEffect(() => { const np = parametryFreza(d, z, beta, czolo); biezacy.current = np; scena.current?.ustaw(np); }, [d, z, beta, czolo]);

  const grupa = <T extends string | number>(label: string, opis: string, items: { k: T; label: string; aria?: string }[], v: T, set: (x: T) => void) => (
    <div className="n3d-grp" role="group" aria-label={opis}>
      <span className="n3d-l" aria-hidden>{label}</span>
      {items.map((x) => <button key={String(x.k)} type="button" className="pill-f" aria-pressed={x.k === v} aria-label={x.aria} onClick={() => set(x.k)}>{x.label}</button>)}
    </div>
  );

  return (
    <figure className="n3d" aria-label={`Model 3D: frez trzpieniowy ⌀${d}, ${z} ostrza, kąt linii śrubowej ${beta}°, czoło ${CZOLA.find((c) => c.k === czolo)!.label}`}>
      <div className="n3d-bar">
        {grupa("D", "Średnica freza", SREDNICE.map((x) => ({ k: x, label: String(x), aria: `Średnica ${x} mm` })), d, setD)}
        {grupa("z", "Liczba ostrzy", OSTRZA.map((x) => ({ k: x, label: String(x), aria: `${x} ostrza` })), z, setZ)}
        {grupa("β", "Kąt linii śrubowej", KATY.map((x) => ({ k: x, label: `${x}°`, aria: `Kąt linii śrubowej ${x}°` })), beta, setBeta)}
        {grupa("Czoło", "Rodzaj czoła", CZOLA.map((x) => ({ k: x.k, label: x.label })), czolo, setCzolo)}
      </div>
      <div className="n3d-view n3d-view-frez" ref={box}>
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Budowę freza pokazuje rysunek wyżej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
        {stan === "gotowa" && numery && (
          <div className="n3d-nums" aria-hidden>
            {kotwice.filter((k) => k.widoczna).map((k) => <span key={k.nr} className="n3d-num" style={{ left: k.x, top: k.y }} title={CZESCI_FREZA[k.nr - 1]}>{k.nr}</span>)}
          </div>
        )}
      </div>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Widok">
          {WIDOKI.map((w) => <button key={w.k} type="button" className="pill-f" aria-pressed={widok === w.k} disabled={stan !== "gotowa"} onClick={() => { setWidok(w.k); scena.current?.widok(w.k); }}>{w.label}</button>)}
        </div>
        {numeryStart && (
          <div className="n3d-grp" role="group" aria-label="Pokaż">
            <button type="button" className="pill-f" aria-pressed={numery} disabled={stan !== "gotowa"} onClick={() => setNumery(!numery)}>Numery</button>
          </div>
        )}
      </div>
      <dl className="n3d-info">
        <div><dt>D · z · β</dt><dd>⌀{d} · {z} · {beta}°</dd></div>
        <div><dt>Skok linii śrubowej</dt><dd>{fmt(skok(d, beta))} mm</dd></div>
        {czolo === "naroze" && <div><dt>rε</dt><dd>{fmt(p.re!)} mm</dd></div>}
      </dl>
      <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają. Skok linii śrubowej: π · D / tg β.</p>
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}
