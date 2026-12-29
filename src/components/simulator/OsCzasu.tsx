"use client";
/*
  Oś czasu programu zamiast zwykłego suwaka (paczka 3 symulatora, decyzje Łukasza z 2026-12-29): odcinek to jeden zabieg, szerokość to
  czas, kolor to narzędzie. Czerwony znacznik: kolizja, żółty: uwaga. Na /symulator nad paskiem stoi wiersz z bieżącym zabiegiem,
  przejściem do sąsiedniego i listą zabiegów; w lekcjach i zadaniach zostaje sam pasek.
*/
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { Kolizja } from "./kolizje";
import { toolColor } from "./pathView";
import { fmtClock } from "./transport";
import { czasPo, ktoryZabieg, naPasku, zPaska, type OsCzasu as Os } from "./zabiegi";

const SKALA = 1000;
const Strzalka = ({ w }: { w: -1 | 1 }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={w < 0 ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg>;

export default function OsCzasu({ os, progress, skok, kolizje, light, wiersz, narzedzie }: {
  os: Os; progress: number;
  /** ustawia postęp programu [mm drogi] i zatrzymuje odtwarzanie */
  skok: (p: number) => void;
  kolizje: Kolizja[]; light: boolean;
  /** wiersz z nazwą zabiegu i listą */
  wiersz: boolean;
  /** opis narzędzia: słowo T i pełna nazwa */
  narzedzie: (t: number | null) => { t: string; nazwa: string };
}) {
  const [lista, setLista] = useState(false), id = useId(), ref = useRef<HTMLDivElement>(null);
  const { zab, gr } = os, i = ktoryZabieg(os, progress), z = zab[i], x = naPasku(os, progress), s = czasPo(os, progress), kol = (t: number | null) => (zab.length > 1 ? toolColor(t, light) : "var(--accent)"); // przy jednym zabiegu kolor narzędzia nic nie mówi
  useEffect(() => {
    if (!lista) return;
    const poza = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setLista(false); }, esc = (e: KeyboardEvent) => { if (e.key === "Escape") setLista(false); };
    document.addEventListener("pointerdown", poza); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", poza); document.removeEventListener("keydown", esc); };
  }, [lista]);
  const idz = (k: number) => { const c = zab[k]; if (c) skok(k ? c.od + 1e-3 : 0); };
  // wstecz: najpierw na początek bieżącego zabiegu, potem do poprzedniego
  const wstecz = () => idz(z && s - z.t0 > 1.5 ? i : i - 1);
  // ten sam błąd w sąsiednich blokach i znaczniki, które zachodziłyby na siebie: zostaje pierwszy, od niego prowadzi dalej CYCLE START
  const styki = kolizje.filter((k, n) => k.rodzaj !== "ostrze" ? k.stop : kolizje.findIndex((q) => q.rodzaj === "ostrze" && q.line === k.line) === n)
    .map((k) => ({ k, x: naPasku(os, k.od) })).reduce<{ k: Kolizja; x: number }[]>((w, q) => { const p = w[w.length - 1]; if (p && q.x - p.x < 0.025) { if (p.k.level === "warn" && q.k.level === "error") w[w.length - 1] = q; } else w.push(q); return w; }, []);
  return (
    <div className="osc" ref={ref}>
      {wiersz && z && (
        <div className="osc-g">
          <button type="button" className="osc-k" onClick={wstecz} disabled={i === 0 && progress <= 0} aria-label="Poprzedni zabieg" title="Początek zabiegu, potem poprzedni"><Strzalka w={-1} /></button>
          <button type="button" className="osc-op" aria-expanded={lista} aria-controls={id} onClick={() => setLista((v) => !v)} title="Lista zabiegów">
            <i style={{ background: kol(z.tool) }} aria-hidden />
            <span className="osc-nr">{i + 1}/{zab.length}</span>
            <span className="osc-n">{z.nazwa}</span>
            <span className="osc-t"><b>{narzedzie(z.tool).t}</b> {fmtClock(s)}<span> / {fmtClock(os.sekund)}</span></span>
          </button>
          <button type="button" className="osc-k" onClick={() => idz(i + 1)} disabled={i >= zab.length - 1} aria-label="Następny zabieg" title="Następny zabieg"><Strzalka w={1} /></button>
        </div>
      )}
      {wiersz && lista && (
        <ol className="osc-l" id={id} aria-label="Zabiegi programu">
          {zab.map((c, k) => (
            <li key={k}>
              <button type="button" aria-current={k === i ? "step" : undefined} onClick={() => { idz(k); setLista(false); }}>
                <i style={{ background: kol(c.tool) }} aria-hidden />
                <span className="osc-ln">{c.nazwa}<small>{narzedzie(c.tool).nazwa}</small></span>
                <span className="osc-lt">{fmtClock(c.t1 - c.t0)}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className="osc-p">
        <div className="osc-seg" aria-hidden>
          {zab.map((c, k) => {
            const w = gr[k + 1] - gr[k], done = Math.min(1, Math.max(0, (x - gr[k]) / w));
            return <span key={k} className={k === i ? "is-on" : undefined} style={{ left: `${gr[k] * 100}%`, width: `${w * 100}%`, "--k": kol(c.tool) } as CSSProperties}><b style={{ transform: `scaleX(${done})` }} /></span>;
          })}
        </div>
        <input type="range" className="sim-scrub" min={0} max={SKALA} step={0.5} value={x * SKALA} onChange={(e) => skok(zPaska(os, Number(e.target.value) / SKALA))}
          aria-label="Postęp programu" aria-valuetext={z ? `${z.nazwa}, ${fmtClock(s)} z ${fmtClock(os.sekund)}` : undefined} />
        {styki.map(({ k, x: gdzie }, n) => (
          <button key={n} type="button" className={`osc-u is-${k.level}`} style={{ left: `calc(9px + ${gdzie} * (100% - 18px))` }} onClick={() => skok(k.od)} aria-label={`${k.level === "error" ? "Kolizja" : "Uwaga"}, linia ${k.line + 1}: pokaż`} title={`Linia ${k.line + 1}: ${k.msg}`} />
        ))}
      </div>
    </div>
  );
}
