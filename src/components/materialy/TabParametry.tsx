/* Zakładka Parametry: materiały grupy, Vc na start na skali log (liczby z kalkulatora), kc1 na tle wszystkich, przejście do kalkulatora. */
import Link from "next/link";
import type { ReactNode } from "react";
import { MATERIALY, OBROBKI, vcOf, vcStart, type Grupa } from "@/lib/materialy";
import { KC_MAX, LOG, TICKS, fmt } from "./wspolne";

export default function TabParametry({ g, mid, onPick, refs }: { g: Grupa; mid: string; onPick: (id: string) => void; refs: (src: string[]) => ReactNode }) {
  const grupa = MATERIALY.filter((x) => x.group === g);
  const m = grupa.find((x) => x.id === mid) ?? grupa[0];
  return (
    <>
      <div className="mt-sub" role="group" aria-label="Materiał">
        {grupa.map((x) => <button key={x.id} type="button" className="pill-f" aria-pressed={x.id === m.id} onClick={() => onPick(x.id)}>{x.name}</button>)}
      </div>
      <p className="mt-meta">{m.stan} · {m.twardosc} · grupa ISCAR {m.iscar}{refs(["iscar-grupy-materialow"])}</p>
      <h4>Prędkość skrawania na start</h4>
      <ul className="mt-vc">
        {OBROBKI.map((x) => {
          const z = m.vc[x.k], [a, b] = vcOf(m, x.k), s = vcStart(m, x.k);
          return (
            <li key={x.k}>
              <span className="mt-vc-l">{x.label}</span>
              {z.src ? (
                <>
                  <span className="mt-vc-v"><b>{s}</b> m/min <span className="mt-mut">({a}–{b})</span></span>
                  <span className="mt-bar" role="img" aria-label={`${x.label}: Vc ${a}–${b} m/min, na start ${s} m/min`}>
                    <span className="mt-bar-r" style={{ left: `${LOG(a)}%`, width: `${LOG(b) - LOG(a)}%` }} />
                    <span className="mt-bar-s" style={{ left: `${LOG(s)}%` }} />
                  </span>
                  <span className="mt-vc-n">{z.narz}{refs([z.src])}</span>
                </>
              ) : <span className="mt-vc-none">brak danych w źródle — {z.narz}</span>}
            </li>
          );
        })}
      </ul>
      <div className="mt-axis" aria-hidden>{TICKS.map((t) => <span key={t} style={{ left: `${LOG(t)}%` }}>{t}</span>)}</div>
      <h4>kc1 na tle wszystkich materiałów</h4>
      <p className="mt-kc"><b>{m.kc1}</b> N/mm²{m.mc ? <> · mc {fmt(m.mc)}</> : null}</p>
      <span className="mt-bar mt-bar-kc" role="img" aria-label={`kc1 ${m.kc1} N/mm² na tle 16 materiałów (${Math.min(...MATERIALY.map((x) => x.kc1))}–${Math.max(...MATERIALY.map((x) => x.kc1))} N/mm²)`}>
        {MATERIALY.map((x) => <span key={x.id} className="mt-kc-t" style={{ left: `${(x.kc1 / KC_MAX) * 100}%` }} />)}
        <span className="mt-bar-s" style={{ left: `${(m.kc1 / KC_MAX) * 100}%` }} />
      </span>
      <div className="mt-axis" aria-hidden>{[0, 1000, 2000, 3000, 4000, 5000].map((t) => <span key={t} style={{ left: `${(t / KC_MAX) * 100}%` }}>{t}</span>)}</div>
      {(m.uwaga || m.note) && <p className="mt-uwaga">{m.uwaga ? <>{m.uwaga.t}{refs(m.uwaga.src)}</> : null}{m.uwaga && m.note ? " " : null}{m.note}</p>}
      <p className="mt-note">Skala Vc logarytmiczna. Na start środek zakresu (zalecenie ISCAR dla wierteł IC908, przyjęte też dla frezowania i toczenia).</p>
      <div className="mt-act"><Link className="btn" href={`/kalkulator?mat=${m.id}`}>Policz w kalkulatorze</Link></div>
    </>
  );
}
