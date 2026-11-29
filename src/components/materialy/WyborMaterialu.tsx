"use client";
/*
  Wybór materiału obrabianego (dział Materiały, paczka M1): lista z filtrem grup ISO 513 i szukajką,
  sortowanie kolumn, karta wybranego materiału (Vc na start dla trzech obróbek na wspólnej skali log,
  kc1 na tle wszystkich materiałów, profil grupy, źródła z numerami) i przejście do kalkulatora.
  Wybór zapisuje się w adresie (?m=c45), więc da się go podlinkować. Dane: src/lib/materialy.ts.
  Źródła (skrót, adres) przychodzą z serwera jako props — rejestr źródeł nie trafia do paczki klienta.
*/
import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { GRUPY, GRUPY_OPIS, MATERIALY, OBROBKI, vcOf, vcStart, zrodlaMaterialu, type Grupa, type Material, type Obrobka, type Zdanie } from "@/lib/materialy";

export type ZrodloSkrot = { short: string; url?: string };
type Sort = "nazwa" | "kc1" | Obrobka;

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ł/g, "l");
const fmt = (v: number) => String(v).replace(".", ",");
/** Skala logarytmiczna 10–1000 m/min → 0–100% (aluminium i Inconel na jednej osi). */
const LOG = (v: number) => Math.min(100, Math.max(0, ((Math.log10(v) - 1) / 2) * 100));
const TICKS = [10, 30, 100, 300, 1000];
const KC_MAX = 5000;

function Dot({ g }: { g: Grupa }) {
  return <span className="mt-dot" data-g={g} aria-hidden />;
}

export default function WyborMaterialu({ zrodla }: { zrodla: Record<string, ZrodloSkrot> }) {
  const [grupa, setGrupa] = useState<Grupa | null>(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ k: Sort; dir: 1 | -1 }>({ k: "nazwa", dir: 1 });
  const [sel, setSel] = useState(MATERIALY[0].id);
  const cardRef = useRef<HTMLElement>(null);
  const qId = useId();

  // ?m=<id> w adresie — wybór do podlinkowania
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("m");
    if (m && MATERIALY.some((x) => x.id === m)) setSel(m);
  }, []);

  const pick = (id: string) => {
    setSel(id);
    const u = new URL(window.location.href);
    u.searchParams.set("m", id);
    window.history.replaceState(null, "", u);
    // w wąskiej kolumnie karta jest nad listą — przewiń do niej, gdy jej góra jest poza ekranem
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (cardRef.current && (top < 0 || top > window.innerHeight * 0.5)) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cardRef.current.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    }
  };

  const lista = useMemo(() => {
    const t = norm(q.trim());
    const order = (m: Material) => MATERIALY.indexOf(m);
    const val = (m: Material): number => (sort.k === "nazwa" ? order(m) : sort.k === "kc1" ? m.kc1 : vcStart(m, sort.k));
    return MATERIALY
      .filter((m) => !grupa || m.group === grupa)
      .filter((m) => !t || norm(`${m.name} ${m.stan} ${GRUPY_OPIS[m.group].nazwa}`).includes(t))
      .sort((a, b) => (val(a) - val(b)) * sort.dir);
  }, [grupa, q, sort]);

  const m = MATERIALY.find((x) => x.id === sel)!;
  const g = GRUPY_OPIS[m.group];
  const ids = zrodlaMaterialu(m);
  const ref = (src: string[]) => src.map((s) => ids.indexOf(s) + 1).filter((n) => n > 0).sort((a, b) => a - b);
  const Ref = ({ z }: { z?: Zdanie | null }) => (z ? <sup className="mt-ref">{ref(z.src).join(",")}</sup> : null);
  const nGr = (x: Grupa) => MATERIALY.filter((y) => y.group === x).length;

  const th = (k: Sort, label: string, cls = "") => {
    const on = sort.k === k;
    return (
      <th scope="col" className={cls} aria-sort={on ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
        <button type="button" onClick={() => setSort({ k, dir: on ? (-sort.dir as 1 | -1) : k === "nazwa" ? 1 : -1 })}>
          {label}<span aria-hidden className="mt-sort">{on ? (sort.dir === 1 ? "▲" : "▼") : ""}</span>
        </button>
      </th>
    );
  };

  return (
    <section className="mt-wyb" aria-label="Wybór materiału obrabianego">
      <div className="mt-tools">
        <div className="mt-filters" role="group" aria-label="Grupa materiałowa ISO 513">
          <button type="button" className="pill-f" aria-pressed={!grupa} onClick={() => setGrupa(null)}>Wszystkie <small>{MATERIALY.length}</small></button>
          {GRUPY.map((x) => (
            <button key={x} type="button" className="pill-f" aria-pressed={grupa === x} title={GRUPY_OPIS[x].nazwa} onClick={() => setGrupa(grupa === x ? null : x)}>
              <Dot g={x} />{x} <small>{nGr(x)}</small>
            </button>
          ))}
        </div>
        <div className="tech-search-box mt-search">
          <Search aria-hidden />
          <label htmlFor={qId} className="sr-only">Szukaj materiału</label>
          <input id={qId} type="search" value={q} placeholder="Szukaj, np. C45, 316L, tytan…" autoComplete="off" onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      <div className="mt-grid">
        <article ref={cardRef} className="mt-card" aria-live="polite" aria-labelledby="mt-card-h">
          <header className="mt-card-head">
            <span className="mt-chip"><Dot g={m.group} />{m.group} · {g.nazwa}</span>
            <h3 id="mt-card-h">{m.name}</h3>
            <p className="mt-meta">{m.stan} · {m.twardosc} · grupa ISCAR {m.iscar}<sup className="mt-ref">{ref(["iscar-grupy-materialow"]).join(",")}</sup></p>
          </header>

          <div className="mt-sec">
            <h4>Prędkość skrawania na start</h4>
            <ul className="mt-vc">
              {OBROBKI.map((o) => {
                const z = m.vc[o.k], [a, b] = vcOf(m, o.k), s = vcStart(m, o.k);
                return (
                  <li key={o.k}>
                    <span className="mt-vc-l">{o.label}</span>
                    {z.src ? (
                      <>
                        <span className="mt-vc-v"><b>{s}</b> m/min <span className="mt-mut">({a}–{b})</span></span>
                        <span className="mt-bar" role="img" aria-label={`${o.label}: Vc ${a}–${b} m/min, na start ${s} m/min`}>
                          <span className="mt-bar-r" style={{ left: `${LOG(a)}%`, width: `${LOG(b) - LOG(a)}%` }} />
                          <span className="mt-bar-s" style={{ left: `${LOG(s)}%` }} />
                        </span>
                        <span className="mt-vc-n">{z.narz}<sup className="mt-ref">{ref([z.src]).join(",")}</sup></span>
                      </>
                    ) : (
                      <span className="mt-vc-none">brak danych w źródle — {z.narz}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-axis" aria-hidden>
              {TICKS.map((t) => <span key={t} style={{ left: `${LOG(t)}%` }}>{t}</span>)}
            </div>
            <p className="mt-note">Skala logarytmiczna. Na start środek zakresu (zalecenie ISCAR dla wierteł IC908, przyjęte też dla frezowania i toczenia).</p>
          </div>

          <div className="mt-sec">
            <h4>Właściwa siła skrawania kc1</h4>
            <p className="mt-kc"><b>{m.kc1}</b> N/mm²{m.mc ? <> · mc {fmt(m.mc)}</> : null}</p>
            <span className="mt-bar mt-bar-kc" role="img" aria-label={`kc1 ${m.kc1} N/mm² na tle pozostałych materiałów (${Math.min(...MATERIALY.map((x) => x.kc1))}–${Math.max(...MATERIALY.map((x) => x.kc1))} N/mm²)`}>
              {MATERIALY.map((x) => <span key={x.id} className="mt-kc-t" style={{ left: `${(x.kc1 / KC_MAX) * 100}%` }} />)}
              <span className="mt-bar-s" style={{ left: `${(m.kc1 / KC_MAX) * 100}%` }} />
            </span>
            <div className="mt-axis" aria-hidden>{[0, 1000, 2000, 3000, 4000, 5000].map((t) => <span key={t} style={{ left: `${(t / KC_MAX) * 100}%` }}>{t}</span>)}</div>
          </div>

          <div className="mt-sec">
            <h4>Profil skrawania grupy {m.group}</h4>
            <dl className="mt-prof">
              {([["Grupa", g.zakres], ["Wiór", g.wior], ["Zużycie", g.zuzycie], ["Ostrze", g.ostrze], ["Chłodzenie", g.chlodzenie]] as const).map(([k, z]) =>
                z ? <div key={k}><dt>{k}</dt><dd>{z.t}<Ref z={z} /></dd></div> : null)}
            </dl>
            {(m.uwaga || m.note) && (
              <p className="mt-uwaga">{m.uwaga ? <>{m.uwaga.t}<Ref z={m.uwaga} /></> : null}{m.uwaga && m.note ? " " : null}{m.note}</p>
            )}
          </div>

          <ol className="mt-src" aria-label="Źródła karty">
            {ids.map((id) => {
              const s = zrodla[id];
              return <li key={id}>{s?.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.short}</a> : (s?.short ?? id)}</li>;
            })}
          </ol>

          <div className="mt-act">
            <Link className="btn" href={`/kalkulator?mat=${m.id}`}>Policz w kalkulatorze</Link>
            <a className="btn ghost" href={`#grupa-${m.group.toLowerCase()}`}>Opis grupy {m.group}</a>
          </div>
        </article>

        <div className="mt-list">
          <table className="mt-tbl">
            <caption className="sr-only">Materiały obrabiane — Vc na start [m/min] i kc1 [N/mm²]</caption>
            <thead>
              <tr>
                {th("nazwa", "Materiał")}
                {th("kc1", "kc1", "mt-num")}
                {th("frez", "Frez.", "mt-num")}
                {th("tocz", "Tocz.", "mt-num")}
                {th("wierc", "Wierc.", "mt-num")}
              </tr>
            </thead>
            <tbody>
              {lista.map((x) => (
                <tr key={x.id} className={x.id === sel ? "is-sel" : undefined} onClick={() => pick(x.id)}>
                  <th scope="row">
                    <button type="button" aria-pressed={x.id === sel} onClick={(e) => { e.stopPropagation(); pick(x.id); }}>
                      <Dot g={x.group} /><span className="mt-g">{x.group}</span>
                      <span className="mt-name"><b>{x.name}</b><small>{x.stan}</small></span>
                    </button>
                  </th>
                  <td className="mt-num" data-l="kc1">{x.kc1}</td>
                  {OBROBKI.map((o) => <td key={o.k} className="mt-num" data-l={o.label}>{x.vc[o.k].src ? vcStart(x, o.k) : "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {!lista.length && <p className="mt-empty">Brak materiałów dla tej frazy.</p>}
          <p className="mt-note">Wartości w tabeli: Vc na start (środek zakresu) [m/min] i kc1 [N/mm²]. Kliknij wiersz, aby otworzyć kartę.</p>
        </div>
      </div>
    </section>
  );
}
