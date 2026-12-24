"use client";
/*
  <Narzedzie3D id="noz-tokarski-zewnetrzny" caption="…" /> — model 3D narzędzia w artykule (V3.5c, decyzje Łukasza 2026-11-29):
  obracanie i widoki, parametry (kształt płytki, promień naroża), przekrój prostopadły do krawędzi głównej, numery części
  jak w liście oznaczeń artykułu. three.js ładuje się dynamicznie, gdy model wchodzi w widok (scena.ts).
  Bez WebGL zostaje opis i odnośnik do rysunku. Geometria i jej źródła: src/lib/narzedzie3d/noz.ts.
*/
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { NAROZA, PLYTKI, katNaroza, katPomocniczy, kodOprawki, kodPlytki } from "@/lib/narzedzie3d/noz";
import ModelNarzedzia from "./ModelNarzedzia";
import NumeryCzesci from "./NumeryCzesci";
import { OPISY } from "./opisy";
import type { EtykietaN, Kotwica, Pomiar, Scena, Widok } from "./scena";

export const MODELE = ["noz-tokarski-zewnetrzny", "frez-trzpieniowy-walcowy", "frez-kulisty", "wiertlo-krete", "nawiertak", "rozwiertak", "gwintownik", "frez-do-gwintow", "frez-fazowy", "frez-tarczowy-i-teowy", "glowica-frezowa", "wiertlo-z-plytkami", "wytaczadlo", "plytka-iso", "plytka-ksztalt", "noz-tokarski-wewnetrzny", "przecinak", "noz-do-gwintow"] as const;
export type ModelId = (typeof MODELE)[number];
export const MODEL_LABEL: Record<ModelId, string> = {
  "noz-tokarski-zewnetrzny": "Nóż tokarski zewnętrzny", "frez-trzpieniowy-walcowy": "Frez palcowy", "frez-kulisty": "Frez kulisty i z narożem",
  "wiertlo-krete": "Wiertło kręte", nawiertak: "Nawiertak", rozwiertak: "Rozwiertak", gwintownik: "Gwintownik", "frez-do-gwintow": "Frez do gwintów",
  "frez-fazowy": "Frez do fazowania", "frez-tarczowy-i-teowy": "Frez tarczowy i do rowków teowych", "glowica-frezowa": "Głowica frezowa", "wiertlo-z-plytkami": "Wiertło z płytkami", wytaczadlo: "Wytaczadło",
  "plytka-iso": "Płytka wymienna (ISO 1832)", "plytka-ksztalt": "Płytka — kształt i naroże",
  "noz-tokarski-wewnetrzny": "Nóż tokarski wewnętrzny (wytaczak)", przecinak: "Przecinak", "noz-do-gwintow": "Nóż do gwintów",
};

const WIDOKI: { k: Widok; label: string; opis: string }[] = [
  { k: "izo", label: "Izometria", opis: "widok ukośny" },
  { k: "gora", label: "Z góry", opis: "płaszczyzna podstawowa: kąt przystawienia i kąt naroża" },
  { k: "bok", label: "Z boku", opis: "od strony uchwytu" },
  { k: "czolo", label: "Od czoła", opis: "od strony osi przedmiotu" },
];
const fmt = (v: number) => String(v).replace(".", ",");

/** `children` — podpis (rich() liczony na serwerze w components.tsx, żeby słownik nie trafiał do paczki klienta). */
export default function Narzedzie3D({ id = "noz-tokarski-zewnetrzny", children }: { id?: ModelId; children?: ReactNode }) {
  // narzędzia frezarki (S2, S3a): wspólny interfejs z rejestru modele.ts, ta sama ramka i style
  if (id !== "noz-tokarski-zewnetrzny") return <ModelNarzedzia id={id}>{children}</ModelNarzedzia>;
  return <NozModel>{children}</NozModel>;
}

function NozModel({ children }: { children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const scena = useRef<Scena | null>(null);
  const [stan, setStan] = useState<"czeka" | "laduje" | "gotowa" | "brak">("czeka");
  const [ki, setKi] = useState(0);
  const [r, setR] = useState<number>(0.8);
  const [przekroj, setPrzekroj] = useState(false);
  const [widok, setWidok] = useState<Widok>("izo");
  const [numery, setNumery] = useState(true);
  const [kotwice, setKotwice] = useState<Kotwica[]>([]);
  const [pomiar, setPomiar] = useState<Pomiar | null>(null);
  const [szer, setSzer] = useState(0);
  const [pmi, setPmi] = useState(false);
  const [etykiety, setEtykiety] = useState<EtykietaN[]>([]);
  const wybor = useCallback((nr: number | null) => scena.current?.podswietl(nr), []);
  const opcja = PLYTKI[ki];
  // stan dla sceny tworzonej asynchronicznie (pierwszy obraz z bieżącymi parametrami)
  const biezacy = useRef({ opcja, r, przekroj });

  // ładowanie sceny, gdy model jest blisko widoku
  useEffect(() => {
    const el = box.current; if (!el) return;
    let zywy = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      setStan("laduje");
      import("./scena").then(({ utworz }) => {
        if (!zywy) return;
        const s = utworz(el, biezacy.current, () => { setKotwice(s?.kotwice() ?? []); setPomiar(s?.pomiar() ?? null); setEtykiety(s?.etykiety() ?? []); setSzer(el.clientWidth); });
        if (!s) { setStan("brak"); return; }
        scena.current = s; setStan("gotowa");
      }).catch(() => zywy && setStan("brak"));
    }, { rootMargin: "200px" });
    io.observe(el);
    const mo = new MutationObserver(() => scena.current?.motyw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { zywy = false; io.disconnect(); mo.disconnect(); scena.current?.zwolnij(); scena.current = null; };
  }, []);

  useEffect(() => { biezacy.current = { opcja, r, przekroj }; scena.current?.ustaw({ opcja, r, przekroj }); }, [opcja, r, przekroj]);
  useEffect(() => { scena.current?.wymiary(pmi); }, [pmi, stan]);

  const pokaz = (w: Widok) => { setWidok(w); scena.current?.widok(w); };
  const krp = katPomocniczy(opcja);
  const er = katNaroza(opcja.k);

  return (
    <figure className="n3d" aria-label={`Model 3D: nóż tokarski zewnętrzny, płytka ${kodPlytki(opcja, r)} w oprawce ${kodOprawki(opcja)}`}>
      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Kształt płytki">
          <span className="n3d-l" aria-hidden>Płytka</span>
          {PLYTKI.map((p, i) => (
            <button key={p.k} type="button" className="pill-f" aria-pressed={i === ki} aria-label={`Płytka ${p.k}, kąt naroża ${katNaroza(p.k)}°`} onClick={() => setKi(i)}>{p.k}</button>
          ))}
        </div>
        <div className="n3d-grp" role="group" aria-label="Promień naroża rε">
          <span className="n3d-l" aria-hidden>rε</span>
          {NAROZA.map((x) => (
            <button key={x} type="button" className="pill-f" aria-pressed={x === r} aria-label={`Promień naroża ${fmt(x)} mm`} onClick={() => setR(x)}>{fmt(x)}</button>
          ))}
        </div>
      </div>

      <div className="n3d-view" ref={box}>
        {stan !== "gotowa" && (
          <p className="n3d-msg">
            {stan === "brak" ? "Ta przeglądarka nie wyświetla grafiki 3D (WebGL). Budowę noża pokazuje rysunek wyżej." : "Model 3D ładuje się po przewinięciu do niego."}
          </p>
        )}
        {stan === "gotowa" && pmi && (
          <div className="n3d-pmi" aria-hidden>
            {etykiety.filter((e) => e.widoczna).map((e, i) => <span key={i} style={{ left: e.x, top: e.y }}>{e.tekst}</span>)}
          </div>
        )}
        {stan === "gotowa" && numery && <NumeryCzesci kotwice={kotwice} czesci={OPISY["noz-tokarski-zewnetrzny"]} szer={szer} onWybor={wybor} />}
      </div>

      <div className="n3d-bar">
        <div className="n3d-grp" role="group" aria-label="Widok">
          {WIDOKI.map((w) => (
            <button key={w.k} type="button" className="pill-f" aria-pressed={!przekroj && widok === w.k} title={w.opis} disabled={stan !== "gotowa" || przekroj} onClick={() => pokaz(w.k)}>{w.label}</button>
          ))}
        </div>
        <div className="n3d-grp" role="group" aria-label="Pokaż">
          <button type="button" className="pill-f" aria-pressed={przekroj} disabled={stan !== "gotowa"} onClick={() => { setPrzekroj(!przekroj); setWidok("izo"); }}>Przekrój</button>
          <button type="button" className="pill-f" aria-pressed={numery} disabled={stan !== "gotowa"} onClick={() => setNumery(!numery)}>Numery</button>
          <button type="button" className="pill-f" aria-pressed={pmi} disabled={stan !== "gotowa"} onClick={() => setPmi(!pmi)}>Wymiary</button>
        </div>
      </div>

      <dl className="n3d-info">
        <div><dt>Płytka</dt><dd>{kodPlytki(opcja, r)}</dd></div>
        <div><dt>Oprawka</dt><dd>{kodOprawki(opcja)}</dd></div>
        <div><dt>κr · εr · κr′</dt><dd>{opcja.kr}° · {er}° · {krp}°</dd></div>
        {przekroj && pomiar && <div><dt>γ · α w przekroju modelu</dt><dd>{fmt(Math.round(pomiar.gamma * 10) / 10)}° · {fmt(Math.round(pomiar.alfa * 10) / 10)}°</dd></div>}
      </dl>
      {stan !== "brak" && <p className="n3d-help">Przeciągnij, żeby obrócić; kółko albo dwa palce przybliżają. Najedź na numer albo go dotknij, żeby podświetlić część. {przekroj ? "Przekrój prostopadły do krawędzi głównej: kreska pionowa to kierunek prędkości skrawania, linia w kolorze — powierzchnia przyłożenia." : null}</p>}
      {children ? <figcaption className="cap">{children}</figcaption> : null}
    </figure>
  );
}
