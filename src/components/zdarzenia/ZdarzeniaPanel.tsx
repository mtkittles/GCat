"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { checkAdmin } from "@/lib/edytor/admin";
import { loginGithub } from "@/lib/edytor/client";
import { bramka, przebiegi, type ZdarzenieZapisane } from "@/lib/zdarzenia";

/*
  Dziennik kroków w zadaniach (/edytor/zdarzenia) — dane z /api/zdarzenia (tylko właściciel).
  Bramka 2 pilotażu: ilu uczestników (link z ?pilot=KOD) doszło do wyniku OK bez otwierania rozwiązania.
*/

const DNI = [7, 30, 90] as const;
const data = (s: string) => new Date(s).toLocaleString("pl-PL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const czas = (s: number | null) => (s == null ? "—" : s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`);

export default function ZdarzeniaPanel() {
  const [lista, setLista] = useState<ZdarzenieZapisane[] | null>(null);
  const [err, setErr] = useState<{ msg: string; login?: boolean } | null>(null);
  const [dni, setDni] = useState<(typeof DNI)[number]>(30);
  const [pilot, setPilot] = useState(true);
  const [zadanie, setZadanie] = useState("pierwszy-ruch");

  const load = useCallback(async (d: number) => {
    try {
      const r = await fetch(`/api/zdarzenia?dni=${d}`, { cache: "no-store", credentials: "same-origin" });
      const j = await r.json();
      if (!r.ok) { setErr({ msg: j.error ?? "Błąd.", login: j.login }); return; }
      setErr(null); setLista(j.zdarzenia as ZdarzenieZapisane[]);
    } catch { setErr({ msg: "Brak połączenia z serwerem." }); }
  }, []);
  useEffect(() => { const t = setTimeout(() => void load(dni), 0); return () => clearTimeout(t); }, [load, dni]);

  const wszystkie = useMemo(() => (lista ? przebiegi(lista) : []), [lista]);
  const widoczne = pilot ? wszystkie.filter((p) => p.etykieta) : wszystkie;
  const zadania = useMemo(() => [...new Set(wszystkie.map((p) => p.zadanie))].sort(), [wszystkie]);
  const b = bramka(wszystkie, zadanie);
  const perZadanie = useMemo(() => zadania.map((z) => {
    const p = widoczne.filter((x) => x.zadanie === z);
    return { z, otwarcia: p.length, ok: p.filter((x) => x.okProba != null).length, sam: p.filter((x) => x.samodzielnie).length };
  }), [zadania, widoczne]);

  return (
    <div className="uwp zdp">
      <div className="uwp-bar" role="group" aria-label="Zakres danych">
        {DNI.map((d) => <button key={d} type="button" className="uwp-tab" aria-pressed={dni === d} onClick={() => setDni(d)}>{d} dni</button>)}
        <label className="zdp-check"><input type="checkbox" checked={pilot} onChange={(e) => setPilot(e.target.checked)} /> tylko uczestnicy pilotażu</label>
        <button type="button" className="btn ghost uwp-odswiez" onClick={() => void load(dni)}>Odśwież</button>
      </div>

      {err && (
        <p className="uwp-err" role="alert">
          {err.msg}{" "}
          {err.login && <button type="button" className="btn" onClick={async () => { await loginGithub(); await checkAdmin(true); void load(dni); }}>Zaloguj przez GitHub</button>}
        </p>
      )}
      {!lista && !err && <p className="uwp-pusto" role="status">Wczytuję dziennik…</p>}

      {lista && (
        <>
          <section className="zdp-bramka" aria-labelledby="zdp-b">
            <h2 id="zdp-b">Bramka 2 pilotażu</h2>
            <label className="zdp-sel">Zadanie{" "}
              <select value={zadanie} onChange={(e) => setZadanie(e.target.value)}>
                {[...new Set(["pierwszy-ruch", ...zadania])].map((z) => <option key={z} value={z}>{z}</option>)}
              </select>
            </label>
            <p className="zdp-wynik"><strong>{b.samodzielnie} z {b.uczestnicy}</strong> uczestników doszło do wyniku OK bez otwierania rozwiązania. Próg bramki: 4 z 5.</p>
          </section>

          <section aria-labelledby="zdp-z">
            <h2 id="zdp-z">Zadania</h2>
            {perZadanie.length ? (
              <div className="zdp-scroll" tabIndex={0} role="region" aria-label="Zadania — podsumowanie">
                <table className="tbl">
                  <thead><tr><th>Zadanie</th><th>Otwarcia</th><th>Z wynikiem OK</th><th>Samodzielnie</th></tr></thead>
                  <tbody>{perZadanie.map((r) => <tr key={r.z}><td className="font-mono">{r.z}</td><td>{r.otwarcia}</td><td>{r.ok}</td><td>{r.sam}</td></tr>)}</tbody>
                </table>
              </div>
            ) : <p className="uwp-pusto">{pilot ? "Brak przebiegów z kodem pilotażu w tym okresie." : "Brak zdarzeń w tym okresie."}</p>}
          </section>

          {widoczne.length > 0 && (
            <section aria-labelledby="zdp-p">
              <h2 id="zdp-p">Przebiegi</h2>
              <div className="zdp-scroll" tabIndex={0} role="region" aria-label="Przebiegi zadań">
                <table className="tbl">
                  <thead><tr><th>Uczestnik</th><th>Zadanie</th><th>Ekran</th><th>Próby</th><th>OK w próbie</th><th>Podpowiedzi</th><th>Rozwiązanie</th><th>Czas do OK</th><th>Start</th></tr></thead>
                  <tbody>
                    {widoczne.slice(0, 300).map((p) => (
                      <tr key={`${p.sesja}|${p.zadanie}`}>
                        <td className="font-mono">{p.etykieta ?? p.sesja.slice(0, 8)}</td>
                        <td className="font-mono">{p.zadanie}</td>
                        <td>{p.ekran ?? "—"}</td>
                        <td>{p.proby}</td>
                        <td>{p.okProba ?? "—"}</td>
                        <td>{p.podpowiedzi}</td>
                        <td>{p.rozwiazaniePrzedOk ? "tak" : "nie"}</td>
                        <td>{czas(p.czasDoOk)}</td>
                        <td><time dateTime={p.start}>{data(p.start)}</time></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
