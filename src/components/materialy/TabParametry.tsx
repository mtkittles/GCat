/*
  Zakładka Parametry: materiały grupy, zakres Vc ze statusem i źródłem dla trzech operacji, porównanie dwóch materiałów
  przy tej samej operacji, kc1 na tle wszystkich, przejście do kalkulatora.
  Raport 01–09, 09.01: oba końce zakresu i jednostka na pasku; znacznik startu tylko z zaleceniem producenta;
  przy „Odczyt niepewny” i „Brak danych w tej tabeli” komunikat widoczny od razu, bez rozwijania.
*/
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { MATERIALY, OBROBKI, STATUS_OPIS, vcOf, vcStart, vcStatus, type Material, type Obrobka, type Grupa } from "@/lib/materialy";
import { KC_MAX, LOG, TICKS, fmt } from "./wspolne";

const OP_KALK: Record<Obrobka, string> = { frez: "mill", tocz: "turn", wierc: "drill" };

function WierszVc({ m, o, label, refs }: { m: Material; o: Obrobka; label: string; refs: (src: string[]) => ReactNode }) {
  const z = m.vc[o], r = vcOf(m, o), st = vcStatus(m, o), s = vcStart(m, o);
  return (
    <li data-status={st}>
      <span className="mt-vc-l">{label}</span>
      <span className={`mt-st is-${st}`}>{STATUS_OPIS[st]}</span>
      {r && st !== "brak" ? (
        <>
          <span className="mt-bar" role="img" aria-label={`${label}: vc od ${r[0]} do ${r[1]} m/min${s !== null ? `, na start według producenta ${s} m/min` : ""}. ${STATUS_OPIS[st]}`}>
            <span className={`mt-bar-r${st === "niepewny" ? " is-niepewny" : ""}`} style={{ left: `${LOG(r[0])}%`, width: `${LOG(r[1]) - LOG(r[0])}%` }} />
            {s !== null && <span className="mt-bar-s" style={{ left: `${LOG(s)}%` }} />}
            <span className="mt-bar-a" style={{ left: `${LOG(r[0])}%` }}>{r[0]}</span>
            <span className="mt-bar-b" style={{ left: `${LOG(r[1])}%` }}>{r[1]}</span>
          </span>
          {s !== null && <span className="mt-vc-n">Na start według producenta: <b>{s}</b> m/min, środek zakresu.</span>}
        </>
      ) : null}
      <span className="mt-vc-n">{z.narz}{z.src ? refs([z.src]) : null}{z.warunki ? <> · {z.warunki}</> : null}</span>
      {st === "niepewny" && <span className="mt-vc-none">{z.wyjasnij} Zakres nie trafia automatycznie do kalkulatora.</span>}
      {st === "brak" && <span className="mt-vc-none">Weź Vc z karty wybranego narzędzia albo z innego źródła z warunkami.</span>}
    </li>
  );
}

export default function TabParametry({ g, mid, onPick, refs }: { g: Grupa; mid: string; onPick: (id: string) => void; refs: (src: string[]) => ReactNode }) {
  const grupa = MATERIALY.filter((x) => x.group === g);
  const m = grupa.find((x) => x.id === mid) ?? grupa[0];
  const [op, setOp] = useState<Obrobka>("tocz");
  const [inny, setInny] = useState("");
  const b = MATERIALY.find((x) => x.id === inny && x.id !== m.id);
  return (
    <>
      <div className="mt-sub" role="group" aria-label="Materiał">
        {grupa.map((x) => <button key={x.id} type="button" className="pill-f" aria-pressed={x.id === m.id} onClick={() => onPick(x.id)}>{x.name}</button>)}
      </div>
      <p className="mt-meta">{m.stan} · {m.twardosc} · grupa ISCAR {m.iscar}{refs(["iscar-grupy-materialow"])}</p>
      <h4>Prędkość skrawania <i>v</i><sub>c</sub> [m/min] według tabeli narzędzia</h4>
      <ul className="mt-vc">
        {OBROBKI.map((x) => <WierszVc key={x.k} m={m} o={x.k} label={x.label} refs={refs} />)}
      </ul>
      <div className="mt-axis" aria-hidden>{TICKS.map((t) => <span key={t} style={{ left: `${LOG(t)}%` }}>{t}</span>)}</div>
      <p className="mt-note">Skala logarytmiczna, <i>v</i><sub>c</sub> [m/min]. Kreska startu tylko tam, gdzie producent wskazał wartość początkową. Przy frezowaniu i toczeniu sprawdź, dla jakiego narzędzia producent podał zakres, i dobierz wartość według warunków.</p>

      <h4>Porównaj z innym materiałem</h4>
      <div className="mt-por">
        <label className="mt-por-f"><span>Drugi materiał</span>
          <select value={inny} onChange={(e) => setInny(e.target.value)}>
            <option value="">wybierz…</option>
            {MATERIALY.filter((x) => x.id !== m.id).map((x) => <option key={x.id} value={x.id}>{x.group} · {x.name}</option>)}
          </select>
        </label>
        <div className="mt-sub" role="group" aria-label="Operacja do porównania">
          {OBROBKI.map((x) => <button key={x.k} type="button" className="pill-f" aria-pressed={op === x.k} onClick={() => setOp(x.k)}>{x.label}</button>)}
        </div>
        {b ? (
          <>
            <ul className="mt-vc">
              <WierszVc m={m} o={op} label={m.name} refs={refs} />
              <WierszVc m={b} o={op} label={b.name} refs={refs} />
            </ul>
            <p className="mt-note">{m.vc[op].narz === b.vc[op].narz
              ? "Oba zakresy pochodzą z tabeli tego samego narzędzia."
              : "Zakresy pochodzą z tabel różnych narzędzi. Porównujesz materiały i narzędzia naraz."}</p>
          </>
        ) : <p className="mt-note">Wybierz drugi materiał. Operacja zostaje ta sama dla obu.</p>}
      </div>

      <h4>kc1 na tle wszystkich materiałów</h4>
      <p className="mt-kc"><b>{m.kc1}</b> N/mm²{m.mc ? <> · mc {fmt(m.mc)}</> : null}</p>
      <span className="mt-bar mt-bar-kc" role="img" aria-label={`kc1 ${m.kc1} N/mm² na tle 16 materiałów (${Math.min(...MATERIALY.map((x) => x.kc1))}–${Math.max(...MATERIALY.map((x) => x.kc1))} N/mm²)`}>
        {MATERIALY.map((x) => <span key={x.id} className="mt-kc-t" style={{ left: `${(x.kc1 / KC_MAX) * 100}%` }} />)}
        <span className="mt-bar-s" style={{ left: `${(m.kc1 / KC_MAX) * 100}%` }} />
      </span>
      <div className="mt-axis" aria-hidden>{[0, 1000, 2000, 3000, 4000, 5000].map((t) => <span key={t} style={{ left: `${(t / KC_MAX) * 100}%` }}>{t}</span>)}</div>
      {(m.uwaga || m.note) && <p className="mt-uwaga">{m.uwaga ? <>{m.uwaga.t}{refs(m.uwaga.src)}</> : null}{m.uwaga && m.note ? " " : null}{m.note}</p>}
      <div className="mt-act">
        {OBROBKI.map((x) => <Link key={x.k} className="btn" href={`/kalkulator?mat=${m.id}&op=${OP_KALK[x.k]}`}>Policz: {x.label.toLowerCase()}</Link>)}
      </div>
    </>
  );
}
