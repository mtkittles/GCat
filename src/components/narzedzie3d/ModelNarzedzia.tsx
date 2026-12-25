"use client";
/*
  Model 3D narzędzia frezarki w artykule (S2 frezy, S3a pozostałe): <Narzedzie3D id="…" />.
  Parametry, budowa bryły i numery części z rejestru modele.ts; bryły z bryly.ts — te same co w symulatorze.
  Paczka A: najechanie albo fokus na numerze podświetla część i pokazuje dymek (nazwa i opis z listy oznaczeń
  artykułu, opisy.ts); dotknięcie przypina dymek. Przycisk „Wymiary” włącza wymiary PMI.
*/
import PasekRysunku from "@/components/PasekRysunku";
import { Przyciski, Przelaczniki, Przywroc } from "@/components/sterowanie";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import NumeryCzesci from "./NumeryCzesci";
import { MODELE_CFG, type Wartosc } from "./modele";
import { OPISY } from "./opisy";
import type { EtykietaM, KotwicaM, ScenaModelu, WidokModelu } from "./scena-model";
import { zOpisami } from "@/lib/opisy";

/** symbole wielkości przy nazwach parametrów */
const SYMBOL: Record<string, string> = { D: "D", z: "z", P: "P", w: "w", "L/D": "L/D", "rε": "r_ε", "κr": "κ_r", "φ": "φ", "φn": "φ_n", "α": "α", "β": "β" };
const WIDOKI: { k: WidokModelu; label: string }[] = [{ k: "izo", label: "Izometria" }, { k: "gora", label: "Z góry" }, { k: "bok", label: "Z boku" }, { k: "czolo", label: "Od czoła" }];

function ModelNarzedzia({ id, children }: { id: string; children?: ReactNode }) {
  const cfg = MODELE_CFG[id];
  const czesci = cfg.lista ? OPISY[cfg.lista] : undefined;
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<ScenaModelu | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  /** start modelu = dane z przykładu albo programu w artykule; „Przywróć przykład” do nich wraca */
  const start = useMemo<Record<string, Wartosc>>(() => ({ ...cfg.start, ...cfg.program?.p }), [cfg]);
  const [p, setP] = useState(start);
  const [widok, setWidok] = useState<WidokModelu>("izo");
  const [numery, setNumery] = useState(!!czesci);
  const [kotwice, setKotwice] = useState<KotwicaM[]>([]);
  const [pmi, setPmi] = useState(false);
  const [etykiety, setEtykiety] = useState<EtykietaM[]>([]);
  const [szer, setSzer] = useState(0);
  const wybor = useCallback((nr: number | null) => scena.current?.podswietl(nr), []);
  const biezacy = useRef(p);

  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-model").then(({ utworzModel }) => {
        if (!zywy) return;
        const s = utworzModel(el, cfg.buduj(biezacy.current), () => { setKotwice(s?.kotwice() ?? []); setEtykiety(s?.etykiety() ?? []); setSzer(el.clientWidth); });
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, [cfg]);
  useEffect(() => { biezacy.current = p; scena.current?.ustaw(cfg.buduj(p)); }, [p, cfg]);
  useEffect(() => { scena.current?.wymiary(pmi); }, [pmi, stan]);

  const opisParametrow = cfg.parametry.filter((x) => !x.gdy || x.gdy(p)).map((x) => `${x.opis.toLowerCase()} ${x.opcje.find((o) => o.v === p[x.k])?.label ?? p[x.k]}`).join(", ");
  return (
    <figure className="n3d" aria-label={`Model 3D: ${cfg.nazwa.toLowerCase()}, ${opisParametrow}`}>
      <PasekRysunku title={`${cfg.nazwa}: model 3D`} skala={false} />
      <div className="n3d-view" ref={box}>
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Budowę narzędzia pokazuje rysunek wyżej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
        {stan === "gotowa" && pmi && (
          <div className="n3d-pmi" aria-hidden>
            {etykiety.filter((e) => e.widoczna).map((e, i) => <span key={i} style={{ left: e.x, top: e.y }}>{e.tekst}</span>)}
          </div>
        )}
        {stan === "gotowa" && numery && czesci && <NumeryCzesci kotwice={kotwice} czesci={czesci} szer={szer} onWybor={wybor} />}
      </div>
      <div className="ster">
        {cfg.parametry.filter((x) => !x.gdy || x.gdy(p)).map((x) => (
          <Przyciski key={x.k} label={x.opis} sym={SYMBOL[x.label]} v={String(p[x.k])} set={(k) => setP({ ...p, [x.k]: x.opcje.find((o) => String(o.v) === k)!.v })} items={x.opcje.map((o) => [String(o.v), o.label, o.aria])} />
        ))}
        <Przyciski label="Widok" v={widok} disabled={stan !== "gotowa"} set={(k) => { setWidok(k as WidokModelu); scena.current?.widok(k as WidokModelu); }} items={WIDOKI.filter((w) => (cfg.widoki ?? ["izo", "bok", "czolo"]).includes(w.k)).map((w) => [w.k, w.label])} />
        <Przelaczniki label="Pokaż" items={[...(czesci ? [{ n: "Numery", on: numery, set: setNumery, disabled: stan !== "gotowa" }] : []), { n: "Wymiary", on: pmi, set: setPmi, disabled: stan !== "gotowa" }]} />
      </div>
      <div className="ia-akcje"><Przywroc zmienione={Object.keys(start).some((k) => p[k] !== start[k])} onClick={() => setP(start)} />{cfg.program && <small className="ster-n">{cfg.program.opis}</small>}</div>
      <dl className="n3d-info">
        {cfg.info(p).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      {stan !== "brak" && <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają.{czesci ? " Najedź na numer albo go dotknij, żeby podświetlić część." : ""}{cfg.pomoc ? ` ${cfg.pomoc}` : ""}</p>}
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}

export default zOpisami((p) => `model-${p.id}`, ModelNarzedzia);
