"use client";
/*
  Numery części na modelu 3D (paczka A): przyciski w miejscu części. Najechanie myszą albo fokus podświetla część
  i pokazuje dymek z nazwą i opisem z listy oznaczeń artykułu; dotknięcie (klik) przypina wybór, drugie odpina.
  Wspólne dla modelu noża (Narzedzie3D) i modeli frezarki (ModelNarzedzia).
*/
import { useEffect, useId, useState } from "react";
import type { OpisCzesci } from "./opisy";

export interface KotwicaNr { nr: number; x: number; y: number; widoczna: boolean }

export default function NumeryCzesci({ kotwice, czesci, szer, onWybor }: {
  kotwice: KotwicaNr[];
  czesci: OpisCzesci[];
  /** szerokość okna modelu — dymek nie wychodzi poza okno */
  szer: number;
  /** wybrana część dla sceny (podświetlenie); null — brak; stabilna funkcja (useCallback) */
  onWybor: (nr: number | null) => void;
}) {
  const [aktywny, setAktywny] = useState<number | null>(null);
  const [przypiety, setPrzypiety] = useState<number | null>(null);
  const wybrany = przypiety ?? aktywny;
  const id = useId();
  useEffect(() => { onWybor(wybrany); }, [wybrany, onWybor]);
  useEffect(() => () => onWybor(null), [onWybor]);
  const k = wybrany ? kotwice.find((q) => q.nr === wybrany && q.widoczna) : undefined;
  const c = wybrany ? czesci[wybrany - 1] : undefined;
  return (
    <div className="n3d-nums">
      {kotwice.filter((q) => q.widoczna && q.nr <= czesci.length).map((q) => (
        <button key={q.nr} type="button" className="n3d-num" style={{ left: q.x, top: q.y }} aria-pressed={przypiety === q.nr}
          aria-label={`${q.nr}. ${czesci[q.nr - 1].nazwa}`} aria-describedby={wybrany === q.nr ? id : undefined}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setAktywny(q.nr); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setAktywny(null); }}
          onFocus={() => setAktywny(q.nr)} onBlur={() => setAktywny(null)}
          onClick={() => setPrzypiety(przypiety === q.nr ? null : q.nr)}>{q.nr}</button>
      ))}
      {k && c && (
        <div id={id} role="tooltip" className="n3d-dymek" style={{ left: Math.min(Math.max(k.x, 130), Math.max(130, szer - 130)), top: k.y + 18 }}>
          <b>{wybrany}. {c.nazwa}</b> {c.opis}
        </div>
      )}
    </div>
  );
}
