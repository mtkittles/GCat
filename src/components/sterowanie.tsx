"use client";
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type ComponentType, type CSSProperties, type ReactNode, type RefObject } from "react";
import { PrzelacznikZnak } from "@/components/Przelacznik";
import { OknoCtx, useOkno } from "@/components/okno-rysunku";

/*
  Jeden zestaw sterowania grafik i modeli (audyt, paczka 2; decyzje Łukasza z 2026-12-25). Opis: docs/standard-ui.md.
  – Suwak: nazwa i symbol nad suwakiem, po prawej wartość, po bokach − i + (jeden krok, przytrzymanie powtarza),
  – Przyciski: nazwa wyboru nad przyciskami, wybrany pomarańczowy,
  – Odtworz: „Odtwórz” i „Zatrzymaj”; żadna grafika nie rusza sama,
  – Przywroc: „Przywróć przykład”, WidokPoczatkowy: „Widok początkowy” modelu 3D.
  Innych suwaków i innych nazw tych przycisków nie dodajemy (tests/sterowanie.test.ts).
*/

/** Zegar animacji: sekundy ruchu, tylko po „Odtwórz” i gdy rysunek jest na ekranie; ok. 30 klatek/s. `start`: chwila, od której zaczyna się ruch i którą widać przed nim. */
export function useClock(on = true, start = 0): [RefObject<SVGGElement | null>, number, boolean, (v: boolean) => void] {
  const ref = useRef<SVGGElement>(null);
  const [inView, setInView] = useState(false);
  const [play, setPlay] = useState(false);
  const [t, setT] = useState(start);
  const playing = play && inView && on;
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "40px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = performance.now(), acc = 0;
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now; acc += dt;
      if (acc >= 1 / 30 && !document.hidden) { const a = acc; acc = 0; setT((x) => x + a); }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return [ref, t, play, setPlay];
}

/** Symbol wielkości z indeksem: „v_c”, „κ_r”, „a_e/D_c”. */
export function Sym({ s }: { s: string }) {
  return <i className="sym">{s.split(/(_[^\s/]+)/).map((x, i) => (x.startsWith("_") ? <sub key={i}>{x.slice(1)}</sub> : x))}</i>;
}

/** − albo + przy suwaku: jeden krok na dotknięcie, po przytrzymaniu powtarza. */
function Krok({ znak, opis, stop, rob }: { znak: "−" | "+"; opis: string; stop: boolean; rob: () => void }) {
  const [trzyma, setTrzyma] = useState(false);
  const dlugo = useRef(false), akcja = useRef(rob);
  useEffect(() => { akcja.current = rob; });
  useEffect(() => {
    if (!trzyma || stop) return;
    let co = 0;
    const po = window.setTimeout(() => { dlugo.current = true; co = window.setInterval(() => akcja.current(), 70); }, 420);
    return () => { window.clearTimeout(po); window.clearInterval(co); };
  }, [trzyma, stop]);
  const pusc = () => setTrzyma(false);
  return (
    <button type="button" className="kn-krok" tabIndex={-1} aria-label={opis} aria-disabled={stop}
      onPointerDown={() => { dlugo.current = false; setTrzyma(true); }} onPointerUp={pusc} onPointerLeave={pusc} onPointerCancel={pusc} onContextMenu={(e) => e.preventDefault()}
      onClick={() => { if (dlugo.current) { dlugo.current = false; return; } if (!stop) rob(); }}>{znak}</button>
  );
}

/** Wygląd suwaka wspólny dla grafik i wzorów: nazwa z symbolem, wartość, −, suwak, +. */
export function SuwakPole({ id, etykieta, nazwa, min, max, step, v, set, txt }: { id: string; etykieta: ReactNode; nazwa: string; min: number; max: number; step: number; v: number; set: (x: number) => void; txt: string }) {
  const miejsca = Math.max(...[step, min].map((x) => (String(x).split(".")[1] ?? "").length));
  const idz = (d: number) => set(Number(Math.min(max, Math.max(min, min + Math.round((v + d * step - min) / step) * step)).toFixed(miejsca)));
  return (
    <div className="ws-row">
      <label htmlFor={id} className="ws-sym">{etykieta}</label>
      <output htmlFor={id} className="ws-val">{txt}</output>
      <div className="ws-tor">
        <Krok znak="−" opis={`Zmniejsz: ${nazwa}`} stop={v <= min} rob={() => idz(-1)} />
        <div className="kn" style={{ "--p": `${Math.min(100, Math.max(0, (100 * (v - min)) / (max - min)))}%` } as CSSProperties}>
          <input id={id} type="range" min={min} max={max} step={step} value={v} aria-valuetext={txt} onChange={(e) => set(Number(e.target.value))} />
        </div>
        <Krok znak="+" opis={`Zwiększ: ${nazwa}`} stop={v >= max} rob={() => idz(1)} />
      </div>
    </div>
  );
}

/** Suwak grafiki: `n` to nazwa wielkości, `sym` jej symbol (jeśli ma), np. n="Prędkość skrawania" sym="v_c". */
export function Suwak({ n, sym, ...p }: { id: string; n: string; sym?: string; min: number; max: number; step: number; v: number; set: (x: number) => void; txt: string }) {
  return <SuwakPole {...p} nazwa={n} etykieta={<>{n}{sym && <> <Sym s={sym} /></>}</>} />;
}

/** Wybór jednej z kilku wartości, z nazwą nad przyciskami; `radio`: grupa radiowa (jeden przystanek Tab, strzałki zmieniają wybór), `bezNazwy`: pytanie stoi już wyżej. */
export function Przyciski({ items, v, set, label, sym, radio = false, bezNazwy = false, disabled = false }: { items: readonly (readonly [string, ReactNode, string?])[]; v: string | null; set: (k: string) => void; label: string; sym?: string; radio?: boolean; bezNazwy?: boolean; disabled?: boolean }) {
  const id = useId(), opis = bezNazwy ? { "aria-label": label } : { "aria-labelledby": id };
  return (
    <div className="ster-gr">
      {!bezNazwy && <span className="ster-n" id={id}>{label}{sym && <> <Sym s={sym} /></>}</span>}
      {radio ? (
        <div className="mht-chips" role="radiogroup" {...opis} onKeyDown={(e) => {
          const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const i = (items.findIndex(([k]) => k === v) + d + items.length) % items.length;
          set(items[i][0]);
          (e.currentTarget.children[i] as HTMLElement).focus();
        }}>
          {items.map(([k, n, a], i) => <button key={k} type="button" role="radio" aria-checked={k === v} aria-label={a} disabled={disabled} tabIndex={k === v || (v === null && !i) ? 0 : -1} onClick={() => set(k)}>{n}</button>)}
        </div>
      ) : (
        <div className="mht-chips" role="group" {...opis}>
          {items.map(([k, n, a]) => <button key={k} type="button" aria-pressed={k === v} aria-label={a} disabled={disabled} onClick={() => set(k)}>{n}</button>)}
        </div>
      )}
    </div>
  );
}

/** Grupa przełączników włącz/wyłącz („Pokaż: Numery, Wymiary”); każdy działa osobno. */
export function Przelaczniki({ label, items }: { label: string; items: readonly { n: string; opis?: string; on: boolean; set: (v: boolean) => void; disabled?: boolean }[] }) {
  const id = useId();
  return (
    <div className="ster-gr">
      <span className="ster-n" id={id}>{label}</span>
      <div className="mht-chips" role="group" aria-labelledby={id}>{items.map((x) => <button key={x.n} type="button" role="switch" className="prz-b" aria-checked={x.on} aria-label={x.opis} disabled={x.disabled} onClick={() => x.set(!x.on)}><PrzelacznikZnak maly on={x.on} />{x.n}</button>)}</div>
    </div>
  );
}

const IkonaRuchu = ({ play }: { play: boolean }) => <svg viewBox="0 0 12 12" aria-hidden className="ia-ik"><path d={play ? "M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z" : "M2.5 1l8 5-8 5z"} /></svg>;
export function Odtworz({ play, set, disabled }: { play: boolean; set: (v: boolean) => void; disabled?: boolean }) {
  return <button type="button" className="ia-play is-ruch" disabled={disabled} onClick={() => set(!play)}><IkonaRuchu play={play} />{play ? "Zatrzymaj" : "Odtwórz"}</button>;
}

/* ── powrót do wartości z przykładu ── */
const PrzykladCtx = createContext<{ ruszone: boolean; przywroc: () => void } | null>(null);

/** Osłona grafiki 2D: „Przywróć przykład” buduje ją od nowa z wartościami startowymi, a powiększenie zostaje otwarte. */
export function zPrzykladem<P extends object>(C: ComponentType<P>): ComponentType<P> {
  return function ZPrzykladem(props: P) {
    const [nr, setNr] = useState(0), [ruszone, setRuszone] = useState(false);
    const box = useRef<HTMLDivElement>(null), okno = useOkno();
    const ctx = useMemo(() => ({ ruszone, przywroc: () => { setRuszone(false); setNr((x) => x + 1); } }), [ruszone]);
    // po odbudowaniu grafiki fokus wraca na ten sam przycisk
    useEffect(() => { if (nr) box.current?.querySelector<HTMLElement>("[data-przywroc]")?.focus({ preventScroll: true }); }, [nr]);
    return (
      <OknoCtx.Provider value={okno}><PrzykladCtx.Provider value={ctx}>
        <div ref={box} className="okno-rys" data-okno="" onInput={() => setRuszone(true)} onPointerMove={(e) => { if (e.buttons && (e.target as Element).closest(".fz")) setRuszone(true); }}
          onClick={(e) => { const b = (e.target as Element).closest("button, .fz [role=button], .fz [tabindex]"); if (b && !b.closest(".fig-narz") && !b.hasAttribute("data-przywroc")) setRuszone(true); }}>
          <C key={nr} {...props} />
        </div>
      </PrzykladCtx.Provider></OknoCtx.Provider>
    );
  };
}

/** „Przywróć przykład”: bez `onClick` działa przez osłonę `zPrzykladem`. Nieaktywny, dopóki nic się nie zmieniło. */
export function Przywroc({ onClick, zmienione }: { onClick?: () => void; zmienione?: boolean }) {
  const c = useContext(PrzykladCtx), stop = !(zmienione ?? (onClick ? true : c?.ruszone));
  if (!onClick && !c) return null;
  return <button type="button" className="ia-play" data-przywroc="" aria-disabled={stop} onClick={() => { if (!stop) (onClick ?? c?.przywroc)?.(); }}>Przywróć przykład</button>;
}

export function WidokPoczatkowy({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return <button type="button" className="ia-play" disabled={disabled} onClick={onClick}>Widok początkowy</button>;
}

/* nazwy tych przycisków są wspólne dla całej strony, więc edytor opisów rysunku ich nie zmienia (src/lib/opisy.ts) */
Odtworz.opis = "pomin" as const; Przywroc.opis = "pomin" as const; WidokPoczatkowy.opis = "pomin" as const;
