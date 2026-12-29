"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { filtrujBib, type DaneBib, type FiltrBib } from "@/lib/bibliografia-typy";
import type { DoOtwarcia } from "@/lib/bibliografia-redakcja";
import { api, ApiError, loginGithub } from "@/lib/edytor/client";
import { joinFile, splitFile } from "@/lib/edytor/plik";
import { dzis } from "@/lib/odcisk";
import { pl } from "@/lib/plural";

/*
  „Do otwarcia” (decyzja Łukasza 2026-12-29): źródła, których treść znamy tylko z fragmentów w wyszukiwarce, z opisu albo bez notatki.
  Widzi je tylko właściciel w trybie edycji; lista i notatki idą z API po sprawdzeniu konta. Zaznaczone trafiają jednym zapisem do
  content/zrodla-otwarte.yaml i znikają z listy.
*/
const PLIK = "content/zrodla-otwarte.yaml";
const POWOD: Record<DoOtwarcia["powod"], string> = {
  zniklo: "Strona zniknęła", fragmenty: "Znane z fragmentów w wyszukiwarce", opis: "Czytany tylko opis albo streszczenie", brak: "Brak notatki, skąd znamy treść",
};
type Stan = { k: "czeka" } | { k: "zapis" } | { k: "info"; t: string } | { k: "blad"; t: string; login?: boolean };

export default function Redakcja({ dane, filtr }: { dane: DaneBib; filtr: FiltrBib }) {
  const [lista, setLista] = useState<DoOtwarcia[] | null>(null);
  const [otwarte, setOtwarte] = useState<Set<string>>(new Set());
  const [zazn, setZazn] = useState<Set<string>>(new Set());
  const [powod, setPowod] = useState<DoOtwarcia["powod"] | "">("");
  const [proba, setProba] = useState(0);
  const [stan, setStan] = useState<Stan>({ k: "czeka" });
  useEffect(() => {
    let zywy = true;
    Promise.all([api.zrodla(), api.plik(PLIK)]).then(([z, f]) => { if (!zywy) return; setLista(z); setOtwarte(new Set(Object.keys(splitFile(f.text, "yaml").data))); setStan({ k: "czeka" }); },
      (e) => { if (zywy) setStan({ k: "blad", t: e instanceof Error ? e.message : String(e), login: e instanceof ApiError && !!e.data.login }); });
    return () => { zywy = false; };
  }, [proba]);

  const zostalo = useMemo(() => new Map((lista ?? []).filter((x) => !otwarte.has(x.id)).map((x) => [x.id, x])), [lista, otwarte]);
  const wynik = filtrujBib(dane, filtr).filter((z) => { const x = zostalo.get(z.id); return x && (!powod || x.powod === powod); });
  const ile = (p: DoOtwarcia["powod"]) => [...zostalo.values()].filter((x) => x.powod === p).length;
  const przelacz = (id: string) => setZazn((s) => { const n = new Set(s); if (!n.delete(id)) n.add(id); return n; });
  const zapisz = async () => {
    setStan({ k: "zapis" });
    try {
      const f = await api.plik(PLIK), p = splitFile(f.text, "yaml"), d = dzis();
      const nowe = Object.fromEntries([...zazn].filter((id) => !(id in p.data)).map((id) => [id, d]));
      // pusty plik ma tylko komentarz: dopisanie na końcu zostawia go na miejscu
      const text = Object.keys(p.data).length ? joinFile(p, { ...p.data, ...nowe }) : f.text.replace(/\n*$/, "\n") + joinFile(splitFile("", "yaml"), nowe);
      await api.zapisz([{ path: PLIK, text }], `Źródła otwarte: ${zazn.size}`, { [PLIK]: f.sha });
      setOtwarte((o) => new Set([...o, ...zazn])); setStan({ k: "info", t: `Zapisane: ${pl(zazn.size, "źródło", "źródła", "źródeł")}.` }); setZazn(new Set());
    } catch (e) { setStan({ k: "blad", t: e instanceof Error ? e.message : String(e), login: e instanceof ApiError && !!e.data.login }); }
  };

  return (
    <section className="bib-red" aria-labelledby="bib-red-t">
      <h2 id="bib-red-t">Do otwarcia{lista && <small> {zostalo.size}</small>}</h2>
      <p className="bib-red-op">Otwórz dokument i sprawdź, czy potwierdza zdania ze stron, które go cytują. Zaznacz te, które się zgadzają. Listę widzisz tylko Ty.</p>
      {lista && (
        <div className="bib-rodzaje" role="group" aria-label="Powód">
          {(["", "zniklo", "fragmenty", "opis", "brak"] as const).map((p) => <button key={p} type="button" className="pill-f" aria-pressed={powod === p} onClick={() => setPowod(p)}>{p ? POWOD[p] : "Wszystkie"} <small>{p ? ile(p) : zostalo.size}</small></button>)}
        </div>
      )}
      <p role="status" className={stan.k === "blad" ? "spr-blad" : "spr-info"}>{!lista && stan.k === "czeka" ? "Wczytuję listę…" : stan.k === "info" || stan.k === "blad" ? stan.t : ""}</p>
      {stan.k === "blad" && stan.login && <button type="button" className="btn ghost" onClick={async () => { await loginGithub(); setProba((n) => n + 1); }}>Zaloguj przez GitHub</button>}
      <ul className="bib-lista">
        {wynik.map((z) => { const x = zostalo.get(z.id)!; return (
          <li key={z.id} className="bib-poz">
            <p className="bib-naz"><b>{z.s}</b><span className="bib-rodz">{POWOD[x.powod]}</span></p>
            <p className="bib-dok">{z.d}</p>
            {x.dawnyAdres && <p className="bib-uw">Dawny adres: {x.dawnyAdres}. Znajdź nowy albo inne źródło.</p>}
            {x.notatka && <p className="bib-uw">{x.notatka}</p>}
            <p className="bib-uw">Cytuje: {z.m.map((i, n) => <span key={i}>{n > 0 && ", "}<Link href={dane.miejsca[i].href} prefetch={false}>{dane.miejsca[i].t}</Link></span>)}</p>
            <div className="bib-red-ak">
              {z.u && <a className="btn ghost" href={z.u} target="_blank" rel="noopener noreferrer">Otwórz ↗</a>}
              {z.u && <label><input type="checkbox" checked={zazn.has(z.id)} onChange={() => przelacz(z.id)} /> Otwarte, zgadza się</label>}
            </div>
          </li>
        ); })}
      </ul>
      {lista && wynik.length === 0 && <p className="text-muted">Nic nie zostało do otwarcia przy tych filtrach.</p>}
      {zazn.size > 0 && <div className="bib-red-zapis"><button type="button" className="btn" disabled={stan.k === "zapis"} onClick={zapisz}>{stan.k === "zapis" ? "Zapisuję…" : `Zapisz zaznaczone (${zazn.size})`}</button></div>}
    </section>
  );
}
