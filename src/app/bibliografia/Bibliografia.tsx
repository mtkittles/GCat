"use client";
import { ChevronDown, Search, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useEditMode } from "@/components/edycja/EditMode";
import EmptyState from "@/components/ui/EmptyState";
import { czyKopia, filtrujBib, MIEJSCA, MIEJSCE_NAZWA, RODZAJ_NAZWA, RODZAJE, type CytatBib, type DaneBib, type FiltrBib, type Kolejnosc, type PozycjaBib, type RodzajMiejsca, type RodzajZrodla } from "@/lib/bibliografia-typy";
import { useAdmin } from "@/lib/edytor/admin";
import { pl } from "@/lib/plural";

/*
  Bibliografia (audyt, paczka 7b): wyszukiwarka, rodzaj źródła i dział, który je cytuje. Filtry żyją w adresie (?q=&rodzaj=&dzial=&sort=),
  pozycja ma kotwicę #id, do której prowadzą listy źródeł pod artykułami. Wszystkie pozycje są w HTML; od PORCJA w górę ukryte do
  „Pokaż więcej”, bo 581 wierszy naraz to na telefonie kilkadziesiąt ekranów.
*/
const PORCJA = 40;
const Redakcja = dynamic(() => import("./Redakcja"), { ssr: false });

const EVENT = "gcat:bib";
const sluchaj = (cb: () => void) => { window.addEventListener("popstate", cb); window.addEventListener(EVENT, cb); return () => { window.removeEventListener("popstate", cb); window.removeEventListener(EVENT, cb); }; };
function zapisz(zm: Record<string, string>) {
  const p = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(zm)) if (v) p.set(k, v); else p.delete(k);
  // Safari ogranicza liczbę zmian adresu na minutę: przy szybkim pisaniu pomijamy zapis, filtr i tak działa
  try { window.history.replaceState(null, "", `${window.location.pathname}${p.size ? `?${p}` : ""}`); } catch { /* limit przeglądarki */ }
  window.dispatchEvent(new Event(EVENT));
}
const zHasha = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

let cytaty: Promise<Record<string, CytatBib[]>> | null = null;
const wezCytaty = () => (cytaty ??= fetch("/bibliografia/cytowania").then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).catch((e) => { cytaty = null; throw e; }));

const strony = (n: number) => pl(n, "strona", "strony", "stron");

function Pozycja({ z, miejsca, ukryta, otwarta }: { z: PozycjaBib; miejsca: DaneBib["miejsca"]; ukryta: boolean; otwarta: boolean }) {
  const [co, setCo] = useState<CytatBib[] | null>(null);
  const wczytaj = (e: React.SyntheticEvent<HTMLDetailsElement>) => { if (e.currentTarget.open && !co) wezCytaty().then((c) => setCo(c[z.id] ?? []), () => {}); };
  return (
    <li id={z.id} className="bib-poz" hidden={ukryta}>
      <p className="bib-naz"><b>{z.s}</b><span className="bib-rodz">{RODZAJ_NAZWA[z.r]}</span></p>
      <p className="bib-dok">{z.d}</p>
      {(z.c || z.n) && <p className="bib-uw">{[z.c, z.n].filter(Boolean).join(". ").replace("..", ".")}</p>}
      <details className="bib-cyt" onToggle={wczytaj} open={otwarta || undefined}>
        <summary><span>Cytuje {strony(z.m.length)}</span><ChevronDown aria-hidden /></summary>
        {/* spis stron ukrytych pozycji powstaje dopiero po ich pokazaniu: bez tego HTML jest o połowę cięższy */}
        {!ukryta && <div className="bib-miejsca">
          {MIEJSCA.map((k) => { const l = z.m.filter((i) => miejsca[i].k === k); return l.length > 0 && (
            <div key={k} className="bib-dzial">
              <span className="bib-gdzie">{MIEJSCE_NAZWA[k]}</span>
              <ul>
                {l.map((i) => (
                  <li key={i}>
                    <Link href={miejsca[i].href} prefetch={false}>{miejsca[i].t}</Link>
                    {co?.filter((c) => c[0] === i).map((c) => <span key={c[1]} className="bib-co">{c[1]}{c[2] ? ` (${c[2]})` : ""}</span>)}
                  </li>
                ))}
              </ul>
            </div>
          ); })}
        </div>}
      </details>
      {z.u && <a className="bib-otw" href={z.u} target="_blank" rel="noopener noreferrer">{czyKopia(z.u) ? "Kopia w Internet Archive ↗" : "Otwórz źródło ↗"}{z.w && <small> dostęp {z.w}</small>}</a>}
    </li>
  );
}

export default function Bibliografia({ dane }: { dane: DaneBib }) {
  const adres = new URLSearchParams(useSyncExternalStore(sluchaj, () => window.location.search, () => ""));
  const hash = useSyncExternalStore(zHasha, () => { try { return decodeURIComponent(window.location.hash.slice(1)); } catch { return ""; } }, () => "");
  const [wpis, setWpis] = useState<string | null>(null);
  const [ile, setIle] = useState(PORCJA);
  const [doOtwarcia, setDoOtwarcia] = useState(false);
  const edycja = useEditMode(), admin = useAdmin();
  const lista = useRef<HTMLUListElement>(null);
  const q = wpis ?? adres.get("q") ?? "";
  const rodzaj = RODZAJE.find((r) => r === adres.get("rodzaj")) ?? "", miejsce = MIEJSCA.find((m) => m === adres.get("dzial")) ?? "";
  const kolejnosc: Kolejnosc = adres.get("sort") === "nazwa" ? "nazwa" : "cytowania";
  const f: FiltrBib = useMemo(() => ({ q, rodzaj, miejsce, kolejnosc }), [q, rodzaj, miejsce, kolejnosc]);
  const wynik = useMemo(() => filtrujBib(dane, f), [dane, f]);
  const naRodzaj = useMemo(() => { const n: Partial<Record<RodzajZrodla, number>> = {}; for (const z of filtrujBib(dane, { ...f, rodzaj: "" })) n[z.r] = (n[z.r] ?? 0) + 1; return n; }, [dane, f]);
  const naDzial = useMemo(() => { const n: Partial<Record<RodzajMiejsca, number>> = {}; for (const z of filtrujBib(dane, { ...f, miejsce: "" })) for (const k of new Set(z.m.map((i) => dane.miejsca[i].k))) n[k] = (n[k] ?? 0) + 1; return n; }, [dane, f]);
  const wszystkie = Object.values(naRodzaj).reduce((a, b) => a + b, 0);
  const zmien = (zm: Record<string, string>) => { setIle(PORCJA); zapisz(zm); };

  // zapis zapytania w adresie dopiero po przerwie w pisaniu
  useEffect(() => { if (wpis === null) return; const t = window.setTimeout(() => zapisz({ q: wpis.trim() }), 500); return () => window.clearTimeout(t); }, [wpis]);

  // wejście z listy źródeł pod artykułem: pozycja z kotwicy zawsze widoczna i rozwinięta
  const cel = hash && wynik.some((z) => z.id === hash) ? hash : "";
  useEffect(() => { if (cel) document.getElementById(cel)?.scrollIntoView({ block: "center", behavior: "instant" }); }, [cel]);

  const pokaz = Math.min(ile, wynik.length);
  const wiecej = () => { const pierwszy = pokaz; setIle((n) => n + PORCJA); requestAnimationFrame(() => lista.current?.children[pierwszy]?.querySelector<HTMLElement>("summary")?.focus({ preventScroll: true })); };
  const czysto = !q.trim() && !rodzaj && !miejsce;

  return (
    <>
      <noscript><style>{".bib-poz[hidden]{display:grid!important}.bib-pasek,.bib-wiecej{display:none!important}"}</style></noscript>
      <div className="bib-pasek">
        <label className="kc-search">
          <Search aria-hidden />
          <input type="text" inputMode="search" aria-label="Szukaj w bibliografii" placeholder="Szukaj: autor, norma, temat…" value={q} onChange={(e) => { setIle(PORCJA); setWpis(e.target.value); }} />
          {q && <button type="button" className="kc-clear" aria-label="Wyczyść wyszukiwanie" onClick={() => { setIle(PORCJA); setWpis(""); }}><X aria-hidden /></button>}
        </label>
        <div className="bib-rodzaje" role="group" aria-label="Rodzaj źródła">
          {edycja && admin === "yes" && <button type="button" className="pill-f is-red" aria-pressed={doOtwarcia} onClick={() => setDoOtwarcia((x) => !x)}>Do otwarcia</button>}
          <button type="button" className="pill-f" aria-pressed={!rodzaj && !doOtwarcia} onClick={() => { setDoOtwarcia(false); zmien({ rodzaj: "" }); }}>Wszystkie <small>{wszystkie}</small></button>
          {RODZAJE.map((r) => <button key={r} type="button" className="pill-f" aria-pressed={rodzaj === r && !doOtwarcia} disabled={!naRodzaj[r] && rodzaj !== r} onClick={() => { setDoOtwarcia(false); zmien({ rodzaj: rodzaj === r ? "" : r }); }}>{RODZAJ_NAZWA[r]} <small>{naRodzaj[r] ?? 0}</small></button>)}
        </div>
      </div>
      {doOtwarcia ? <Redakcja dane={dane} filtr={f} /> : (
        <>
          <div className="tech-filters" role="group" aria-label="Dział i kolejność">
            <label className="tech-sel"><span>Cytowane w dziale</span>
              <select value={miejsce} onChange={(e) => zmien({ dzial: e.target.value })}>
                <option value="">każdym</option>
                {MIEJSCA.map((m) => <option key={m} value={m} disabled={!naDzial[m] && miejsce !== m}>{MIEJSCE_NAZWA[m]} ({naDzial[m] ?? 0})</option>)}
              </select>
            </label>
            <label className="tech-sel"><span>Kolejność</span>
              <select value={kolejnosc} onChange={(e) => zmien({ sort: e.target.value === "nazwa" ? "nazwa" : "" })}>
                <option value="cytowania">liczba cytowań</option><option value="nazwa">alfabetycznie</option>
              </select>
            </label>
            {!czysto && <button type="button" className="tech-sel-clear" onClick={() => { setWpis(""); zmien({ q: "", rodzaj: "", dzial: "" }); }}>Wyczyść</button>}
            <p className="tech-ile" role="status">{czysto ? `Wyświetlono ${pokaz} z ${wynik.length}` : `Znaleziono: ${wynik.length}`}</p>
          </div>
          {wynik.length === 0
            ? <EmptyState title="Nie ma takiego źródła">Spróbuj nazwiska autora, numeru normy albo tematu, na przykład „gwint”.</EmptyState>
            : <ul className="bib-lista" ref={lista}>{wynik.map((z, i) => <Pozycja key={z.id} z={z} miejsca={dane.miejsca} ukryta={i >= ile && z.id !== cel} otwarta={z.id === cel} />)}</ul>}
          {ile < wynik.length && <button type="button" className="btn ghost bib-wiecej" onClick={wiecej}>Pokaż więcej ({wynik.length - ile})</button>}
        </>
      )}
    </>
  );
}
