"use client";
/*
  Model 3D narzędzia frezarki w artykule (S2 frezy, S3a pozostałe): <Narzedzie3D id="…" />.
  Parametry, budowa bryły i numery części z rejestru modele.ts; bryły z bryly.ts — te same co w symulatorze.
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MODELE_CFG, type Wartosc } from "./modele";
import type { KotwicaM, ScenaModelu, WidokModelu } from "./scena-model";

const WIDOKI: { k: WidokModelu; label: string }[] = [{ k: "izo", label: "Izometria" }, { k: "bok", label: "Z boku" }, { k: "czolo", label: "Od czoła" }];

export default function ModelNarzedzia({ id, children }: { id: string; children?: ReactNode }) {
  const cfg = MODELE_CFG[id];
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<ScenaModelu | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [p, setP] = useState<Record<string, Wartosc>>(cfg.start);
  const [widok, setWidok] = useState<WidokModelu>("izo");
  const [numery, setNumery] = useState(!!cfg.czesci);
  const [kotwice, setKotwice] = useState<KotwicaM[]>([]);
  const biezacy = useRef(p);

  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect(); setStan("laduje");
      import("./scena-model").then(({ utworzModel }) => {
        if (!zywy) return;
        const s = utworzModel(el, cfg.buduj(biezacy.current), () => setKotwice(s?.kotwice() ?? []));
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

  const opisParametrow = cfg.parametry.filter((x) => !x.gdy || x.gdy(p)).map((x) => `${x.opis.toLowerCase()} ${x.opcje.find((o) => o.v === p[x.k])?.label ?? p[x.k]}`).join(", ");
  return (
    <figure className="n3d" aria-label={`Model 3D: ${cfg.nazwa.toLowerCase()}, ${opisParametrow}`}>
      <div className="n3d-bar">
        {cfg.parametry.filter((x) => !x.gdy || x.gdy(p)).map((x) => (
          <div key={x.k} className="n3d-grp" role="group" aria-label={x.opis}>
            <span className="n3d-l" aria-hidden>{x.label}</span>
            {x.opcje.map((o) => <button key={String(o.v)} type="button" className="pill-f" aria-pressed={o.v === p[x.k]} aria-label={o.aria} onClick={() => setP({ ...p, [x.k]: o.v })}>{o.label}</button>)}
          </div>
        ))}
      </div>
      <div className="n3d-view" ref={box}>
        {stan !== "gotowa" && <p className="n3d-msg">{stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Budowę narzędzia pokazuje rysunek wyżej." : "Model 3D ładuje się po przewinięciu do niego."}</p>}
        {stan === "gotowa" && numery && cfg.czesci && (
          <div className="n3d-nums" aria-hidden>
            {kotwice.filter((k) => k.widoczna && k.nr <= cfg.czesci!.length).map((k) => <span key={k.nr} className="n3d-num" style={{ left: k.x, top: k.y }} title={cfg.czesci![k.nr - 1]}>{k.nr}</span>)}
          </div>
        )}
      </div>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Widok">
          {WIDOKI.map((w) => <button key={w.k} type="button" className="pill-f" aria-pressed={widok === w.k} disabled={stan !== "gotowa"} onClick={() => { setWidok(w.k); scena.current?.widok(w.k); }}>{w.label}</button>)}
        </div>
        {cfg.czesci && (
          <div className="n3d-grp" role="group" aria-label="Pokaż">
            <button type="button" className="pill-f" aria-pressed={numery} disabled={stan !== "gotowa"} onClick={() => setNumery(!numery)}>Numery</button>
          </div>
        )}
      </div>
      <dl className="n3d-info">
        {cfg.info(p).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają.{cfg.pomoc ? ` ${cfg.pomoc}` : ""}</p>
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}
