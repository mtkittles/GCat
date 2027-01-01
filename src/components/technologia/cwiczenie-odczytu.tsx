"use client";

import { useRef, type PointerEvent as RPE, type ReactNode } from "react";
import { chwyt } from "@/lib/ui/chwyt";

/*
  Części wspólne grafik Przyrządów pomiarowych (paczki 5a i 5b): przeciąganie elementów rysunku i ćwiczenie z wpisywaniem wyniku.
*/
/** Położenie wskaźnika w jednostkach rysunku. */
export function wRys(e: RPE<Element>): [number, number] {
  const svg = (e.target as SVGElement).ownerSVGElement!, p = svg.createSVGPoint();
  p.x = e.clientX; p.y = e.clientY;
  const q = p.matrixTransform(svg.getScreenCTM()!.inverse());
  return [q.x, q.y];
}
/** Pole do przeciągania: `rusz` dostaje przesunięcie od chwycenia i wartość z chwili chwycenia. */
export function Lapka({ x, y, w, h, start, rusz, pion }: { x: number; y: number; w: number; h: number; start: number; rusz: (dx: number, dy: number, v0: number) => void; pion?: boolean }) {
  const d = useRef<[number, number, number] | null>(null);
  return <rect ref={chwyt} x={x} y={y} width={w} height={h} className={pion ? "prz-lapka is-pion" : "prz-lapka"}
    onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); d.current = [...wRys(e), start]; }}
    onPointerMove={(e) => { if (!d.current) return; const [px, py] = wRys(e); rusz(px - d.current[0], py - d.current[1], d.current[2]); }}
    onPointerUp={() => { d.current = null; }} onPointerCancel={() => { d.current = null; }} />;
}
/** Pole do przeciągania w dwóch kierunkach naraz: `rusz` dostaje przesunięcie od chwycenia i położenie z chwili chwycenia. */
export function LapkaXY({ x, y, w, h, start, rusz }: { x: number; y: number; w: number; h: number; start: readonly [number, number]; rusz: (dx: number, dy: number, p0: readonly [number, number]) => void }) {
  const d = useRef<{ w: [number, number]; p: readonly [number, number] } | null>(null);
  return <rect ref={chwyt} x={x} y={y} width={w} height={h} className="prz-lapka is-obrot"
    onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); d.current = { w: wRys(e), p: start }; }}
    onPointerMove={(e) => { const o = d.current; if (!o) return; const [px, py] = wRys(e); rusz(px - o.w[0], py - o.w[1], o.p); }}
    onPointerUp={() => { d.current = null; }} onPointerCancel={() => { d.current = null; }} />;
}
/** Pole do obracania wskazówki: `rusz` dostaje kąt od chwycenia w stopniach, także ponad jeden obrót, i wartość z chwili chwycenia. */
export function LapkaObrotu({ cx, cy, r, start, rusz }: { cx: number; cy: number; r: number; start: number; rusz: (kat: number, v0: number) => void }) {
  const d = useRef<{ a: number; suma: number; v0: number } | null>(null);
  const kat = (e: RPE<Element>) => { const [x, y] = wRys(e); return (Math.atan2(y - cy, x - cx) * 180) / Math.PI; };
  return <circle ref={chwyt} cx={cx} cy={cy} r={r} className="prz-lapka is-obrot"
    onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); d.current = { a: kat(e), suma: 0, v0: start }; }}
    onPointerMove={(e) => { const o = d.current; if (!o) return; const a = kat(e); o.suma += ((a - o.a + 540) % 360) - 180; o.a = a; rusz(o.suma, o.v0); }}
    onPointerUp={() => { d.current = null; }} onPointerCancel={() => { d.current = null; }} />;
}

/* ── ćwiczenie: losowa wartość, wpisany wynik, ocena z podpowiedzią ── */
export interface Cwicz<P extends string> { v: number; txt: string; ocena: P | "ok" | null; pokaz: boolean; dobrze: number; razem: number }
export const noweCwicz = <P extends string>(v: number, dobrze = 0, razem = 0): Cwicz<P> => ({ v, txt: "", ocena: null, pokaz: false, dobrze, razem });
export const pokazane = <P extends string>(c: Cwicz<P>) => c.ocena === "ok" || c.pokaz;

export function PoleCwiczenia<P extends string>({ id, c, set, ocen, wynik, etykieta = "Twój odczyt [mm]", dalej = "Następny odczyt", licznik = "Dobre odczyty", znak = false, nastepny, koniec, opis, rada }: {
  id: string; c: Cwicz<P>; set: (c: Cwicz<P>) => void; ocen: (txt: string) => P | "ok"; wynik: string; etykieta?: string; dalej?: string; licznik?: string;
  /** wynik może być ujemny: klawiatura telefonu z minusem */
  znak?: boolean; nastepny: () => void; koniec: () => void; opis: ReactNode; rada: Record<P, string>;
}) {
  const po = pokazane(c);
  const sprawdz = () => { const o = ocen(c.txt); set({ ...c, ocena: o, ...(o === "ok" ? { dobrze: c.dobrze + 1 } : {}) }); };
  return (
    <form className="prz-cw" onSubmit={(e) => { e.preventDefault(); if (po) nastepny(); else sprawdz(); }}>
      <div className="ws-row rz-pole"><label htmlFor={`${id}o`}>{etykieta}</label>
        <input id={`${id}o`} inputMode={znak ? "text" : "decimal"} autoComplete="off" value={c.txt} readOnly={po} aria-invalid={!po && c.ocena !== null} aria-describedby={`${id}w`} onChange={(e) => set({ ...c, txt: e.target.value, ocena: null })} /></div>
      <p id={`${id}w`} className="mz-wyj" aria-live="polite">{po ? <><b>{c.ocena === "ok" ? "Dobrze. " : `Wynik: ${wynik} mm. `}</b>{opis}</> : c.ocena ? <><b>Jeszcze nie. </b>{rada[c.ocena as P]}</> : ""}</p>
      <div className="ia-akcje">
        {po ? <button key="n" type="submit" className="ia-play">{dalej}</button> : <><button key="s" type="submit" className="ia-play" disabled={!c.txt.trim()}>Sprawdź</button>
          <button key="p" type="button" className="ia-play" onClick={() => set({ ...c, pokaz: true })}>Pokaż wynik</button></>}
        <button key="k" type="button" className="ia-play" onClick={koniec}>Zakończ ćwiczenie</button>
      </div>
      {c.razem > 0 && <p className="rz-pomoc">{licznik}: {c.dobrze} z {c.razem + (po ? 1 : 0)}</p>}
    </form>
  );
}
