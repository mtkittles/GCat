"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  GA_ID, odczytajZgode, otworzUstawieniaZgody, usunCiasteczkaGA, zapiszZgode,
  ZDARZENIE_USTAWIENIA, ZDARZENIE_ZGODA, ZGODA_KLUCZ,
} from "@/lib/zgoda";

/* Zapisana decyzja jako zewnętrzny magazyn: surowy tekst z localStorage (null = brak); na serwerze undefined. */
function subskrybuj(cb: () => void) {
  window.addEventListener(ZDARZENIE_ZGODA, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(ZDARZENIE_ZGODA, cb); window.removeEventListener("storage", cb); };
}
const migawka = () => { try { return localStorage.getItem(ZGODA_KLUCZ); } catch { return null; } };

/*
  Baner zgody na ciasteczka analityczne + wczytanie Google Analytics 4 dopiero po zgodzie (opis: src/lib/zgoda.ts).
  „Akceptuj” i „Odrzuć” mają ten sam wygląd i tę samą wagę; zamknięcie panelu bez wyboru niczego nie włącza.
*/

type Gtag = (...a: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

function wczytajGA() {
  if (!GA_ID || document.querySelector("script[data-gcat-ga]")) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.dataLayer = window.dataLayer || [];
  // gtag musi wkładać do dataLayer obiekt `arguments` (tak działa fragment Google)
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  const g = window.gtag;
  g("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
  g("consent", "update", { analytics_storage: "granted" });
  g("js", new Date());
  // odsłony przy zmianie adresu bez przeładowania zlicza „Pomiar zaawansowany” GA4 (zdarzenia historii przeglądarki)
  g("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  s.dataset.gcatGa = "1";
  document.head.appendChild(s);
}

function wylaczGA() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  usunCiasteczkaGA();
}

export default function Zgoda() {
  const raw = useSyncExternalStore(subskrybuj, migawka, () => undefined);
  const zgoda = useMemo(() => (raw === undefined ? undefined : odczytajZgode(undefined, raw)), [raw]);
  const [ustawienia, setUstawienia] = useState(false);
  const [stat, setStat] = useState(false);
  const id = useId();
  const zgodaNaStat = zgoda?.analityka === true;

  useEffect(() => { if (GA_ID && zgodaNaStat) wczytajGA(); }, [zgodaNaStat]);

  useEffect(() => {
    if (!GA_ID) return;
    const otworz = () => { setStat(odczytajZgode()?.analityka ?? false); setUstawienia(true); };
    window.addEventListener(ZDARZENIE_USTAWIENIA, otworz);
    return () => window.removeEventListener(ZDARZENIE_USTAWIENIA, otworz);
  }, []);

  if (!GA_ID || zgoda === undefined) return null;
  if (zgoda !== null && !ustawienia) return null;

  const decyzja = (analityka: boolean) => {
    const poprzednio = zgoda?.analityka;
    zapiszZgode(analityka);          // zdarzenie odświeża `raw`; GA wczytuje efekt wyżej
    setUstawienia(false);
    if (!analityka && poprzednio) wylaczGA();
  };

  return (
    <section className="zgoda" role="region" aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`} className="zgoda-t">Ciasteczka</h2>
      {ustawienia ? (
        <form className="zgoda-form" onSubmit={(e) => { e.preventDefault(); decyzja(stat); }}>
          <label className="zgoda-opcja">
            <input type="checkbox" role="switch" className="prz" checked disabled />
            <span><b>Niezbędne</b> — pamięć przeglądarki na postęp, programy i ustawienia. Zawsze włączone.</span>
          </label>
          <label className="zgoda-opcja">
            <input type="checkbox" role="switch" className="prz" checked={stat} onChange={(e) => setStat(e.target.checked)} />
            <span><b>Statystyki (Google Analytics)</b> — ciasteczka _ga, liczenie odwiedzin i ścieżek po stronie. Bez reklam.</span>
          </label>
          <div className="zgoda-btns">
            <button type="submit" className="btn">Zapisz wybór</button>
            {zgoda !== null && <button type="button" className="btn plain" onClick={() => setUstawienia(false)}>Anuluj</button>}
          </div>
        </form>
      ) : (
        <>
          <p className="zgoda-p">
            Za Twoją zgodą liczymy odwiedziny przez Google Analytics (ciasteczka _ga), żeby wiedzieć, które materiały poprawić.
            Bez zgody strona działa tak samo. Szczegóły: <Link href="/polityka-prywatnosci#ciasteczka">polityka prywatności</Link>.
          </p>
          <div className="zgoda-btns">
            <button type="button" className="btn" onClick={() => decyzja(false)}>Odrzuć</button>
            <button type="button" className="btn" onClick={() => decyzja(true)}>Akceptuj</button>
            <button type="button" className="btn plain" onClick={() => { setStat(false); setUstawienia(true); }}>Ustawienia</button>
          </div>
        </>
      )}
    </section>
  );
}

/** Link w stopce: ponowne otwarcie ustawień (wycofanie zgody). Bez GA — nic. */
export function ZgodaLink({ className = "text-muted" }: { className?: string }) {
  if (!GA_ID) return null;
  return <button type="button" className={`uw-link ${className}`} onClick={otworzUstawieniaZgody}>Ustawienia ciasteczek</button>;
}
