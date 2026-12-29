"use client";
import { useState } from "react";
import Simulator from "@/components/simulator/Simulator";
import type { TaskCheck } from "@/lib/lesson";
import { runTaskChecks } from "@/lib/taskCheck";
import G43Side from "./G43Side";
import { rich } from "@/components/RichKlient";
import Kroki, { GlowaKarty, ListaKrokow, OsKrokow } from "@/components/Kroki";

/*
  Zadanie „dopisz do programu”: edytor z symulatorem, sprawdzanie według listy warunków.
  Porównywana jest geometria i położenia, a nie identyczny zapis.
  Półfabrykat frezarski w zadaniach: płytka 80 × 50 × 20 (kontur gotowy) z naddatkiem 2 mm na bok,
  czyli 84 × 54 × 20; zero W w lewym dolnym narożniku konturu gotowego, Z0 na górnej powierzchni (#80).
*/

const MILL_STOCK = { x: 84, y: 54, z: 20, ox: 2, oy: 2, oz: 20 };

export default function ProgramTask({ brief = [], view, starter, checks, hints = [], solution, mode = "mill" }: { brief?: string[]; view?: "g43"; starter: string; checks: TaskCheck[]; hints?: string[]; solution: string; mode?: "mill" | "lathe" }) {
  const [src, setSrc] = useState(starter);
  const [res, setRes] = useState<ReturnType<typeof runTaskChecks> | null>(null);
  const [hint, setHint] = useState(0);
  const [showSol, setShowSol] = useState(false);
  const [odhaczone, setOdhaczone] = useState<number[]>([]);
  const zal = !!res?.passed, biezacy = brief.findIndex((_, i) => !odhaczone.includes(i)), ok = res?.checks.filter((c) => c.ok).length ?? 0;
  return (
    <div className="ptask">
      {brief.length > 0 && (
        <Kroki label="Zadanie" ton={zal ? "gotowe" : odhaczone.length ? "praca" : "czeka"} tytul={zal ? "Zadanie zaliczone" : "Zadanie"} opis={zal ? undefined : "Dotknij punktu, żeby go odhaczyć."}
          kroki={brief.map((b, i) => ({ t: rich(b), stan: zal || odhaczone.includes(i) ? "zrobiony" : i === biezacy ? "teraz" : "dalej" }))} onKrok={(i) => setOdhaczone((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))} />
      )}
      {view === "g43" && <G43Side src={src} />}
      <Simulator lesson source={src} onSourceChange={(v) => { setSrc(v); setRes(null); }} mode={mode} reference={showSol ? solution : undefined}
        stock={mode === "mill" ? MILL_STOCK : undefined} />
      <div className="ptask-actions">
        <button type="button" className="kk-b is-glowny" onClick={() => setRes(runTaskChecks(src, checks, mode))}>Sprawdź program</button>
        <button type="button" className="kk-c" onClick={() => { setSrc(starter); setRes(null); setOdhaczone([]); }}>Zacznij od nowa</button>
        {hint < hints.length && <button type="button" className="kk-c" onClick={() => setHint(hint + 1)}>Podpowiedź {hint + 1}/{hints.length}</button>}
        <button type="button" className="kk-c" onClick={() => setShowSol(!showSol)}>{showSol ? "Ukryj rozwiązanie" : "Rozwiązanie"}</button>
      </div>
      {hint > 0 && <ul className="grid gap-2">{hints.slice(0, hint).map((h, i) => <li key={i} className="note note-info">{rich(h)}</li>)}</ul>}
      {res && (
        <section className="kk" aria-label="Wynik sprawdzenia">
          <GlowaKarty zywa ton={res.passed ? "gotowe" : "blad"} tytul={res.passed ? "Zaliczone" : "Jeszcze nie"} opis={res.passed ? "Zaliczenie obejmuje tylko warunki z listy. Nie zastępuje sprawdzenia programu na konkretnej obrabiarce." : `Spełnione warunki: ${ok} z ${res.checks.length}.`} />
          {res.checks.length > 1 && <OsKrokow n={res.checks.length} p={ok / res.checks.length} ton={res.passed ? "gotowe" : "blad"} />}
          <ListaKrokow label="Warunki" kroki={res.checks.map((c) => ({ t: c.label, stan: c.ok ? "zrobiony" : "blad", uwaga: c.detail }))} />
        </section>
      )}
      {showSol && (
        <div className="grid gap-2">
          <pre tabIndex={0} className="syntax">{solution}</pre>
          <button type="button" className="kk-b w-fit" onClick={() => { setSrc(solution); setRes(null); }}>Wczytaj do edytora</button>
        </div>
      )}
    </div>
  );
}
