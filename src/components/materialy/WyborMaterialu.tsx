"use client";
/*
  Przewodnik po grupach materiałów obrabianych (dział Materiały, paczka M1b — decyzje Łukasza 2026-11-29):
  macierz sześciu grup ISO 513 na górze, przełącznik grup i panel grupy z zakładkami Opis · Narzędzie ·
  Parametry · Problemy. Narzędzie = dobór wg Sandvik Coromant i ISCAR osobno dla toczenia, frezowania i
  wiercenia. Parametry = materiały grupy (Vc na start na skali log, kc1) i przejście do kalkulatora.
  Stan w adresie (?g=m&t=narzedzie&m=316), stare kotwice #grupa-x działają. Dane: src/lib/materialy.ts.
  Źródła (skrót, adres) przychodzą z serwera jako props — rejestr źródeł nie trafia do paczki klienta.
*/
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { materialyFigs } from "@/components/technologia/figs-materialy";
import { GRUPY, GRUPY_OPIS, MATERIALY, OBROBKI, vcOf, vcStart, zakresGrupy, zrodlaGrupy, type Grupa, type Obrobka } from "@/lib/materialy";

export type ZrodloSkrot = { short: string; url?: string };
type Tab = "opis" | "narzedzie" | "parametry" | "problemy";
const TABS: { k: Tab; label: string }[] = [
  { k: "opis", label: "Opis" }, { k: "narzedzie", label: "Narzędzie" }, { k: "parametry", label: "Parametry" }, { k: "problemy", label: "Problemy" },
];

const fmt = (v: number) => String(v).replace(".", ",");
/** Skala logarytmiczna 10–1000 m/min → 0–100% (aluminium i Inconel na jednej osi). */
const LOG = (v: number) => Math.min(100, Math.max(0, ((Math.log10(v) - 1) / 2) * 100));
const TICKS = [10, 30, 100, 300, 1000];
const KC_MAX = 5000;
const isG = (x: string | null | undefined): x is string => !!x && (GRUPY as string[]).includes(x.toUpperCase());
const isT = (x: string | null): x is Tab => TABS.some((t) => t.k === x);

function Dot({ g }: { g: Grupa }) {
  return <span className="mt-dot" data-g={g} aria-hidden />;
}

export default function WyborMaterialu({ zrodla }: { zrodla: Record<string, ZrodloSkrot> }) {
  const [g, setG] = useState<Grupa>("P");
  const [tab, setTab] = useState<Tab>("opis");
  const [obr, setObr] = useState<Obrobka>("tocz");
  const [mid, setMid] = useState<Record<Grupa, string>>(() => Object.fromEntries(GRUPY.map((x) => [x, MATERIALY.find((m) => m.group === x)!.id])) as Record<Grupa, string>);

  // stan z adresu: ?g=m&t=narzedzie&m=316 albo stara kotwica #grupa-m (przekierowania starych artykułów)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const h = /^#grupa-([pmknsh])$/.exec(window.location.hash)?.[1];
    const m = MATERIALY.find((x) => x.id === q.get("m"));
    const qg = q.get("g");
    const gg = isG(qg) ? (qg.toUpperCase() as Grupa) : isG(h) ? (h.toUpperCase() as Grupa) : m?.group;
    const qt = q.get("t");
    if (gg) setG(gg); // eslint-disable-line react-hooks/set-state-in-effect -- jednorazowo z adresu
    if (m) setMid((s) => ({ ...s, [m.group]: m.id }));
    if (isT(qt)) setTab(qt); else if (m) setTab("parametry");
    if (gg) document.getElementById("wybor")?.scrollIntoView({ block: "start" });
  }, []);

  const sync = (ng: Grupa, nt: Tab, nm?: string) => {
    const u = new URL(window.location.href);
    u.hash = "";
    u.searchParams.set("g", ng.toLowerCase());
    u.searchParams.set("t", nt);
    if (nt === "parametry" && nm) u.searchParams.set("m", nm); else u.searchParams.delete("m");
    window.history.replaceState(null, "", u);
  };
  const pickG = (x: Grupa) => { setG(x); sync(x, tab, mid[x]); };
  const pickT = (t: Tab) => { setTab(t); sync(g, t, mid[g]); };
  const pickM = (id: string) => { setMid((s) => ({ ...s, [g]: id })); sync(g, "parametry", id); };

  const o = GRUPY_OPIS[g];
  const ids = useMemo(() => zrodlaGrupy(g), [g]);
  const ref = (src: string[]) => src.map((s) => ids.indexOf(s) + 1).filter((n) => n > 0).sort((a, b) => a - b);
  const refs = (src: string[]) => <sup className="mt-ref">{ref(src).join(",")}</sup>;
  const grupa = MATERIALY.filter((x) => x.group === g);
  const m = grupa.find((x) => x.id === mid[g]) ?? grupa[0];
  const Fig = materialyFigs[o.fig];
  const kc = (x: Grupa) => zakresGrupy(x, (y) => [y.kc1]);
  const vt = (x: Grupa) => zakresGrupy(x, (y) => vcOf(y, "tocz"));
  const zakres = ([a, b]: [number, number]) => (a === b ? `${a}` : `${a}–${b}`);

  const rows: { k: string; v: (x: Grupa) => string }[] = [
    { k: "kc1 [N/mm²]", v: (x) => zakres(kc(x)) },
    { k: "Vc tocz. [m/min]", v: (x) => zakres(vt(x)) },
    { k: "Wiór", v: (x) => GRUPY_OPIS[x].krotko.wior },
    { k: "Zużycie", v: (x) => GRUPY_OPIS[x].krotko.zuzycie },
    { k: "Ostrze", v: (x) => GRUPY_OPIS[x].krotko.ostrze },
    { k: "Chłodzenie", v: (x) => GRUPY_OPIS[x].krotko.chlodzenie },
  ];

  return (
    <section className="mt-wyb" id="wybor" aria-label="Przewodnik po grupach materiałów obrabianych">
      <div className="mt-mx-wrap" tabIndex={0} aria-label="Macierz grup — przewiń w bok">
        <table className="mt-mx">
          <caption className="sr-only">Sześć grup ISO 513 w skrócie</caption>
          <thead>
            <tr>
              <td />
              {GRUPY.map((x) => (
                <th key={x} scope="col" className={x === g ? "is-sel" : undefined}>
                  <button type="button" aria-pressed={x === g} onClick={() => pickG(x)}><span><Dot g={x} />{x}</span><small>{GRUPY_OPIS[x].nazwa}</small></button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k}>
                <th scope="row">{r.k}</th>
                {GRUPY.map((x) => <td key={x} className={x === g ? "is-sel" : undefined}>{r.v(x)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-note">Kliknij grupę w nagłówku albo poniżej. Zakresy policzone z 16 materiałów tej strony (tabele ISCAR).</p>

      <div className="mt-groups" role="group" aria-label="Grupa materiałowa ISO 513">
        {GRUPY.map((x) => (
          <button key={x} type="button" className="pill-f" aria-pressed={x === g} aria-label={`${x} — ${GRUPY_OPIS[x].nazwa}`} onClick={() => pickG(x)}><Dot g={x} />{x}</button>
        ))}
      </div>

      <article className="mt-card" aria-labelledby="mt-card-h">
        <header className="mt-card-head">
          <span className="mt-chip"><Dot g={g} />Grupa {g}</span>
          <h3 id="mt-card-h">{o.nazwa}</h3>
          <p className="mt-meta">{o.zakres.t}{refs(o.zakres.src)}</p>
          <div className="mt-stats">
            <span><small>kc1</small><b>{zakres(kc(g))}</b> N/mm²</span>
            <span><small>Vc toczenia</small><b>{zakres(vt(g))}</b> m/min</span>
          </div>
        </header>

        <div className="mt-tabs" role="tablist" aria-label={`Grupa ${g}`}>
          {TABS.map((t) => (
            <button key={t.k} type="button" role="tab" id={`mt-tab-${t.k}`} aria-controls="mt-panel" aria-selected={tab === t.k} tabIndex={tab === t.k ? 0 : -1} onClick={() => pickT(t.k)}
              onKeyDown={(e) => {
                const i = TABS.findIndex((x) => x.k === tab);
                const n = e.key === "ArrowRight" ? (i + 1) % TABS.length : e.key === "ArrowLeft" ? (i + TABS.length - 1) % TABS.length : -1;
                if (n >= 0) { e.preventDefault(); pickT(TABS[n].k); document.getElementById(`mt-tab-${TABS[n].k}`)?.focus(); }
              }}>{t.label}</button>
          ))}
        </div>

        <div className="mt-panel" id="mt-panel" role="tabpanel" aria-labelledby={`mt-tab-${tab}`}>
          {tab === "opis" && (
            <>
              <dl className="mt-prof">
                {([["Wiór", o.wior], ["Zużycie", o.zuzycie], ["Ostrze", o.ostrze], ["Chłodzenie", o.chlodzenie]] as const).map(([k, z]) =>
                  z ? <div key={k}><dt>{k}</dt><dd>{z.t}{refs(z.src)}</dd></div> : null)}
              </dl>
              {Fig && <div className="mt-fig">{Fig()}</div>}
            </>
          )}

          {tab === "narzedzie" && (
            <>
              <div className="mt-sub" role="group" aria-label="Obróbka">
                {OBROBKI.map((x) => <button key={x.k} type="button" className="pill-f" aria-pressed={obr === x.k} onClick={() => setObr(x.k)}>{x.label}</button>)}
              </div>
              <table className="mt-ntbl">
                <caption className="sr-only">Dobór narzędzia — grupa {g}, {OBROBKI.find((x) => x.k === obr)!.label.toLowerCase()}</caption>
                <tbody>
                  {o.narzedzie[obr].map((w) => (
                    <tr key={w.k}><th scope="row">{w.k}</th><td>{w.v}{refs(w.src)}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-note">Pierwszy wybór producenta to punkt startowy; gatunek dobiera się do warunków: stabilności, cięcia przerywanego, chłodzenia.</p>
            </>
          )}

          {tab === "parametry" && (
            <>
              <div className="mt-sub" role="group" aria-label="Materiał">
                {grupa.map((x) => <button key={x.id} type="button" className="pill-f" aria-pressed={x.id === m.id} onClick={() => pickM(x.id)}>{x.name}</button>)}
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
          )}

          {tab === "problemy" && (
            <ul className="mt-prob">
              {o.problemy.map((p) => (
                <li key={p.objaw}><b>{p.objaw}</b><span>{p.rada}{refs(p.src)}</span></li>
              ))}
            </ul>
          )}
        </div>

        <details className="mt-src">
          <summary>Źródła grupy {g} <span className="ls-src-n">{ids.length}</span></summary>
          <ol>
            {ids.map((id) => {
              const s = zrodla[id];
              return <li key={id}>{s?.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.short}</a> : (s?.short ?? id)}</li>;
            })}
          </ol>
        </details>
      </article>
    </section>
  );
}
