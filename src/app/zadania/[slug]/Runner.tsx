"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Simulator from "@/components/simulator/Simulator";
import SplitHandle from "@/components/simulator/SplitHandle";
import StatusLed from "@/components/tactile/StatusLed";
import TactileSegmentedControl from "@/components/tactile/TactileSegmentedControl";
import { checkExercise, type CheckResult } from "@/lib/checker";
import type { Exercise } from "@/lib/content";
import { exerciseTools } from "@/lib/programLibrary";
import { markExerciseDone } from "@/lib/exercisesDone";
import Kroki, { GlowaKarty, ListaKrokow, OsKrokow } from "@/components/Kroki";
import Protokol from "@/components/zadania/Protokol";
import { zapisz } from "@/lib/zdarzenia";

/*
  Strona zadania: po lewej treść zadania (z serwera, jako children), przyciski, podpowiedzi i wynik,
  po prawej warsztat. Na komputerze całość mieści się w wysokości okna (.task-grid w globals.css).
*/
export default function Runner({ ex, children, dane }: { ex: Exercise; children?: ReactNode; dane?: ReactNode }) {
  const [src, setSrc] = useState(ex.starter);
  // narzędzia dobrane do zadania (np. gwintownik w zadaniu z gwintami) — stała tabela dla całej sesji zadania
  const [tools] = useState(() => exerciseTools(ex.tools));
  const [res, setRes] = useState<CheckResult | null>(null);
  const [showRef, setShowRef] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  // kroki odhacza czytający; po zaliczeniu są zrobione wszystkie
  const [odhaczone, setOdhaczone] = useState<number[]>([]);
  // anonimowy dziennik kroków (lib/zdarzenia.ts): otwarcie zadania, każda próba sprawdzenia, podpowiedź, rozwiązanie
  const proba = useRef(0);
  useEffect(() => { zapisz({ typ: "zadanie_start", zadanie: ex.slug }); }, [ex.slug]);
  // telefon i tablet: zakładki Zadanie | Program (na komputerze obie kolumny naraz)
  const [tab, setTab] = useState<"brief" | "shop">("brief");

  // wynik, podpowiedź i rozwiązanie pojawiają się pod przyciskami — przewijamy do nich kolumnę z treścią
  const tail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (res || hintsShown > 0 || showRef) tail.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [res, hintsShown, showRef]);

  // protokół (pakiet G): czerwone fragmenty toru na rysunku i podświetlone bloki — do czasu edycji programu
  const deviation = useMemo(() => (res?.geo && !res.passed ? { miss: res.geo.miss.runs.map((r) => r.pts), out: res.geo.out.runs.map((r) => r.pts), lines: res.geo.lines } : null), [res]);
  const noCut = res != null && !res.geo;

  const run = () => {
    const r = checkExercise(src, { mode: ex.mode, reference: ex.reference, tolerance: ex.tolerance, requireCodes: ex.requireCodes, forbidCodes: ex.forbidCodes, maxCutLength: ex.maxCutLength });
    setRes(r);
    if (r.passed) markExerciseDone(ex.slug);
    proba.current += 1;
    zapisz({ typ: "zadanie_sprawdz", zadanie: ex.slug, wynik: r.passed ? "ok" : "nok", procent: r.score, proba: proba.current });
    setTab("brief");
  };

  const kroki = ex.steps ?? [], zal = !!res?.passed, biezacy = kroki.findIndex((_, i) => !odhaczone.includes(i));
  const warunki = (res?.checks ?? []).filter((c) => !/^(Tor roboczy nie wychodzi|Pokryto cały|Tor nie jest nadmiernie)/.test(c.label));
  return (
    <div className={`task-grid is-tab-${tab}`}>
      <div className="task-tabs">
        <TactileSegmentedControl<"brief" | "shop"> label="Widok zadania" value={tab} onChange={setTab} full size="sm"
          options={[{ value: "brief", label: "Zadanie" }, { value: "shop", label: "Program i symulacja" }]} />
      </div>
      <aside className="task-brief" aria-label="Treść zadania">
        {children}
        {kroki.length > 0 && (
          <Kroki className="task-karta" label="Co zrobić" ton={zal ? "gotowe" : res ? "blad" : odhaczone.length ? "praca" : "czeka"}
            tytul={zal ? "Zadanie zaliczone" : res ? "Jeszcze nie, popraw program" : "Do zrobienia"} opis={zal ? undefined : "Dotknij kroku, żeby go odhaczyć."}
            kroki={kroki.map((t, i) => ({ t, stan: zal || odhaczone.includes(i) ? "zrobiony" : i === biezacy ? "teraz" : "dalej" }))} onKrok={(i) => setOdhaczone((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))} />
        )}
        <div className="task-dane">{dane}</div>
        <div className="task-actions">
          <button type="button" className="kk-b is-glowny" onClick={run}>Sprawdź program</button>
          {hintsShown < ex.hints.length && <button type="button" className="kk-c" onClick={() => { setHintsShown((n) => n + 1); zapisz({ typ: "podpowiedz", zadanie: ex.slug }); }}>Podpowiedź {hintsShown + 1}/{ex.hints.length}</button>}
          <button type="button" className="kk-c" onClick={() => { if (!showRef) zapisz({ typ: "rozwiazanie", zadanie: ex.slug }); setShowRef((v) => !v); }}>{showRef ? "Ukryj rozwiązanie" : "Rozwiązanie"}</button>
          <button type="button" className="kk-c" onClick={() => { setSrc(ex.starter); setRes(null); setOdhaczone([]); }}>Zacznij od nowa</button>
        </div>

        <div ref={tail} className="task-tail">
        {res && (
          <section className="kk task-wynik" aria-label="Wynik sprawdzenia">
            <GlowaKarty zywa ton={res.passed ? "gotowe" : "blad"} tytul={res.passed ? "Zaliczone" : noCut ? "Brak ruchu roboczego" : `Tor zgodny w ${res.score}%`}
              opis={res.passed ? "Tor narzędzia zgadza się z rysunkiem." : noCut ? <>Dosuń narzędzie na głębokość (<code>G01 Z…</code>) i dopisz pierwszy ruch <code>G01</code> wzdłuż toru z rysunku.</> : "Liczy się geometria toru, nie identyczny zapis. Do celu możesz dojść własną drogą."} />
            {!noCut && <OsKrokow n={10} p={res.passed ? 1 : res.score / 100} ton={res.passed ? "gotowe" : "blad"} />}
            <Protokol res={res} source={src} />
            {warunki.length > 0 && <ListaKrokow label="Warunki" kroki={warunki.map((c) => ({ t: c.label, stan: c.ok ? "zrobiony" : "blad", uwaga: c.detail }))} />}
          </section>
        )}

        {hintsShown > 0 && (
          <ul className="grid gap-2">{ex.hints.slice(0, hintsShown).map((h, i) => <li key={i} className="note note-info">{h}</li>)}</ul>
        )}

        {showRef && (
          <div className="grid gap-2">
            <h2 className="task-h">Rozwiązanie wzorcowe</h2>
            <pre tabIndex={0} className="syntax">{ex.reference}</pre>
            <button type="button" className="kk-b w-fit" onClick={() => { setSrc(ex.reference); setRes(null); }}>Wczytaj do edytora</button>
          </div>
        )}
        </div>
      </aside>
      <div className="task-shop">
        {/* telefon / tablet: sprawdzenie bez przechodzenia do zakładki z treścią */}
        <div className="task-shop-check"><button type="button" className="kk-b is-glowny" onClick={run}>Sprawdź program</button>{res && <span className={`zx-state${res.passed ? " is-ok" : ""}`}><StatusLed state={res.passed ? "ready" : "warning"} pulse={false} />{res.passed ? "Zaliczone" : `${res.score}%`}</span>}</div>
        <SplitHandle scope=".task-grid" first=":scope > .task-brief" cssVar="--brief-w" storageKey="gcat:task:briefw" min={260} maxFrac={0.5} label="Szerokość kolumny z treścią zadania" />
        <Simulator lesson source={src} onSourceChange={(v) => { setSrc(v); setRes(null); }} mode={ex.mode} stock={ex.stock} tools={tools} reference={ex.reference} deviation={deviation} />
      </div>
    </div>
  );
}
