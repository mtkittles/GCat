"use client";
/*
  Przewodnik po grupach materiałów obrabianych (dział Materiały, M1b; porządki 2026-11-29 — decyzje Łukasza):
  macierz sześciu grup ISO 513 na górze, przełącznik grup i karta grupy z zakładkami (KartaGrupy).
  Stan w adresie (?g=m&t=narzedzie&m=316), stare kotwice #grupa-x działają. Dane: src/lib/materialy.ts.
  Części: Macierz, KartaGrupy, Tab*.tsx, wspolne.tsx — kolejne paczki dokładają pliki zamiast rozbudowywać ten.
  Źródła (skrót, adres) przychodzą z serwera jako props — rejestr źródeł nie trafia do paczki klienta.
*/
import { useEffect, useState } from "react";
import { GRUPY, GRUPY_OPIS, MATERIALY, type Grupa, type Zakladka } from "@/lib/materialy";
import KartaGrupy from "./KartaGrupy";
import Macierz from "./Macierz";
import { Dot, domyslneMaterialy, isG, isT, type Zrodla } from "./wspolne";

export type { ZrodloSkrot } from "./wspolne";

export default function WyborMaterialu({ zrodla }: { zrodla: Zrodla }) {
  const [g, setG] = useState<Grupa>("P");
  const [tab, setTab] = useState<Zakladka>("opis");
  const [mid, setMid] = useState<Record<Grupa, string>>(domyslneMaterialy);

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
    if (gg || isT(qt)) document.getElementById("wybor")?.scrollIntoView({ block: "start" });
  }, []);

  const sync = (ng: Grupa, nt: Zakladka, nm?: string) => {
    const u = new URL(window.location.href);
    u.hash = "";
    u.searchParams.set("g", ng.toLowerCase());
    u.searchParams.set("t", nt);
    if (nt === "parametry" && nm) u.searchParams.set("m", nm); else u.searchParams.delete("m");
    window.history.replaceState(null, "", u);
  };
  const pickG = (x: Grupa) => { setG(x); sync(x, tab, mid[x]); };
  const pickT = (t: Zakladka) => { setTab(t); sync(g, t, mid[g]); };
  const pickM = (id: string) => { setMid((s) => ({ ...s, [g]: id })); sync(g, "parametry", id); };

  // wyszukiwarka nad zakładkami: nazwa albo numer grupy ISCAR → grupa, materiał i zakładka Parametry
  const [q, setQ] = useState("");
  const qq = q.trim().toLowerCase();
  const traf = qq ? MATERIALY.filter((x) => x.name.toLowerCase().includes(qq) || x.id.includes(qq) || x.stan.toLowerCase().includes(qq)).slice(0, 6) : [];
  const wybierz = (id: string) => {
    const x = MATERIALY.find((y) => y.id === id)!;
    setG(x.group); setMid((s) => ({ ...s, [x.group]: x.id })); setTab("parametry"); sync(x.group, "parametry", x.id); setQ("");
  };
  const wyb = MATERIALY.find((x) => x.id === mid[g])!;

  return (
    <section className="mt-wyb" id="wybor" aria-label="Przewodnik po grupach materiałów obrabianych">
      <Macierz g={g} onPick={pickG} />
      <p className="mt-note">Kliknij grupę w nagłówku albo poniżej. Zakresy policzone z 16 materiałów tej strony (tabele ISCAR).</p>

      <div className="mt-groups" role="group" aria-label="Grupa materiałowa ISO 513">
        {GRUPY.map((x) => (
          <button key={x} type="button" className="pill-f" aria-pressed={x === g} aria-label={`${x} — ${GRUPY_OPIS[x].nazwa}`} onClick={() => pickG(x)}><Dot g={x} />{x}</button>
        ))}
      </div>

      <div className="mt-szuk">
        <label><span>Szukaj materiału</span>
          <input type="search" value={q} placeholder="np. 42CrMo4, Inconel, mosiądz" onChange={(e) => setQ(e.target.value)} />
        </label>
        {qq && (
          <ul className="mt-szuk-l" aria-live="polite">
            {traf.length ? traf.map((x) => <li key={x.id}><button type="button" className="pill-f" onClick={() => wybierz(x.id)}><Dot g={x.group} />{x.group} · {x.name}</button></li>)
              : <li className="mt-note">Brak takiego materiału na tej stronie. Szukaj w katalogu producenta.</li>}
          </ul>
        )}
        <p className="mt-meta mt-wybrany"><b>{wyb.name}</b>: {wyb.stan}, {wyb.twardosc}, grupa ISCAR {wyb.iscar}. Stan i twardość to przykład z tabeli ISCAR; sprawdź je dla swojego półfabrykatu.</p>
      </div>

      <KartaGrupy g={g} tab={tab} onTab={pickT} mid={mid[g]} onPick={pickM} zrodla={zrodla} />
    </section>
  );
}
